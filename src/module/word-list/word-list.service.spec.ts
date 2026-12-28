import { BadRequestException, NotFoundException } from '@nestjs/common';
import type { PrismaService } from '../../core/config';
import type { ActivityService } from '../activity/activity.service';
import { parseIdList } from './dto/saved.dto';
import { DEFAULT_LIST_TITLE, WordListService } from './word-list.service';

describe('parseIdList', () => {
  it('parses comma-separated and repeated values, dropping duplicates', () => {
    expect(parseIdList('1, 2,3,2')).toEqual([1, 2, 3]);
    expect(parseIdList(['4', '5,6'])).toEqual([4, 5, 6]);
  });

  it('marks non-numeric parts as NaN so validation rejects them', () => {
    expect(parseIdList('1,abc')).toEqual([1, NaN]);
    expect(parseIdList('1.5')).toEqual([NaN]);
  });

  it('leaves empty input untouched', () => {
    expect(parseIdList(undefined)).toBeUndefined();
    expect(parseIdList('')).toBe('');
  });
});

describe('WordListService', () => {
  const defaultList = {
    id: 10,
    userId: 1,
    title: DEFAULT_LIST_TITLE,
    isDefault: true,
  };

  function setup(opts: {
    itemExists?: boolean;
    meaning?: object | null;
    rewarded?: boolean;
  }) {
    const db = {
      wordList: {
        findFirst: jest.fn().mockResolvedValue(defaultList),
        create: jest.fn(),
      },
      meaning: {
        findUnique: jest
          .fn()
          .mockResolvedValue(
            opts.meaning === undefined ? { id: 5, wordId: 7 } : opts.meaning,
          ),
      },
      wordListItem: {
        count: jest.fn().mockResolvedValue(opts.itemExists ? 1 : 0),
        create: jest.fn().mockResolvedValue({}),
        deleteMany: jest.fn().mockResolvedValue({ count: 1 }),
      },
      reviewCard: { updateMany: jest.fn().mockResolvedValue({ count: 0 }) },
      wordSaveReward: {
        createMany: jest
          .fn()
          .mockResolvedValue({ count: opts.rewarded ? 0 : 1 }),
      },
    };
    const activity = { record: jest.fn().mockResolvedValue({}) };
    const service = new WordListService(
      db as unknown as PrismaService,
      activity as unknown as ActivityService,
    );
    return { db, activity, service };
  }

  it('toggle saves a new meaning into the default list and records XP', async () => {
    const { db, activity, service } = setup({ itemExists: false });
    const res = await service.toggleSaved(1, { meaningId: 5 });
    expect(res.data).toEqual({ meaningId: 5, saved: true, listId: 10 });
    expect(db.wordListItem.create).toHaveBeenCalledWith({
      data: { listId: 10, meaningId: 5, wordId: 7 },
    });
    expect(activity.record).toHaveBeenCalledWith(1, 'word_saved', 1);
  });

  it('saving again a meaning that was already rewarded gives no XP', async () => {
    const { db, activity, service } = setup({ rewarded: true });
    const res = await service.toggleSaved(1, { meaningId: 5 });
    expect(res.data).toMatchObject({ saved: true });
    expect(db.wordListItem.create).toHaveBeenCalled();
    expect(activity.record).not.toHaveBeenCalled();
  });

  it('saving a meaning brings back its removed card', async () => {
    const { db, service } = setup({});
    await service.toggleSaved(1, { meaningId: 5 });
    expect(db.reviewCard.updateMany).toHaveBeenCalledWith({
      where: { userId: 1, meaningId: 5, removedAt: { not: null } },
      data: { removedAt: null },
    });
  });

  it('toggle removes an already saved meaning without recording XP', async () => {
    const { db, activity, service } = setup({ itemExists: true });
    const res = await service.toggleSaved(1, { meaningId: 5 });
    expect(res.data).toEqual({ meaningId: 5, saved: false, listId: 10 });
    expect(db.wordListItem.deleteMany).toHaveBeenCalled();
    expect(activity.record).not.toHaveBeenCalled();
  });

  it('explicit saved=true is idempotent (no create, no XP)', async () => {
    const { db, activity, service } = setup({ itemExists: true });
    const res = await service.toggleSaved(1, { meaningId: 5, saved: true });
    expect(res.data).toMatchObject({ saved: true });
    expect(db.wordListItem.create).not.toHaveBeenCalled();
    expect(db.wordListItem.deleteMany).not.toHaveBeenCalled();
    expect(activity.record).not.toHaveBeenCalled();
  });

  it('toggle on an unknown meaning is 404', async () => {
    const { service } = setup({ meaning: null });
    await expect(service.toggleSaved(1, { meaningId: 99 })).rejects.toThrow(
      NotFoundException,
    );
  });

  it('refuses to delete the default list', async () => {
    const { service } = setup({});
    await expect(service.remove(1, 10)).rejects.toThrow(BadRequestException);
  });
});
