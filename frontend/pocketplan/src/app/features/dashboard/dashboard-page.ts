import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { MonthNavigatorComponent } from './components/month-navigator/month-navigator';
import { SummaryCardComponent } from './components/summary-card/summary-card';
import { TransactionListComponent } from '../../shared/components/transaction-list/transaction-list';
import { DashboardService } from './dashboard.service';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [MonthNavigatorComponent, SummaryCardComponent, TransactionListComponent],
  providers: [DashboardService],
  selector: 'app-dashboard-page',
  styleUrl: './dashboard-page.scss',
  templateUrl: './dashboard-page.html',
})
export class DashboardPage {
  protected readonly dashboardService = inject(DashboardService);

  readonly recentTransactions = computed(() => this.dashboardService.sortedTransactions().slice(0, 5));
}
