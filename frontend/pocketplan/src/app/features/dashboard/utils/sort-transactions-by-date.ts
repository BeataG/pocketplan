import { Transaction } from "../models/transaction";

export function sortTransactionsByDate(
  transactions: readonly Transaction[],
): Transaction[] {
  return [...transactions].sort((a, b) => b.date.localeCompare(a.date));
}
