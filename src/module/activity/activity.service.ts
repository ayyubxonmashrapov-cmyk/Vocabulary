import { BadRequestException, Injectable } from '@nestjs/common';
import { PrismaService } from '../../core/config';
import { dayToDate, tashkentDay } from '../../common/helper/date';
import {
  ACTIVITY_COUNTER,
  ActivityKind,
  applyActivity,
  effectiveStreak,
  StreakState,
} from './activity.logic';

export interface ActivitySummary {
  /** Haqiqiy (uzilgan bo'lsa 0) streak */
  currentStreak: number;
  longestStreak: number;
  /** 'YYYY-MM-DD' yoki null */
  lastActiveDate: string | null;
  /** Bugun (Toshkent) faollik bo'lganmi */
  activeToday: boolean;
  todayXp: number;
  totalXp: number;
  dailyGoalXp: number;
  /** Bugungi kun 'YYYY-MM-DD' */
  today: string;
}

interface StatsRow extends StreakState {
  totalXp: number;
  dailyGoalXp: number;
}

const DEFAULT_DAILY_GOAL_XP = 20;

/**
 * Yagona yozish yo'li: user_activity_days (kunlik hisoblagichlar) va user_stats (streak, totalXp).
 * Global modul — istalgan servisga `constructor(private readonly activity: ActivityService)` bilan inject qilinadi.
 */
@Injectable()
export class ActivityService {
  constructor(private readonly db: PrismaService) {}

  /**
   * Faollikni qayd etadi: bugungi (Toshkent) kun qatoriga xp va `kind` hisoblagichini qo'shadi,
   * streak/longestStreak/totalXp ni yangilaydi. Bir user uchun parallel chaqiruvlar
   * user_stats qatoriga FOR UPDATE qulfi bilan ketma-ketlashtiriladi.
   */
  async record(
    userId: number,
    kind: ActivityKind,
    xp = 0,
    now: Date = new Date(),
  ): Promise<ActivitySummary> {
    if (!Number.isInteger(xp) || xp < 0) {
      throw new BadRequestException(
        `XP manfiy bo'lmagan butun son bo'lishi kerak (${xp})`,
      );
    }
    const counter = ACTIVITY_COUNTER[kind];
    if (!counter) {
      throw new BadRequestException(`Noma'lum faollik turi: ${String(kind)}`);
    }
    const today = tashkentDay(now);
    const date = dayToDate(today);

    return this.db.$transaction(async (tx) => {
      await tx.userStats.createMany({
        data: [{ userId }],
        skipDuplicates: true,
      });
      const [prev] = await tx.$queryRaw<StatsRow[]>`
        SELECT current_streak AS "currentStreak",
               longest_streak AS "longestStreak",
               to_char(last_active_date, 'YYYY-MM-DD') AS "lastActiveDate",
               total_xp AS "totalXp",
               daily_goal_xp AS "dailyGoalXp"
        FROM user_stats WHERE user_id = ${userId} FOR UPDATE`;

      const day = await tx.userActivityDay.upsert({
        where: { userId_date: { userId, date } },
        create: { userId, date, xp, [counter]: 1 },
        update: { xp: { increment: xp }, [counter]: { increment: 1 } },
        select: { xp: true },
      });

      const next = applyActivity(
        {
          currentStreak: Number(prev?.currentStreak ?? 0),
          longestStreak: Number(prev?.longestStreak ?? 0),
          lastActiveDate: prev?.lastActiveDate ?? null,
        },
        today,
      );
      const stats = await tx.userStats.update({
        where: { userId },
        data: {
          currentStreak: next.currentStreak,
          longestStreak: next.longestStreak,
          lastActiveDate: next.lastActiveDate
            ? dayToDate(next.lastActiveDate)
            : null,
          totalXp: { increment: xp },
        },
        select: { totalXp: true, dailyGoalXp: true },
      });

      return {
        currentStreak: next.currentStreak,
        longestStreak: next.longestStreak,
        lastActiveDate: next.lastActiveDate,
        activeToday: true,
        todayXp: day.xp,
        totalXp: stats.totalXp,
        dailyGoalXp: stats.dailyGoalXp,
        today,
      };
    });
  }

  /** Streak/XP xulosasi (yozmaydi). Faollik bo'lmagan user uchun nollar. */
  async getSummary(
    userId: number,
    now: Date = new Date(),
  ): Promise<ActivitySummary> {
    const today = tashkentDay(now);
    const [stats, day] = await Promise.all([
      this.db.userStats.findUnique({ where: { userId } }),
      this.db.userActivityDay.findUnique({
        where: { userId_date: { userId, date: dayToDate(today) } },
        select: { xp: true },
      }),
    ]);
    const lastActiveDate = stats?.lastActiveDate
      ? stats.lastActiveDate.toISOString().slice(0, 10)
      : null;
    const state: StreakState = {
      currentStreak: stats?.currentStreak ?? 0,
      longestStreak: stats?.longestStreak ?? 0,
      lastActiveDate,
    };
    return {
      currentStreak: effectiveStreak(state, today),
      longestStreak: state.longestStreak,
      lastActiveDate,
      activeToday: lastActiveDate === today,
      todayXp: day?.xp ?? 0,
      totalXp: stats?.totalXp ?? 0,
      dailyGoalXp: stats?.dailyGoalXp ?? DEFAULT_DAILY_GOAL_XP,
      today,
    };
  }
}
