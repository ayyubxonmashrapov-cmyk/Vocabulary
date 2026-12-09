import { normalizeText } from './normalize';

describe('normalizeText', () => {
  it('trims, collapses whitespace and lowercases', () => {
    expect(normalizeText('  Hello   World ')).toBe('hello world');
  });

  it.each(["o'zbek", 'o‘zbek', 'oʻzbek', 'o’zbek', 'o`zbek', 'Oʼzbek'])(
    'unifies Uzbek apostrophes: %s',
    (input) => {
      expect(normalizeText(input)).toBe("o'zbek");
    },
  );

  it('handles g‘ / gʻ and tutuq belgisi', () => {
    expect(normalizeText('Tog‘')).toBe("tog'");
    expect(normalizeText('TOGʻ')).toBe("tog'");
    expect(normalizeText('ma’no')).toBe("ma'no");
  });
});
