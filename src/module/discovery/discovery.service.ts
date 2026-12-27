import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../../core/config';
import { Prisma } from '../../../generated/prisma/client';
import { successRes } from '../../common/helper/success-response';
import {
  addDays,
  dateToDay,
  dayToDate,
  isDayString,
  tashkentDay,
} from '../../common/helper/date';
import { toWotdWord, WOTD_WORD_SELECT } from './word-brief';

/** Avtomatik tanlashda shu muddat ichida ishlatilgan so'zlar oxiriga suriladi */
export const WOTD_REUSE_WINDOW_DAYS = 365;

const WOTD_ROW_SELECT = {
  date: true,
  isManual: true,
  word: { select: WOTD_WORD_SELECT },
} satisfies Prisma.WordOfTheDaySelect;

type WotdRow = Prisma.WordOfTheDayGetPayload<{
  select: typeof WOTD_ROW_SELECT;
}>;

const toWotd = (row: WotdRow) => ({
  date: dateToDay(row.date),
  isManual: row.isManual,
  word: toWotdWord(row.word),
});

/** Mehmonga nofaol lug'atdagi so'z ko'rsatilmaydi (admin qo'lda tanlagan bo'lsa ham) */
const guestWhere = (
  guest: boolean,
): Pick<Prisma.WordOfTheDayWhereInput, 'word'> =>
  guest ? { word: { dictionary: { isActive: true } } } : {};

/** Agent D (Discovery): kun so'zi. */
@Injectable()
export class DiscoveryService {
  constructor(private readonly db: PrismaService) {}

  /** GET /word-of-the-day?date= — faqat BUGUN uchun yo'q bo'lsa avtomatik tanlanadi */
  async wordOfTheDay(date?: string, guest = false) {
    const today = tashkentDay();
    const day = date ?? today;
    this.assertDay(day);
    if (day === today) await this.ensureToday(today);
    const row = await this.find(day, guest);
    return successRes(
      row ? toWotd(row) : { date: day, isManual: false, word: null },
    );
  }

  /** GET /word-of-the-day/history — bugungacha (shu jumladan), yangisi birinchi */
  async history(limit: number, guest = false) {
    const today = tashkentDay();
    await this.ensureToday(today);
    const rows = await this.db.wordOfTheDay.findMany({
      where: { date: { lte: dayToDate(today) }, ...guestWhere(guest) },
      orderBy: { date: 'desc' },
      take: limit,
      select: WOTD_ROW_SELECT,
    });
    return successRes({ items: rows.map(toWotd) });
  }

  /** PUT /word-of-the-day/:date — admin belgilaydi yoki almashtiradi */
  async set(day: string, wordId: number, userId: number) {
    this.assertDay(day);
    const word = await this.db.word.findUnique({
      where: { id: wordId },
      select: { id: true },
    });
    if (!word) {
      throw new NotFoundException(`So'z topilmadi (wordId=${wordId})`);
    }
    const date = dayToDate(day);
    const row = await this.db.wordOfTheDay.upsert({
      where: { date },
      create: { date, wordId, isManual: true, setById: userId },
      update: { wordId, isManual: true, setById: userId },
      select: WOTD_ROW_SELECT,
    });
    return successRes(toWotd(row));
  }

  private assertDay(day: string) {
    if (!isDayString(day)) {
      throw new BadRequestException(
        "Sana YYYY-MM-DD formatida bo'lishi kerak (masalan 2026-12-09)",
      );
    }
  }

  private find(day: string, guest = false) {
    return this.db.wordOfTheDay.findUnique({
      where: { date: dayToDate(day), ...guestWhere(guest) },
      select: WOTD_ROW_SELECT,
    });
  }

  /** Bugungi qator bo'lmasa — tanlab saqlaydi (poyga holatida P2002 → qayta o'qish) */
  private async ensureToday(today: string): Promise<WotdRow | null> {
    const existing = await this.find(today);
    if (existing) return existing;

    const wordId = await this.pickWordId(today);
    if (wordId === null) return null;
    try {
      return await this.db.wordOfTheDay.create({
        data: { date: dayToDate(today), wordId },
        select: WOTD_ROW_SELECT,
      });
    } catch (e) {
      if (
        e instanceof Prisma.PrismaClientKnownRequestError &&
        e.code === 'P2002'
      ) {
        return this.find(today);
      }
      throw e;
    }
  }

  /**
   * Faol lug'atdagi, kamida bitta ma'nosi bor so'z. Tartib:
   * 1) oxirgi 365 kunda (va oldindan belgilangan kunlarda) ishlatilmaganlar,
   * 2) misoli borlar,
   * 3) sana bilan aralashtirilgan barqaror "tasodif" (md5(id || kun)) — bir kun uchun natija deterministik.
   */
  private async pickWordId(day: string): Promise<number | null> {
    const since = addDays(day, -WOTD_REUSE_WINDOW_DAYS);
    const rows = await this.db.$queryRaw<{ id: number }[]>`
      SELECT w.id
      FROM words w
      JOIN dictionaries d ON d.id = w.dictionary_id AND d.is_active
      WHERE EXISTS (SELECT 1 FROM meanings m WHERE m.word_id = w.id)
      ORDER BY
        EXISTS (
          SELECT 1 FROM word_of_the_day x
          WHERE x.word_id = w.id
            AND x.date >= ${since}::date
            AND x.date <> ${day}::date
        ) ASC,
        EXISTS (
          SELECT 1 FROM meanings m
          JOIN examples e ON e.meaning_id = m.id
          WHERE m.word_id = w.id
        ) DESC,
        md5(w.id::text || ${day}::text),
        w.id
      LIMIT 1
    `;
    return rows[0] ? Number(rows[0].id) : null;
  }
}
