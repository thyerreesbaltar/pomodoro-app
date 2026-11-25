import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { IconComponent } from '../../../shared/components/icon/icon.component';
import { PomodoroFooterComponent } from '../components/pomodoro-footer/pomodoro-footer.component';
import { PomodoroHeaderComponent } from '../components/pomodoro-header/pomodoro-header.component';
import { PomodoroSettingsModalComponent } from '../components/pomodoro-settings-modal/pomodoro-settings-modal.component';
import { PomodoroTimerCardComponent } from '../components/pomodoro-timer-card/pomodoro-timer-card.component';
import { PomodoroService } from '../services/pomodoro.service';

@Component({
  selector: 'app-pomodoro-page',
  imports: [
    IconComponent,
    PomodoroHeaderComponent,
    PomodoroTimerCardComponent,
    PomodoroFooterComponent,
    PomodoroSettingsModalComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './pomodoro-page.component.html',
  styleUrl: './pomodoro-page.component.scss',
})
export class PomodoroPageComponent {
  protected readonly pomodoro = inject(PomodoroService);
}
