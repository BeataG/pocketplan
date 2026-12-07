import { CurrencyPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, input } from '@angular/core';

export type SummaryCardVariant = 'income' | 'expense' | 'balance';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CurrencyPipe],
  selector: 'app-summary-card',
  styleUrl: './summary-card.scss',
  templateUrl: './summary-card.html',
})
export class SummaryCardComponent {
  readonly title = input.required<string>();
  /** Monetary amount in integer grosze. */
  readonly amount = input.required<number>();
  readonly variant = input.required<SummaryCardVariant>();
}
