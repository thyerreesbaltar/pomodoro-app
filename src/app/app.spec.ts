import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { vi } from 'vitest';
import { App } from './app';
import { routes } from './app.routes';
import { PomodoroPageComponent } from './features/pomodoro/pages/pomodoro-page.component';
import { PomodoroAlarmService } from './features/pomodoro/services/pomodoro-alarm.service';
import { PomodoroService } from './features/pomodoro/services/pomodoro.service';

describe('Pomodoro Application', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App, PomodoroPageComponent],
      providers: [provideRouter(routes)],
    }).compileComponents();
  });

  it('should create the root app', () => {
    const fixture = TestBed.createComponent(App);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should render the Pomodoro page with initial 25:00 timer', () => {
    const fixture = TestBed.createComponent(PomodoroPageComponent);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('h1')?.textContent).toContain('Um passo de cada vez.');
    expect(compiled.querySelector('.timer-digits')?.textContent?.replace(/\s+/g, '')).toBe('25:00');
  });

  it('should switch modes and update custom duration via PomodoroService', () => {
    const service = TestBed.inject(PomodoroService);

    service.changeMode('short');
    expect(service.mode()).toBe('short');
    expect(service.minutesDisplay()).toBe('05');

    service.openSettings();
    expect(service.editing()).toBe(true);

    service.updateDraft(10);
    service.saveDuration();
    expect(service.editing()).toBe(false);
    expect(service.durations().short).toBe(10);
    expect(service.minutesDisplay()).toBe('10');
  });

  it('should trigger the chosen alarm sound when timer reaches 0', () => {
    vi.useFakeTimers();
    try {
      const service = TestBed.inject(PomodoroService);
      const alarmService = TestBed.inject(PomodoroAlarmService);
      const playSpy = vi.spyOn(alarmService, 'play');

      service.openSettings();
      service.selectDraftSound('marimba', false);
      service.saveDuration();

      service.secondsLeft.set(1);
      service.toggleRunning();
      vi.advanceTimersByTime(1000);

      expect(service.mode()).toBe('short');
      expect(service.secondsLeft()).toBe(300);
      expect(service.running()).toBe(false);
      expect(playSpy).toHaveBeenCalledWith('marimba');
    } finally {
      vi.useRealTimers();
    }
  });
});
