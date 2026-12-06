import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import type { YearMonth } from '../../../../core/models/year-month';
import { shiftYearMonth } from '../../utils/shift-year-month';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-month-navigator',
  styleUrl: './month-navigator.scss',
  templateUrl: './month-navigator.html',
})
export class MonthNavigatorComponent {
  readonly month = input.required<YearMonth>();
  readonly monthChange = output<YearMonth>();

  protected readonly previousMonth = computed(() =>
    shiftYearMonth(this.month(), -1),
  );
  protected readonly nextMonth = computed(() =>
    shiftYearMonth(this.month(), 1),
  );
  protected readonly monthLabel = computed(() => {
    const date = new Date(`${this.month()}-01T00:00:00.000Z`);
    return new Intl.DateTimeFormat('pl-PL', {
      month: 'long',
      year: 'numeric',
      timeZone: 'UTC',
    }).format(date);
  });

  protected navigate(direction: -1 | 1): void {
    const month = shiftYearMonth(this.month(), direction);

    if (month !== null) {
      this.monthChange.emit(month);
    }
  }
}
