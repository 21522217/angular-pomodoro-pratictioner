import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  signal,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { InputTextModule } from 'primeng/inputtext';
import { ProgressBarModule } from 'primeng/progressbar';
import { SelectButtonModule } from 'primeng/selectbutton';
import { ThemeService } from '../theme.service';

@Component({
  selector: 'app-pomodoro',
  templateUrl: './pomodoro.component.html',
  styleUrl: './pomodoro.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    CardModule,
    ButtonModule,
    SelectButtonModule,
    FormsModule,
    InputTextModule,
    ProgressBarModule,
  ],
})
export class PomodoroComponent {
  timerOptions = [
    { label: 'Pomodoro', value: 'pomodoro' },
    { label: 'Short Break', value: 'short' },
    { label: 'Long Break', value: 'long' },
  ];

  timerType = signal('pomodoro');
  time = signal(25 * 60);
  running = signal(false);
  private timer: any;

  progress = computed(() => {
    const initialTime = this.getInitialTime(this.timerType());
    return ((initialTime - this.time()) / initialTime) * 100;
  });

  constructor(public themeService: ThemeService) {
    effect(() => {
      this.time.set(this.getInitialTime(this.timerType()));
    });
  }

  startTimer() {
    if (this.running()) return;
    this.running.set(true);
    this.timer = setInterval(() => {
      if (this.time() > 0) {
        this.time.update(t => t - 1);
      } else {
        this.stopTimer();
      }
    }, 1000);
  }

  stopTimer() {
    clearInterval(this.timer);
    this.running.set(false);
  }

  resetTimer() {
    this.stopTimer();
    this.time.set(this.getInitialTime(this.timerType()));
  }

  changeTimerType(timerType: string): void {
    this.timerType.set(timerType);
    if (!this.running()) {
      this.resetTimer();
    }
  }

  private getInitialTime(timerType: string): number {
    switch (timerType) {
      case 'pomodoro':
        return 25 * 60;
      case 'short':
        return 5 * 60;
      case 'long':
        return 15 * 60;
      default:
        return 25 * 60;
    }
  }

  formatTime(seconds: number): string {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  }
}