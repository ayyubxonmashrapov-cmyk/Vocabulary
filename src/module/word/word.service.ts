import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../../core/config';
import { Prisma } from '../../../generated/prisma/client';
import { successRes } from '../../common/helper/success-response';
import { getPagination, paginatedRes } from '../../common/helper/pagination';
import { CreateWordDto } from './dto/create-word.dto';
import { UpdateWordDto } from './dto/update-word.dto';
import { QueryWordDto } from './dto/query-word.dto';
import { normalizeText } from '../../common/helper/normalize';

/** Ro'yxatdagi har bir so'z uchun: so'z turkumi va birinchi ma'no (position, keyin id bo'yicha) */
const WORD_LIST_INCLUDE = {
  partOfSpeech: { select: { id: true, title: true } },
  meanings: {
    orderBy: [{ position: 'asc' }, { id: 'asc' }],
    take: 1,
    select: { id: true, shortValue: true, value: true, cefrLevel: true },
  },
} satisfies Prisma.WordInclude;

@Injectable()
export class WordService {
  constructor(private readonly db: PrismaService) {}

  async create(dto: CreateWordDto) {
    await this.validateRelations(dto.dictionaryId, dto.partOfSpeechId);
    const normalizedValue = normalizeText(dto.value);
    await this.ensureUnique(
      dto.dictionaryId,
      normalizedValue,
      dto.partOfSpeechId,
    );
    const word = await this.db.$transaction(async (tx) => {
      const created = await tx.word.create({
        data: { ...dto, normalizedValue },
      });
      await tx.dictionary.update({
        where: { id: dto.dictionaryId },
        data: { wordCount: { increment: 1 } },
      });
      return created;
    });
    return successRes(word, 201);
  }

  /**
   * dictionaryId berilmasa faqat faol (isActive=true) lug'atlarning so'zlari
   * qaytariladi. dictionaryId aniq berilsa, shu lug'at so'zlari (lug'at faol
   * bo'lmasa ham) qaytariladi - lug'atning o'zi /dictionaries da isActive dan
   * qat'i nazar ko'rinadi, admin esa tayyorlanayotgan lug'at bilan ishlay oladi.
   * `guest` (tizimga kirmagan) uchun nofaol lug'at so'zlari hech qachon qaytarilmaydi.
   * `cefr` — kamida bitta ma'nosi shu darajalardan birida bo'lgan so'zlar.
   */
  async findAll(query: QueryWordDto, guest = false) {
    // O'zbek apostrof variantlari (o‘ oʻ o’ …) bitta shaklga — normalizedValue bilan bir xil qoida
    const search = query.search ? normalizeText(query.search) : '';
    const where: Prisma.WordWhereInput = {
      dictionaryId: query.dictionaryId,
      partOfSpeechId: query.partOfSpeechId,
      ...((guest || query.dictionaryId === undefined) && {
        dictionary: { isActive: true },
      }),
      ...(query.cefr?.length && {
        meanings: { some: { cefrLevel: { in: query.cefr } } },
      }),
      ...(search && {
        OR: [
          { value: { contains: query.search, mode: 'insensitive' } },
          { normalizedValue: { contains: search } },
        ],
      }),
    };
    const orderBy: Prisma.WordOrderByWithRelationInput[] = [
      { normalizedValue: 'asc' },
      { id: 'asc' },
    ];
    let words: Prisma.WordGetPayload<{ include: typeof WORD_LIST_INCLUDE }>[];
    let total: number;
    if (!search) {
      [words, total] = await this.db.$transaction([
        this.db.word.findMany({
          where,
          include: WORD_LIST_INCLUDE,
          orderBy,
          ...getPagination(query),
        }),
        this.db.word.count({ where }),
      ]);
    } else {
      // Relevantlik: avval aniq moslik, keyin shu bilan boshlanadiganlar, keyin qolganlari
      const tiers: Prisma.WordWhereInput[] = [
        { AND: [where, { normalizedValue: search }] },
        {
          AND: [
            where,
            { normalizedValue: { startsWith: search } },
            { NOT: { normalizedValue: search } },
          ],
        },
        { AND: [where, { NOT: { normalizedValue: { startsWith: search } } }] },
      ];
      const counts = await this.db.$transaction(
        tiers.map((tierWhere) => this.db.word.count({ where: tierWhere })),
      );
      total = counts.reduce((sum, c) => sum + c, 0);
      let { skip, take } = getPagination(query);
      words = [];
      for (const [i, tierWhere] of tiers.entries()) {
        if (take <= 0) break;
        if (skip >= counts[i]) {
          skip -= counts[i];
          continue;
        }
        const rows = await this.db.word.findMany({
          where: tierWhere,
          include: WORD_LIST_INCLUDE,
          orderBy,
          skip,
          take,
        });
        words.push(...rows);
        take -= rows.length;
        skip = 0;
      }
    }
    const items = words.map(({ meanings, ...word }) => ({
      ...word,
      firstMeaning: meanings[0] ?? null,
    }));
    return paginatedRes(items, total, query);
  }

  async findOne(id: number, guest = false) {
    const word = await this.db.word.findUnique({
      where: { id, ...(guest && { dictionary: { isActive: true } }) },
      include: {
        dictionary: { select: { id: true, title: true } },
        partOfSpeech: { select: { id: true, title: true } },
        meanings: {
          orderBy: [{ position: 'asc' }, { id: 'asc' }],
          include: {
            examples: { orderBy: { id: 'asc' } },
            properties: {
              select: {
                property: {
                  select: {
                    id: true,
                    value: true,
                    category: { select: { id: true, title: true } },
                  },
                },
              },
            },
          },
        },
        pronunciations: {
          include: { category: { select: { id: true, title: true } } },
        },
      },
    });
    if (!word) {
      throw new NotFoundException("So'z topilmadi");
    }
    return successRes(word);
  }

  async update(id: number, dto: UpdateWordDto) {
    const current = await this.getOrThrow(id);
    const dictionaryId = dto.dictionaryId ?? current.dictionaryId;
    const partOfSpeechId = dto.partOfSpeechId ?? current.partOfSpeechId;
    const normalizedValue =
      dto.value !== undefined
        ? normalizeText(dto.value)
        : current.normalizedValue;
    const dictionaryChanged = dictionaryId !== current.dictionaryId;
    const partOfSpeechChanged = partOfSpeechId !== current.partOfSpeechId;

    if (dictionaryChanged || partOfSpeechChanged) {
      const sourceLanguageId = await this.validateRelations(
        dictionaryId,
        partOfSpeechId,
      );
      await this.ensurePronunciationsMatch(id, sourceLanguageId);
    }
    if (partOfSpeechChanged) {
      await this.ensurePropertiesMatch(id, partOfSpeechId);
    }
    if (
      dictionaryChanged ||
      partOfSpeechChanged ||
      normalizedValue !== current.normalizedValue
    ) {
      await this.ensureUnique(
        dictionaryId,
        normalizedValue,
        partOfSpeechId,
        id,
      );
    }

    const data: Prisma.WordUncheckedUpdateInput = { ...dto, normalizedValue };
    const word = await this.db.$transaction(async (tx) => {
      const updated = await tx.word.update({ where: { id }, data });
      if (dictionaryChanged) {
        await tx.dictionary.updateMany({
          where: { id: current.dictionaryId, wordCount: { gt: 0 } },
          data: { wordCount: { decrement: 1 } },
        });
        await tx.dictionary.update({
          where: { id: dictionaryId },
          data: { wordCount: { increment: 1 } },
        });
      }
      return updated;
    });
    return successRes(word);
  }

  async remove(id: number) {
    const word = await this.getOrThrow(id);
    await this.db.$transaction([
      this.db.word.delete({ where: { id } }),
      this.db.dictionary.updateMany({
        where: { id: word.dictionaryId, wordCount: { gt: 0 } },
        data: { wordCount: { decrement: 1 } },
      }),
    ]);
    return successRes({});
  }

  private async getOrThrow(id: number) {
    const word = await this.db.word.findUnique({ where: { id } });
    if (!word) {
      throw new NotFoundException("So'z topilmadi");
    }
    return word;
  }

  /** Lug'at va so'z turkumini tekshiradi, lug'atning manba tili id sini qaytaradi */
  private async validateRelations(
    dictionaryId: number,
    partOfSpeechId: number,
  ) {
    const [dictionary, partOfSpeech] = await Promise.all([
      this.db.dictionary.findUnique({
        where: { id: dictionaryId },
        select: { sourceLanguageId: true },
      }),
      this.db.partOfSpeech.findUnique({
        where: { id: partOfSpeechId },
        select: { languageId: true },
      }),
    ]);
    if (!dictionary) {
      throw new NotFoundException(
        `Lug'at topilmadi (dictionaryId=${dictionaryId})`,
      );
    }
    if (!partOfSpeech) {
      throw new NotFoundException(
        `So'z turkumi topilmadi (partOfSpeechId=${partOfSpeechId})`,
      );
    }
    if (partOfSpeech.languageId !== dictionary.sourceLanguageId) {
      throw new BadRequestException(
        "So'z turkumi lug'atning manba tiliga tegishli emas",
      );
    }
    return dictionary.sourceLanguageId;
  }

  /** So'zning mavjud talaffuzlari yangi lug'at manba tiliga mos bo'lishi kerak */
  private async ensurePronunciationsMatch(
    wordId: number,
    sourceLanguageId: number,
  ) {
    const mismatch = await this.db.pronunciation.findFirst({
      where: { wordId, category: { languageId: { not: sourceLanguageId } } },
      select: { id: true },
    });
    if (mismatch) {
      throw new BadRequestException(
        `So'zning talaffuzlari (masalan pronunciationId=${mismatch.id}) yangi lug'atning manba tiliga tegishli emas. Avval ularni o'chiring yoki o'zgartiring`,
      );
    }
  }

  /** Ma'nolarga biriktirilgan xususiyatlar yangi so'z turkumiga bog'langan bo'lishi kerak */
  private async ensurePropertiesMatch(wordId: number, partOfSpeechId: number) {
    const mismatch = await this.db.meaningProperty.findFirst({
      where: {
        meaning: { wordId },
        property: {
          category: { partsOfSpeech: { none: { partOfSpeechId } } },
        },
      },
      select: { meaningId: true, propertyId: true },
    });
    if (mismatch) {
      throw new BadRequestException(
        `So'z ma'nolariga biriktirilgan xususiyat (meaningId=${mismatch.meaningId}, propertyId=${mismatch.propertyId}) yangi so'z turkumiga mos emas. Avval uni olib tashlang`,
      );
    }
  }

  private async ensureUnique(
    dictionaryId: number,
    normalizedValue: string,
    partOfSpeechId: number,
    excludeId?: number,
  ) {
    const duplicate = await this.db.word.findUnique({
      where: {
        dictionaryId_normalizedValue_partOfSpeechId: {
          dictionaryId,
          normalizedValue,
          partOfSpeechId,
        },
      },
      select: { id: true },
    });
    if (duplicate && duplicate.id !== excludeId) {
      throw new ConflictException(
        `Bu lug'atda shu so'z turkumi bilan '${normalizedValue}' so'zi allaqachon mavjud`,
      );
    }
  }
}
