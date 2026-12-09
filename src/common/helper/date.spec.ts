import {
  addDays,
  dateToDay,
  dayToDate,
  diffDays,
  isDayString,
  startOfTashkentDay,
  tashkentDay,
} from './date';

describe('date helpers (Asia/Tashkent)', () => {
  it('maps instants to the Tashkent calendar day (UTC+5)', () => {
    expect(tashkentDay(new Date('2026-12-09T18:59:59.999Z'))).toBe(
      '2026-12-09',
    );
    expect(tashkentDay(new Date('2026-12-09T19:00:00.000Z'))).toBe(
      '2026-12-10',
    );
    expect(tashkentDay(new Date('2026-12-31T20:30:00.000Z'))).toBe(
      '2027-01-01',
    );
  });

  it('converts between day strings and @db.Date values', () => {
    expect(dayToDate('2026-12-09').toISOString()).toBe(
      '2026-12-09T00:00:00.000Z',
    );
    expect(dateToDay(new Date('2026-12-09T00:00:00.000Z'))).toBe('2026-12-09');
    expect(() => dayToDate('2026-13-01')).toThrow();
    expect(isDayString('2026-02-30')).toBe(false);
    expect(isDayString('2028-02-29')).toBe(true);
  });

  it('adds and diffs days across month/year boundaries', () => {
    expect(addDays('2026-12-31', 1)).toBe('2027-01-01');
    expect(addDays('2026-03-01', -1)).toBe('2026-02-28');
    expect(diffDays('2026-12-30', '2027-01-02')).toBe(3);
  });

  it('gives the UTC instant of Tashkent midnight', () => {
    expect(startOfTashkentDay('2026-12-10').toISOString()).toBe(
      '2026-12-09T19:00:00.000Z',
    );
  });
});
