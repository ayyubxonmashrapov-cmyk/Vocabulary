import { BadRequestException } from '@nestjs/common';
import { applyActivity, effectiveStreak } from './activity.logic';
import { ActivityService } from './activity.service';
import type { PrismaService } from '../../core/config';

describe('activity logic', () => {
  const today = '2026-12-09';

  it('starts a streak on the first activity', () => {
    expect(
      applyActivity(
        { currentStreak: 0, longestStreak: 0, lastActiveDate: null },
        today,
      ),
    ).toEqual({ currentStreak: 1, longestStreak: 1, lastActiveDate: today });
  });

  it('extends the streak when yesterday was active', () => {
    expect(
      applyActivity(
        { currentStreak: 4, longestStreak: 4, lastActiveDate: '2026-12-08' },
        today,
      ),
    ).toEqual({ currentStreak: 5, longestStreak: 5, lastActiveDate: today });
  });

  it('keeps the streak for a second activity on the same day', () => {
    expect(
      applyActivity(
        { currentStreak: 5, longestStreak: 9, lastActiveDate: today },
        today,
      ),
    ).toEqual({ currentStreak: 5, longestStreak: 9, lastActiveDate: today });
  });

  it('resets after a gap but keeps the longest streak', () => {
    expect(
      applyActivity(
        { currentStreak: 7, longestStreak: 7, lastActiveDate: '2026-12-06' },
        today,
      ),
    ).toEqual({ currentStreak: 1, longestStreak: 7, lastActiveDate: today });
  });

  it('crosses month/year boundaries', () => {
    expect(
      applyActivity(
        { currentStreak: 2, longestStreak: 2, lastActiveDate: '2026-12-31' },
        '2027-01-01',
      ).currentStreak,
    ).toBe(3);
  });

  it('reports 0 for a broken streak at read time', () => {
    const state = { currentStreak: 3, longestStreak: 3 };
    expect(effectiveStreak({ ...state, lastActiveDate: today }, today)).toBe(3);
    expect(
      effectiveStreak({ ...state, lastActiveDate: '2026-12-08' }, today),
    ).toBe(3);
    expect(
      effectiveStreak({ ...state, lastActiveDate: '2026-12-07' }, today),
    ).toBe(0);
    expect(effectiveStreak({ ...state, lastActiveDate: null }, today)).toBe(0);
  });
});

describe('ActivityService.record', () => {
  // 2026-12-09 20:00 UTC = 2026-12-10 01:00 Asia/Tashkent
  const now = new Date('2026-12-09T20:00:00.000Z');

  function setup(prevRow: Record<string, unknown> | undefined) {
    const tx = {
      userStats: {
        createMany: jest.fn().mockResolvedValue({ count: 1 }),
        update: jest.fn().mockResolvedValue({ totalXp: 12, dailyGoalXp: 20 }),
      },
      userActivityDay: {
        upsert: jest.fn().mockResolvedValue({ xp: 2 }),
      },
      $queryRaw: jest.fn().mockResolvedValue(prevRow ? [prevRow] : []),
    };
    const db = {
      $transaction: jest.fn((fn: (t: typeof tx) => unknown) => fn(tx)),
    };
    const service = new ActivityService(db as unknown as PrismaService);
    return { tx, db, service };
  }

  it('upserts the Tashkent day row and extends the streak', async () => {
    const { tx, service } = setup({
      currentStreak: 2,
      longestStreak: 5,
      lastActiveDate: '2026-12-09',
      totalXp: 10,
      dailyGoalXp: 20,
    });

    const res = await service.record(7, 'review', 2, now);

    const date = new Date('2026-12-10T00:00:00.000Z');
    expect(tx.userStats.createMany).toHaveBeenCalledWith({
      data: [{ userId: 7 }],
      skipDuplicates: true,
    });
    expect(tx.userActivityDay.upsert).toHaveBeenCalledWith({
      where: { userId_date: { userId: 7, date } },
      create: { userId: 7, date, xp: 2, reviews: 1 },
      update: { xp: { increment: 2 }, reviews: { increment: 1 } },
      select: { xp: true },
    });
    expect(tx.userStats.update).toHaveBeenCalledWith({
      where: { userId: 7 },
      data: {
        currentStreak: 3,
        longestStreak: 5,
        lastActiveDate: date,
        totalXp: { increment: 2 },
      },
      select: { totalXp: true, dailyGoalXp: true },
    });
    expect(res).toEqual({
      currentStreak: 3,
      longestStreak: 5,
      lastActiveDate: '2026-12-10',
      activeToday: true,
      todayXp: 2,
      totalXp: 12,
      dailyGoalXp: 20,
      today: '2026-12-10',
    });
  });

  it('maps each kind to its counter column', async () => {
    const { tx, service } = setup(undefined);
    await service.record(1, 'word_saved', 1, now);
    await service.record(1, 'card_added', 0, now);
    await service.record(1, 'quiz', 9, now);
    const creates = tx.userActivityDay.upsert.mock.calls.map(
      (c: [{ create: Record<string, unknown> }]) => c[0].create,
    );
    expect(creates[0]).toMatchObject({ savedWords: 1, xp: 1 });
    expect(creates[1]).toMatchObject({ newCards: 1, xp: 0 });
    expect(creates[2]).toMatchObject({ quizzes: 1, xp: 9 });
  });

  it('rejects negative or fractional xp', async () => {
    const { service, db } = setup(undefined);
    await expect(service.record(1, 'review', -1, now)).rejects.toBeInstanceOf(
      BadRequestException,
    );
    await expect(service.record(1, 'review', 1.5, now)).rejects.toBeInstanceOf(
      BadRequestException,
    );
    expect(db.$transaction).not.toHaveBeenCalled();
  });
});
