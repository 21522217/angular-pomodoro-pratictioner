import { Routes } from '@angular/router';
import { PomodoroComponent } from './pomodoro/pomodoro.component';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'pomodoro',
    pathMatch: 'full',
  },
  {
    path: 'pomodoro',
    component: PomodoroComponent,
  },
  {
    path: '**',
    redirectTo: 'pomodoro',
  },
];
