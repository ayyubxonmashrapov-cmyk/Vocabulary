import { addDays } from '../../common/helper/date';

/** Faollik turi → user_activity_days dagi hisoblagich ustuni */
export type ActivityKind = 'review' | 'quiz' | 'card_added' | 'word_saved';

export const ACTIVITY_COUNTER = {
  review: 'reviews',
  quiz: 'quizzes',
  card_added: 'newCards',
  word_saved: 'savedWords',
} as const satisfies Record<ActivityKind, string>;

/** Yagona XP qoidalari — agentlar raqamlarni o'zlari o'ylab topmaydi. */
export const XP_RULES = {
  /** Har bir flashcard baholash (grade'dan qat'i nazar) */
  REVIEW: 2,
  /** Quizdagi har bir to'g'ri javob */
  QUIZ_CORRECT_ANSWER: 1,
  /** Quiz yakunlangani uchun bonus */
  QUIZ_COMPLETED: 5,
  /** So'zni "Saqlanganlar"/ro'yxatga qo'shish */
  WORD_SAVED: 1,
  /** Kartani SRS ga qo'shish */
  CARD_ADDED: 0,
} as const;

export interface StreakState {
  currentStreak: number;
  longestStreak: number;
  /** 'YYYY-MM-DD' (Toshkent) yoki null */
  lastActiveDate: string | null;
}

/**
 * `today` kuni faollik qayd etilgandan keyingi streak holati (sof funksiya).
 * - bugun allaqachon faol → o'zgarmaydi
 * - kecha faol bo'lgan → +1
 * - aks holda (uzilish yoki birinchi marta) → 1
 */
export function applyActivity(prev: StreakState, today: string): StreakState {
  const last = prev.lastActiveDate;
  if (last !== null && last >= today) {
    // bugun (yoki soat farqi tufayli "kelajak") — streak o'zgarmaydi
    return {
      ...prev,
      currentStreak: Math.max(prev.currentStreak, 1),
      longestStreak: Math.max(prev.longestStreak, prev.currentStreak, 1),
    };
  }
  const currentStreak =
    last !== null && last === addDays(today, -1) ? prev.currentStreak + 1 : 1;
  return {
    currentStreak,
    longestStreak: Math.max(prev.longestStreak, currentStreak),
    lastActiveDate: today,
  };
}

/**
 * O'qish paytidagi haqiqiy streak: oxirgi faol kun bugun yoki kecha bo'lsa saqlangan qiymat,
 * aks holda 0 (streak uzilgan, lekin DB dagi qiymat keyingi record() gacha yangilanmaydi).
 */
export function effectiveStreak(state: StreakState, today: string): number {
  const last = state.lastActiveDate;
  if (last === null) return 0;
  return last === today || last === addDays(today, -1)
    ? state.currentStreak
    : 0;
}
