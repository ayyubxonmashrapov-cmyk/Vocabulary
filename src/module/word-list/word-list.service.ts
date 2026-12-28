import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../../core/config';
import { Prisma } from '../../../generated/prisma/client';
import { successRes } from '../../common/helper/success-response';
import { getPagination, paginatedRes } from '../../common/helper/pagination';
import { normalizeText } from '../../common/helper/normalize';
import { ActivityService } from '../activity/activity.service';
import { XP_RULES } from '../activity/activity.logic';
import { CreateWordListDto } from './dto/create-word-list.dto';
import { UpdateWordListDto } from './dto/update-word-list.dto';
import { QueryWordListItemsDto } from './dto/query-word-list-items.dto';
import { AddWordListItemDto } from './dto/add-word-list-item.dto';
import { ToggleSavedDto } from './dto/saved.dto';

export const DEFAULT_LIST_TITLE = 'Saqlanganlar';
/** Bitta foydalanuvchi uchun ro'yxatlar soni chegarasi (GET /word-lists paginatsiyasiz) */
export const MAX_LISTS_PER_USER = 100;
/** Ro'yxat kartasidagi so'zlar namunasi */
const PREVIEW_SIZE = 4;
/** pg_advisory_xact_lock(namespace, userId) — default ro'yxatni bir marta yaratish uchun */
const DEFAULT_LIST_LOCK_NS = 0x574c; // 'WL'

type Tx = Prisma.TransactionClient;

/** Ro'yxat elementi: so'z (turkum, birinchi talaffuz) va ma'no (MeaningBrief) bilan */
const ITEM_SELECT = {
  listId: true,
  meaningId: true,
  wordId: true,
  note: true,
  addedAt: true,
  word: {
    select: {
      id: true,
      value: true,
      dictionaryId: true,
      partOfSpeech: { select: { id: true, title: true } },
      pronunciations: {
        orderBy: { id: 'asc' },
        take: 1,
        select: {
          value: true,
          audio: true,
          category: { select: { title: true } },
        },
      },
    },
  },
  meaning: {
    select: { id: true, shortValue: true, value: true, cefrLevel: true },
  },
} satisfies Prisma.WordListItemSelect;

type ItemRow = Prisma.WordListItemGetPayload<{ select: typeof ITEM_SELECT }>;

function toItem({ word, ...rest }: ItemRow) {
  const { pronunciations, ...w } = word;
  return { ...rest, word: { ...w, pronunciation: pronunciations[0] ?? null } };
}

const isUniqueViolation = (e: unknown) =>
  e instanceof Prisma.PrismaClientKnownRequestError && e.code === 'P2002';

/**
 * Agent L (Lists): saqlangan so'zlar va shaxsiy so'z ro'yxatlari.
 * Har bir userda bitta `isDefault` ro'yxat ("Saqlanganlar") bor — birinchi GET /word-lists
 * yoki birinchi saqlashda lazy yaratiladi. Boshqa userning ro'yxati → 404
 * (faqat `isPublic` ro'yxatni o'qish mumkin).
 */
@Injectable()
export class WordListService {
  constructor(
    private readonly db: PrismaService,
    private readonly activity: ActivityService,
  ) {}

  // ---------------------------------------------------------------- lists

  async findMine(userId: number) {
    await this.ensureDefaultList(userId);
    const lists = await this.db.wordList.findMany({
      where: { userId },
      orderBy: [{ isDefault: 'desc' }, { createdAt: 'asc' }, { id: 'asc' }],
      include: {
        _count: { select: { items: true } },
        items: {
          orderBy: [{ addedAt: 'desc' }, { meaningId: 'desc' }],
          take: PREVIEW_SIZE * 2,
          select: { word: { select: { value: true } } },
        },
      },
    });
    const items = lists.map(({ _count, items: preview, ...list }) => ({
      ...list,
      itemCount: _count.items,
      previewWords: [...new Set(preview.map((i) => i.word.value))].slice(
        0,
        PREVIEW_SIZE,
      ),
    }));
    return successRes({ items });
  }

  async create(userId: number, dto: CreateWordListDto) {
    await this.ensureDefaultList(userId);
    const count = await this.db.wordList.count({ where: { userId } });
    if (count >= MAX_LISTS_PER_USER) {
      throw new BadRequestException(
        `Ko'pi bilan ${MAX_LISTS_PER_USER} ta ro'yxat yaratish mumkin`,
      );
    }
    const list = await this.db.wordList.create({
      data: {
        userId,
        title: dto.title,
        description: dto.description ?? null,
        isPublic: dto.isPublic ?? false,
      },
    });
    return successRes({ ...list, itemCount: 0 }, 201);
  }

  async findOne(userId: number, id: number) {
    const list = await this.db.wordList.findFirst({
      where: this.readableWhere(userId, id),
      include: { _count: { select: { items: true } } },
    });
    if (!list) throw this.listNotFound();
    const { _count, ...rest } = list;
    return successRes({ ...rest, itemCount: _count.items });
  }

  async update(userId: number, id: number, dto: UpdateWordListDto) {
    await this.getOwnedOrThrow(userId, id);
    const list = await this.db.wordList.update({
      where: { id },
      data: {
        // IsOptional null ni ham o'tkazadi — NOT NULL ustunlarga null yozilmasin
        title: dto.title ?? undefined,
        description: dto.description,
        isPublic: dto.isPublic ?? undefined,
      },
    });
    return successRes(list);
  }

  async remove(userId: number, id: number) {
    const list = await this.getOwnedOrThrow(userId, id);
    if (list.isDefault) {
      throw new BadRequestException(
        `"${list.title}" — asosiy ro'yxat, uni o'chirib bo'lmaydi`,
      );
    }
    await this.db.wordList.delete({ where: { id } });
    return successRes({});
  }

  // ---------------------------------------------------------------- items

  async findItems(userId: number, id: number, query: QueryWordListItemsDto) {
    const list = await this.db.wordList.findFirst({
      where: this.readableWhere(userId, id),
      select: { id: true },
    });
    if (!list) throw this.listNotFound();

    const where: Prisma.WordListItemWhereInput = { listId: id };
    if (query.search) {
      const q = query.search.trim();
      const normalized = normalizeText(q);
      where.OR = [
        { word: { value: { contains: q, mode: 'insensitive' } } },
        { word: { normalizedValue: { contains: normalized } } },
        { meaning: { value: { contains: q, mode: 'insensitive' } } },
        { meaning: { shortValue: { contains: q, mode: 'insensitive' } } },
        { meaning: { normalizedValue: { contains: normalized } } },
      ];
    }
    const [rows, total] = await this.db.$transaction([
      this.db.wordListItem.findMany({
        where,
        select: ITEM_SELECT,
        orderBy: [{ addedAt: 'desc' }, { meaningId: 'desc' }],
        ...getPagination(query),
      }),
      this.db.wordListItem.count({ where }),
    ]);
    return paginatedRes(rows.map(toItem), total, query);
  }

  /** Idempotent: yangi element → 201 (+ birinchi marta bo'lsa word_saved faollik), mavjud bo'lsa → 200. */
  async addItem(userId: number, id: number, dto: AddWordListItemDto) {
    await this.getOwnedOrThrow(userId, id);
    const meaning = await this.getMeaningOrThrow(dto.meaningId);
    const key = { listId_meaningId: { listId: id, meaningId: meaning.id } };

    const existing = await this.db.wordListItem.findUnique({ where: key });
    if (!existing) {
      try {
        const created = await this.db.wordListItem.create({
          data: {
            listId: id,
            meaningId: meaning.id,
            wordId: meaning.wordId,
            note: dto.note ?? null,
          },
          select: ITEM_SELECT,
        });
        await this.onSaved(userId, meaning.id);
        return successRes(toItem(created), 201);
      } catch (e) {
        // Parallel so'rov allaqachon qo'shgan — mavjud elementni qaytaramiz
        if (!isUniqueViolation(e)) throw e;
      }
    }
    const item =
      dto.note !== undefined
        ? await this.db.wordListItem.update({
            where: key,
            data: { note: dto.note },
            select: ITEM_SELECT,
          })
        : await this.db.wordListItem.findUniqueOrThrow({
            where: key,
            select: ITEM_SELECT,
          });
    return successRes(toItem(item), 200);
  }

  async removeItem(userId: number, id: number, meaningId: number) {
    await this.getOwnedOrThrow(userId, id);
    const { count } = await this.db.wordListItem.deleteMany({
      where: { listId: id, meaningId },
    });
    if (count === 0) {
      throw new NotFoundException("Bu ma'no ro'yxatda yo'q");
    }
    return successRes({});
  }

  // ---------------------------------------------------------------- saved

  /** Berilgan ma'nolardan qaysilari userning ro'yxatlarida bor (kamida bittasida). */
  async savedStatus(userId: number, meaningIds: number[]) {
    const rows = await this.db.wordListItem.findMany({
      where: { meaningId: { in: meaningIds }, list: { userId } },
      select: {
        meaningId: true,
        listId: true,
        list: { select: { isDefault: true } },
      },
      orderBy: [{ meaningId: 'asc' }, { listId: 'asc' }],
    });
    const byMeaning = new Map<
      number,
      { meaningId: number; inDefault: boolean; listIds: number[] }
    >();
    for (const r of rows) {
      let entry = byMeaning.get(r.meaningId);
      if (!entry) {
        entry = { meaningId: r.meaningId, inDefault: false, listIds: [] };
        byMeaning.set(r.meaningId, entry);
      }
      entry.listIds.push(r.listId);
      if (r.list.isDefault) entry.inDefault = true;
    }
    return successRes({ items: [...byMeaning.values()] });
  }

  /**
   * "Saqlanganlar" (default ro'yxat) da ma'noni almashtiradi.
   * `saved` berilsa — aniq holatga o'rnatadi (optimistik UI uchun idempotent).
   */
  async toggleSaved(userId: number, dto: ToggleSavedDto) {
    const meaning = await this.getMeaningOrThrow(dto.meaningId);
    const list = await this.ensureDefaultList(userId);
    const where = { listId: list.id, meaningId: meaning.id };

    const exists = (await this.db.wordListItem.count({ where })) > 0;
    const target = dto.saved ?? !exists;

    if (!target) {
      if (exists) await this.db.wordListItem.deleteMany({ where });
      return successRes({
        meaningId: meaning.id,
        saved: false,
        listId: list.id,
      });
    }
    if (!exists) {
      try {
        await this.db.wordListItem.create({
          data: { ...where, wordId: meaning.wordId },
        });
        await this.onSaved(userId, meaning.id);
      } catch (e) {
        if (!isUniqueViolation(e)) throw e;
      }
    }
    return successRes({ meaningId: meaning.id, saved: true, listId: list.id });
  }

  // ---------------------------------------------------------------- helpers

  /**
   * Ma'no ro'yxatga yangi qo'shildi: o'chirilgan karta (bo'lsa) tiklanadi, XP va
   * faollik esa har bir ma'no uchun faqat bir marta beriladi.
   */
  private async onSaved(userId: number, meaningId: number) {
    await this.db.reviewCard.updateMany({
      where: { userId, meaningId, removedAt: { not: null } },
      data: { removedAt: null },
    });
    const { count } = await this.db.wordSaveReward.createMany({
      data: [{ userId, meaningId }],
      skipDuplicates: true,
    });
    if (count > 0) {
      await this.activity.record(userId, 'word_saved', XP_RULES.WORD_SAVED);
    }
  }

  /** Userning default ro'yxati; yo'q bo'lsa tranzaksiya ichida (advisory lock bilan) yaratadi. */
  async ensureDefaultList(userId: number) {
    const existing = await this.findDefault(this.db, userId);
    if (existing) return existing;
    return this.db.$transaction(async (tx) => {
      await tx.$executeRaw`SELECT pg_advisory_xact_lock(${DEFAULT_LIST_LOCK_NS}::int, ${userId}::int)`;
      const again = await this.findDefault(tx, userId);
      if (again) return again;
      return tx.wordList.create({
        data: { userId, title: DEFAULT_LIST_TITLE, isDefault: true },
      });
    });
  }

  private findDefault(db: Tx, userId: number) {
    return db.wordList.findFirst({
      where: { userId, isDefault: true },
      orderBy: { id: 'asc' },
    });
  }

  /** O'qish: o'zining ro'yxati yoki ommaviy (isPublic) ro'yxat */
  private readableWhere(userId: number, id: number): Prisma.WordListWhereInput {
    return { id, OR: [{ userId }, { isPublic: true }] };
  }

  private async getOwnedOrThrow(userId: number, id: number) {
    const list = await this.db.wordList.findFirst({ where: { id, userId } });
    if (!list) throw this.listNotFound();
    return list;
  }

  private async getMeaningOrThrow(meaningId: number) {
    const meaning = await this.db.meaning.findUnique({
      where: { id: meaningId },
      select: { id: true, wordId: true },
    });
    if (!meaning) throw new NotFoundException("Ma'no topilmadi");
    return meaning;
  }

  private listNotFound() {
    return new NotFoundException("Ro'yxat topilmadi");
  }
}
