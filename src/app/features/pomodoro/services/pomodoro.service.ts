import { computed, DestroyRef, effect, inject, Injectable, signal } from '@angular/core';
import { Title } from '@angular/platform-browser';
import {
  ALARM_SOUNDS,
  AlarmSoundConfig,
  AlarmSoundId,
  DEFAULT_DURATIONS,
  POMODORO_MODES,
  PomodoroDurations,
  PomodoroMode,
  PomodoroModeConfig,
} from '../models/pomodoro.model';
import { PomodoroAlarmService } from './pomodoro-alarm.service';

@Injectable({
  providedIn: 'root',
})
export class PomodoroService {
  private readonly destroyRef = inject(DestroyRef);
  private readonly alarmService = inject(PomodoroAlarmService);
  private readonly title = inject(Title);
  private intervalId: ReturnType<typeof setInterval> | null = null;

  readonly modes: readonly PomodoroModeConfig[] = POMODORO_MODES;
  readonly alarmSounds: readonly AlarmSoundConfig[] = ALARM_SOUNDS;

  readonly durations = signal<PomodoroDurations>({ ...DEFAULT_DURATIONS });
  readonly mode = signal<PomodoroMode>('pomodoro');
  readonly secondsLeft = signal<number>(DEFAULT_DURATIONS.pomodoro * 60);
  readonly running = signal<boolean>(false);
  readonly editing = signal<boolean>(false);
  readonly draft = signal<number>(DEFAULT_DURATIONS.pomodoro);
  readonly alarmSound = signal<AlarmSoundId>('bell');
  readonly draftSound = signal<AlarmSoundId>('bell');
  readonly sessions = signal<number>(0);

  readonly activeMode = computed<PomodoroModeConfig>(
    () => this.modes.find((item) => item.id === this.mode()) ?? this.modes[0],
  );

  readonly activeAlarmSound = computed<AlarmSoundConfig>(
    () => this.alarmSounds.find((item) => item.id === this.alarmSound()) ?? this.alarmSounds[0],
  );

  readonly totalSeconds = computed<number>(() => this.durations()[this.mode()] * 60);

  readonly progress = computed<number>(() => {
    const total = this.totalSeconds();
    if (total <= 0) return 0;
    return Math.min(1, Math.max(0, 1 - this.secondsLeft() / total));
  });

  readonly progressDegrees = computed<number>(() => this.progress() * 360);

  readonly minutesDisplay = computed<string>(() =>
    Math.floor(this.secondsLeft() / 60)
      .toString()
      .padStart(2, '0'),
  );

  readonly secondsDisplay = computed<string>(() =>
    (this.secondsLeft() % 60).toString().padStart(2, '0'),
  );

  readonly cycleDisplay = computed<string>(() => {
    const completed = this.sessions();
    const cycleNumber =
      this.mode() === 'pomodoro'
        ? (completed % 4) + 1
        : ((completed - 1 + 4) % 4) + 1;
    return String(cycleNumber).padStart(2, '0');
  });

  readonly pageTitle = computed<string>(
    () => `${this.minutesDisplay()}:${this.secondsDisplay()} — Foco — seu timer Pomodoro`,
  );

  constructor() {
    effect(() => {
      this.title.setTitle(this.pageTitle());
    });
    this.destroyRef.onDestroy(() => this.clearTimer());
  }

  changeMode(nextMode: PomodoroMode): void {
    this.stopTimer();
    this.mode.set(nextMode);
    this.secondsLeft.set(this.durations()[nextMode] * 60);
  }

  toggleRunning(): void {
    if (this.running()) {
      this.stopTimer();
      return;
    }

    if (this.secondsLeft() <= 0) {
      this.secondsLeft.set(this.durations()[this.mode()] * 60);
    }

    this.running.set(true);
    this.clearTimer();
    this.intervalId = setInterval(() => this.tick(), 1000);
  }

  resetTimer(): void {
    this.stopTimer();
    this.secondsLeft.set(this.durations()[this.mode()] * 60);
  }

  openSettings(): void {
    this.draft.set(this.durations()[this.mode()]);
    this.draftSound.set(this.alarmSound());
    this.editing.set(true);
  }

  closeSettings(): void {
    this.editing.set(false);
  }

  updateDraft(value: number): void {
    if (!Number.isFinite(value)) return;
    this.draft.set(value);
  }

  incrementDraft(): void {
    this.draft.update((value) => Math.min(120, value + 1));
  }

  decrementDraft(): void {
    this.draft.update((value) => Math.max(1, value - 1));
  }

  selectDraftSound(soundId: AlarmSoundId, preview = true): void {
    this.draftSound.set(soundId);
    if (preview) {
      this.alarmService.play(soundId);
    }
  }

  previewDraftSound(): void {
    this.alarmService.play(this.draftSound());
  }

  saveDuration(customDraft?: number): void {
    const rawValue = customDraft ?? this.draft();
    const safeDuration = Math.min(120, Math.max(1, Math.round(Number(rawValue) || 1)));
    const activeModeId = this.mode();

    this.stopTimer();
    this.durations.update((current) => ({
      ...current,
      [activeModeId]: safeDuration,
    }));
    this.draft.set(safeDuration);
    this.alarmSound.set(this.draftSound());
    this.secondsLeft.set(safeDuration * 60);
    this.editing.set(false);
  }

  private tick(): void {
    const current = this.secondsLeft();
    if (current <= 1) {
      this.completeCurrentPhase();
      return;
    }

    this.secondsLeft.set(current - 1);
  }

  private completeCurrentPhase(): void {
    this.stopTimer();
    this.alarmService.play(this.alarmSound());

    if (this.mode() === 'pomodoro') {
      const nextSessions = this.sessions() + 1;
      this.sessions.set(nextSessions);
      const nextBreakMode: PomodoroMode = nextSessions % 4 === 0 ? 'long' : 'short';
      this.changeMode(nextBreakMode);
      return;
    }

    this.changeMode('pomodoro');
  }

  private stopTimer(): void {
    this.running.set(false);
    this.clearTimer();
  }

  private clearTimer(): void {
    if (this.intervalId !== null) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
  }
}
