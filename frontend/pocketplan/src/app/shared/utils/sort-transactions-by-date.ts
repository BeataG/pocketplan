import type { Transaction } from '../../core/models/transaction';

export function sortTransactionsByDate(
  transactions: readonly Transaction[],
): Transaction[] {
  return [...transactions].sort((a, b) => b.date.localeCompare(a.date));
}
