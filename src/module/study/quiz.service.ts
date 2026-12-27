import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../../core/config';
import { Prisma, QuizSource } from '../../../generated/prisma/client';
import { successRes } from '../../common/helper/success-response';
import { getPagination, paginatedRes } from '../../common/helper/pagination';
import { PaginationDto } from '../../common/dto/pagination.dto';
import { ActivityService } from '../activity/activity.service';
import { XP_RULES } from '../activity/activity.logic';
import { QuizAnswerDto, StartQuizDto, SubmitQuizDto } from './dto/quiz.dto';
import {
  buildQuestion,
  gradeAnswer,
  pickItems,
  QuizItem,
  QuizKeyQuestion,
  questionTypeFor,
  StoredAnswer,
  toPublicQuestion,
} from './quiz.logic';

const QUIZ_ITEM_SELECT = {
  id: true,
  value: true,
  shortValue: true,
  cefrLevel: true,
  word: {
    select: {
      id: true,
      value: true,
      dictionaryId: true,
      partOfSpeechId: true,
      partOfSpeech: { select: { title: true } },
    },
  },
} satisfies Prisma.MeaningSelect;

type QuizItemRow = Prisma.MeaningGetPayload<{
  select: typeof QUIZ_ITEM_SELECT;
}>;

const toItem = (m: QuizItemRow): QuizItem => ({
  meaningId: m.id,
  wordId: m.word.id,
  word: m.word.value,
  meaning: m.value,
  meaningShort: m.shortValue?.trim() || m.value,
  dictionaryId: m.word.dictionaryId,
  partOfSpeechId: m.word.partOfSpeechId,
  partOfSpeech: m.word.partOfSpeech.title,
  cefrLevel: m.cefrLevel,
});

const MIN_ITEMS = 4;
/** Shaxsiy manbalardan (ro'yxat/kartalar) shuncha ma'nodan tasodifiy tanlanadi */
const PERSONAL_POOL_LIMIT = 1000;

type AttemptRow = {
  id: number;
  questions: Prisma.JsonValue;
  answers: Prisma.JsonValue;
  completedAt: Date | null;
};

/** Agent S (Study): quiz — javob kaliti faqat serverda (QuizAttempt.questions). */
@Injectable()
export class QuizService {
  constructor(
    private readonly db: PrismaService,
    private readonly activity: ActivityService,
  ) {}

  async start(userId: number, dto: StartQuizDto) {
    const { ids, sourceId } = await this.sourceMeaningIds(userId, dto);
    const rows = await this.db.meaning.findMany({
      where: { id: { in: ids } },
      select: QUIZ_ITEM_SELECT,
    });
    const items = pickItems(rows.map(toItem), dto.count);
    if (items.length < MIN_ITEMS) {
      throw new BadRequestException("Kamida 4 ta so'z kerak");
    }

    const pool = [...items, ...(await this.distractorPool(items))];
    const questions: QuizKeyQuestion[] = items.map((item, index) =>
      buildQuestion(index, item, questionTypeFor(dto.mode), pool),
    );

    const attempt = await this.db.quizAttempt.create({
      data: {
        userId,
        source: dto.source,
        sourceId,
        mode: dto.mode,
        total: questions.length,
        questions: questions as unknown as Prisma.InputJsonValue,
      },
      select: { id: true },
    });

    return successRes(
      {
        attemptId: attempt.id,
        mode: dto.mode,
        total: questions.length,
        questions: questions.map(toPublicQuestion),
      },
      201,
    );
  }

  /**
   * Bitta savolga javob (darhol natija). Javob qulflanadi: qayta yuborilsa avvalgi natija qaytadi,
   * submit dagi shu index uchun javob e'tiborga olinmaydi.
   */
  async answer(userId: number, attemptId: number, dto: QuizAnswerDto) {
    const result = await this.db.$transaction(async (tx) => {
      const attempt = await this.lockAttempt(tx, userId, attemptId);
      const questions = attempt.questions as unknown as QuizKeyQuestion[];
      const q = questions.find((x) => x.index === dto.index);
      if (!q) throw new BadRequestException("Bunday savol yo'q");
      const answers = this.storedAnswers(attempt);
      const prev = answers.find((a) => a.index === dto.index);
      if (prev) return { stored: prev, q };
      const stored = gradeAnswer(q, dto);
      await tx.quizAttempt.update({
        where: { id: attemptId },
        data: {
          answers: [...answers, stored] as unknown as Prisma.InputJsonValue,
        },
      });
      return { stored, q };
    });
    return successRes(this.resultOut(result.q, result.stored));
  }

  async submit(userId: number, attemptId: number, dto: SubmitQuizDto) {
    const now = new Date();
    const graded = await this.db.$transaction(async (tx) => {
      const attempt = await this.lockAttempt(tx, userId, attemptId);
      const questions = attempt.questions as unknown as QuizKeyQuestion[];
      const locked = new Map(
        this.storedAnswers(attempt).map((a) => [a.index, a]),
      );
      const given = new Map(dto.answers.map((a) => [a.index, a]));
      const answers = questions.map(
        (q) => locked.get(q.index) ?? gradeAnswer(q, given.get(q.index)),
      );
      const correct = answers.filter((a) => a.correct).length;
      const xpEarned =
        correct * XP_RULES.QUIZ_CORRECT_ANSWER + XP_RULES.QUIZ_COMPLETED;
      await tx.quizAttempt.update({
        where: { id: attemptId },
        data: {
          answers: answers as unknown as Prisma.InputJsonValue,
          correct,
          xpEarned,
          durationMs: dto.durationMs ?? null,
          completedAt: now,
        },
      });
      return { questions, answers, correct, xpEarned };
    });

    const activity = await this.activity.record(
      userId,
      'quiz',
      graded.xpEarned,
      now,
    );
    return successRes({
      attemptId,
      total: graded.questions.length,
      correct: graded.correct,
      xpEarned: graded.xpEarned,
      results: graded.questions.map((q, i) =>
        this.resultOut(q, graded.answers[i]),
      ),
      activity,
    });
  }

  async attempts(userId: number, query: PaginationDto) {
    const where: Prisma.QuizAttemptWhereInput = {
      userId,
      completedAt: { not: null },
    };
    const [items, total] = await Promise.all([
      this.db.quizAttempt.findMany({
        where,
        select: {
          id: true,
          mode: true,
          source: true,
          sourceId: true,
          total: true,
          correct: true,
          xpEarned: true,
          durationMs: true,
          createdAt: true,
          completedAt: true,
        },
        orderBy: [{ completedAt: 'desc' }, { id: 'desc' }],
        ...getPagination(query),
      }),
      this.db.quizAttempt.count({ where }),
    ]);
    return paginatedRes(items, total, query);
  }

  /* ---------------------------------------------------------------- */

  private async lockAttempt(
    tx: Prisma.TransactionClient,
    userId: number,
    attemptId: number,
  ): Promise<AttemptRow> {
    const locked = await tx.$queryRaw<{ id: number }[]>`
      SELECT id FROM quiz_attempts WHERE id = ${attemptId} AND user_id = ${userId} FOR UPDATE`;
    if (locked.length === 0) throw new NotFoundException('Test topilmadi');
    const attempt = await tx.quizAttempt.findUniqueOrThrow({
      where: { id: attemptId },
      select: { id: true, questions: true, answers: true, completedAt: true },
    });
    if (attempt.completedAt) {
      throw new ConflictException('Test allaqachon yakunlangan');
    }
    return attempt;
  }

  private storedAnswers(attempt: AttemptRow): StoredAnswer[] {
    return Array.isArray(attempt.answers)
      ? (attempt.answers as unknown as StoredAnswer[])
      : [];
  }

  private resultOut(q: QuizKeyQuestion, a: StoredAnswer) {
    return {
      index: q.index,
      type: q.type,
      prompt: q.prompt,
      correct: a.correct,
      given: a.given,
      optionId: a.optionId,
      correctOptionId: q.correctOptionId ?? null,
      expected: {
        wordId: q.wordId,
        word: q.word,
        meaningId: q.meaningId,
        meaning: q.meaning,
      },
    };
  }

  /** Manba bo'yicha ma'no id lari (dictionary: tasodifiy, har so'zdan bittadan) */
  private async sourceMeaningIds(
    userId: number,
    dto: StartQuizDto,
  ): Promise<{ ids: number[]; sourceId: number | null }> {
    switch (dto.source) {
      case QuizSource.saved: {
        const rows = await this.db.wordListItem.findMany({
          where: { list: { userId } },
          select: { meaningId: true },
          distinct: ['meaningId'],
          take: PERSONAL_POOL_LIMIT,
        });
        return { ids: rows.map((r) => r.meaningId), sourceId: null };
      }
      case QuizSource.list: {
        if (!dto.sourceId) {
          throw new BadRequestException("sourceId (ro'yxat) kerak");
        }
        const list = await this.db.wordList.findFirst({
          where: { id: dto.sourceId, userId },
          select: { id: true },
        });
        if (!list) throw new NotFoundException("Ro'yxat topilmadi");
        const rows = await this.db.wordListItem.findMany({
          where: { listId: list.id },
          select: { meaningId: true },
          take: PERSONAL_POOL_LIMIT,
        });
        return { ids: rows.map((r) => r.meaningId), sourceId: list.id };
      }
      case QuizSource.srs: {
        const rows = await this.db.reviewCard.findMany({
          where: { userId, removedAt: null, dueAt: { lte: new Date() } },
          select: { meaningId: true },
          orderBy: { dueAt: 'asc' },
          take: PERSONAL_POOL_LIMIT,
        });
        return { ids: rows.map((r) => r.meaningId), sourceId: null };
      }
      case QuizSource.dictionary: {
        const dictionaryId = dto.dictionaryId ?? dto.sourceId;
        if (!dictionaryId) {
          throw new BadRequestException("dictionaryId (lug'at) kerak");
        }
        const dict = await this.db.dictionary.findUnique({
          where: { id: dictionaryId },
          select: { id: true },
        });
        if (!dict) throw new NotFoundException("Lug'at topilmadi");
        const cefr = dto.cefr?.length ? dto.cefr : null;
        const cefrFilter = cefr
          ? Prisma.sql`AND m.cefr_level = ANY(${cefr}::cefr_level[])`
          : Prisma.empty;
        const rows = await this.db.$queryRaw<{ id: number }[]>`
          SELECT id FROM (
            SELECT DISTINCT ON (w.id) m.id
            FROM meanings m JOIN words w ON w.id = m.word_id
            WHERE w.dictionary_id = ${dictionaryId} ${cefrFilter}
            ORDER BY w.id, random()
          ) t ORDER BY random() LIMIT ${dto.count}`;
        return { ids: rows.map((r) => r.id), sourceId: dictionaryId };
      }
      default:
        throw new BadRequestException("Noma'lum manba");
    }
  }

  /** Har bir lug'atdan tasodifiy ma'nolar (savollardagi so'z turkumlari birinchi) */
  private async distractorPool(items: QuizItem[]): Promise<QuizItem[]> {
    const byDict = new Map<number, Set<number>>();
    for (const it of items) {
      const set = byDict.get(it.dictionaryId) ?? new Set<number>();
      set.add(it.partOfSpeechId);
      byDict.set(it.dictionaryId, set);
    }
    const exclude = items.map((i) => i.meaningId);
    const pools = await Promise.all(
      [...byDict.entries()].map(async ([dictionaryId, posSet]) => {
        const questions = items.filter(
          (i) => i.dictionaryId === dictionaryId,
        ).length;
        const limit = Math.min(300, questions * 8 + 24);
        const rows = await this.db.$queryRaw<{ id: number }[]>`
          SELECT m.id FROM meanings m JOIN words w ON w.id = m.word_id
          WHERE w.dictionary_id = ${dictionaryId}
            AND m.id <> ALL(${exclude}::int[])
          ORDER BY (w.part_of_speech_id = ANY(${[...posSet]}::int[])) DESC, random()
          LIMIT ${limit}`;
        if (rows.length === 0) return [];
        const meanings = await this.db.meaning.findMany({
          where: { id: { in: rows.map((r) => r.id) } },
          select: QUIZ_ITEM_SELECT,
        });
        return meanings.map(toItem);
      }),
    );
    return pools.flat();
  }
}
