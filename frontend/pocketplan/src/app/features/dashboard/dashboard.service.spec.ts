import { TestBed } from '@angular/core/testing';
import { DashboardService } from './dashboard.service';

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
    expect(service.transactions()).toHaveLength(4);

    service.setSelectedMonth('2026-10');

    expect(service.transactions()).toEqual([]);
  });

  it('updates the summary to include only the selected month transactions', () => {
    expect(service.summary()).toEqual({
      income: 532500,
      expenses: 24950,
      balance: 507550,
    });

    service.setSelectedMonth('2026-10');

    expect(service.summary()).toEqual({
      income: 0,
      expenses: 0,
      balance: 0,
    });
  });

  it('preserves the correct state when setting the selected month again', () => {
    expect(service.setSelectedMonth('2026-11')).toBe(true);

    expect(service.selectedMonth()).toBe('2026-11');
    expect(service.transactions()).toHaveLength(4);
    expect(service.summary()).toEqual({
      income: 532500,
      expenses: 24950,
      balance: 507550,
    });
  });
});
