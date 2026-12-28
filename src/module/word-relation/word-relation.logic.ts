import { WordRelationType } from '../../../generated/prisma/client';

/**
 * Saqlash modeli (contract § Agent R):
 * - Simmetrik turlar (synonym, antonym, related) ikki qator sifatida saqlanadi: A→B va B→A.
 *   Ikkalasi bitta tranzaksiyada yaratiladi/o'chiriladi. `symmetric: false` bo'lsa faqat A→B.
 * - Yo'nalishli turlar (idiom, phrasal_verb): A→B = "B — A ning iborasi/frazali fe'li".
 *   A sahifasida `direction: 'out'`, B sahifasida `direction: 'in'` (asosiy so'z) bo'lib chiqadi.
 * Shu sababli o'qishda simmetrik turlar uchun faqat chiquvchi (out) qatorlar olinadi —
 * dublikat bo'lmaydi.
 */
export const RELATION_TYPE_ORDER: readonly WordRelationType[] = [
  WordRelationType.synonym,
  WordRelationType.antonym,
  WordRelationType.related,
  WordRelationType.idiom,
  WordRelationType.phrasal_verb,
];

export const SYMMETRIC_TYPES: readonly WordRelationType[] = [
  WordRelationType.synonym,
  WordRelationType.antonym,
  WordRelationType.related,
];

export const DIRECTIONAL_TYPES: WordRelationType[] = [
  WordRelationType.idiom,
  WordRelationType.phrasal_verb,
];

export type RelationDirection = 'out' | 'in';

export const isSymmetricType = (type: WordRelationType) =>
  SYMMETRIC_TYPES.includes(type);

/** `symmetric` default: simmetrik turlar uchun true, yo'nalishli turlar uchun doim false. */
export function resolveSymmetric(
  type: WordRelationType,
  symmetric: boolean | undefined,
): boolean {
  if (!isSymmetricType(type)) return false;
  return symmetric ?? true;
}

export interface RelationItem<W> {
  id: number;
  type: WordRelationType;
  direction: RelationDirection;
  meaningId: number | null;
  note: string | null;
  position: number;
  word: W;
}

export interface RelationGroup<W> {
  type: WordRelationType;
  direction: RelationDirection;
  items: RelationItem<W>[];
}

/**
 * Elementlarni (type, direction) bo'yicha guruhlaydi.
 * Tartib: tur (RELATION_TYPE_ORDER), shu tur ichida avval 'out', keyin 'in';
 * guruh ichida position, keyin id.
 * Simmetrik turlarning 'in' elementlari tashlab yuboriladi (ular out juftligi orqali ko'rinadi).
 */
export function groupRelations<W>(
  items: RelationItem<W>[],
): RelationGroup<W>[] {
  const groups = new Map<string, RelationGroup<W>>();
  for (const item of items) {
    if (item.direction === 'in' && isSymmetricType(item.type)) continue;
    const key = `${item.type}:${item.direction}`;
    let group = groups.get(key);
    if (!group) {
      group = { type: item.type, direction: item.direction, items: [] };
      groups.set(key, group);
    }
    group.items.push(item);
  }
  const typeRank = (t: WordRelationType) => RELATION_TYPE_ORDER.indexOf(t);
  const dirRank = (d: RelationDirection) => (d === 'out' ? 0 : 1);
  const result = [...groups.values()].sort(
    (a, b) =>
      typeRank(a.type) - typeRank(b.type) ||
      dirRank(a.direction) - dirRank(b.direction),
  );
  for (const group of result) {
    group.items.sort((a, b) => a.position - b.position || a.id - b.id);
  }
  return result;
}
