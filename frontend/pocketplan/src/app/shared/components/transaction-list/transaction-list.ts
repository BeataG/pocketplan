import { CurrencyPipe, registerLocaleData } from '@angular/common';

import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import type { Transaction } from '../../../core/models/transaction';



@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CurrencyPipe],
  selector: 'app-transaction-list',
  styleUrl: './transaction-list.scss',
  templateUrl: './transaction-list.html',
})
export class TransactionListComponent {
  readonly transactions = input.required<readonly Transaction[]>();

  private readonly dateFormatter = new Intl.DateTimeFormat('pl-PL', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  });

  protected formatDate(date: string): string {
    return this.dateFormatter.format(new Date(`${date}T00:00:00.000Z`));
  }
}
