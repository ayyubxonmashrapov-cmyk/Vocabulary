import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../../core/config';
import { successRes } from '../../common/helper/success-response';
import { normalizeText } from '../../common/helper/normalize';
import { toWordBrief, WORD_BRIEF_SELECT } from './word-brief';
import { RecordSearchDto } from './dto/history.dto';

/** Shu vaqt ichida bir xil so'rov qayta saqlansa — yangi qator emas, mavjudi yangilanadi */
export const SEARCH_DEDUPE_MS = 10 * 60 * 1000;
/** Har bir foydalanuvchi uchun saqlanadigan qidiruvlar soni */
export const SEARCH_HISTORY_CAP = 100;
/** Shu vaqt ichida qayta ko'rish hisoblagichni oshirmaydi (StrictMode, tez yangilash) */
export const VIEW_DEDUPE_MS = 10 * 1000;

const SEARCH_ROW_SELECT = {
  id: true,
  query: true,
  dictionaryId: true,
  resultCount: true,
  createdAt: true,
} as const;

/** Yangidan eskiga tartiblangan qatorlardan har bir normalizedQuery uchun eng yangisini qoldiradi */
export function distinctByQuery<T extends { normalizedQuery: string }>(
  rows: T[],
  limit: number,
): T[] {
  const seen = new Set<string>();
  const out: T[] = [];
  for (const row of rows) {
    if (seen.has(row.normalizedQuery)) continue;
    seen.add(row.normalizedQuery);
    out.push(row);
    if (out.length >= limit) break;
  }
  return out;
}

/** Agent D (Discovery): yaqinda ko'rilgan so'zlar va qidiruv tarixi (faqat o'z yozuvlari). */
@Injectable()
export class HistoryService {
  constructor(private readonly db: PrismaService) {}

  // ---------------------------- views ----------------------------

  async recordView(userId: number, wordId: number, now = new Date()) {
    const word = await this.db.word.findUnique({
      where: { id: wordId },
      select: { id: true },
    });
    if (!word) {
      throw new NotFoundException(`So'z topilmadi (wordId=${wordId})`);
    }
    const select = { wordId: true, viewCount: true, lastViewedAt: true };
    const existing = await this.db.wordView.findUnique({
      where: { userId_wordId: { userId, wordId } },
      select,
    });
    if (
      existing &&
      now.getTime() - existing.lastViewedAt.getTime() < VIEW_DEDUPE_MS
    ) {
      return successRes(existing);
    }
    const row = await this.db.wordView.upsert({
      where: { userId_wordId: { userId, wordId } },
      create: { userId, wordId, firstViewedAt: now, lastViewedAt: now },
      update: { viewCount: { increment: 1 }, lastViewedAt: now },
      select,
    });
    return successRes(row);
  }

  async listViews(userId: number, limit: number) {
    const rows = await this.db.wordView.findMany({
      where: { userId },
      orderBy: [{ lastViewedAt: 'desc' }, { wordId: 'desc' }],
      take: limit,
      select: {
        wordId: true,
        viewCount: true,
        lastViewedAt: true,
        word: { select: WORD_BRIEF_SELECT },
      },
    });
    return successRes({
      items: rows.map(({ word, ...r }) => ({ ...r, word: toWordBrief(word) })),
    });
  }

  async removeView(userId: number, wordId: number) {
    const { count } = await this.db.wordView.deleteMany({
      where: { userId, wordId },
    });
    if (count === 0) {
      throw new NotFoundException("Ko'rilganlar tarixida bunday so'z yo'q");
    }
    return successRes({});
  }

  async clearViews(userId: number) {
    const { count } = await this.db.wordView.deleteMany({ where: { userId } });
    return successRes({ count });
  }

  // --------------------------- searches ---------------------------

  async recordSearch(userId: number, dto: RecordSearchDto, now = new Date()) {
    const query = dto.query.trim().replace(/\s+/g, ' ').slice(0, 128);
    const normalizedQuery = normalizeText(query).slice(0, 128);
    if (!normalizedQuery) {
      throw new BadRequestException("query bo'sh bo'lmasligi kerak");
    }
    const recent = await this.db.searchHistory.findFirst({
      where: {
        userId,
        normalizedQuery,
        createdAt: { gte: new Date(now.getTime() - SEARCH_DEDUPE_MS) },
      },
      orderBy: { createdAt: 'desc' },
      select: { id: true },
    });
    const data = {
      query,
      dictionaryId: dto.dictionaryId ?? null,
      resultCount: dto.resultCount ?? null,
      createdAt: now,
    };
    if (recent) {
      const row = await this.db.searchHistory.update({
        where: { id: recent.id },
        data,
        select: SEARCH_ROW_SELECT,
      });
      return successRes(row);
    }
    const row = await this.db.searchHistory.create({
      data: { ...data, userId, normalizedQuery },
      select: SEARCH_ROW_SELECT,
    });
    await this.trimSearches(userId);
    return successRes(row, 201);
  }

  async listSearches(userId: number, limit: number) {
    const rows = await this.db.searchHistory.findMany({
      where: { userId },
      orderBy: [{ createdAt: 'desc' }, { id: 'desc' }],
      take: SEARCH_HISTORY_CAP,
      select: { ...SEARCH_ROW_SELECT, normalizedQuery: true },
    });
    const items = distinctByQuery(rows, limit).map((r) => ({
      id: r.id,
      query: r.query,
      dictionaryId: r.dictionaryId,
      resultCount: r.resultCount,
      createdAt: r.createdAt,
    }));
    return successRes({ items });
  }

  /** Shu so'rovning (normalizedQuery) barcha takrorlari ham o'chiriladi — ro'yxatda qayta chiqmasligi uchun */
  async removeSearch(userId: number, id: number) {
    const row = await this.db.searchHistory.findFirst({
      where: { id, userId },
      select: { normalizedQuery: true },
    });
    if (!row) {
      throw new NotFoundException('Qidiruv tarixida bunday yozuv topilmadi');
    }
    await this.db.searchHistory.deleteMany({
      where: { userId, normalizedQuery: row.normalizedQuery },
    });
    return successRes({});
  }

  async clearSearches(userId: number) {
    const { count } = await this.db.searchHistory.deleteMany({
      where: { userId },
    });
    return successRes({ count });
  }

  async clearAll(userId: number) {
    const [views, searches] = await this.db.$transaction([
      this.db.wordView.deleteMany({ where: { userId } }),
      this.db.searchHistory.deleteMany({ where: { userId } }),
    ]);
    return successRes({ views: views.count, searches: searches.count });
  }

  /** Eng yangi SEARCH_HISTORY_CAP tadan eskilarini o'chiradi */
  private async trimSearches(userId: number) {
    const stale = await this.db.searchHistory.findMany({
      where: { userId },
      orderBy: [{ createdAt: 'desc' }, { id: 'desc' }],
      skip: SEARCH_HISTORY_CAP,
      select: { id: true },
    });
    if (stale.length) {
      await this.db.searchHistory.deleteMany({
        where: { id: { in: stale.map((s) => s.id) } },
      });
    }
  }
}
