import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../core/config';
import { Prisma, ReviewCard } from '../../../generated/prisma/client';
import { successRes } from '../../common/helper/success-response';
import {
  addDays,
  startOfTashkentDay,
  tashkentDay,
} from '../../common/helper/date';
import { ActivityService } from '../activity/activity.service';
import { XP_RULES } from '../activity/activity.logic';
import {
  cardState,
  MATURE_INTERVAL_DAYS,
  sm2,
  Sm2Grade,
  sm2Preview,
} from './sm2';
import { QueueQueryDto } from './dto/card.dto';

/** GET /study/queue dagi karta uchun kerakli maydonlar */
const QUEUE_CARD_SELECT = {
  id: true,
  easeFactor: true,
  intervalDays: true,
  repetitions: true,
  lapses: true,
  dueAt: true,
  lastReviewedAt: true,
  meaning: {
    select: {
      id: true,
      shortValue: true,
      value: true,
      cefrLevel: true,
      examples: {
        select: { value: true, usage: true },
        orderBy: { id: 'asc' },
        take: 3,
      },
      word: {
        select: {
          id: true,
          value: true,
          partOfSpeech: { select: { id: true, title: true } },
          pronunciations: {
            select: {
              value: true,
              audio: true,
              category: { select: { title: true } },
            },
            orderBy: [{ category: { position: 'asc' } }, { id: 'asc' }],
          },
          dictionary: {
            select: { sourceLanguage: { select: { shortCode: true } } },
          },
        },
      },
    },
  },
} satisfies Prisma.ReviewCardSelect;

type QueueCardRow = Prisma.ReviewCardGetPayload<{
  select: typeof QUEUE_CARD_SELECT;
}>;

export interface CardsSummary {
  new: number;
  learning: number;
  mature: number;
  /** Ko'rilgan va bugun (Toshkent) oxirigacha muddati keladigan kartalar */
  dueToday: number;
  total: number;
}

/** Agent S (Study): SM-2 flashcards. */
@Injectable()
export class StudyService {
  constructor(
    private readonly db: PrismaService,
    private readonly activity: ActivityService,
  ) {}

  /** Header StreakBadge uchun (javob shakli contractda muzlatilgan). */
  async streak(userId: number) {
    return successRes(await this.activity.getSummary(userId));
  }

  async cardsSummary(userId: number) {
    return successRes(await this.getCardsSummary(userId));
  }

  /** new / learning / mature / dueToday / total — ProgressService ham ishlatadi */
  async getCardsSummary(
    userId: number,
    now: Date = new Date(),
  ): Promise<CardsSummary> {
    const endOfToday = startOfTashkentDay(addDays(tashkentDay(now), 1));
    const [row] = await this.db.$queryRaw<CardsSummary[]>`
      SELECT
        count(*) FILTER (WHERE last_reviewed_at IS NULL)::int AS "new",
        count(*) FILTER (WHERE last_reviewed_at IS NOT NULL AND interval_days < ${MATURE_INTERVAL_DAYS})::int AS "learning",
        count(*) FILTER (WHERE last_reviewed_at IS NOT NULL AND interval_days >= ${MATURE_INTERVAL_DAYS})::int AS "mature",
        count(*) FILTER (WHERE last_reviewed_at IS NOT NULL AND due_at < ${endOfToday})::int AS "dueToday",
        count(*)::int AS "total"
      FROM review_cards WHERE user_id = ${userId} AND removed_at IS NULL`;
    return row ?? { new: 0, learning: 0, mature: 0, dueToday: 0, total: 0 };
  }

  /** Idempotent: `created=false` bo'lsa mavjud karta qaytadi (200). O'chirilgan karta progressi bilan tiklanadi. */
  async addCard(userId: number, meaningId: number) {
    const meaning = await this.db.meaning.findUnique({
      where: { id: meaningId },
      select: { id: true },
    });
    if (!meaning) throw new NotFoundException("Ma'no topilmadi");

    const where = { userId_meaningId: { userId, meaningId } };
    const existing = await this.db.reviewCard.findUnique({ where });
    if (existing) {
      const card = existing.removedAt
        ? await this.db.reviewCard.update({ where, data: { removedAt: null } })
        : existing;
      return { created: false, card: this.cardOut(card) };
    }

    try {
      const card = await this.db.reviewCard.create({
        data: { userId, meaningId },
      });
      await this.activity.record(userId, 'card_added', XP_RULES.CARD_ADDED);
      return { created: true, card: this.cardOut(card) };
    } catch (e) {
      if (
        e instanceof Prisma.PrismaClientKnownRequestError &&
        e.code === 'P2002'
      ) {
        const card = await this.db.reviewCard.findUniqueOrThrow({ where });
        return { created: false, card: this.cardOut(card) };
      }
      throw e;
    }
  }

  /** Ro'yxat(lar)dagi barcha ma'nolar uchun karta (mavjudlari o'tkazib yuboriladi). */
  async syncCards(userId: number, listId?: number) {
    if (listId) await this.ensureList(userId, listId);
    const created = await this.createCardsFromLists(userId, listId);
    if (created > 0) {
      await this.activity.record(userId, 'card_added', XP_RULES.CARD_ADDED);
    }
    return successRes({ created });
  }

  /**
   * Takrorlash navbati: avval muddati kelgan (ko'rilgan) kartalar, keyin kunlik limit doirasida yangilari.
   * Ro'yxat elementlari uchun kartalar avtomatik yaratiladi (faollik sifatida qayd etilmaydi —
   * GET so'rovi streakka ta'sir qilmasin).
   */
  async queue(userId: number, query: QueueQueryDto) {
    const { listId, limit, newLimit } = query;
    const now = new Date();
    if (listId) await this.ensureList(userId, listId);
    await this.createCardsFromLists(userId, listId);

    const scope: Prisma.ReviewCardWhereInput = listId
      ? {
          userId,
          removedAt: null,
          meaning: { listItems: { some: { listId } } },
        }
      : { userId, removedAt: null };
    const dueWhere: Prisma.ReviewCardWhereInput = {
      ...scope,
      lastReviewedAt: { not: null },
      dueAt: { lte: now },
    };
    const newWhere: Prisma.ReviewCardWhereInput = {
      ...scope,
      lastReviewedAt: null,
    };

    const [dueCount, newTotal, startedToday] = await Promise.all([
      this.db.reviewCard.count({ where: dueWhere }),
      this.db.reviewCard.count({ where: newWhere }),
      this.newCardsStartedToday(userId, now),
    ]);
    const newCount = Math.min(newTotal, Math.max(0, newLimit - startedToday));

    const due = await this.db.reviewCard.findMany({
      where: dueWhere,
      select: QUEUE_CARD_SELECT,
      orderBy: [{ dueAt: 'asc' }, { id: 'asc' }],
      take: limit,
    });
    const freshTake = Math.min(newCount, limit - due.length);
    const fresh =
      freshTake > 0
        ? await this.db.reviewCard.findMany({
            where: newWhere,
            select: QUEUE_CARD_SELECT,
            orderBy: [{ createdAt: 'asc' }, { id: 'asc' }],
            take: freshTake,
          })
        : [];

    return successRes({
      dueCount,
      newCount,
      newTotal,
      cards: [...due, ...fresh].map((c) => this.toQueueCard(c, now)),
    });
  }

  async review(userId: number, cardId: number, grade: Sm2Grade) {
    const now = new Date();
    const card = await this.db.$transaction(async (tx) => {
      const locked = await tx.$queryRaw<{ id: number }[]>`
        SELECT id FROM review_cards WHERE id = ${cardId} AND user_id = ${userId} AND removed_at IS NULL FOR UPDATE`;
      if (locked.length === 0) throw new NotFoundException('Karta topilmadi');
      const prev = await tx.reviewCard.findUniqueOrThrow({
        where: { id: cardId },
      });
      const next = sm2(prev, grade, now);
      const updated = await tx.reviewCard.update({
        where: { id: cardId },
        data: { ...next, lastReviewedAt: now },
      });
      await tx.reviewLog.create({
        data: {
          cardId,
          userId,
          grade,
          prevInterval: prev.intervalDays,
          newInterval: next.intervalDays,
          easeFactor: next.easeFactor,
          reviewedAt: now,
        },
      });
      return updated;
    });
    const activity = await this.activity.record(
      userId,
      'review',
      XP_RULES.REVIEW,
      now,
    );
    return successRes({ card: this.cardOut(card), activity });
  }

  /** Qator o'chirilmaydi, aks holda ro'yxatda turgan so'z uchun karta navbatda qayta yaratilardi. */
  async removeCard(userId: number, cardId: number) {
    const { count } = await this.db.reviewCard.updateMany({
      where: { id: cardId, userId, removedAt: null },
      data: { removedAt: new Date() },
    });
    if (count === 0) throw new NotFoundException('Karta topilmadi');
    return successRes({});
  }

  /* ---------------------------------------------------------------- */

  private async ensureList(userId: number, listId: number) {
    const list = await this.db.wordList.findFirst({
      where: { id: listId, userId },
      select: { id: true },
    });
    if (!list) throw new NotFoundException("Ro'yxat topilmadi");
  }

  /** Ro'yxat elementlari uchun yetishmayotgan kartalarni yaratadi; yaratilganlar soni */
  private async createCardsFromLists(userId: number, listId?: number) {
    const items = await this.db.wordListItem.findMany({
      where: { list: { userId, ...(listId ? { id: listId } : {}) } },
      select: { meaningId: true },
      distinct: ['meaningId'],
    });
    if (items.length === 0) return 0;
    const { count } = await this.db.reviewCard.createMany({
      data: items.map((i) => ({ userId, meaningId: i.meaningId })),
      skipDuplicates: true,
    });
    return count;
  }

  /** Bugun (Toshkent) birinchi marta baholangan kartalar soni — kunlik yangi kartalar limiti uchun */
  private async newCardsStartedToday(userId: number, now: Date) {
    const since = startOfTashkentDay(tashkentDay(now));
    const [row] = await this.db.$queryRaw<{ n: number }[]>`
      SELECT count(*)::int AS n FROM review_logs l
      WHERE l.user_id = ${userId} AND l.reviewed_at >= ${since}
        AND NOT EXISTS (
          SELECT 1 FROM review_logs p WHERE p.card_id = l.card_id AND p.id < l.id
        )`;
    return row?.n ?? 0;
  }

  private cardOut(card: ReviewCard) {
    return { ...card, state: cardState(card) };
  }

  private toQueueCard(c: QueueCardRow, now: Date) {
    const { word, ...meaning } = c.meaning;
    return {
      id: c.id,
      state: cardState(c),
      intervalDays: c.intervalDays,
      dueAt: c.dueAt,
      preview: sm2Preview(c, now),
      meaning,
      word: {
        id: word.id,
        value: word.value,
        partOfSpeech: word.partOfSpeech,
        pronunciations: word.pronunciations,
        sourceLanguageCode: word.dictionary.sourceLanguage.shortCode,
      },
    };
  }
}
