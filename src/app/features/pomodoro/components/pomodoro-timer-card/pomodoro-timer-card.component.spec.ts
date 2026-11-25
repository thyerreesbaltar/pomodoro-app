import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PomodoroService } from '../../services/pomodoro.service';
import { PomodoroTimerCardComponent } from './pomodoro-timer-card.component';

describe('PomodoroTimerCardComponent', () => {
  let component: PomodoroTimerCardComponent;
  let fixture: ComponentFixture<PomodoroTimerCardComponent>;
  let service: PomodoroService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PomodoroTimerCardComponent],
    }).compileComponents();

    service = TestBed.inject(PomodoroService);
    fixture = TestBed.createComponent(PomodoroTimerCardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create and display timer digits from service', () => {
    expect(component).toBeTruthy();
    const digits = fixture.nativeElement.querySelector('.timer-digits');
    expect(digits?.textContent?.replace(/\s+/g, '')).toBe('25:00');
  });

  it('should compute conic-gradient ringBackground from progressDegrees', () => {
    service.secondsLeft.set(service.totalSeconds() * 0.75);
    fixture.detectChanges();

    expect(component.ringBackground()).toBe(
      'conic-gradient(#e47d62 90deg, #f0e8e1 90deg)',
    );
  });
});
