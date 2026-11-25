import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PomodoroFooterComponent } from './pomodoro-footer.component';

describe('PomodoroFooterComponent', () => {
  let component: PomodoroFooterComponent;
  let fixture: ComponentFixture<PomodoroFooterComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PomodoroFooterComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(PomodoroFooterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create and render footer message', () => {
    expect(component).toBeTruthy();
    const footer = fixture.nativeElement.querySelector('footer');
    expect(footer?.textContent).toContain('FEITO PARA UM DIA DE CADA VEZ');
  });
});
