import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IconComponent } from '../../../../shared/components/icon/icon.component';
import { PomodoroService } from '../../services/pomodoro.service';

@Component({
  selector: 'app-pomodoro-settings-modal',
  imports: [FormsModule, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './pomodoro-settings-modal.component.html',
  styleUrl: './pomodoro-settings-modal.component.scss',
})
export class PomodoroSettingsModalComponent {
  protected readonly pomodoro = inject(PomodoroService);

  onBackdropMouseDown(event: MouseEvent): void {
    if (event.target === event.currentTarget) {
      this.pomodoro.closeSettings();
    }
  }

  onSubmit(): void {
    this.pomodoro.saveDuration();
  }
}
