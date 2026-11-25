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
});
