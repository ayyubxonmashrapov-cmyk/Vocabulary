/**
 * Kalendar kuni Asia/Tashkent (UTC+5, DST yo'q) bo'yicha hisoblanadi.
 * Streak, kunlik XP, "word of the day" va SM-2 dueAt kun chegaralari FAQAT shu helperlardan olinadi.
 */
export const APP_TIME_ZONE = 'Asia/Tashkent';

const dayFormatter = new Intl.DateTimeFormat('en-CA', {
  timeZone: APP_TIME_ZONE,
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
});

const DAY_RE = /^\d{4}-\d{2}-\d{2}$/;
const DAY_MS = 24 * 60 * 60 * 1000;

/** `now` lahzasidagi Toshkent kalendar kuni: `'YYYY-MM-DD'` */
export function tashkentDay(now: Date = new Date()): string {
  return dayFormatter.format(now);
}

export function isDayString(value: string): boolean {
  if (!DAY_RE.test(value)) return false;
  const d = new Date(`${value}T00:00:00.000Z`);
  return !Number.isNaN(d.getTime()) && d.toISOString().startsWith(value);
}

/** `'YYYY-MM-DD'` → Prisma `@db.Date` ustuni uchun Date (UTC yarim tun) */
export function dayToDate(day: string): Date {
  if (!isDayString(day)) {
    throw new Error(`Noto'g'ri sana formati: ${day} (YYYY-MM-DD kutilgan)`);
  }
  return new Date(`${day}T00:00:00.000Z`);
}

/** Prisma `@db.Date` qiymati (UTC yarim tun) → `'YYYY-MM-DD'` */
export function dateToDay(date: Date): string {
  return date.toISOString().slice(0, 10);
}

/** `'YYYY-MM-DD'` ga `n` kun qo'shadi (manfiy ham bo'ladi) */
export function addDays(day: string, n: number): string {
  return dateToDay(new Date(dayToDate(day).getTime() + n * DAY_MS));
}

/** Ikki kun orasidagi farq (b - a), kunlarda */
export function diffDays(a: string, b: string): number {
  return Math.round((dayToDate(b).getTime() - dayToDate(a).getTime()) / DAY_MS);
}

/** Toshkent bo'yicha `day` kunining boshlanish lahzasi (UTC Date). Masalan SM-2: startOfTashkentDay(addDays(today, interval)). */
export function startOfTashkentDay(day: string): Date {
  return new Date(dayToDate(day).getTime() - 5 * 60 * 60 * 1000);
}
