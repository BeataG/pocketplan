import { TestBed } from '@angular/core/testing';
import { mockTransactions } from '../../core/data/mock-transactions';
import { TransactionsService } from './transactions.service';

describe('TransactionsService', () => {
  let service: TransactionsService;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [TransactionsService] });
    service = TestBed.inject(TransactionsService);
  });

  it('sorts month groups and their transactions newest first', () => {
    expect(service.monthlyTransactions.map(({ month }) => month)).toEqual([
      '2027-01',
      '2026-12',
      '2026-11',
      '2026-10',
    ]);
    expect(service.monthlyTransactions[1].transactions.map(({ id }) => id)).toEqual([
      'transaction-13',
      'transaction-12',
      'transaction-11',
    ]);
  });

  it('does not create groups for months without transactions', () => {
    expect(service.monthlyTransactions.map(({ month }) => month)).not.toContain('2026-09');
  });

  it('does not mutate the source transactions', () => {
    const originalTransactions = structuredClone(mockTransactions);

    expect(service.monthlyTransactions).toHaveLength(4);
    expect(mockTransactions).toEqual(originalTransactions);
  });
});
