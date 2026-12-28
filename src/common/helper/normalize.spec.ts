import { normalizeText } from './normalize';

describe('normalizeText', () => {
  it('trims, collapses whitespace and lowercases', () => {
    expect(normalizeText('  Hello   World ')).toBe('hello world');
    expect(normalizeText('a\t\nb')).toBe('a b');
  });

  it.each([
    "o'zbek",
    'o‘zbek',
    'oʻzbek',
    'o’zbek',
    'o`zbek',
    'Oʼzbek',
    'o´zbek',
  ])('unifies Uzbek apostrophes: %s', (input) => {
    expect(normalizeText(input)).toBe("o'zbek");
  });

  it.each(["g'alaba", 'g‘alaba', 'gʻalaba', 'G’alaba', 'g`alaba'])(
    'unifies g-apostrophe: %s',
    (input) => {
      expect(normalizeText(input)).toBe("g'alaba");
    },
  );

  it('handles g‘ / gʻ and tutuq belgisi', () => {
    expect(normalizeText('Tog‘')).toBe("tog'");
    expect(normalizeText('TOGʻ')).toBe("tog'");
    expect(normalizeText('ma’no')).toBe("ma'no");
    expect(normalizeText('taʼlim')).toBe("ta'lim");
  });

  it('is idempotent', () => {
    const once = normalizeText('  Oʻzbekiston   Gʻalabasi ');
    expect(normalizeText(once)).toBe(once);
  });

  it('returns an empty string for blank input', () => {
    expect(normalizeText('   ')).toBe('');
  });
});
