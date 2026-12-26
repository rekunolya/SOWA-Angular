import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HeaderActionsComponent } from './header-actions.component';

describe('HeaderActionsComponent', () => {
  let component: HeaderActionsComponent;
  let fixture: ComponentFixture<HeaderActionsComponent>;
  let button: HTMLButtonElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HeaderActionsComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(HeaderActionsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
    button = fixture.nativeElement.querySelector('.header-actions__button');
  });

  it('creates the component and uses dark theme by default', () => {
    expect(component).toBeTruthy();
    expect(component.darkTheme()).toBe(true);
    expect(button.getAttribute('aria-label')).toBe('Switch to light theme');
    expect(button.getAttribute('aria-pressed')).toBe('true');
  });

  it('updates accessible state and label for a custom light theme input', () => {
    fixture.componentRef.setInput('darkTheme', false);
    fixture.detectChanges();

    expect(component.darkTheme()).toBe(false);
    expect(button.getAttribute('aria-label')).toBe('Switch to dark theme');
    expect(button.getAttribute('aria-pressed')).toBe('false');
  });

  it('uses native button semantics and exposes focus styling hooks', () => {
    const icon = button.querySelector('.header-actions__icon');

    expect(button.tagName).toBe('BUTTON');
    expect(button.type).toBe('button');
    expect(button.classList.contains('header-actions__button')).toBe(true);
    expect(icon?.getAttribute('aria-hidden')).toBe('true');
  });

  it('emits themeToggle once when the native button is activated', () => {
    let emittedCount = 0;
    component.themeToggle.subscribe(() => emittedCount++);

    button.click();

    expect(emittedCount).toBe(1);
  });

  it('emits themeToggle for repeated activations', () => {
    let emittedCount = 0;
    component.themeToggle.subscribe(() => emittedCount++);

    button.click();
    button.click();

    expect(emittedCount).toBe(2);
  });
});
