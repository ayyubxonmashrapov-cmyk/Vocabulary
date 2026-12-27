import { PrismaService } from '../../core/config';
import { Prisma } from '../../../generated/prisma/client';
import {
  DIRECTIONAL_TYPES,
  groupRelations,
  type RelationGroup,
  type RelationItem,
} from './word-relation.logic';

/** WordBrief: { id, value, dictionaryId, partOfSpeech, firstMeaning } */
const WORD_BRIEF_SELECT = {
  id: true,
  value: true,
  dictionaryId: true,
  partOfSpeech: { select: { id: true, title: true } },
  meanings: {
    orderBy: [{ position: 'asc' }, { id: 'asc' }],
    take: 1,
    select: { id: true, shortValue: true, value: true, cefrLevel: true },
  },
} satisfies Prisma.WordSelect;

type WordBriefRow = Prisma.WordGetPayload<{
  select: typeof WORD_BRIEF_SELECT;
}>;

const toWordBrief = ({ meanings, ...word }: WordBriefRow) => ({
  ...word,
  firstMeaning: meanings[0] ?? null,
});

export type RelatedWordBrief = ReturnType<typeof toWordBrief>;

/**
 * So'zlarning bog'lanishlari turlar bo'yicha guruhlangan holda (bog'lanishi yo'q so'z Map da bo'lmaydi).
 * Chiquvchi (out) qatorlarning hammasi + kiruvchi (in) qatorlar faqat idiom/phrasal_verb uchun.
 * Simmetrik turlar juft qator (A→B, B→A) sifatida saqlangani uchun dublikat bo'lmaydi.
 * `visible` — bog'langan so'zlarga qo'yiladigan shart.
 */
export async function loadRelationGroups(
  db: PrismaService,
  wordIds: number[],
  visible: Prisma.WordWhereInput,
): Promise<Map<number, RelationGroup<RelatedWordBrief>[]>> {
  const base = {
    id: true,
    type: true,
    meaningId: true,
    note: true,
    position: true,
  } satisfies Prisma.WordRelationSelect;
  const [outRows, inRows] = await Promise.all([
    db.wordRelation.findMany({
      where: { wordId: { in: wordIds }, relatedWord: visible },
      select: {
        ...base,
        wordId: true,
        relatedWord: { select: WORD_BRIEF_SELECT },
      },
    }),
    db.wordRelation.findMany({
      where: {
        relatedWordId: { in: wordIds },
        type: { in: DIRECTIONAL_TYPES },
        word: visible,
      },
      select: {
        ...base,
        relatedWordId: true,
        word: { select: WORD_BRIEF_SELECT },
      },
    }),
  ]);

  const byWord = new Map<number, RelationItem<RelatedWordBrief>[]>();
  const add = (wordId: number, item: RelationItem<RelatedWordBrief>) => {
    const items = byWord.get(wordId);
    if (items) items.push(item);
    else byWord.set(wordId, [item]);
  };
  for (const { relatedWord, wordId, ...row } of outRows) {
    add(wordId, { ...row, direction: 'out', word: toWordBrief(relatedWord) });
  }
  for (const { word, relatedWordId, ...row } of inRows) {
    add(relatedWordId, { ...row, direction: 'in', word: toWordBrief(word) });
  }
  return new Map(
    [...byWord].map(([wordId, items]) => [wordId, groupRelations(items)]),
  );
}
