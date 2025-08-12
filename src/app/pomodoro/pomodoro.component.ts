import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  signal,
  ViewChild,
  ElementRef,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { InputTextModule } from 'primeng/inputtext';
import { ProgressBarModule } from 'primeng/progressbar';
import { SelectButtonModule } from 'primeng/selectbutton';
import { SliderModule } from 'primeng/slider';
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
    SliderModule,
  ],
})
export class PomodoroComponent {
  timerOptions = [
    { label: 'Pomodoro', value: 'pomodoro' },
    { label: 'Short Break', value: 'short' },
    { label: 'Long Break', value: 'long' },
  ];

  soundEnabled = signal<boolean>(true);
  volume = signal<number>(80);

  timerType = signal('pomodoro');
  time = signal(25 * 60);
  running = signal(false);

  isDark = signal(false);

  private timer: any;
  @ViewChild('alarm') alarmRef!: ElementRef<HTMLAudioElement>;

  progressPercent = computed(() => {
    const initialTime = this.getInitialTime(this.timerType());
    return Math.floor(((initialTime - this.time()) / initialTime) * 100);
  });

  soundUrl = computed(() => {
    return 'sound-on.mp3';
  });

  constructor(public themeService: ThemeService) {
    effect(() => {
      this.time.set(this.getInitialTime(this.timerType()));
    });
  }

  toggleTheme() {
    this.isDark.update((v) => !v);
    this.themeService.toggleTheme();
  }

  startTimer() {
    if (this.running()) return;
    this.running.set(true);
    this.playSound();
    this.timer = setInterval(() => {
      if (this.time() > 0) {
        this.time.update((t) => t - 1);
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

  playSound() {
    if (this.soundEnabled()) {
      this.alarmRef.nativeElement.volume = this.volume() / 100;
      this.alarmRef.nativeElement.play();
    }
  }

  playAlarm() {
    this.playSound();
  }

  setVolume(value: number) {
    this.volume.set(value);
    this.alarmRef.nativeElement.volume = value / 100;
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
    return `${minutes.toString().padStart(2, '0')}:${secs
      .toString()
      .padStart(2, '0')}`;
  }
}
