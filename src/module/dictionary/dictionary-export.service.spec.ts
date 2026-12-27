import { NotFoundException } from '@nestjs/common';
import { createHash } from 'node:crypto';
import { gunzipSync } from 'node:zlib';
import type { PrismaService } from '../../core/config';
import {
  DictionaryExportService,
  EXPORT_TTL_MS,
  type IDictionaryExport,
} from './dictionary-export.service';

jest.mock('../../core/config', () => ({ PrismaService: class {} }));

interface IWordRow {
  id: number;
  value: string;
}

const setup = (words: IWordRow[], active = true) => {
  const findUnique = jest.fn(() =>
    Promise.resolve(active ? { id: 7, title: 'En-Uz' } : null),
  );
  const findMany = jest.fn((args: { where: { id?: { in: number[] } } }) => {
    const ids = args.where.id?.in;
    // `in` so'rovi qatorlarni tartibsiz qaytarishi mumkin
    return Promise.resolve(
      ids ? words.filter((w) => ids.includes(w.id)).reverse() : words,
    );
  });
  const db = {
    dictionary: { findUnique },
    word: { findMany },
    wordRelation: { findMany: jest.fn(() => Promise.resolve([])) },
  };
  const service = new DictionaryExportService(db as unknown as PrismaService);
  return { service, findUnique };
};

const parse = ({ body }: IDictionaryExport) =>
  JSON.parse(gunzipSync(body).toString()) as {
    statusCode: number;
    data: { version: string; dictionary: object; words: IWordRow[] };
  };

const rows = (n: number) =>
  Array.from({ length: n }, (_, i) => ({ id: n - i, value: `w${i}` }));

describe('DictionaryExportService', () => {
  afterEach(() => jest.useRealTimers());

  it.each([0, 1, 1000, 2001])(
    "%i ta so'zni baza tartibida, yaroqli JSON qilib beradi",
    async (n) => {
      const words = rows(n);
      const result = await setup(words).service.get(7);
      const { statusCode, data } = parse(result);
      expect(statusCode).toBe(200);
      expect(data.dictionary).toEqual({ id: 7, title: 'En-Uz' });
      expect(data.words.map((w) => w.id)).toEqual(words.map((w) => w.id));
      expect(data.version).toBe(result.version);
      expect(result.wordCount).toBe(n);
    },
  );

  it("yomon siqiladigan katta lug'at ham oxirigacha yoziladi", async () => {
    // Hash matni deyarli siqilmaydi: gzip natijasi bir nechta bo'lakka bo'linadi
    const words = rows(3000).map((w) => ({
      ...w,
      value: createHash('sha512').update(w.value).digest('base64'),
    }));
    const { data } = parse(await setup(words).service.get(7));
    expect(data.words).toHaveLength(3000);
  });

  it("versiya faqat mazmun o'zgarganda o'zgaradi", async () => {
    const a = await setup([{ id: 1, value: 'book' }]).service.get(7);
    const same = await setup([{ id: 1, value: 'book' }]).service.get(7);
    const other = await setup([{ id: 1, value: 'cook' }]).service.get(7);
    expect(same.version).toBe(a.version);
    expect(other.version).not.toBe(a.version);
  });

  it("bir vaqtdagi va keyingi so'rovlar bazani qayta o'qimaydi", async () => {
    const { service, findUnique } = setup(rows(3));
    await Promise.all([service.get(7), service.get(7)]);
    await service.get(7);
    expect(findUnique).toHaveBeenCalledTimes(1);
  });

  it('TTL tugaganda yoki clear() dan keyin qayta tayyorlaydi', async () => {
    jest.useFakeTimers({ doNotFake: ['nextTick', 'setImmediate'] });
    const { service, findUnique } = setup(rows(3));
    await service.get(7);
    jest.setSystemTime(Date.now() + EXPORT_TTL_MS);
    await service.get(7);
    expect(findUnique).toHaveBeenCalledTimes(2);
    service.clear();
    await service.get(7);
    expect(findUnique).toHaveBeenCalledTimes(3);
  });

  it("nofaol lug'at 404 qaytaradi va xato keshlanmaydi", async () => {
    const { service, findUnique } = setup([], false);
    await expect(service.get(7)).rejects.toThrow(NotFoundException);
    await expect(service.get(7)).rejects.toThrow(NotFoundException);
    expect(findUnique).toHaveBeenCalledTimes(2);
  });
});
