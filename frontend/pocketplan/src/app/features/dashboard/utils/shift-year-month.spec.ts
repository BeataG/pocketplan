import { parseYearMonth } from '../../../core/utils/parse-year-month';
import { shiftYearMonth } from './shift-year-month';

function toYearMonth(value: string) {
  const month = parseYearMonth(value);

  if (month === null) {
    throw new Error(`Invalid test month: ${value}`);
  }

  return month;
}

describe('shiftYearMonth', () => {
  it('shifts to the previous month within the same year', () => {
    expect(shiftYearMonth(toYearMonth('2026-11'), -1)).toBe('2026-10');
  });

  it('shifts to the next month within the same year', () => {
    expect(shiftYearMonth(toYearMonth('2026-11'), 1)).toBe('2026-12');
  });

  it('moves from December to January of the next year', () => {
    expect(shiftYearMonth(toYearMonth('2026-12'), 1)).toBe('2027-01');
  });

  it('moves from January to December of the previous year', () => {
    expect(shiftYearMonth(toYearMonth('2027-01'), -1)).toBe('2026-12');
  });

  it('returns null before the first supported month', () => {
    expect(shiftYearMonth(toYearMonth('0000-01'), -1)).toBeNull();
    expect(shiftYearMonth(toYearMonth('0000-02'), -1)).toBe('0000-01');
  });

  it('returns null after the last supported month', () => {
    expect(shiftYearMonth(toYearMonth('9999-12'), 1)).toBeNull();
    expect(shiftYearMonth(toYearMonth('9999-11'), 1)).toBe('9999-12');
  });
});
