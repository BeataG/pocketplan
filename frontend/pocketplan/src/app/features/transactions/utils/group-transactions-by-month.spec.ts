import { TransactionType, type Transaction } from '../../../core/models/transaction';
import { groupTransactionsByMonth } from './group-transactions-by-month';

describe('groupTransactionsByMonth', () => {
  const transactions: readonly Transaction[] = [
    {
      id: 'january-2025', type: TransactionType.Income, amount: 1000,
      categoryId: 'salary', date: '2025-01-04', description: 'Income',
    },
    {
      id: 'november-1', type: TransactionType.Expense, amount: 500,
      categoryId: 'groceries', date: '2026-11-05', description: 'Groceries',
    },
    {
      id: 'january-2026', type: TransactionType.Expense, amount: 300,
      categoryId: 'transport', date: '2026-01-05', description: 'Transport',
    },
    {
      id: 'november-2', type: TransactionType.Income, amount: 800,
      categoryId: 'salary', date: '2026-11-20', description: 'Income',
    },
  ];

  it('sorts month groups and transactions newest first', () => {
    expect(groupTransactionsByMonth(transactions)).toEqual([
      { month: '2026-11', transactions: [transactions[3], transactions[1]] },
      { month: '2026-01', transactions: [transactions[2]] },
      { month: '2025-01', transactions: [transactions[0]] },
    ]);
  });

  it('groups transactions that belong to the same month', () => {
    expect(groupTransactionsByMonth(transactions)[0].transactions).toHaveLength(2);
  });

  it('preserves input order for transactions with identical dates', () => {
    const sameDateTransactions: readonly Transaction[] = [
      {
        id: 'first', type: TransactionType.Income, amount: 1000,
        categoryId: 'salary', date: '2026-11-05', description: 'First',
      },
      {
        id: 'second', type: TransactionType.Expense, amount: 500,
        categoryId: 'groceries', date: '2026-11-05', description: 'Second',
      },
    ];

    expect(groupTransactionsByMonth(sameDateTransactions)[0].transactions.map(({ id }) => id))
      .toEqual(['first', 'second']);
  });

  it('does not create groups for months without transactions', () => {
    expect(groupTransactionsByMonth(transactions).map(({ month }) => month)).not.toContain('2026-02');
  });

  it('returns an empty list when there are no transactions', () => {
    expect(groupTransactionsByMonth([])).toEqual([]);
  });

  it('throws an error when a transaction has an invalid month in its date', () => {
    const invalidMonthTransactions: readonly Transaction[] = [
      {
        id: 'invalid-month', type: TransactionType.Expense, amount: 500,
        categoryId: 'groceries', date: '2026-13-05', description: 'Invalid date',
      },
    ];

    expect(() => groupTransactionsByMonth(invalidMonthTransactions)).toThrow(
      'Transaction has an invalid calendar month: 2026-13-05',
    );
  });

  it('does not mutate the input transactions', () => {
    const originalTransactions = structuredClone(transactions);

    groupTransactionsByMonth(transactions);

    expect(transactions).toEqual(originalTransactions);
  });
});
