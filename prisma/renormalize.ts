/**
 * Bir martalik qayta normalizatsiya (idempotent): words.normalized_value va meanings.normalized_value
 * ni `normalizeText()` (o‘ oʻ o’ o` → o', trim, bo'shliqlar, kichik harf) bilan qayta hisoblaydi.
 *
 *   npx tsx prisma/renormalize.ts --dry-run   -> faqat hisobot, hech narsa yozilmaydi
 *   npx tsx prisma/renormalize.ts             -> yangilaydi
 *
 * - Hech narsa o'chirilmaydi.
 * - So'zning yangi qiymati @@unique([dictionaryId, normalizedValue, partOfSpeechId]) ni buzsa
 *   (boshqa so'z allaqachon shu kalitda) — o'tkazib yuboriladi va hisobotda ko'rsatiladi.
 * - Qayta ishga tushirish xavfsiz: o'zgargan qatorlar ikkinchi marta "unchanged" bo'ladi.
 */
import 'dotenv/config';
import { PrismaPg } from '@prisma/adapter-pg';
import { Prisma, PrismaClient } from '../generated/prisma/client';
import { normalizeText } from '../src/common/helper/normalize';

const DRY_RUN = process.argv.includes('--dry-run');
const BATCH = 500;

const url = process.env.DATABASE_URL;
if (!url) {
  console.error('DATABASE_URL berilmagan');
  process.exit(1);
}
const db = new PrismaClient({
  adapter: new PrismaPg({ connectionString: url }),
});

const key = (dictionaryId: number, normalizedValue: string, posId: number) =>
  `${dictionaryId}\u0000${posId}\u0000${normalizedValue}`;

interface Skipped {
  id: number;
  value: string;
  from: string;
  to: string;
  conflictsWith: number;
}

async function renormalizeWords() {
  const words = await db.word.findMany({
    select: {
      id: true,
      value: true,
      normalizedValue: true,
      dictionaryId: true,
      partOfSpeechId: true,
    },
    orderBy: { id: 'asc' },
  });

  // Hozirgi kalitlar xaritasi — yangilanishlar ketma-ketligida yangilanib boradi
  const owner = new Map<string, number>();
  for (const w of words) {
    owner.set(key(w.dictionaryId, w.normalizedValue, w.partOfSpeechId), w.id);
  }

  let updated = 0;
  let unchanged = 0;
  let pending = words.filter((w) => {
    const same = normalizeText(w.value).slice(0, 128) === w.normalizedValue;
    if (same) unchanged++;
    return !same;
  });
  let conflicts = new Map<number, Skipped>();
  const failed: Skipped[] = [];

  // Bir necha o'tish: A ning yangi kaliti B ning eski kaliti bo'lsa va B ham o'zgarsa — B dan keyin A o'tadi
  for (let progress = true; progress && pending.length;) {
    progress = false;
    const retry: typeof pending = [];
    conflicts = new Map();
    for (const w of pending) {
      const next = normalizeText(w.value).slice(0, 128);
      const nextKey = key(w.dictionaryId, next, w.partOfSpeechId);
      const holder = owner.get(nextKey);
      if (holder !== undefined && holder !== w.id) {
        conflicts.set(w.id, {
          id: w.id,
          value: w.value,
          from: w.normalizedValue,
          to: next,
          conflictsWith: holder,
        });
        retry.push(w);
        continue;
      }
      if (!DRY_RUN) {
        try {
          await db.word.update({
            where: { id: w.id },
            data: { normalizedValue: next },
          });
        } catch (e) {
          if (
            e instanceof Prisma.PrismaClientKnownRequestError &&
            e.code === 'P2002'
          ) {
            failed.push({
              id: w.id,
              value: w.value,
              from: w.normalizedValue,
              to: next,
              conflictsWith: -1,
            });
            continue;
          }
          throw e;
        }
      }
      owner.delete(key(w.dictionaryId, w.normalizedValue, w.partOfSpeechId));
      owner.set(nextKey, w.id);
      updated++;
      progress = true;
    }
    pending = retry;
  }
  const skipped = [...conflicts.values(), ...failed];

  return { scanned: words.length, updated, unchanged, skipped };
}

async function renormalizeMeanings() {
  let scanned = 0;
  let updated = 0;
  let unchanged = 0;
  let cursor = 0;
  for (;;) {
    const rows = await db.meaning.findMany({
      where: { id: { gt: cursor } },
      select: { id: true, value: true, normalizedValue: true },
      orderBy: { id: 'asc' },
      take: BATCH,
    });
    if (!rows.length) break;
    cursor = rows[rows.length - 1].id;
    scanned += rows.length;

    const changes = rows
      .map((m) => ({
        id: m.id,
        prev: m.normalizedValue,
        next: normalizeText(m.normalizedValue || m.value),
      }))
      .filter((c) => c.next !== c.prev);
    unchanged += rows.length - changes.length;
    updated += changes.length;
    if (!DRY_RUN && changes.length) {
      await db.$transaction(
        changes.map((c) =>
          db.meaning.update({
            where: { id: c.id },
            data: { normalizedValue: c.next },
          }),
        ),
      );
    }
  }
  return { scanned, updated, unchanged };
}

async function main() {
  console.log(
    DRY_RUN
      ? 'Qayta normalizatsiya (DRY RUN — hech narsa yozilmaydi)'
      : 'Qayta normalizatsiya',
  );
  const words = await renormalizeWords();
  const meanings = await renormalizeMeanings();
  const verb = DRY_RUN ? 'yangilanardi' : 'yangilandi';

  console.log(
    `words:    ${words.scanned} ta ko'rildi, ${words.updated} ta ${verb}, ${words.unchanged} ta o'zgarmagan, ${words.skipped.length} ta o'tkazib yuborildi (unique to'qnashuv)`,
  );
  for (const s of words.skipped) {
    console.log(
      `  - word #${s.id} «${s.value}»: '${s.from}' → '${s.to}' (band: ${s.conflictsWith === -1 ? 'P2002' : `word #${s.conflictsWith}`})`,
    );
  }
  console.log(
    `meanings: ${meanings.scanned} ta ko'rildi, ${meanings.updated} ta ${verb}, ${meanings.unchanged} ta o'zgarmagan`,
  );
}

main()
  .catch((e) => {
    console.error(e);
    process.exitCode = 1;
  })
  .finally(() => {
    void db.$disconnect();
  });
