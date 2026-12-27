import { Injectable, NotFoundException } from '@nestjs/common';
import { createHash } from 'node:crypto';
import { Readable } from 'node:stream';
import { pipeline } from 'node:stream/promises';
import { createGzip } from 'node:zlib';
import { PrismaService } from '../../core/config';
import { Prisma } from '../../../generated/prisma/client';
import { WORD_DETAIL_INCLUDE } from '../word/word-detail';
import { loadRelationGroups } from '../word-relation/word-relation.loader';

export interface IDictionaryExport {
  /** Mazmun hash'i: lug'atda biror narsa o'zgarsa, u ham o'zgaradi */
  version: string;
  wordCount: number;
  /** gzip qilingan JSON: { statusCode, data: { dictionary, words, version } } */
  body: Buffer;
}

/** Seed yoki boshqa server jarayoni o'zgartirgan ma'lumot eng ko'pi shuncha kechikadi */
export const EXPORT_TTL_MS = 5 * 60 * 1000;
const WORDS_PER_QUERY = 1000;

/**
 * Lug'atni brauzerda qidirish uchun butunligicha tayyorlaydi. Tayyor fayl jarayon
 * xotirasida turadi: nechta foydalanuvchi yuklamasin yoki yangilikni tekshirmasin,
 * baza TTL ichida ko'pi bilan bir marta to'liq o'qiladi.
 */
@Injectable()
export class DictionaryExportService {
  private readonly cache = new Map<
    number,
    { result: Promise<IDictionaryExport>; expiresAt: number }
  >();

  constructor(private readonly db: PrismaService) {}

  get(dictionaryId: number): Promise<IDictionaryExport> {
    const now = Date.now();
    for (const [id, entry] of this.cache) {
      if (entry.expiresAt <= now) this.cache.delete(id);
    }
    const cached = this.cache.get(dictionaryId);
    if (cached) return cached.result;

    // Promise saqlanadi: bir vaqtda kelgan so'rovlar bitta tayyorlashni kutadi
    const entry = {
      result: this.build(dictionaryId),
      expiresAt: now + EXPORT_TTL_MS,
    };
    this.cache.set(dictionaryId, entry);
    entry.result.catch(() => {
      if (this.cache.get(dictionaryId) === entry) {
        this.cache.delete(dictionaryId);
      }
    });
    return entry.result;
  }

  /** Lug'at mazmuni API orqali o'zgarganda chaqiriladi */
  clear(): void {
    this.cache.clear();
  }

  private async build(id: number): Promise<IDictionaryExport> {
    // Nofaol lug'at yuklab olinmaydi: nusxa qurilmada qoladi va uni mehmon ham ko'ra oladi
    const dictionary = await this.db.dictionary.findUnique({
      where: { id, isActive: true },
      select: { id: true, title: true },
    });
    if (!dictionary) {
      throw new NotFoundException("Lug'at topilmadi");
    }
    // Tartib bazaniki: brauzerdagi ro'yxat GET /words bilan bir xil chiqadi
    const ids = (
      await this.db.word.findMany({
        where: { dictionaryId: id },
        select: { id: true },
        orderBy: [{ normalizedValue: 'asc' }, { id: 'asc' }],
      })
    ).map((w) => w.id);

    const chunks: Buffer[] = [];
    let version = '';
    const json = this.toJson(dictionary, ids, (v) => (version = v));
    await pipeline(
      Readable.from(json),
      createGzip(),
      async (gzipped: AsyncIterable<Buffer>) => {
        for await (const chunk of gzipped) chunks.push(chunk);
      },
    );
    return { version, wordCount: ids.length, body: Buffer.concat(chunks) };
  }

  /** Katta lug'at to'liq xotiraga yig'ilmasligi uchun JSON qismlab beriladi */
  private async *toJson(
    dictionary: { id: number; title: string },
    ids: number[],
    onVersion: (version: string) => void,
  ): AsyncGenerator<string> {
    const hash = createHash('sha256');
    const head = JSON.stringify(dictionary);
    hash.update(head);
    yield `{"statusCode":200,"data":{"dictionary":${head},"words":[`;
    for (let i = 0; i < ids.length; i += WORDS_PER_QUERY) {
      const words = await this.loadWords(ids.slice(i, i + WORDS_PER_QUERY));
      const part = words.map((w) => JSON.stringify(w)).join(',');
      hash.update(part);
      yield i > 0 && part ? `,${part}` : part;
    }
    const version = hash.digest('hex').slice(0, 16);
    onVersion(version);
    yield `],"version":"${version}"}}`;
  }

  private async loadWords(ids: number[]) {
    const visible: Prisma.WordWhereInput = { dictionary: { isActive: true } };
    const [rows, relations] = await Promise.all([
      this.db.word.findMany({
        where: { id: { in: ids } },
        include: WORD_DETAIL_INCLUDE,
      }),
      loadRelationGroups(this.db, ids, visible),
    ]);
    const byId = new Map(rows.map((w) => [w.id, w]));
    return ids.flatMap((id) => {
      const word = byId.get(id);
      return word ? [{ ...word, relations: relations.get(id) ?? [] }] : [];
    });
  }
}
