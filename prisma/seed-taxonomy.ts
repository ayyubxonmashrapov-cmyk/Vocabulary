/**
 * Taksonomiya seed: tillar, so'z turkumlari, xususiyat kategoriyalari,
 * xususiyatlar va talaffuz kategoriyalari.
 *
 *   npm run seed:taxonomy             — yetishmaganlarini qo'shadi
 *   npm run seed:taxonomy -- --dry-run — faqat nima qo'shilishini ko'rsatadi
 *   npm run seed:taxonomy -- --dry-run --only=ru,de — tanlangan tillar
 *
 * Xavfsiz va idempotent: mavjud yozuvlar HECH QACHON o'zgartirilmaydi yoki
 * o'chirilmaydi (admin panelda qilingan tahrirlar saqlanadi). Til shortCode
 * (yoki title) bo'yicha, qolganlari til ichidagi title/value bo'yicha topiladi.
 */
import 'dotenv/config';
import { readdirSync } from 'node:fs';
import { join } from 'node:path';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../generated/prisma/client';
import type { LanguageSeed } from './taxonomy/types';

const DRY_RUN = process.argv.includes('--dry-run');
/** --only=ru,de — faqat shu tillar (tekshirish uchun) */
const ONLY = process.argv
  .find((a) => a.startsWith('--only='))
  ?.slice('--only='.length)
  .split(',');
const ORDER = ['uz', 'en', 'ru', 'ar', 'de', 'tr', 'es', 'fr', 'zh', 'ja'];

type Counter = Record<string, { created: number; existing: number }>;
const counter: Counter = {};
const tick = (key: string, created: boolean) => {
  counter[key] ??= { created: 0, existing: 0 };
  counter[key][created ? 'created' : 'existing'] += 1;
};

async function loadSeeds(): Promise<LanguageSeed[]> {
  const dir = join(__dirname, 'taxonomy', 'languages');
  let files = readdirSync(dir).filter((f) => /^[a-z]{2,8}\.ts$/.test(f));
  if (ONLY) files = files.filter((f) => ONLY.includes(f.replace(/\.ts$/, '')));
  const seeds: LanguageSeed[] = [];
  for (const file of files) {
    const mod = (await import(join(dir, file))) as { default: LanguageSeed };
    seeds.push(mod.default);
  }
  const rank = (c: string) => (ORDER.includes(c) ? ORDER.indexOf(c) : 99);
  return seeds.sort((a, b) => rank(a.shortCode) - rank(b.shortCode));
}

function validate(seed: LanguageSeed) {
  const errors: string[] = [];
  const dup = (arr: string[], what: string) => {
    const seen = new Set<string>();
    for (const v of arr) {
      if (seen.has(v)) errors.push(`${what} takrorlangan: "${v}"`);
      seen.add(v);
    }
  };
  const posTitles = seed.partsOfSpeech.map((p) => p.title);
  dup(posTitles, "so'z turkumi");
  dup(
    seed.propertyCategories.map((c) => c.title),
    'kategoriya',
  );
  dup(
    seed.pronunciationCategories.map((c) => c.title),
    'talaffuz kategoriyasi',
  );
  if (seed.title.length > 64 || seed.nativeTitle.length > 64)
    errors.push('til nomi > 64');
  for (const p of seed.partsOfSpeech) {
    if (p.title.length > 64) errors.push(`turkum > 64: ${p.title}`);
    if (p.shortTitle && p.shortTitle.length > 16)
      errors.push(`shortTitle > 16: ${p.shortTitle}`);
  }
  for (const c of seed.propertyCategories) {
    if (c.title.length > 64) errors.push(`kategoriya > 64: ${c.title}`);
    dup(
      c.properties.map((p) => p.value),
      `"${c.title}" xususiyati`,
    );
    for (const p of c.properties)
      if (p.value.length > 64) errors.push(`xususiyat > 64: ${p.value}`);
    for (const t of c.partsOfSpeech)
      if (!posTitles.includes(t))
        errors.push(`"${c.title}" noma'lum turkumga bog'langan: "${t}"`);
  }
  for (const c of seed.pronunciationCategories)
    if (c.title.length > 128) errors.push(`talaffuz > 128: ${c.title}`);
  if (errors.length)
    throw new Error(`[${seed.shortCode}] ${errors.join('; ')}`);
}

async function main() {
  const seeds = await loadSeeds();
  seeds.forEach(validate);
  const db = new PrismaClient({
    adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }),
  });
  try {
    for (const seed of seeds) {
      let language = await db.language.findFirst({
        where: { OR: [{ shortCode: seed.shortCode }, { title: seed.title }] },
      });
      if (!language) {
        const clash = await db.language.findFirst({
          where: { nativeTitle: seed.nativeTitle },
        });
        if (clash) {
          console.warn(
            `! ${seed.shortCode}: nativeTitle "${seed.nativeTitle}" band (id=${clash.id}) — o'tkazib yuborildi`,
          );
          continue;
        }
      }
      tick('languages', !language);
      if (!language) {
        if (DRY_RUN) {
          console.log(
            `+ til ${seed.shortCode} (${seed.title}) va uning barcha taksonomiyasi`,
          );
          seed.partsOfSpeech.forEach(() => tick('partsOfSpeech', true));
          seed.propertyCategories.forEach((c) => {
            tick('propertyCategories', true);
            c.properties.forEach(() => tick('properties', true));
          });
          seed.pronunciationCategories.forEach(() =>
            tick('pronunciationCategories', true),
          );
          continue;
        }
        language = await db.language.create({
          data: {
            shortCode: seed.shortCode,
            title: seed.title,
            nativeTitle: seed.nativeTitle,
            isRtl: seed.isRtl,
          },
        });
      }
      const languageId = language.id;

      const posIds = new Map<string, number>();
      for (const [i, pos] of seed.partsOfSpeech.entries()) {
        const found = await db.partOfSpeech.findUnique({
          where: { languageId_title: { languageId, title: pos.title } },
        });
        tick('partsOfSpeech', !found);
        if (found) posIds.set(pos.title, found.id);
        else if (!DRY_RUN) {
          const row = await db.partOfSpeech.create({
            data: {
              languageId,
              title: pos.title,
              shortTitle: pos.shortTitle,
              description: pos.description,
              position: i + 1,
            },
          });
          posIds.set(pos.title, row.id);
        }
      }

      for (const [i, cat] of seed.propertyCategories.entries()) {
        let category = await db.propertyCategory.findUnique({
          where: { languageId_title: { languageId, title: cat.title } },
        });
        tick('propertyCategories', !category);
        if (!category && !DRY_RUN) {
          category = await db.propertyCategory.create({
            data: {
              languageId,
              title: cat.title,
              description: cat.description,
              isMutuallyExclusive: cat.isMutuallyExclusive,
              position: i + 1,
            },
          });
        }
        for (const [j, prop] of cat.properties.entries()) {
          const found = category
            ? await db.property.findUnique({
                where: {
                  categoryId_value: {
                    categoryId: category.id,
                    value: prop.value,
                  },
                },
              })
            : null;
          tick('properties', !found);
          if (!found && category && !DRY_RUN) {
            await db.property.create({
              data: {
                categoryId: category.id,
                value: prop.value,
                description: prop.description,
                position: j + 1,
              },
            });
          }
        }
        if (category && !DRY_RUN) {
          const links = cat.partsOfSpeech
            .map((t) => posIds.get(t))
            .filter((id): id is number => id !== undefined)
            .map((partOfSpeechId) => ({
              partOfSpeechId,
              propertyCategoryId: category.id,
            }));
          const res = await db.partOfSpeechPropertyCategory.createMany({
            data: links,
            skipDuplicates: true,
          });
          counter.links ??= { created: 0, existing: 0 };
          counter.links.created += res.count;
          counter.links.existing += links.length - res.count;
        }
      }

      for (const [i, pc] of seed.pronunciationCategories.entries()) {
        const found = await db.pronunciationCategory.findUnique({
          where: { languageId_title: { languageId, title: pc.title } },
        });
        tick('pronunciationCategories', !found);
        if (!found && !DRY_RUN) {
          await db.pronunciationCategory.create({
            data: {
              languageId,
              title: pc.title,
              description: pc.description,
              position: i + 1,
            },
          });
        }
      }
      console.log(`✓ ${seed.shortCode} ${seed.title}`);
    }
    console.table(counter);
    if (DRY_RUN) console.log('(dry-run: bazaga hech narsa yozilmadi)');
  } finally {
    await db.$disconnect();
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
