import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import type { YearMonth } from '../../../../core/models/year-month';
import { TransactionListComponent } from '../../../../shared/components/transaction-list/transaction-list';
import type { TransactionMonthGroup } from '../../models/transaction-month-group';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [TransactionListComponent],
  selector: 'app-transaction-history',
  styleUrl: './transaction-history.scss',
  templateUrl: './transaction-history.html',
})
export class TransactionHistoryComponent {
  readonly monthlyTransactions = input.required<readonly TransactionMonthGroup[]>();

  private readonly monthFormatter = new Intl.DateTimeFormat('pl-PL', {
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });

  protected formatMonth(month: YearMonth): string {
    return this.monthFormatter.format(new Date(`${month}-01T00:00:00.000Z`));
  }
}
