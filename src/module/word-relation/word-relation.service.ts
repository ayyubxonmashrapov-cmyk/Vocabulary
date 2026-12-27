import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../../core/config';
import { Prisma, WordRelationType } from '../../../generated/prisma/client';
import { successRes } from '../../common/helper/success-response';
import { CreateWordRelationDto } from './dto/create-word-relation.dto';
import { UpdateWordRelationDto } from './dto/update-word-relation.dto';
import {
  DIRECTIONAL_TYPES,
  groupRelations,
  isSymmetricType,
  resolveSymmetric,
  type RelationItem,
} from './word-relation.logic';

/** WordBrief: { id, value, dictionaryId, partOfSpeech, firstMeaning } */
const WORD_BRIEF_SELECT = {
  id: true,
  value: true,
  dictionaryId: true,
  partOfSpeech: { select: { id: true, title: true } },
  meanings: {
    orderBy: [{ position: 'asc' }, { id: 'asc' }],
    take: 1,
    select: { id: true, shortValue: true, value: true, cefrLevel: true },
  },
} satisfies Prisma.WordSelect;

type WordBriefRow = Prisma.WordGetPayload<{
  select: typeof WORD_BRIEF_SELECT;
}>;

const toWordBrief = ({ meanings, ...word }: WordBriefRow) => ({
  ...word,
  firstMeaning: meanings[0] ?? null,
});

type WordBrief = ReturnType<typeof toWordBrief>;

const emptyToNull = (value: string | null | undefined) =>
  value === undefined
    ? undefined
    : value === null || value === ''
      ? null
      : value;

@Injectable()
export class WordRelationService {
  constructor(private readonly db: PrismaService) {}

  /**
   * So'zning bog'lanishlari turlar bo'yicha guruhlangan holda.
   * Chiquvchi (out) qatorlarning hammasi + kiruvchi (in) qatorlar faqat idiom/phrasal_verb uchun.
   * Simmetrik turlar juft qator (A→B, B→A) sifatida saqlangani uchun dublikat bo'lmaydi.
   */
  async findForWord(wordId: number, guest = false) {
    // Mehmonga nofaol lug'atlarning so'zlari ko'rsatilmaydi
    const visible: Prisma.WordWhereInput = guest
      ? { dictionary: { isActive: true } }
      : {};
    await this.ensureWord(wordId, visible);
    const [outRows, inRows] = await Promise.all([
      this.db.wordRelation.findMany({
        where: { wordId, relatedWord: visible },
        select: {
          id: true,
          type: true,
          meaningId: true,
          note: true,
          position: true,
          relatedWord: { select: WORD_BRIEF_SELECT },
        },
      }),
      this.db.wordRelation.findMany({
        where: {
          relatedWordId: wordId,
          type: { in: DIRECTIONAL_TYPES },
          word: visible,
        },
        select: {
          id: true,
          type: true,
          meaningId: true,
          note: true,
          position: true,
          word: { select: WORD_BRIEF_SELECT },
        },
      }),
    ]);

    const items: RelationItem<WordBrief>[] = [
      ...outRows.map(({ relatedWord, ...row }) => ({
        ...row,
        direction: 'out' as const,
        word: toWordBrief(relatedWord),
      })),
      ...inRows.map(({ word, ...row }) => ({
        ...row,
        direction: 'in' as const,
        word: toWordBrief(word),
      })),
    ];
    return successRes({ wordId, groups: groupRelations(items) });
  }

  async create(dto: CreateWordRelationDto, userId: number) {
    const { wordId, relatedWordId, type } = dto;
    if (wordId === relatedWordId) {
      throw new BadRequestException("So'zni o'ziga bog'lab bo'lmaydi");
    }
    const [word, related] = await Promise.all([
      this.db.word.findUnique({
        where: { id: wordId },
        select: {
          id: true,
          dictionary: { select: { sourceLanguageId: true } },
        },
      }),
      this.db.word.findUnique({
        where: { id: relatedWordId },
        select: {
          id: true,
          dictionary: { select: { sourceLanguageId: true } },
        },
      }),
    ]);
    if (!word) throw new NotFoundException("So'z topilmadi");
    if (!related) throw new NotFoundException("Bog'lanadigan so'z topilmadi");
    if (
      word.dictionary.sourceLanguageId !== related.dictionary.sourceLanguageId
    ) {
      throw new BadRequestException(
        "Faqat bir xil tildagi so'zlarni bog'lash mumkin",
      );
    }
    const meaningId = dto.meaningId ?? null;
    if (meaningId !== null) await this.ensureMeaningOf(meaningId, wordId);

    const symmetric = resolveSymmetric(type, dto.symmetric);
    const note = emptyToNull(dto.note) ?? null;

    const items = await this.db.$transaction(async (tx) => {
      const exists = await tx.wordRelation.findUnique({
        where: { wordId_relatedWordId_type: { wordId, relatedWordId, type } },
        select: { id: true },
      });
      if (exists) {
        throw new ConflictException("Bu bog'lanish allaqachon mavjud");
      }
      const forward = await tx.wordRelation.create({
        data: {
          wordId,
          relatedWordId,
          type,
          meaningId,
          note,
          position: dto.position ?? (await this.nextPosition(tx, wordId, type)),
          createdById: userId,
        },
      });
      const created = [forward];
      if (symmetric) {
        // Teskari qator allaqachon bo'lsa (masalan symmetric:false bilan yaratilgan), tegmaymiz.
        const reverse = await tx.wordRelation.findUnique({
          where: {
            wordId_relatedWordId_type: {
              wordId: relatedWordId,
              relatedWordId: wordId,
              type,
            },
          },
          select: { id: true },
        });
        if (!reverse) {
          created.push(
            await tx.wordRelation.create({
              data: {
                wordId: relatedWordId,
                relatedWordId: wordId,
                type,
                note,
                position: await this.nextPosition(tx, relatedWordId, type),
                createdById: userId,
              },
            }),
          );
        }
      }
      return created;
    });
    return successRes({ items }, 201);
  }

  async update(id: number, dto: UpdateWordRelationDto) {
    const relation = await this.ensureRelation(id);
    if (dto.meaningId !== undefined && dto.meaningId !== null) {
      await this.ensureMeaningOf(dto.meaningId, relation.wordId);
    }
    const updated = await this.db.wordRelation.update({
      where: { id },
      data: {
        note: emptyToNull(dto.note),
        position: dto.position,
        meaningId: dto.meaningId,
      },
    });
    return successRes(updated);
  }

  /**
   * `pair` (default true): simmetrik turlarda teskari qatorni (B→A, shu tur) ham o'chiradi.
   * Yo'nalishli turlarda (idiom, phrasal_verb) faqat shu qator o'chadi.
   */
  async remove(id: number, pair = true) {
    const relation = await this.ensureRelation(id);
    const where: Prisma.WordRelationWhereInput =
      pair && isSymmetricType(relation.type)
        ? {
            type: relation.type,
            OR: [
              { id },
              {
                wordId: relation.relatedWordId,
                relatedWordId: relation.wordId,
              },
            ],
          }
        : { id };
    const { count } = await this.db.wordRelation.deleteMany({ where });
    return successRes({ count });
  }

  private async nextPosition(
    tx: Prisma.TransactionClient,
    wordId: number,
    type: WordRelationType,
  ) {
    const { _max } = await tx.wordRelation.aggregate({
      where: { wordId, type },
      _max: { position: true },
    });
    return (_max.position ?? 0) + 1;
  }

  private async ensureWord(id: number, visible: Prisma.WordWhereInput = {}) {
    const word = await this.db.word.findFirst({
      where: { ...visible, id },
      select: { id: true },
    });
    if (!word) throw new NotFoundException("So'z topilmadi");
  }

  private async ensureRelation(id: number) {
    const relation = await this.db.wordRelation.findUnique({ where: { id } });
    if (!relation) throw new NotFoundException("Bog'lanish topilmadi");
    return relation;
  }

  private async ensureMeaningOf(meaningId: number, wordId: number) {
    const meaning = await this.db.meaning.findUnique({
      where: { id: meaningId },
      select: { wordId: true },
    });
    if (!meaning || meaning.wordId !== wordId) {
      throw new BadRequestException("Ma'no bu so'zga tegishli emas");
    }
  }
}
