import { ComponentFixture, TestBed } from '@angular/core/testing';
import { COMMUNITY_TASKS } from '../../shared/mocks/community-tasks.mock';
import { COURSES } from '../../shared/mocks/courses.mock';
import { UiKitComponent } from './ui-kit.component';

describe('UiKitComponent', () => {
  let fixture: ComponentFixture<UiKitComponent>;
  let host: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UiKitComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(UiKitComponent);
    host = fixture.nativeElement as HTMLElement;
    fixture.detectChanges();
  });

  it('should show every button variant', () => {
    ['primary', 'secondary', 'success', 'danger', 'ghost'].forEach((variant) => {
      expect(host.querySelector(`.button--${variant}`)).not.toBeNull();
    });
  });

  it('should show disabled and loading buttons', () => {
    expect(host.querySelector('.button--disabled')).not.toBeNull();
    expect(host.querySelector('.button--loading')).not.toBeNull();
  });

  it('should render all courses and community tasks', () => {
    expect(host.querySelectorAll('.ui-kit__card')).toHaveLength(
      COURSES.length + COMMUNITY_TASKS.length,
    );
  });

  it('should give course actions unique accessible names with course context', () => {
    const courseCards = host
      .querySelectorAll('.ui-kit__cards')[0]
      .querySelectorAll('.ui-kit__card');

    COURSES.forEach((course, index) => {
      const action = courseCards[index].querySelector('button');
      const label = course.progress > 0 ? 'Continue' : 'Start course';

      expect(action?.textContent?.trim()).toBe(label);
      expect(action?.getAttribute('aria-label')).toBe(`${label} ${course.title}`);
    });
  });

  it('should give approve and reject actions their task context', () => {
    const taskCards = host.querySelectorAll('.ui-kit__cards')[1].querySelectorAll('.ui-kit__card');

    COMMUNITY_TASKS.forEach((task, index) => {
      const buttons = taskCards[index].querySelectorAll('button');

      expect(buttons[0].getAttribute('aria-label')).toBe(`Approve ${task.title}`);
      expect(buttons[1].getAttribute('aria-label')).toBe(`Reject ${task.title}`);
      expect(buttons[0].textContent?.trim()).toBe('Approve');
      expect(buttons[1].textContent?.trim()).toBe('Reject');
    });
  });
});
