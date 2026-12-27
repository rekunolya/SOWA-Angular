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
});
