import { WordRelationType } from '../../../generated/prisma/client';
import {
  groupRelations,
  resolveSymmetric,
  type RelationItem,
} from './word-relation.logic';

const item = (
  id: number,
  type: WordRelationType,
  direction: 'out' | 'in',
  position = 1,
): RelationItem<string> => ({
  id,
  type,
  direction,
  meaningId: null,
  note: null,
  position,
  word: `w${id}`,
});

describe('resolveSymmetric', () => {
  it('defaults to true for symmetric types', () => {
    expect(resolveSymmetric(WordRelationType.synonym, undefined)).toBe(true);
    expect(resolveSymmetric(WordRelationType.antonym, undefined)).toBe(true);
    expect(resolveSymmetric(WordRelationType.related, undefined)).toBe(true);
  });

  it('respects an explicit false for symmetric types', () => {
    expect(resolveSymmetric(WordRelationType.synonym, false)).toBe(false);
  });

  it('is always false for directional types', () => {
    expect(resolveSymmetric(WordRelationType.idiom, true)).toBe(false);
    expect(resolveSymmetric(WordRelationType.phrasal_verb, undefined)).toBe(
      false,
    );
  });
});

describe('groupRelations', () => {
  it('groups by type and direction in enum order, out before in', () => {
    const groups = groupRelations([
      item(1, WordRelationType.idiom, 'in'),
      item(2, WordRelationType.antonym, 'out'),
      item(3, WordRelationType.idiom, 'out'),
      item(4, WordRelationType.synonym, 'out'),
      item(5, WordRelationType.phrasal_verb, 'out'),
    ]);
    expect(groups.map((g) => `${g.type}:${g.direction}`)).toEqual([
      'synonym:out',
      'antonym:out',
      'idiom:out',
      'idiom:in',
      'phrasal_verb:out',
    ]);
  });

  it('orders items by position, then id', () => {
    const [group] = groupRelations([
      item(9, WordRelationType.synonym, 'out', 2),
      item(7, WordRelationType.synonym, 'out', 1),
      item(3, WordRelationType.synonym, 'out', 2),
    ]);
    expect(group.items.map((i) => i.id)).toEqual([7, 3, 9]);
  });

  it('drops incoming rows of symmetric types (no duplicates)', () => {
    const groups = groupRelations([
      item(1, WordRelationType.synonym, 'out'),
      item(2, WordRelationType.synonym, 'in'),
      item(3, WordRelationType.related, 'in'),
    ]);
    expect(groups).toHaveLength(1);
    expect(groups[0].items.map((i) => i.id)).toEqual([1]);
  });

  it('returns an empty array for no items', () => {
    expect(groupRelations([])).toEqual([]);
  });
});
