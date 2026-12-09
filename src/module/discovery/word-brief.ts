import { Prisma } from '../../../generated/prisma/client';

/** Birinchi ma'no: eng kichik position, keyin eng kichik id (GET /words bilan bir xil) */
const FIRST_MEANING_ORDER: Prisma.MeaningOrderByWithRelationInput[] = [
  { position: 'asc' },
  { id: 'asc' },
];

const MEANING_BRIEF_SELECT = {
  id: true,
  shortValue: true,
  value: true,
  cefrLevel: true,
} satisfies Prisma.MeaningSelect;

/** `WordBrief` = { id, value, dictionaryId, partOfSpeech: PosBrief, firstMeaning: MeaningBrief | null } */
export const WORD_BRIEF_SELECT = {
  id: true,
  value: true,
  dictionaryId: true,
  partOfSpeech: { select: { id: true, title: true } },
  meanings: {
    orderBy: FIRST_MEANING_ORDER,
    take: 1,
    select: MEANING_BRIEF_SELECT,
  },
} satisfies Prisma.WordSelect;

type WordBriefRow = Prisma.WordGetPayload<{ select: typeof WORD_BRIEF_SELECT }>;

export function toWordBrief({ meanings, ...word }: WordBriefRow) {
  return { ...word, firstMeaning: meanings[0] ?? null };
}

export type WordBrief = ReturnType<typeof toWordBrief>;

/** Kun so'zi uchun kengaytirilgan tanlov (lug'at, ≤2 talaffuz, birinchi ma'noning birinchi misoli) */
export const WOTD_WORD_SELECT = {
  id: true,
  value: true,
  dictionaryId: true,
  partOfSpeech: { select: { id: true, title: true } },
  dictionary: {
    select: {
      id: true,
      title: true,
      sourceLanguage: { select: { shortCode: true } },
    },
  },
  pronunciations: {
    orderBy: [{ category: { position: 'asc' } }, { id: 'asc' }],
    take: 2,
    select: { value: true, audio: true, category: { select: { title: true } } },
  },
  meanings: {
    orderBy: FIRST_MEANING_ORDER,
    take: 1,
    select: {
      ...MEANING_BRIEF_SELECT,
      examples: {
        orderBy: { id: 'asc' },
        take: 1,
        select: { value: true, usage: true },
      },
    },
  },
} satisfies Prisma.WordSelect;

type WotdWordRow = Prisma.WordGetPayload<{ select: typeof WOTD_WORD_SELECT }>;

export function toWotdWord({ meanings, dictionary, ...word }: WotdWordRow) {
  const [first] = meanings;
  const firstMeaning = first
    ? {
        id: first.id,
        shortValue: first.shortValue,
        value: first.value,
        cefrLevel: first.cefrLevel,
      }
    : null;
  return {
    ...word,
    dictionary: {
      id: dictionary.id,
      title: dictionary.title,
      sourceLanguageCode: dictionary.sourceLanguage.shortCode,
    },
    firstMeaning,
    example: first?.examples[0] ?? null,
  };
}

export type WotdWord = ReturnType<typeof toWotdWord>;

/** ids tartibida qaytaradi (raw SQL saralash + Prisma include uchun) */
export function orderByIds<T extends { id: number }>(
  rows: T[],
  ids: number[],
): T[] {
  const byId = new Map(rows.map((r) => [r.id, r]));
  return ids.map((id) => byId.get(id)).filter((r): r is T => r !== undefined);
}

/** LIKE/ILIKE pattern uchun `%`, `_` va `\` ni ekranlash (Postgres default escape: `\`) */
export function escapeLike(value: string): string {
  return value.replace(/[\\%_]/g, (c) => `\\${c}`);
}
