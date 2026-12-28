import {
  cardState,
  DEFAULT_EASE_FACTOR,
  MIN_EASE_FACTOR,
  nextEaseFactor,
  RELEARN_DELAY_MS,
  sm2,
  Sm2Grade,
  sm2Preview,
  Sm2State,
} from './sm2';

const NEW_CARD: Sm2State = {
  easeFactor: DEFAULT_EASE_FACTOR,
  intervalDays: 0,
  repetitions: 0,
  lapses: 0,
};

/** 2026-12-09 15:30 Toshkent (10:30 UTC) */
const NOW = new Date('2026-12-09T10:30:00.000Z');

/** Toshkent bo'yicha `day` kunining yarim tuni (UTC: oldingi kun 19:00) */
const tashkentMidnight = (day: string) =>
  new Date(new Date(`${day}T00:00:00.000Z`).getTime() - 5 * 3600 * 1000);

describe('sm2', () => {
  describe('ease factor', () => {
    it.each<[Sm2Grade, number]>([
      ['again', 1.96],
      ['hard', 2.36],
      ['good', 2.5],
      ['easy', 2.6],
    ])('%s: 2.5 → %d', (grade, expected) => {
      expect(nextEaseFactor(2.5, grade)).toBeCloseTo(expected, 10);
      expect(sm2(NEW_CARD, grade, NOW).easeFactor).toBeCloseTo(expected, 10);
    });

    it('never drops below the 1.3 floor', () => {
      expect(nextEaseFactor(1.3, 'again')).toBe(MIN_EASE_FACTOR);
      expect(nextEaseFactor(1.4, 'hard')).toBe(MIN_EASE_FACTOR);
      let card: Sm2State = NEW_CARD;
      for (let i = 0; i < 10; i++) card = sm2(card, 'again', NOW);
      expect(card.easeFactor).toBe(MIN_EASE_FACTOR);
      card = sm2({ ...card, repetitions: 3, intervalDays: 10 }, 'hard', NOW);
      expect(card.easeFactor).toBe(MIN_EASE_FACTOR);
    });

    it('has no upper cap (easy keeps adding 0.1)', () => {
      let ef = 2.5;
      for (let i = 0; i < 5; i++) ef = nextEaseFactor(ef, 'easy');
      expect(ef).toBeCloseTo(3.0, 10);
    });

    it('falls back to the default EF for a corrupt value', () => {
      expect(
        sm2({ ...NEW_CARD, easeFactor: Number.NaN }, 'good', NOW).easeFactor,
      ).toBe(2.5);
    });
  });

  describe('again (lapse)', () => {
    it('resets repetitions, zeroes the interval, counts a lapse and is due in 10 minutes', () => {
      const card: Sm2State = {
        easeFactor: 2.5,
        intervalDays: 15,
        repetitions: 4,
        lapses: 2,
      };
      const r = sm2(card, 'again', NOW);
      expect(r).toEqual({
        easeFactor: 1.96,
        intervalDays: 0,
        repetitions: 0,
        lapses: 3,
        dueAt: new Date(NOW.getTime() + RELEARN_DELAY_MS),
      });
    });

    it('relearns from interval 1 after a lapse', () => {
      const lapsed = sm2(
        { easeFactor: 2.5, intervalDays: 30, repetitions: 5, lapses: 0 },
        'again',
        NOW,
      );
      const r = sm2(lapsed, 'good', NOW);
      expect(r.intervalDays).toBe(1);
      expect(r.repetitions).toBe(1);
      expect(r.lapses).toBe(1);
    });

    it('does not mutate the input', () => {
      const card = { ...NEW_CARD };
      sm2(card, 'again', NOW);
      expect(card).toEqual(NEW_CARD);
    });
  });

  describe('interval growth', () => {
    it.each<Sm2Grade>(['hard', 'good', 'easy'])(
      '%s: first success → 1 day, second → 6 days',
      (grade) => {
        const first = sm2(NEW_CARD, grade, NOW);
        expect(first.intervalDays).toBe(1);
        expect(first.repetitions).toBe(1);
        expect(first.lapses).toBe(0);
        const second = sm2(first, grade, NOW);
        expect(second.intervalDays).toBe(6);
        expect(second.repetitions).toBe(2);
      },
    );

    it('multiplies by the updated EF from the third success on', () => {
      const card: Sm2State = {
        easeFactor: 2.5,
        intervalDays: 6,
        repetitions: 2,
        lapses: 0,
      };
      expect(sm2(card, 'hard', NOW).intervalDays).toBe(14); // 6 × 2.36 = 14.16
      expect(sm2(card, 'good', NOW).intervalDays).toBe(15); // 6 × 2.5
      expect(sm2(card, 'easy', NOW).intervalDays).toBe(16); // 6 × 2.6 = 15.6
    });

    it('follows the classic good-good-good-good sequence 1, 6, 15, 38', () => {
      let card: Sm2State = NEW_CARD;
      const seq: number[] = [];
      for (let i = 0; i < 4; i++) {
        card = sm2(card, 'good', NOW);
        seq.push(card.intervalDays);
      }
      expect(seq).toEqual([1, 6, 15, 38]);
      expect(card.easeFactor).toBe(2.5);
    });

    it('orders hard < good < easy for a mature card', () => {
      const card: Sm2State = {
        easeFactor: 2.2,
        intervalDays: 30,
        repetitions: 6,
        lapses: 1,
      };
      const p = sm2Preview(card, NOW);
      expect(p.again.intervalDays).toBe(0);
      expect(p.hard.intervalDays).toBeLessThan(p.good.intervalDays);
      expect(p.good.intervalDays).toBeLessThan(p.easy.intervalDays);
      expect(p.good.intervalDays).toBe(66); // 30 × 2.2
    });

    it('still grows at the EF floor', () => {
      const r = sm2(
        { easeFactor: 1.3, intervalDays: 10, repetitions: 3, lapses: 4 },
        'hard',
        NOW,
      );
      expect(r.intervalDays).toBe(13);
      expect(r.easeFactor).toBe(1.3);
    });
  });

  describe('dueAt (Asia/Tashkent day boundaries)', () => {
    it('is local midnight of today + interval', () => {
      expect(sm2(NEW_CARD, 'good', NOW).dueAt).toEqual(
        tashkentMidnight('2026-12-10'),
      );
      expect(
        sm2({ ...NEW_CARD, repetitions: 1, intervalDays: 1 }, 'good', NOW)
          .dueAt,
      ).toEqual(tashkentMidnight('2026-12-15'));
    });

    it('uses the Tashkent day, not the UTC day, late in the evening', () => {
      // 23:30 Toshkent = 18:30 UTC (hali 9-dekabr), 00:30 Toshkent = 19:30 UTC (10-dekabr)
      const lateEvening = new Date('2026-12-09T18:30:00.000Z');
      const afterMidnight = new Date('2026-12-09T19:30:00.000Z');
      expect(sm2(NEW_CARD, 'good', lateEvening).dueAt.toISOString()).toBe(
        '2026-12-09T19:00:00.000Z',
      );
      expect(sm2(NEW_CARD, 'good', afterMidnight).dueAt.toISOString()).toBe(
        '2026-12-10T19:00:00.000Z',
      );
    });

    it('crosses month and year boundaries', () => {
      const r = sm2(
        { easeFactor: 2.5, intervalDays: 10, repetitions: 3, lapses: 0 },
        'good',
        NOW,
      );
      expect(r.intervalDays).toBe(25);
      expect(r.dueAt).toEqual(tashkentMidnight('2027-01-03'));
    });
  });

  it('rejects an unknown grade', () => {
    expect(() => sm2(NEW_CARD, 'perfect' as Sm2Grade, NOW)).toThrow();
  });
});

describe('cardState', () => {
  it('classifies new, learning and mature cards', () => {
    expect(cardState({ lastReviewedAt: null, intervalDays: 0 })).toBe('new');
    expect(cardState({ lastReviewedAt: NOW, intervalDays: 0 })).toBe(
      'learning',
    );
    expect(cardState({ lastReviewedAt: NOW, intervalDays: 20 })).toBe(
      'learning',
    );
    expect(cardState({ lastReviewedAt: NOW, intervalDays: 21 })).toBe('mature');
  });
});
