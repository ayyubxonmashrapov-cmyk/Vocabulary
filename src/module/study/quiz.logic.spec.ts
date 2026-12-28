import {
  buildQuestion,
  gradeAnswer,
  pickDistractors,
  pickItems,
  QuizItem,
  toPublicQuestion,
} from './quiz.logic';

const item = (
  id: number,
  word: string,
  meaning: string,
  extra: Partial<QuizItem> = {},
): QuizItem => ({
  meaningId: id,
  wordId: id,
  word,
  meaning,
  meaningShort: meaning,
  dictionaryId: 1,
  partOfSpeechId: 1,
  partOfSpeech: 'noun',
  cefrLevel: 'a1',
  ...extra,
});

const BOOK = item(1, 'book', 'kitob');
const POOL = [
  BOOK,
  item(2, 'pen', 'ruchka'),
  item(3, 'run', 'yugurmoq', { partOfSpeechId: 2 }),
  item(4, 'table', 'stol'),
  item(5, 'chair', 'stul'),
  item(6, 'Book', 'KITOB '), // boshqa so'z, lekin matni bir xil (normalizatsiyadan keyin)
  item(7, 'cat', 'mushuk', { dictionaryId: 2 }),
  item(8, 'book', 'band qilmoq', { wordId: 1, meaningId: 8 }), // shu so'zning boshqa ma'nosi
];

/** Deterministik "random" */
const seq = () => {
  let i = 0;
  return () => ((i++ * 0.37) % 1) + 0.001;
};

describe('quiz logic', () => {
  it('picks distinct same-dictionary distractors, same part of speech first', () => {
    const d = pickDistractors(BOOK, POOL, 'word_to_meaning');
    expect(d.map((x) => x.meaningId)).toEqual([2, 4, 5]);
    const all = pickDistractors(BOOK, POOL, 'word_to_meaning', 10);
    expect(all.map((x) => x.meaningId)).toEqual([2, 4, 5, 3]);
    // boshqa lug'at (7), shu so'z (8) va bir xil matn (6) chiqarib tashlanadi
  });

  it('builds an MCQ with 4 options and the correct index in the key only', () => {
    const q = buildQuestion(0, BOOK, 'word_to_meaning', POOL, seq());
    expect(q.type).toBe('word_to_meaning');
    expect(q.prompt).toBe('book');
    expect(q.options).toHaveLength(4);
    expect(q.options![q.correctOptionId!]).toBe('kitob');
    const pub = toPublicQuestion(q);
    expect(pub).not.toHaveProperty('correctOptionId');
    expect(pub).not.toHaveProperty('meaningId');
    expect(pub).not.toHaveProperty('wordId');
    expect(JSON.stringify(pub)).not.toContain('"word"');
    expect(pub.options!.map((o) => o.id)).toEqual([0, 1, 2, 3]);
  });

  it('falls back to typing when there are not enough distractors', () => {
    const q = buildQuestion(1, BOOK, 'meaning_to_word', [BOOK, POOL[1]], seq());
    expect(q.type).toBe('typing');
    expect(q.prompt).toBe('kitob');
    expect(q.options).toBeUndefined();
  });

  it('grades typing answers ignoring case, spaces and Uzbek apostrophe variants', () => {
    const q = buildQuestion(0, item(9, "o'qituvchi", 'teacher'), 'typing', []);
    for (const t of [
      "o'qituvchi",
      'oʻqituvchi',
      'o‘qituvchi',
      'o’qituvchi',
      'o`qituvchi',
      '  OʼQITUVCHI ',
    ]) {
      expect(gradeAnswer(q, { text: t }).correct).toBe(true);
    }
    expect(gradeAnswer(q, { text: 'oqituvchi' }).correct).toBe(false);
    expect(gradeAnswer(q, { text: '   ' })).toMatchObject({
      given: null,
      correct: false,
    });
    expect(gradeAnswer(q, undefined).correct).toBe(false);
  });

  it('grades MCQ answers by option id and rejects out-of-range ids', () => {
    const q = buildQuestion(0, BOOK, 'meaning_to_word', POOL, seq());
    const right = q.correctOptionId!;
    expect(gradeAnswer(q, { optionId: right })).toMatchObject({
      correct: true,
      given: 'book',
      optionId: right,
    });
    expect(gradeAnswer(q, { optionId: (right + 1) % 4 }).correct).toBe(false);
    expect(gradeAnswer(q, { optionId: 7 })).toMatchObject({
      correct: false,
      optionId: null,
    });
    expect(gradeAnswer(q, { text: 'book' }).correct).toBe(false);
  });

  it('prefers distinct words when picking quiz items', () => {
    const picked = pickItems(POOL, 7, seq());
    const words = picked.map((p) => p.wordId);
    expect(new Set(words).size).toBe(7);
    expect(pickItems(POOL, 20)).toHaveLength(POOL.length);
  });
});
