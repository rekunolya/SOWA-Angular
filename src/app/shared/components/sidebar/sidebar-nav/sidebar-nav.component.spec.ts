import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { NavItem } from '../../../../core/models/nav-item.model';
import { NAV_ITEMS } from '../../../mocks/nav-items.mock';
import { SidebarNavItemComponent } from '../sidebar-nav-item/sidebar-nav-item.component';
import { SidebarNavComponent } from './sidebar-nav.component';

const items: NavItem[] = [
  { id: 'dashboard', label: 'Dashboard', icon: 'dashboard' },
  {
    id: 'topics',
    label: 'Topics',
    icon: 'topics',
    children: [
      { id: 'fundamentals', label: 'Fundamentals', icon: '' },
      { id: 'components', label: 'Components & Templates', icon: '' },
    ],
  },
  { id: 'quizzes', label: 'Quizzes', icon: 'quizzes' },
];

describe('SidebarNavComponent', () => {
  let component: SidebarNavComponent;
  let fixture: ComponentFixture<SidebarNavComponent>;
  let host: HTMLElement;

  const setInput = (name: 'items' | 'activeItem', value: unknown) => {
    fixture.componentRef.setInput(name, value);
    fixture.detectChanges();
  };

  const getNavItems = () =>
    fixture.debugElement
      .queryAll(By.directive(SidebarNavItemComponent))
      .map((element) => element.componentInstance as SidebarNavItemComponent);

  const getButton = (label: string) => {
    const button = Array.from(host.querySelectorAll('button')).find((element) =>
      element.textContent?.includes(label),
    );

    if (!button) {
      throw new Error(`Button "${label}" not found`);
    }

    return button;
  };

  const click = (label: string) => {
    getButton(label).click();
    fixture.detectChanges();
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SidebarNavComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(SidebarNavComponent);
    component = fixture.componentInstance;
    host = fixture.nativeElement as HTMLElement;
    setInput('items', items);
  });

  it('should create with no active item by default', () => {
    expect(component).toBeTruthy();
    expect(component.activeItem()).toBe('');
    expect(host.querySelector('[aria-current]')).toBeNull();
  });

  it('should wrap navigation in a nav element with an accessible label', () => {
    const nav = host.querySelector('nav');

    expect(nav?.getAttribute('aria-label')).toBe('Primary navigation');
    expect(nav?.querySelectorAll('app-sidebar-nav-item')).toHaveLength(items.length);
  });

  describe('items', () => {
    it('should render an empty nav for an empty array', () => {
      setInput('items', []);

      expect(host.querySelector('nav')).not.toBeNull();
      expect(getNavItems()).toHaveLength(0);
    });

    it('should pass each item to SidebarNavItemComponent in order', () => {
      expect(getNavItems().map((navItem) => navItem.item())).toEqual(items);
    });

    it('should update the list when items change', () => {
      setInput('items', [items[2]]);

      expect(getNavItems().map((navItem) => navItem.item().id)).toEqual(['quizzes']);
    });

    it('should render all primary navigation items', () => {
      setInput('items', NAV_ITEMS);

      const labels = Array.from(host.querySelectorAll('.sidebar-nav-item__label')).map((label) =>
        label.textContent?.trim(),
      );

      expect(labels).toEqual([
        'Dashboard',
        'Topics',
        'Quizzes',
        'Practice Lab',
        'Tasks',
        'Community',
        'Profile',
        'Admin / Moderation',
      ]);
    });
  });

  describe('activeItem', () => {
    it('should mark only the matching item as active', () => {
      setInput('activeItem', 'quizzes');

      expect(getNavItems().map((navItem) => navItem.active())).toEqual([false, false, true]);
      expect(host.querySelectorAll('[aria-current="page"]')).toHaveLength(1);
      expect(getButton('Quizzes').getAttribute('aria-current')).toBe('page');
    });

    it('should move the active state when activeItem changes', () => {
      setInput('activeItem', 'quizzes');
      setInput('activeItem', 'dashboard');

      expect(getNavItems().map((navItem) => navItem.active())).toEqual([true, false, false]);
    });

    it('should not mark any item as active for an unknown id', () => {
      setInput('activeItem', 'unknown');

      expect(getNavItems().some((navItem) => navItem.active())).toBe(false);
    });
  });

  describe('nested items', () => {
    it('should show child items after the group is expanded', () => {
      expect(host.querySelectorAll('.sidebar-nav-subitem')).toHaveLength(0);

      click('Topics');

      expect(host.querySelectorAll('.sidebar-nav-subitem')).toHaveLength(2);
    });

    it('should highlight the active child and its parent group', () => {
      setInput('activeItem', 'components');
      click('Topics');

      expect(getButton('Topics').classList).toContain('sidebar-nav-item--has-active-child');
      expect(getButton('Components & Templates').getAttribute('aria-current')).toBe('page');
      expect(getButton('Fundamentals').hasAttribute('aria-current')).toBe(false);
    });
  });

  describe('activeItemChange', () => {
    let selectedIds: string[];

    beforeEach(() => {
      selectedIds = [];
      component.activeItemChange.subscribe((id) => selectedIds.push(id));
    });

    it('should emit the id of a clicked item', () => {
      click('Quizzes');

      expect(selectedIds).toEqual(['quizzes']);
    });

    it('should emit only the child id when a nested item is clicked', () => {
      click('Topics');
      expect(selectedIds).toEqual([]);

      click('Fundamentals');
      expect(selectedIds).toEqual(['fundamentals']);
    });
  });
});
