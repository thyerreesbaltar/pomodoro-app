import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PomodoroService } from '../../services/pomodoro.service';
import { PomodoroHeaderComponent } from './pomodoro-header.component';

describe('PomodoroHeaderComponent', () => {
  let component: PomodoroHeaderComponent;
  let fixture: ComponentFixture<PomodoroHeaderComponent>;
  let service: PomodoroService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PomodoroHeaderComponent],
    }).compileComponents();

    service = TestBed.inject(PomodoroService);
    fixture = TestBed.createComponent(PomodoroHeaderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create and display plural cycles for 0 sessions', () => {
    expect(component).toBeTruthy();
    const pill = fixture.nativeElement.querySelector('.session-pill');
    expect(pill?.textContent?.trim()).toContain('0 ciclos concluídos');
  });

  it('should display singular cycle for 1 session', () => {
    service.sessions.set(1);
    fixture.detectChanges();
    const pill = fixture.nativeElement.querySelector('.session-pill');
    expect(pill?.textContent?.trim()).toContain('1 ciclo concluído');
  });
});
