import { normalizeText } from '../../common/helper/normalize';

/** Savol turi (`mixed` rejimida har bir savol uchun tasodifiy tanlanadi) */
export type QuestionType = 'word_to_meaning' | 'meaning_to_word' | 'typing';
export const QUESTION_TYPES: readonly QuestionType[] = [
  'word_to_meaning',
  'meaning_to_word',
  'typing',
];
export const OPTIONS_PER_QUESTION = 4;

/** Savol va distraktorlar uchun ma'no + so'z (DB dan yig'iladi) */
export interface QuizItem {
  meaningId: number;
  wordId: number;
  word: string;
  /** To'liq ma'no matni */
  meaning: string;
  /** Variant sifatida ko'rsatiladigan qisqa matn (shortValue || value) */
  meaningShort: string;
  dictionaryId: number;
  partOfSpeechId: number;
  partOfSpeech: string;
  cefrLevel: string | null;
}

export interface QuizHint {
  partOfSpeech?: string;
  cefrLevel?: string;
}

/** Klientga yuboriladigan savol — javob, meaningId, wordId YO'Q */
export interface QuizQuestion {
  index: number;
  type: QuestionType;
  prompt: string;
  hint?: QuizHint;
  options?: { id: number; text: string }[];
}

/** QuizAttempt.questions (JSON) da saqlanadigan javob kaliti */
export interface QuizKeyQuestion {
  index: number;
  type: QuestionType;
  prompt: string;
  hint?: QuizHint;
  options?: string[];
  correctOptionId?: number;
  meaningId: number;
  wordId: number;
  word: string;
  meaning: string;
}

/** QuizAttempt.answers (JSON) elementi */
export interface StoredAnswer {
  index: number;
  meaningId: number;
  optionId: number | null;
  given: string | null;
  correct: boolean;
}

export type Rand = () => number;

/** Fisher–Yates (yangi massiv qaytaradi) */
export function shuffle<T>(items: readonly T[], rand: Rand = Math.random): T[] {
  const a = [...items];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Variant matni: word_to_meaning → ma'no, meaning_to_word → so'z */
const optionText = (item: QuizItem, type: QuestionType) =>
  type === 'word_to_meaning' ? item.meaningShort : item.word;

/**
 * `answer` uchun `n` ta distraktor: boshqa so'z, normalizatsiyalangan matni javobdan va bir-biridan farqli,
 * avval shu so'z turkumidagilar (pool tartibi — tasodifiy — saqlanadi).
 */
export function pickDistractors(
  answer: QuizItem,
  pool: readonly QuizItem[],
  type: Exclude<QuestionType, 'typing'>,
  n = OPTIONS_PER_QUESTION - 1,
): QuizItem[] {
  const seen = new Set([normalizeText(optionText(answer, type))]);
  const samePos: QuizItem[] = [];
  const otherPos: QuizItem[] = [];
  for (const c of pool) {
    if (c.wordId === answer.wordId || c.dictionaryId !== answer.dictionaryId) {
      continue;
    }
    const key = normalizeText(optionText(c, type));
    if (!key || seen.has(key)) continue;
    seen.add(key);
    (c.partOfSpeechId === answer.partOfSpeechId ? samePos : otherPos).push(c);
  }
  return [...samePos, ...otherPos].slice(0, n);
}

/**
 * Bitta savol (kalit bilan). MCQ uchun 3 ta distraktor topilmasa savol `typing` ga aylanadi,
 * shunda har doim 4 ta variant (id 0..3) bo'ladi.
 */
export function buildQuestion(
  index: number,
  item: QuizItem,
  requested: QuestionType,
  pool: readonly QuizItem[],
  rand: Rand = Math.random,
): QuizKeyQuestion {
  const base = {
    index,
    meaningId: item.meaningId,
    wordId: item.wordId,
    word: item.word,
    meaning: item.meaning,
  };
  const hint: QuizHint = { partOfSpeech: item.partOfSpeech };
  if (item.cefrLevel) hint.cefrLevel = item.cefrLevel;

  if (requested !== 'typing') {
    const distractors = pickDistractors(item, shuffle(pool, rand), requested);
    if (distractors.length === OPTIONS_PER_QUESTION - 1) {
      const options = shuffle([item, ...distractors], rand);
      return {
        ...base,
        type: requested,
        prompt: requested === 'word_to_meaning' ? item.word : item.meaning,
        hint,
        options: options.map((o) => optionText(o, requested)),
        correctOptionId: options.indexOf(item),
      };
    }
  }
  return { ...base, type: 'typing', prompt: item.meaning, hint };
}

/** Kalitdan klientga ketadigan ko'rinish (javobsiz) */
export function toPublicQuestion(q: QuizKeyQuestion): QuizQuestion {
  const out: QuizQuestion = { index: q.index, type: q.type, prompt: q.prompt };
  if (q.hint) out.hint = q.hint;
  if (q.options) out.options = q.options.map((text, id) => ({ id, text }));
  return out;
}

/** Server tomonda baholash. Typing: `normalizeText` (apostrof, registr, bo'shliqlarga befarq). */
export function gradeAnswer(
  q: QuizKeyQuestion,
  answer: { optionId?: number | null; text?: string | null } | undefined,
): StoredAnswer {
  const out: StoredAnswer = {
    index: q.index,
    meaningId: q.meaningId,
    optionId: null,
    given: null,
    correct: false,
  };
  if (!answer) return out;
  if (q.type === 'typing') {
    const text = answer.text?.trim();
    if (text) {
      out.given = text;
      out.correct = normalizeText(text) === normalizeText(q.word);
    }
    return out;
  }
  const id = answer.optionId;
  if (
    typeof id === 'number' &&
    Number.isInteger(id) &&
    q.options &&
    id >= 0 &&
    id < q.options.length
  ) {
    out.optionId = id;
    out.given = q.options[id];
    out.correct = id === q.correctOptionId;
  }
  return out;
}

/** `mixed` → har bir savolga tasodifiy tur, aks holda rejimning o'zi */
export function questionTypeFor(
  mode: QuestionType | 'mixed',
  rand: Rand = Math.random,
): QuestionType {
  if (mode !== 'mixed') return mode;
  return QUESTION_TYPES[Math.floor(rand() * QUESTION_TYPES.length)];
}

/** So'zlarni iloji boricha takrorlamasdan `count` ta element tanlaydi (tasodifiy tartibda) */
export function pickItems<T extends { wordId: number }>(
  items: readonly T[],
  count: number,
  rand: Rand = Math.random,
): T[] {
  const seen = new Set<number>();
  const unique: T[] = [];
  const rest: T[] = [];
  for (const it of shuffle(items, rand)) {
    (seen.has(it.wordId) ? rest : unique).push(it);
    seen.add(it.wordId);
  }
  return [...unique, ...rest].slice(0, count);
}
