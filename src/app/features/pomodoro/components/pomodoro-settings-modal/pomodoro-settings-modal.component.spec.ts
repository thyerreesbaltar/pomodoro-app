import { ComponentFixture, TestBed } from '@angular/core/testing';
import { vi } from 'vitest';
import { PomodoroAlarmService } from '../../services/pomodoro-alarm.service';
import { PomodoroService } from '../../services/pomodoro.service';
import { PomodoroSettingsModalComponent } from './pomodoro-settings-modal.component';

describe('PomodoroSettingsModalComponent', () => {
  let component: PomodoroSettingsModalComponent;
  let fixture: ComponentFixture<PomodoroSettingsModalComponent>;
  let service: PomodoroService;
  let alarmService: PomodoroAlarmService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PomodoroSettingsModalComponent],
    }).compileComponents();

    service = TestBed.inject(PomodoroService);
    alarmService = TestBed.inject(PomodoroAlarmService);
    service.openSettings();
    fixture = TestBed.createComponent(PomodoroSettingsModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create and display active mode label and sound options', () => {
    expect(component).toBeTruthy();
    const description = fixture.nativeElement.querySelector('.modal-description');
    expect(description?.textContent).toContain('Pomodoro');

    const soundOptions = fixture.nativeElement.querySelectorAll('.sound-option');
    expect(soundOptions.length).toBe(service.alarmSounds.length);
  });

  it('should select alarm sound, preview it, and persist on save', () => {
    const playSpy = vi.spyOn(alarmService, 'play');

    service.selectDraftSound('chime');
    expect(service.draftSound()).toBe('chime');
    expect(playSpy).toHaveBeenCalledWith('chime');

    service.updateDraft(30);
    component.onSubmit();
    expect(service.durations().pomodoro).toBe(30);
    expect(service.alarmSound()).toBe('chime');
    expect(service.editing()).toBe(false);
  });
});
