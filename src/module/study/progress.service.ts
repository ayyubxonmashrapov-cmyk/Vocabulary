import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../core/config';
import { successRes } from '../../common/helper/success-response';
import { addDays, dateToDay, dayToDate } from '../../common/helper/date';
import { ActivityService } from '../activity/activity.service';
import { StudyService } from './study.service';

/** Issiqlik xaritasi (heatmap) necha kunni qamraydi */
export const HEATMAP_DAYS = 90;

/** Agent S (Study): progress sahifasi — streak, XP, heatmap, kartalar, quiz statistikasi. */
@Injectable()
export class ProgressService {
  constructor(
    private readonly db: PrismaService,
    private readonly activity: ActivityService,
    private readonly study: StudyService,
  ) {}

  async progress(userId: number) {
    const now = new Date();
    const streak = await this.activity.getSummary(userId, now);
    const from = dayToDate(addDays(streak.today, -(HEATMAP_DAYS - 1)));

    const [days, cards, saved, quiz] = await Promise.all([
      this.db.userActivityDay.findMany({
        where: { userId, date: { gte: from, lte: dayToDate(streak.today) } },
        select: { date: true, xp: true, reviews: true, quizzes: true },
        orderBy: { date: 'asc' },
      }),
      this.study.getCardsSummary(userId, now),
      this.db.$queryRaw<{ n: number }[]>`
        SELECT count(DISTINCT i.meaning_id)::int AS n
        FROM word_list_items i JOIN word_lists l ON l.id = i.list_id
        WHERE l.user_id = ${userId}`,
      this.db.$queryRaw<{ attempts: number; avgScore: number | null }[]>`
        SELECT count(*)::int AS attempts,
               avg(correct::float8 / NULLIF(total, 0))::float8 AS "avgScore"
        FROM quiz_attempts
        WHERE user_id = ${userId} AND completed_at IS NOT NULL`,
    ]);

    return successRes({
      streak,
      heatmap: days.map((d) => ({
        date: dateToDay(d.date),
        xp: d.xp,
        reviews: d.reviews,
        quizzes: d.quizzes,
      })),
      cards,
      savedCount: saved[0]?.n ?? 0,
      quiz: {
        attempts: quiz[0]?.attempts ?? 0,
        avgScore: Math.round((quiz[0]?.avgScore ?? 0) * 1000) / 1000,
      },
    });
  }

  /** Kunlik XP maqsadi (user_stats.daily_goal_xp) — Agent S ga ruxsat berilgan yagona user_stats yozuvi */
  async updateGoal(userId: number, dailyGoalXp: number) {
    await this.db.userStats.upsert({
      where: { userId },
      create: { userId, dailyGoalXp },
      update: { dailyGoalXp },
    });
    return successRes(await this.activity.getSummary(userId));
  }
}
