import type { YearMonth } from '../../../core/models/year-month';
import { parseYearMonth } from '../../../core/utils/parse-year-month';
import type { Transaction } from '../../../core/models/transaction';
import { sortTransactionsByDate } from '../../../shared/utils/sort-transactions-by-date';
import type { TransactionMonthGroup } from '../models/transaction-month-group';

export function groupTransactionsByMonth(
  transactions: readonly Transaction[],
): readonly TransactionMonthGroup[] {
  const groups = new Map<YearMonth, Transaction[]>();

  for (const transaction of sortTransactionsByDate(transactions)) {
    const month = parseYearMonth(transaction.date.slice(0, 7));

    if (month === null) {
      throw new Error(`Transaction has an invalid calendar month: ${transaction.date}`);
    }

    const monthTransactions = groups.get(month);

    if (monthTransactions) {
      monthTransactions.push(transaction);
    } else {
      groups.set(month, [transaction]);
    }
  }

  return [...groups].map(([month, monthTransactions]) => ({
    month,
    transactions: monthTransactions,
  }));
}
