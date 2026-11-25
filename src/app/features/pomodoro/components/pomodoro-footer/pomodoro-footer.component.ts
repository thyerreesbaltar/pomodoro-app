import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-pomodoro-footer',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './pomodoro-footer.component.html',
  styleUrl: './pomodoro-footer.component.scss',
})
export class PomodoroFooterComponent {}
