import {
  addDays,
  startOfTashkentDay,
  tashkentDay,
} from '../../common/helper/date';

/**
 * SM-2 (SuperMemo 2) — sof funksiya, DB ga bog'liq emas.
 *
 * Baho → q: again = 1, hard = 3, good = 4, easy = 5.
 * - q < 3 (again): repetitions = 0, lapses + 1, interval = 0, dueAt = now + 10 daqiqa
 * - aks holda: interval = 1 (rep 0), 6 (rep 1), keyin round(interval × EF'); repetitions + 1;
 *   dueAt = Toshkent bo'yicha (bugun + interval) kunining boshlanishi
 * - EF' = max(1.3, EF + 0.1 − (5−q)(0.08 + (5−q)·0.02)) — har bir bahoda yangilanadi.
 *   Interval yangilangan EF' bilan hisoblanadi, shuning uchun hard/good/easy oralig'i farqlanadi.
 */
export type Sm2Grade = 'again' | 'hard' | 'good' | 'easy';

export const SM2_GRADES: readonly Sm2Grade[] = [
  'again',
  'hard',
  'good',
  'easy',
] as const;

export const GRADE_QUALITY: Record<Sm2Grade, number> = {
  again: 1,
  hard: 3,
  good: 4,
  easy: 5,
};

export const MIN_EASE_FACTOR = 1.3;
export const DEFAULT_EASE_FACTOR = 2.5;
/** "again" dan keyingi qayta ko'rsatish (learning step) */
export const RELEARN_DELAY_MS = 10 * 60 * 1000;
/** Shu intervaldan (kun) boshlab karta "mature" hisoblanadi */
export const MATURE_INTERVAL_DAYS = 21;

export interface Sm2State {
  easeFactor: number;
  intervalDays: number;
  repetitions: number;
  lapses: number;
}

export interface Sm2Result extends Sm2State {
  dueAt: Date;
}

/** EF ni 2 kasr xonagacha yaxlitlaydi (float shovqini DB ga tushmasin) */
const roundEf = (ef: number) => Math.round(ef * 100) / 100;

export function nextEaseFactor(easeFactor: number, grade: Sm2Grade): number {
  const q = GRADE_QUALITY[grade];
  const d = 5 - q;
  return Math.max(
    MIN_EASE_FACTOR,
    roundEf(easeFactor + 0.1 - d * (0.08 + d * 0.02)),
  );
}

export function sm2(
  card: Sm2State,
  grade: Sm2Grade,
  now: Date = new Date(),
): Sm2Result {
  const q = GRADE_QUALITY[grade];
  if (q === undefined) {
    throw new Error(`Noma'lum baho: ${String(grade)}`);
  }
  const easeFactor = nextEaseFactor(
    Number.isFinite(card.easeFactor) ? card.easeFactor : DEFAULT_EASE_FACTOR,
    grade,
  );

  if (q < 3) {
    return {
      easeFactor,
      intervalDays: 0,
      repetitions: 0,
      lapses: card.lapses + 1,
      dueAt: new Date(now.getTime() + RELEARN_DELAY_MS),
    };
  }

  let intervalDays: number;
  if (card.repetitions <= 0) intervalDays = 1;
  else if (card.repetitions === 1) intervalDays = 6;
  else intervalDays = Math.max(1, Math.round(card.intervalDays * easeFactor));

  return {
    easeFactor,
    intervalDays,
    repetitions: card.repetitions + 1,
    lapses: card.lapses,
    dueAt: startOfTashkentDay(addDays(tashkentDay(now), intervalDays)),
  };
}

export type CardState = 'new' | 'learning' | 'mature';

/** new: hali baholanmagan; learning: interval < 21 kun; mature: interval ≥ 21 kun */
export function cardState(card: {
  lastReviewedAt: Date | null;
  intervalDays: number;
}): CardState {
  if (card.lastReviewedAt === null) return 'new';
  return card.intervalDays >= MATURE_INTERVAL_DAYS ? 'mature' : 'learning';
}

/** Har bir baho uchun keyingi interval/dueAt (UI dagi "1 kun / 6 kun" ko'rinishi) */
export function sm2Preview(
  card: Sm2State,
  now: Date = new Date(),
): Record<Sm2Grade, { intervalDays: number; dueAt: Date }> {
  const out = {} as Record<Sm2Grade, { intervalDays: number; dueAt: Date }>;
  for (const g of SM2_GRADES) {
    const r = sm2(card, g, now);
    out[g] = { intervalDays: r.intervalDays, dueAt: r.dueAt };
  }
  return out;
}
