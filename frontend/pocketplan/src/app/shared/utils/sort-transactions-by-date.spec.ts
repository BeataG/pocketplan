import { TransactionType, type Transaction } from '../../core/models/transaction';
import { sortTransactionsByDate } from "./sort-transactions-by-date";

describe('sortTransactionsByDate', () => {
  it('sorts transactions by date', () => {
    const transactions: readonly Transaction[] = [
      {
        id: 'income-1',
        type: TransactionType.Income,
        amount: 12550,
        categoryId: 'salary',
        date: '2026-11-01',
        description: 'Salary',
      },
      {
        id: 'income-2',
        type: TransactionType.Income,
        amount: 2500,
        categoryId: 'other-income',
        date: '2026-11-02',
        description: 'Sale',
      },
    ];

    expect(sortTransactionsByDate(transactions)).toEqual([
      {
        id: 'income-2',
        type: TransactionType.Income,
        amount: 2500,
        categoryId: 'other-income',
        date: '2026-11-02',
        description: 'Sale',
      },
      {
        id: 'income-1',
        type: TransactionType.Income,
        amount: 12550,
        categoryId: 'salary',
        date: '2026-11-01',
        description: 'Salary',
      },

    ]);
  });
  it('sorts transactions with edge cases by date', () => {
    const transactions: readonly Transaction[] = [
      {
        id: 'income-1',
        type: TransactionType.Income,
        amount: 12550,
        categoryId: 'salary',
        date: '2026-10-31',
        description: 'Salary',
      },
      {
        id: 'income-2',
        type: TransactionType.Income,
        amount: 2500,
        categoryId: 'other-income',
        date: '2026-11-01',
        description: 'Sale',
      },
    ];

    expect(sortTransactionsByDate(transactions)).toEqual([
      {
        id: 'income-2',
        type: TransactionType.Income,
        amount: 2500,
        categoryId: 'other-income',
        date: '2026-11-01',
        description: 'Sale',
      },
      {
        id: 'income-1',
        type: TransactionType.Income,
        amount: 12550,
        categoryId: 'salary',
        date: '2026-10-31',
        description: 'Salary',
      },

    ]);
  });
  it('sorts transactions with same date by date', () => {
    const transactions: readonly Transaction[] = [
      {
        id: 'income-1',
        type: TransactionType.Income,
        amount: 12550,
        categoryId: 'salary',
        date: '2026-11-01',
        description: 'Salary',
      },
      {
        id: 'income-2',
        type: TransactionType.Income,
        amount: 2500,
        categoryId: 'other-income',
        date: '2026-11-01',
        description: 'Sale',
      },
    ];

    expect(sortTransactionsByDate(transactions)).toEqual([
      {
        id: 'income-1',
        type: TransactionType.Income,
        amount: 12550,
        categoryId: 'salary',
        date: '2026-11-01',
        description: 'Salary',
      },
      {
        id: 'income-2',
        type: TransactionType.Income,
        amount: 2500,
        categoryId: 'other-income',
        date: '2026-11-01',
        description: 'Sale',
      },
    ]);
  });
  it('sorts transactions with different years by date', () => {
    const transactions: readonly Transaction[] = [
      {
        id: 'income-1',
        type: TransactionType.Income,
        amount: 12550,
        categoryId: 'salary',
        date: '2025-11-01',
        description: 'Salary',
      },
      {
        id: 'income-2',
        type: TransactionType.Income,
        amount: 2500,
        categoryId: 'other-income',
        date: '2026-11-01',
        description: 'Sale',
      },
    ];

    expect(sortTransactionsByDate(transactions)).toEqual([
      {
        id: 'income-2',
        type: TransactionType.Income,
        amount: 2500,
        categoryId: 'other-income',
        date: '2026-11-01',
        description: 'Sale',
      },
      {
        id: 'income-1',
        type: TransactionType.Income,
        amount: 12550,
        categoryId: 'salary',
        date: '2025-11-01',
        description: 'Salary',
      },
    ]);
  });
  it('does not mutate the input transactions', () => {
      const transactions: readonly Transaction[] = [
        {
          id: 'income-1',
          type: TransactionType.Income,
          amount: 10000,
          categoryId: 'salary',
          date: '2026-11-01',
          description: 'Salary',
        },
        {
          id: 'expense-1',
          type: TransactionType.Expense,
          amount: 3500,
          categoryId: 'groceries',
          date: '2026-11-02',
          description: 'Groceries',
        },
      ];
      const originalTransactions = structuredClone(transactions);

      sortTransactionsByDate(transactions);

      expect(transactions).toEqual(originalTransactions);
  });
  it('returns empty array for empty array', () => {
    const transactions: readonly Transaction[] = [];
    expect(sortTransactionsByDate(transactions)).toEqual([]);
  });
});
