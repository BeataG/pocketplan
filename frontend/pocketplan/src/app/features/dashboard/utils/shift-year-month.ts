import type { YearMonth } from '../../../core/models/year-month';
import { parseYearMonth } from '../../../core/utils/parse-year-month';

export function shiftYearMonth(
  month: YearMonth,
  direction: -1 | 1,
): YearMonth | null {
  const year = Number(month.slice(0, 4));
  let monthNumber = Number(month.slice(5, 7)) + direction;
  let shiftedYear = year;

  if (monthNumber === 0) {
    monthNumber = 12;
    shiftedYear -= 1;
  } else if (monthNumber === 13) {
    monthNumber = 1;
    shiftedYear += 1;
  }

  if (shiftedYear < 0 || shiftedYear > 9999) {
    return null;
  }

  const shiftedMonth = `${String(shiftedYear).padStart(4, '0')}-${String(monthNumber).padStart(2, '0')}`;
  return parseYearMonth(shiftedMonth);
}
