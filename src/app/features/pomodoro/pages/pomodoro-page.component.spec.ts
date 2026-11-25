import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PomodoroPageComponent } from './pomodoro-page.component';

describe('PomodoroPageComponent', () => {
  let component: PomodoroPageComponent;
  let fixture: ComponentFixture<PomodoroPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PomodoroPageComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(PomodoroPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create and render page title and initial timer', () => {
    expect(component).toBeTruthy();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Um passo de cada vez.');
    expect(compiled.querySelector('.timer-digits')?.textContent?.replace(/\s+/g, '')).toBe('25:00');
  });
});
