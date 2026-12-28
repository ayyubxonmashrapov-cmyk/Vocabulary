import { toCefrArray } from './dto/cefr-filter';
import { distinctByQuery } from './history.service';
import { escapeLike, orderByIds, toWotdWord } from './word-brief';

describe('toCefrArray', () => {
  it('accepts repeated and comma-separated values', () => {
    expect(toCefrArray(['a1', 'B2'])).toEqual(['a1', 'b2']);
    expect(toCefrArray('a1, b1,a1')).toEqual(['a1', 'b1']);
    expect(toCefrArray(['a1,c2', 'b1'])).toEqual(['a1', 'c2', 'b1']);
  });

  it('treats empty input as no filter', () => {
    expect(toCefrArray(undefined)).toBeUndefined();
    expect(toCefrArray('')).toBeUndefined();
    expect(toCefrArray(' , ')).toBeUndefined();
  });
});

describe('escapeLike', () => {
  it('escapes LIKE wildcards and backslash', () => {
    expect(escapeLike('50%_off\\')).toBe('50\\%\\_off\\\\');
    expect(escapeLike("o'zbek")).toBe("o'zbek");
  });
});

describe('orderByIds', () => {
  it('keeps the given id order and drops missing rows', () => {
    const rows = [{ id: 1 }, { id: 2 }, { id: 3 }];
    expect(orderByIds(rows, [3, 9, 1])).toEqual([{ id: 3 }, { id: 1 }]);
  });
});

describe('distinctByQuery', () => {
  it('keeps the newest row per normalized query up to the limit', () => {
    const rows = [
      { id: 5, normalizedQuery: 'book' },
      { id: 4, normalizedQuery: "o'zbek" },
      { id: 3, normalizedQuery: 'book' },
      { id: 2, normalizedQuery: 'run' },
      { id: 1, normalizedQuery: 'light' },
    ];
    expect(distinctByQuery(rows, 3).map((r) => r.id)).toEqual([5, 4, 2]);
  });
});

describe('toWotdWord', () => {
  const base = {
    id: 7,
    value: 'book',
    dictionaryId: 1,
    partOfSpeech: { id: 1, title: 'noun' },
    dictionary: { id: 1, title: 'EN-UZ', sourceLanguage: { shortCode: 'en' } },
    pronunciations: [],
  };

  it('flattens first meaning and its first example', () => {
    const w = toWotdWord({
      ...base,
      meanings: [
        {
          id: 3,
          shortValue: 'kitob',
          value: 'Yozma asar',
          cefrLevel: 'a1',
          examples: [{ value: 'I read a book.', usage: 'Men kitob o‘qiyman.' }],
        },
      ],
    });
    expect(w.firstMeaning).toEqual({
      id: 3,
      shortValue: 'kitob',
      value: 'Yozma asar',
      cefrLevel: 'a1',
    });
    expect(w.example).toEqual({
      value: 'I read a book.',
      usage: 'Men kitob o‘qiyman.',
    });
    expect(w.dictionary).toEqual({
      id: 1,
      title: 'EN-UZ',
      sourceLanguageCode: 'en',
    });
  });

  it('returns nulls when the word has no meanings', () => {
    const w = toWotdWord({ ...base, meanings: [] });
    expect(w.firstMeaning).toBeNull();
    expect(w.example).toBeNull();
  });
});
