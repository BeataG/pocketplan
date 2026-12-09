import type { YearMonth } from '../../../core/models/year-month';
import type { Transaction } from '../../../core/models/transaction';

export interface TransactionMonthGroup {
  readonly month: YearMonth;
  readonly transactions: readonly Transaction[];
}
