import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { IconComponent } from '../../../../shared/components/icon/icon.component';
import { PomodoroService } from '../../services/pomodoro.service';

@Component({
  selector: 'app-pomodoro-timer-card',
  imports: [IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './pomodoro-timer-card.component.html',
  styleUrl: './pomodoro-timer-card.component.scss',
})
export class PomodoroTimerCardComponent {
  protected readonly pomodoro = inject(PomodoroService);

  readonly ringBackground = computed(
    () =>
      `conic-gradient(#e47d62 ${this.pomodoro.progressDegrees()}deg, #f0e8e1 ${this.pomodoro.progressDegrees()}deg)`,
  );
}
