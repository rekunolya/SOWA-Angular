import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ButtonComponent } from './button.component';

@Component({
  imports: [ButtonComponent],
  template: `
    <app-button>
      <span button-leading>Leading</span>
      Projected label
      <span button-trailing>Trailing</span>
    </app-button>
  `,
})
class TestHostComponent {}

describe('ButtonComponent', () => {
  let component: ButtonComponent;
  let fixture: ComponentFixture<ButtonComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ButtonComponent, TestHostComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ButtonComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create with default inputs', () => {
    const button = fixture.nativeElement.querySelector('button') as HTMLButtonElement;

    expect(component).toBeTruthy();
    expect(component.variant()).toBe('primary');
    expect(component.size()).toBe('md');
    expect(component.type()).toBe('button');
    expect(component.ariaLabel()).toBeNull();
    expect(component.fullWidth()).toBe(false);
    expect(component.disabled()).toBe(false);
    expect(component.loading()).toBe(false);
    expect(button.className).toContain('button--primary');
    expect(button.className).toContain('button--md');
    expect(button.type).toBe('button');
    expect(button.disabled).toBe(false);
    expect(button.hasAttribute('aria-busy')).toBe(false);
  });

  it('should apply custom inputs and full-width state', () => {
    fixture.componentRef.setInput('variant', 'danger');
    fixture.componentRef.setInput('size', 'lg');
    fixture.componentRef.setInput('type', 'submit');
    fixture.componentRef.setInput('fullWidth', true);
    fixture.detectChanges();

    const button = fixture.nativeElement.querySelector('button') as HTMLButtonElement;

    expect(button.className).toContain('button--danger');
    expect(button.className).toContain('button--lg');
    expect(button.className).toContain('button--full-width');
    expect(button.type).toBe('submit');
    expect((fixture.nativeElement as HTMLElement).classList.contains('full-width')).toBe(true);
  });

  it('should apply a custom accessible name to the native button', () => {
    fixture.componentRef.setInput('ariaLabel', 'Approve Angular Fundamentals');
    fixture.detectChanges();

    const button = fixture.nativeElement.querySelector('button') as HTMLButtonElement;

    expect(button.getAttribute('aria-label')).toBe('Approve Angular Fundamentals');
  });

  it('should render projected leading, label, and trailing content', () => {
    const hostFixture = TestBed.createComponent(TestHostComponent);
    hostFixture.detectChanges();

    const hostElement = hostFixture.nativeElement as HTMLElement;

    expect(hostElement.textContent).toContain('Leading');
    expect(hostElement.textContent).toContain('Projected label');
    expect(hostElement.textContent).toContain('Trailing');
  });

  it('should render disabled state and prevent native clicks', () => {
    fixture.componentRef.setInput('disabled', true);
    fixture.detectChanges();

    const button = fixture.nativeElement.querySelector('button') as HTMLButtonElement;
    let emitted = 0;
    component.pressed.subscribe(() => emitted++);

    button.click();

    expect(button.disabled).toBe(true);
    expect(button.className).toContain('button--disabled');
    expect(emitted).toBe(0);
  });

  it('should render loading state and prevent native clicks', () => {
    fixture.componentRef.setInput('loading', true);
    fixture.detectChanges();

    const button = fixture.nativeElement.querySelector('button') as HTMLButtonElement;
    let emitted = 0;
    component.pressed.subscribe(() => emitted++);

    button.click();

    expect(button.disabled).toBe(true);
    expect(button.getAttribute('aria-busy')).toBe('true');
    expect(button.className).toContain('button--loading');
    expect(button.querySelector('.button__spinner')).not.toBeNull();
    expect(emitted).toBe(0);
  });

  it('should remove busy and loading classes when loading ends', () => {
    fixture.componentRef.setInput('loading', true);
    fixture.detectChanges();

    let button = fixture.nativeElement.querySelector('button') as HTMLButtonElement;
    expect(button.getAttribute('aria-busy')).toBe('true');

    fixture.componentRef.setInput('loading', false);
    fixture.detectChanges();
    button = fixture.nativeElement.querySelector('button') as HTMLButtonElement;

    expect(button.hasAttribute('aria-busy')).toBe(false);
    expect(button.className).not.toContain('button--loading');
    expect(button.querySelector('.button__spinner')).toBeNull();
  });

  it('should emit pressed once when an enabled button is clicked', () => {
    const button = fixture.nativeElement.querySelector('button') as HTMLButtonElement;
    let emitted = 0;
    component.pressed.subscribe(() => emitted++);

    button.click();

    expect(emitted).toBe(1);
  });

  it('should cancel direct clicks while disabled or loading', () => {
    const handleClick = (
      component as unknown as { handleClick(event: MouseEvent): void }
    ).handleClick.bind(component);

    fixture.componentRef.setInput('disabled', true);
    const disabledEvent = new MouseEvent('click', { cancelable: true });
    handleClick(disabledEvent);
    expect(disabledEvent.defaultPrevented).toBe(true);

    fixture.componentRef.setInput('disabled', false);
    fixture.componentRef.setInput('loading', true);
    const loadingEvent = new MouseEvent('click', { cancelable: true });
    handleClick(loadingEvent);
    expect(loadingEvent.defaultPrevented).toBe(true);
  });
});
