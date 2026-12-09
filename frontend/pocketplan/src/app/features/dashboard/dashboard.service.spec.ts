import { TestBed } from '@angular/core/testing';
import { DashboardService } from './dashboard.service';
import { mockTransactions } from '../../core/data/mock-transactions';

describe('DashboardService', () => {
  let service: DashboardService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [DashboardService],
    });

    service = TestBed.inject(DashboardService);
  });

  it('initializes with November 2026 selected', () => {
    expect(service.selectedMonth()).toBe('2026-11');
  });

  it('accepts a valid month and updates the selection', () => {
    expect(service.setSelectedMonth('2026-10')).toBe(true);
    expect(service.selectedMonth()).toBe('2026-10');
  });

  it('rejects an invalid month and preserves the previous selection', () => {
    expect(service.setSelectedMonth('2026-13')).toBe(false);
    expect(service.selectedMonth()).toBe('2026-11');
  });

  it('updates the transactions when the selected month changes', () => {
    expect(service.transactions()).toHaveLength(7);

    service.setSelectedMonth('2026-10');

    expect(service.transactions().map(({ id }) => id)).toEqual([
      'transaction-5',
      'transaction-6',
      'transaction-7',
    ]);
  });

  it('exposes transactions sorted by date in descending order', () => {
    expect(service.sortedTransactions().map(({ id }) => id)).toEqual([
      'transaction-10',
      'transaction-9',
      'transaction-8',
      'transaction-4',
      'transaction-3',
      'transaction-2',
      'transaction-1',
    ]);
  });

  it('updates sorted transactions when the selected month changes', () => {
    expect(service.sortedTransactions()).toHaveLength(7);

    service.setSelectedMonth('2026-10');

    expect(service.sortedTransactions().map(({ id }) => id)).toEqual([
      'transaction-7',
      'transaction-6',
      'transaction-5',
    ]);
  });

  it('does not modify the source transactions when sorting', () => {
    const originalTransactions = structuredClone(mockTransactions);

    service.sortedTransactions();

    expect(mockTransactions).toEqual(originalTransactions);
  });

  it('updates the summary to include only the selected month transactions', () => {
    expect(service.summary()).toEqual({
      income: 532500,
      expenses: 43949,
      balance: 488551,
    });

    service.setSelectedMonth('2026-10');

    expect(service.summary()).toEqual({
      income: 8500,
      expenses: 19399,
      balance: -10899,
    });
  });

  it('preserves the correct state when setting the selected month again', () => {
    expect(service.setSelectedMonth('2026-11')).toBe(true);

    expect(service.selectedMonth()).toBe('2026-11');
    expect(service.transactions()).toHaveLength(7);
    expect(service.summary()).toEqual({
      income: 532500,
      expenses: 43949,
      balance: 488551,
    });
  });
});
