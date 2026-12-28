/**
 * Lug'atlar seed: so'zlar, ma'nolar, misollar, talaffuzlar, xususiyatlar, aloqalar.
 *
 *   npm run seed:dictionaries                        — yetishmaganlarini qo'shadi
 *   npm run seed:dictionaries -- --dry-run           — faqat tekshiradi
 *   npm run seed:dictionaries -- --dry-run --only=en-uz,ru-uz
 *
 * Avval `npm run seed:taxonomy` ishga tushirilgan bo'lishi kerak.
 * Xavfsiz va idempotent: mavjud lug'at/so'z/aloqa O'ZGARTIRILMAYDI. Mavjud so'z
 * (lug'at + normalizedValue + turkum) butunlay o'tkazib yuboriladi — admin
 * panelda qo'shilgan ma'nolar saqlanadi. Har bir so'z bazadagi taksonomiya bilan
 * tekshiriladi (turkum, talaffuz kategoriyasi, xususiyat turkumga biriktirilganmi,
 * bir qiymatli kategoriya). Xato bo'lsa hech narsa yozilmaydi.
 */
import 'dotenv/config';
import { readdirSync } from 'node:fs';
import { join } from 'node:path';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../generated/prisma/client';
import { normalizeText } from '../src/common/helper/normalize';
import type { DictionarySeed, WordSeed } from './dictionaries/types';

const DRY_RUN = process.argv.includes('--dry-run');
const ONLY = process.argv
  .find((a) => a.startsWith('--only='))
  ?.slice('--only='.length)
  .split(',');
const SYMMETRIC = new Set(['synonym', 'antonym', 'related']);
const CEFR = new Set(['a1', 'a2', 'b1', 'b2', 'c1', 'c2']);

type Db = PrismaClient;

interface Taxonomy {
  languageId: number;
  pos: Map<string, number>;
  pron: Map<string, number>;
  /** "kategoriya\u0000qiymat" → property */
  props: Map<string, { id: number; categoryId: number; exclusive: boolean }>;
  /** "posId:categoryId" */
  links: Set<string>;
}

async function loadSeeds(): Promise<DictionarySeed[]> {
  const dir = join(__dirname, 'dictionaries', 'data');
  let files = readdirSync(dir).filter((f) =>
    /^[a-z]{2,8}-[a-z]{2,8}\.ts$/.test(f),
  );
  if (ONLY) files = files.filter((f) => ONLY.includes(f.replace(/\.ts$/, '')));
  const seeds: DictionarySeed[] = [];
  for (const file of files.sort()) {
    const mod = (await import(join(dir, file))) as { default: DictionarySeed };
    seeds.push(mod.default);
  }
  return seeds;
}

async function loadTaxonomy(
  db: Db,
  shortCode: string,
): Promise<Taxonomy | null> {
  const lang = await db.language.findUnique({
    where: { shortCode },
    include: {
      partsOfSpeech: { include: { propertyCategories: true } },
      pronunciationCategories: true,
      propertyCategories: { include: { properties: true } },
    },
  });
  if (!lang) return null;
  const tax: Taxonomy = {
    languageId: lang.id,
    pos: new Map(lang.partsOfSpeech.map((p) => [p.title, p.id])),
    pron: new Map(lang.pronunciationCategories.map((c) => [c.title, c.id])),
    props: new Map(),
    links: new Set(),
  };
  for (const c of lang.propertyCategories)
    for (const p of c.properties)
      tax.props.set(`${c.title}\u0000${p.value}`, {
        id: p.id,
        categoryId: c.id,
        exclusive: c.isMutuallyExclusive,
      });
  for (const p of lang.partsOfSpeech)
    for (const l of p.propertyCategories)
      tax.links.add(`${p.id}:${l.propertyCategoryId}`);
  return tax;
}

function validate(seed: DictionarySeed, tax: Taxonomy): string[] {
  const errors: string[] = [];
  const err = (w: string, m: string) => errors.push(`${w}: ${m}`);
  if (seed.title.length > 128) err("lug'at", 'title > 128');
  const keys = new Set<string>();
  for (const w of seed.words) {
    const posId = tax.pos.get(w.pos);
    if (!posId) err(w.value, `noma'lum turkum "${w.pos}"`);
    if (!w.value.trim() || w.value.length > 128)
      err(w.value, "value bo'sh yoki > 128");
    const key = `${normalizeText(w.value)}|${w.pos}`;
    if (keys.has(key)) err(w.value, `takrorlangan (${w.pos})`);
    keys.add(key);
    if (!w.meanings.length) err(w.value, "ma'no yo'q");
    for (const p of w.pronunciations ?? []) {
      if (!tax.pron.has(p.category))
        err(w.value, `noma'lum talaffuz kategoriyasi "${p.category}"`);
      if (p.value.length > 128) err(w.value, 'talaffuz > 128');
    }
    for (const m of w.meanings) {
      if (!m.value.trim()) err(w.value, "bo'sh ma'no");
      if (m.shortValue && m.shortValue.length > 128)
        err(w.value, 'shortValue > 128');
      if (m.cefr && !CEFR.has(m.cefr)) err(w.value, `cefr "${m.cefr}"`);
      const usedExclusive = new Set<number>();
      for (const pr of m.properties ?? []) {
        const prop = tax.props.get(`${pr.category}\u0000${pr.value}`);
        if (!prop) {
          err(w.value, `noma'lum xususiyat "${pr.category}" = "${pr.value}"`);
          continue;
        }
        if (posId && !tax.links.has(`${posId}:${prop.categoryId}`))
          err(
            w.value,
            `"${pr.category}" kategoriyasi "${w.pos}" turkumiga biriktirilmagan`,
          );
        if (prop.exclusive) {
          if (usedExclusive.has(prop.categoryId))
            err(
              w.value,
              `"${pr.category}" bir qiymatli, lekin bir nechta qiymat berilgan`,
            );
          usedExclusive.add(prop.categoryId);
        }
      }
      for (const e of m.examples ?? [])
        if (!e.value.trim() || !e.usage.trim())
          err(w.value, "misol yoki tarjimasi bo'sh");
    }
  }
  const find = (value: string, pos?: string) =>
    seed.words.filter(
      (w) =>
        normalizeText(w.value) === normalizeText(value) &&
        (!pos || w.pos === pos),
    );
  for (const r of seed.relations ?? []) {
    const a = find(r.from, r.fromPos);
    const b = find(r.to, r.toPos);
    if (a.length !== 1)
      err(
        `aloqa ${r.from}`,
        a.length ? 'noaniq — fromPos bering' : "lug'atda yo'q",
      );
    if (b.length !== 1)
      err(
        `aloqa ${r.to}`,
        b.length ? 'noaniq — toPos bering' : "lug'atda yo'q",
      );
    if (a.length === 1 && b.length === 1 && a[0] === b[0])
      err(`aloqa ${r.from}`, "o'ziga bog'langan");
  }
  return errors;
}

const counter: Record<string, number> = {};
const inc = (k: string, n = 1) => (counter[k] = (counter[k] ?? 0) + n);

async function seedWord(
  db: Db,
  dictionaryId: number,
  w: WordSeed,
  tax: Taxonomy,
) {
  const partOfSpeechId = tax.pos.get(w.pos)!;
  const normalizedValue = normalizeText(w.value);
  const existing = await db.word.findUnique({
    where: {
      dictionaryId_normalizedValue_partOfSpeechId: {
        dictionaryId,
        normalizedValue,
        partOfSpeechId,
      },
    },
    select: { id: true },
  });
  if (existing) {
    inc('words (mavjud)');
    return existing.id;
  }
  inc('words');
  inc('meanings', w.meanings.length);
  inc(
    'examples',
    w.meanings.reduce((n, m) => n + (m.examples?.length ?? 0), 0),
  );
  inc('pronunciations', w.pronunciations?.length ?? 0);
  inc(
    'meaning properties',
    w.meanings.reduce((n, m) => n + (m.properties?.length ?? 0), 0),
  );
  if (DRY_RUN) return null;
  return db.$transaction(async (tx) => {
    const word = await tx.word.create({
      data: {
        dictionaryId,
        partOfSpeechId,
        value: w.value.trim(),
        normalizedValue,
        pronunciations: {
          create: (w.pronunciations ?? []).map((p) => ({
            categoryId: tax.pron.get(p.category)!,
            value: p.value,
          })),
        },
      },
    });
    for (const [i, m] of w.meanings.entries()) {
      await tx.meaning.create({
        data: {
          wordId: word.id,
          value: m.value.trim(),
          shortValue: m.shortValue?.trim(),
          normalizedValue: normalizeText(m.value),
          notes: m.notes,
          cefrLevel: m.cefr,
          position: i + 1,
          examples: {
            create: (m.examples ?? []).map((e) => ({
              value: e.value,
              usage: e.usage,
            })),
          },
          properties: {
            create: (m.properties ?? []).map((p) => ({
              propertyId: tax.props.get(`${p.category}\u0000${p.value}`)!.id,
            })),
          },
        },
      });
    }
    await tx.dictionary.update({
      where: { id: dictionaryId },
      data: { wordCount: { increment: 1 } },
    });
    return word.id;
  });
}

async function main() {
  const seeds = await loadSeeds();
  const db = new PrismaClient({
    adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }),
  });
  try {
    // 1) To'liq tekshiruv — biror xato bo'lsa hech narsa yozilmaydi
    const taxes = new Map<string, Taxonomy>();
    const problems: string[] = [];
    for (const seed of seeds) {
      for (const code of [seed.sourceLanguage, seed.targetLanguage]) {
        if (!taxes.has(code)) {
          const t = await loadTaxonomy(db, code);
          if (!t)
            problems.push(
              `[${seed.title}] til topilmadi: ${code} (avval seed:taxonomy)`,
            );
          else taxes.set(code, t);
        }
      }
      const tax = taxes.get(seed.sourceLanguage);
      if (tax)
        problems.push(
          ...validate(seed, tax).map(
            (e) => `[${seed.sourceLanguage}-${seed.targetLanguage}] ${e}`,
          ),
        );
    }
    if (problems.length) {
      console.error(problems.join('\n'));
      throw new Error(`${problems.length} ta xato — hech narsa yozilmadi`);
    }

    // 2) Yozish
    for (const seed of seeds) {
      const tax = taxes.get(seed.sourceLanguage)!;
      const targetId = taxes.get(seed.targetLanguage)!.languageId;
      let dict = await db.dictionary.findFirst({
        where: {
          title: seed.title,
          sourceLanguageId: tax.languageId,
          targetLanguageId: targetId,
        },
      });
      inc(dict ? 'dictionaries (mavjud)' : 'dictionaries');
      if (!dict && !DRY_RUN) {
        dict = await db.dictionary.create({
          data: {
            title: seed.title,
            description: seed.description,
            sourceLanguageId: tax.languageId,
            targetLanguageId: targetId,
            isActive: seed.isActive,
          },
        });
      }
      const ids = new Map<WordSeed, number | null>();
      for (const w of seed.words)
        ids.set(
          w,
          dict ? await seedWord(db, dict.id, w, tax) : (seedWordDry(w), null),
        );

      const find = (value: string, pos?: string) =>
        seed.words.find(
          (w) =>
            normalizeText(w.value) === normalizeText(value) &&
            (!pos || w.pos === pos),
        )!;
      const rows: {
        wordId: number;
        relatedWordId: number;
        type: NonNullable<DictionarySeed['relations']>[number]['type'];
        note?: string;
      }[] = [];
      for (const r of seed.relations ?? []) {
        const a = ids.get(find(r.from, r.fromPos));
        const b = ids.get(find(r.to, r.toPos));
        if (a == null || b == null) {
          inc('relations (dry-run)', SYMMETRIC.has(r.type) ? 2 : 1);
          continue;
        }
        rows.push({ wordId: a, relatedWordId: b, type: r.type, note: r.note });
        if (SYMMETRIC.has(r.type))
          rows.push({
            wordId: b,
            relatedWordId: a,
            type: r.type,
            note: r.note,
          });
      }
      if (rows.length && !DRY_RUN) {
        const res = await db.wordRelation.createMany({
          data: rows,
          skipDuplicates: true,
        });
        inc('relations', res.count);
        inc('relations (mavjud)', rows.length - res.count);
      }
      console.log(`✓ ${seed.title} — ${seed.words.length} so'z`);
    }
    console.table(counter);
    if (DRY_RUN) console.log('(dry-run: bazaga hech narsa yozilmadi)');
  } finally {
    await db.$disconnect();
  }
}

/** Lug'at hali yo'q bo'lgan dry-run uchun hisoblagich */
function seedWordDry(w: WordSeed) {
  inc('words');
  inc('meanings', w.meanings.length);
  inc(
    'examples',
    w.meanings.reduce((n, m) => n + (m.examples?.length ?? 0), 0),
  );
  inc('pronunciations', w.pronunciations?.length ?? 0);
  inc(
    'meaning properties',
    w.meanings.reduce((n, m) => n + (m.properties?.length ?? 0), 0),
  );
}

main().catch((e) => {
  console.error(e instanceof Error ? e.message : e);
  process.exit(1);
});
