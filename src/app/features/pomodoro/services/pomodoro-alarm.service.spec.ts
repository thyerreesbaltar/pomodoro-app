import { TestBed } from '@angular/core/testing';
import { PomodoroAlarmService } from './pomodoro-alarm.service';

describe('PomodoroAlarmService', () => {
  let service: PomodoroAlarmService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PomodoroAlarmService);
  });

  it('should be created and safely handle playback when mute is selected', () => {
    expect(service).toBeTruthy();
    expect(() => service.play('mute')).not.toThrow();
  });

  it('should schedule tones with extended (+1s) durations for bell, chime, marimba, and digital', () => {
    const stops: number[] = [];
    const mockCtx = {
      state: 'running',
      currentTime: 0,
      destination: {},
      resume: () => Promise.resolve(),
      createOscillator: () => ({
        type: 'sine',
        frequency: { setValueAtTime: () => undefined },
        connect: () => undefined,
        start: () => undefined,
        stop: (time: number) => stops.push(time),
      }),
      createGain: () => ({
        gain: {
          setValueAtTime: () => undefined,
          exponentialRampToValueAtTime: () => undefined,
        },
        connect: () => undefined,
      }),
    } as unknown as AudioContext;

    (service as unknown as { audioContext: AudioContext }).audioContext = mockCtx;

    stops.length = 0;
    service.play('bell');
    expect(Math.max(...stops)).toBeCloseTo(4.83, 1);

    stops.length = 0;
    service.play('chime');
    expect(Math.max(...stops)).toBeCloseTo(4.34, 1);

    stops.length = 0;
    service.play('marimba');
    expect(Math.max(...stops)).toBeCloseTo(4.31, 1);

    stops.length = 0;
    service.play('digital');
    expect(Math.max(...stops)).toBeCloseTo(3.7, 1);
  });
});
