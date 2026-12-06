import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { MonthNavigatorComponent } from './components/month-navigator/month-navigator';
import { SummaryCardComponent } from './components/summary-card/summary-card';
import { DashboardService } from './dashboard.service';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [MonthNavigatorComponent, SummaryCardComponent],
  providers: [DashboardService],
  selector: 'app-dashboard-page',
  styleUrl: './dashboard-page.scss',
  templateUrl: './dashboard-page.html',
})
export class DashboardPage {
  protected readonly dashboardService = inject(DashboardService);
}
