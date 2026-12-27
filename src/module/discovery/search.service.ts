import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../core/config';
import { Prisma } from '../../../generated/prisma/client';
import { successRes } from '../../common/helper/success-response';
import { getPagination, paginatedRes } from '../../common/helper/pagination';
import {
  APOSTROPHE_VARIANTS,
  normalizeText,
} from '../../common/helper/normalize';
import {
  escapeLike,
  orderByIds,
  toWordBrief,
  WORD_BRIEF_SELECT,
} from './word-brief';
import {
  DidYouMeanQueryDto,
  SearchMeaningsQueryDto,
  SuggestQueryDto,
} from './dto/search.dto';

/** Fuzzy (pg_trgm) qidiruv shu uzunlikdan boshlab ishlaydi — qisqa so'rovlarda shovqin ko'p */
export const FUZZY_MIN_LENGTH = 3;

export type SuggestMatch = 'prefix' | 'fuzzy' | 'meaning';

/** SQL ichida normalizeText ga yaqin ifoda (normalizedValue saqlanmagan ustunlar uchun, masalan short_value) */
const sqlNormalize = (column: Prisma.Sql) =>
  Prisma.sql`regexp_replace(lower(btrim(${column})), ${APOSTROPHE_VARIANTS.source}, '''', 'g')`;

const MEANING_SHORT_N = sqlNormalize(Prisma.raw('m.short_value'));
const MEANING_VALUE_N = Prisma.sql`coalesce(m.normalized_value, ${sqlNormalize(Prisma.raw('m.value'))})`;

/**
 * dictionaryId berilsa — faqat shu lug'at (faol bo'lmasa ham), aks holda faqat faol lug'atlar.
 * `guest` (tizimga kirmagan) uchun har doim faqat faol lug'atlar.
 */
const dictionaryFilter = (dictionaryId: number | undefined, guest: boolean) =>
  dictionaryId
    ? Prisma.sql`w.dictionary_id = ${dictionaryId} ${guest ? Prisma.sql`AND d.is_active` : Prisma.empty}`
    : Prisma.sql`d.is_active`;

const excludeIds = (ids: number[]) =>
  ids.length ? Prisma.sql`AND w.id NOT IN (${Prisma.join(ids)})` : Prisma.empty;

/** Agent D (Discovery): autocomplete, "balki shuni nazarda tutgandirsiz", ma'nolar ichida qidiruv. */
@Injectable()
export class SearchService {
  constructor(private readonly db: PrismaService) {}

  /**
   * GET /search/suggest:
   * 1) normalizedValue prefiksi (qisqasi va alifbo bo'yicha birinchi),
   * 2) joy qolsa — ma'noning qisqa qiymati (shortValue) prefiksi (o'zbekcha → inglizcha),
   * 3) joy qolsa — pg_trgm o'xshashligi (≥ 3 belgi; xato yozilgan so'zlar uchun).
   */
  async suggest({ q, dictionaryId, limit }: SuggestQueryDto, guest = false) {
    const nq = normalizeText(q);
    if (!nq) return successRes({ items: [] });
    const dict = dictionaryFilter(dictionaryId, guest);
    const prefix = `${escapeLike(nq)}%`;
    const hits: { id: number; match: SuggestMatch }[] = [];

    const prefixRows = await this.db.$queryRaw<{ id: number }[]>`
      SELECT w.id
      FROM words w
      JOIN dictionaries d ON d.id = w.dictionary_id
      WHERE ${dict} AND w.normalized_value LIKE ${prefix}
      ORDER BY char_length(w.normalized_value), w.normalized_value, w.id
      LIMIT ${limit}
    `;
    hits.push(
      ...prefixRows.map((r) => ({ id: r.id, match: 'prefix' as const })),
    );

    if (hits.length < limit) {
      const meaningRows = await this.db.$queryRaw<{ id: number }[]>`
        SELECT w.id
        FROM words w
        JOIN dictionaries d ON d.id = w.dictionary_id
        JOIN meanings m ON m.word_id = w.id
        WHERE ${dict} AND ${MEANING_SHORT_N} LIKE ${prefix}
          ${excludeIds(hits.map((h) => h.id))}
        GROUP BY w.id, w.normalized_value
        ORDER BY min(char_length(${MEANING_SHORT_N})), w.normalized_value, w.id
        LIMIT ${limit - hits.length}
      `;
      hits.push(
        ...meaningRows.map((r) => ({ id: r.id, match: 'meaning' as const })),
      );
    }

    if (hits.length < limit && nq.length >= FUZZY_MIN_LENGTH) {
      const fuzzyRows = await this.db.$queryRaw<{ id: number }[]>`
        SELECT w.id
        FROM words w
        JOIN dictionaries d ON d.id = w.dictionary_id
        WHERE ${dict} AND w.normalized_value % ${nq}
          ${excludeIds(hits.map((h) => h.id))}
        ORDER BY similarity(w.normalized_value, ${nq}) DESC,
          char_length(w.normalized_value), w.id
        LIMIT ${limit - hits.length}
      `;
      hits.push(
        ...fuzzyRows.map((r) => ({ id: r.id, match: 'fuzzy' as const })),
      );
    }

    const words = await this.loadBriefs(hits.map((h) => h.id));
    const matchById = new Map(hits.map((h) => [h.id, h.match]));
    return successRes({
      items: words.map((w) => ({ ...w, match: matchById.get(w.id)! })),
    });
  }

  /** GET /search/did-you-mean: pg_trgm o'xshash so'zlar (aynan mos keladigan so'z chiqarilmaydi) */
  async didYouMean(
    { q, dictionaryId, limit }: DidYouMeanQueryDto,
    guest = false,
  ) {
    const nq = normalizeText(q);
    if (nq.length < 2) return successRes({ items: [] });
    const rows = await this.db.$queryRaw<
      { id: number; normalized_value: string; score: number }[]
    >`
      SELECT w.id, w.normalized_value, similarity(w.normalized_value, ${nq})::float8 AS score
      FROM words w
      JOIN dictionaries d ON d.id = w.dictionary_id
      WHERE ${dictionaryFilter(dictionaryId, guest)}
        AND w.normalized_value % ${nq}
        AND w.normalized_value <> ${nq}
      ORDER BY score DESC, char_length(w.normalized_value), w.id
      LIMIT ${limit * 3}
    `;
    // Bir xil yozilgan so'zlar (turli lug'at/turkum) bitta taklif
    const seen = new Set<string>();
    const picked = rows.filter((r) => {
      if (seen.has(r.normalized_value)) return false;
      seen.add(r.normalized_value);
      return true;
    });
    const top = picked.slice(0, limit);
    const scoreById = new Map(top.map((r) => [r.id, Number(r.score)]));
    const words = await this.loadBriefs(top.map((r) => r.id));
    return successRes({
      items: words.map((w) => ({
        ...w,
        score: Math.round((scoreById.get(w.id) ?? 0) * 1000) / 1000,
      })),
    });
  }

  /**
   * GET /search/meanings — teskari qidiruv (masalan "kitob" → book).
   * Ma'no matni (normalizedValue) yoki qisqa qiymati (shortValue) ichida qidiradi.
   * Tartib: aynan mos → boshlanishi mos → ichida; keyin so'z uzunligi va alifbo.
   */
  async meanings(query: SearchMeaningsQueryDto, guest = false) {
    const nq = normalizeText(query.q);
    if (!nq) return paginatedRes([], 0, query);
    const contains = `%${escapeLike(nq)}%`;
    const prefix = `${escapeLike(nq)}%`;
    const where = Prisma.sql`
      ${dictionaryFilter(query.dictionaryId, guest)}
      ${query.partOfSpeechId ? Prisma.sql`AND w.part_of_speech_id = ${query.partOfSpeechId}` : Prisma.empty}
      ${query.cefr?.length ? Prisma.sql`AND m.cefr_level::text IN (${Prisma.join(query.cefr)})` : Prisma.empty}
      AND (${MEANING_VALUE_N} LIKE ${contains} OR ${MEANING_SHORT_N} LIKE ${contains})
    `;
    const { skip, take } = getPagination(query);

    const [countRows, idRows] = await Promise.all([
      this.db.$queryRaw<{ total: number }[]>`
        SELECT count(*)::int AS total
        FROM meanings m
        JOIN words w ON w.id = m.word_id
        JOIN dictionaries d ON d.id = w.dictionary_id
        WHERE ${where}
      `,
      this.db.$queryRaw<{ id: number }[]>`
        SELECT m.id
        FROM meanings m
        JOIN words w ON w.id = m.word_id
        JOIN dictionaries d ON d.id = w.dictionary_id
        WHERE ${where}
        ORDER BY
          CASE
            WHEN ${MEANING_SHORT_N} = ${nq} OR ${MEANING_VALUE_N} = ${nq} THEN 0
            WHEN ${MEANING_SHORT_N} LIKE ${prefix} OR ${MEANING_VALUE_N} LIKE ${prefix} THEN 1
            ELSE 2
          END,
          char_length(w.normalized_value), w.normalized_value, m.position, m.id
        LIMIT ${take} OFFSET ${skip}
      `,
    ]);
    const ids = idRows.map((r) => r.id);
    const rows = ids.length
      ? await this.db.meaning.findMany({
          where: { id: { in: ids } },
          select: {
            id: true,
            shortValue: true,
            value: true,
            cefrLevel: true,
            word: {
              select: {
                id: true,
                value: true,
                dictionaryId: true,
                partOfSpeech: { select: { id: true, title: true } },
              },
            },
          },
        })
      : [];
    const items = orderByIds(rows, ids).map(({ word, ...meaning }) => ({
      meaning,
      word,
    }));
    return paginatedRes(items, countRows[0]?.total ?? 0, query);
  }

  private async loadBriefs(ids: number[]) {
    if (!ids.length) return [];
    const rows = await this.db.word.findMany({
      where: { id: { in: ids } },
      select: WORD_BRIEF_SELECT,
    });
    return orderByIds(rows, ids).map(toWordBrief);
  }
}
