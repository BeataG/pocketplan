import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { TransactionHistoryComponent } from './components/transaction-history/transaction-history';
import { TransactionsService } from './transactions.service';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [TransactionHistoryComponent],
  providers: [TransactionsService],
  selector: 'app-transactions-page',
  styleUrl: './transactions-page.scss',
  templateUrl: './transactions-page.html',
})
export class TransactionsPage {
  protected readonly transactionsService = inject(TransactionsService);
}
