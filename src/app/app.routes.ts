import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./features/pomodoro/pages/pomodoro-page.component').then(
        (m) => m.PomodoroPageComponent,
      ),
  },
  {
    path: '**',
    redirectTo: '',
  },
];
