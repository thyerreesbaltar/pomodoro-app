import { TestBed } from '@angular/core/testing';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { PomodoroAlarmService } from './pomodoro-alarm.service';
import { PomodoroService } from './pomodoro.service';

describe('PomodoroService', () => {
  let service: PomodoroService;
  let alarmService: PomodoroAlarmService;

  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-01-01T00:00:00Z'));

    TestBed.configureTestingModule({});
    service = TestBed.inject(PomodoroService);
    alarmService = TestBed.inject(PomodoroAlarmService);
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('should count down accurately based on wall-clock time without accumulating drift', () => {
    service.toggleRunning();
    expect(service.running()).toBe(true);
    expect(service.secondsLeft()).toBe(1500);

    vi.advanceTimersByTime(1000);
    expect(service.secondsLeft()).toBe(1499);

    vi.advanceTimersByTime(59000);
    expect(service.secondsLeft()).toBe(1440);
  });

  it('should preserve sub-second progress across pause and resume', () => {
    service.toggleRunning();

    // Advance 600ms (still showing 1500s) and pause
    vi.advanceTimersByTime(600);
    expect(service.secondsLeft()).toBe(1500);
    service.toggleRunning();
    expect(service.running()).toBe(false);

    // Wait 5 seconds while paused
    vi.advanceTimersByTime(5000);
    expect(service.secondsLeft()).toBe(1500);

    // Resume and advance remaining 400ms to complete the first second
    service.toggleRunning();
    vi.advanceTimersByTime(400);
    expect(service.secondsLeft()).toBe(1499);
  });

  it('should recover immediately after background tab throttling when clock jumps ahead', () => {
    service.toggleRunning();

    // Simulate browser throttling where Date.now() jumps 45 seconds ahead before next callback
    vi.setSystemTime(new Date('2026-01-01T00:00:45Z'));
    document.dispatchEvent(new Event('visibilitychange'));

    expect(service.secondsLeft()).toBe(1455);
  });

  it('should complete phase and transition to short break when time reaches zero', () => {
    const playSpy = vi.spyOn(alarmService, 'play').mockImplementation(() => undefined);

    service.secondsLeft.set(2);
    service.toggleRunning();

    vi.advanceTimersByTime(2000);

    expect(playSpy).toHaveBeenCalledWith('bell');
    expect(service.running()).toBe(false);
    expect(service.mode()).toBe('short');
    expect(service.sessions()).toBe(1);
    expect(service.secondsLeft()).toBe(300);
  });
});
