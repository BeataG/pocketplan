import { computed, Injectable, signal } from '@angular/core';
import { parseYearMonth } from '../../core/utils/parse-year-month';
import type { YearMonth } from '../../core/models/year-month';
import { mockTransactions } from '../../core/data/mock-transactions';
import type { Transaction } from '../../core/models/transaction';
import { calculateSummary } from './utils/calculate-summary';
import { filterTransactionsByMonth } from './utils/filter-transactions-by-month';
import { sortTransactionsByDate } from '../../shared/utils/sort-transactions-by-date';

function getInitialMonth(): YearMonth {
  const month = parseYearMonth('2026-11');

  if (month === null) {
    throw new Error('The configured initial dashboard month is invalid.');
  }

  return month;
}

@Injectable()
export class DashboardService {
  private readonly selectedMonthState = signal<YearMonth>(getInitialMonth());

  readonly selectedMonth = this.selectedMonthState.asReadonly();
  readonly transactions = computed<readonly Transaction[]>(() =>
    filterTransactionsByMonth(mockTransactions, this.selectedMonthState()),
  );
  readonly summary = computed(() => calculateSummary(this.transactions()));
  readonly sortedTransactions = computed<readonly Transaction[]>(() =>
    sortTransactionsByDate(this.transactions())
  );

  setSelectedMonth(value: string): boolean {
    const month = parseYearMonth(value);

    if (month === null) {
      return false;
    }

    this.selectedMonthState.set(month);
    return true;
  }
}
