import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { IconComponent } from '../../../../shared/components/icon/icon.component';
import { PomodoroService } from '../../services/pomodoro.service';

@Component({
  selector: 'app-pomodoro-header',
  imports: [IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './pomodoro-header.component.html',
  styleUrl: './pomodoro-header.component.scss',
})
export class PomodoroHeaderComponent {
  protected readonly pomodoro = inject(PomodoroService);
}
