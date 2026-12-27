import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { NAV_ITEMS } from '../../../mocks/nav-items.mock';
import { SidebarMotivationalCardComponent } from '../sidebar-motivational-card/sidebar-motivational-card.component';
import { SidebarNavComponent } from '../sidebar-nav/sidebar-nav.component';
import { SidebarComponent } from './sidebar.component';

describe('SidebarComponent', () => {
  let fixture: ComponentFixture<SidebarComponent>;
  let host: HTMLElement;

  const getPanel = () => host.querySelector('aside') as HTMLElement;
  const getToggle = () => host.querySelector('.sidebar-toggle') as HTMLButtonElement;
  const getNav = () =>
    fixture.debugElement.query(By.directive(SidebarNavComponent))
      .componentInstance as SidebarNavComponent;

  const getNavButton = (label: string) => {
    const button = Array.from(getPanel().querySelectorAll('button')).find((element) =>
      element.textContent?.includes(label),
    );

    if (!button) {
      throw new Error(`Button "${label}" not found`);
    }

    return button;
  };

  const click = (button: HTMLButtonElement) => {
    button.click();
    fixture.detectChanges();
  };

  const expectMenuOpen = (open: boolean) => {
    expect(getPanel().classList.contains('sidebar--open')).toBe(open);
    expect(getToggle().getAttribute('aria-expanded')).toBe(String(open));
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SidebarComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(SidebarComponent);
    host = fixture.nativeElement as HTMLElement;
    fixture.detectChanges();
  });

  describe('composition', () => {
    it('should render the nav and the motivational card inside aside.sidebar', () => {
      const panel = fixture.debugElement.query(By.css('aside.sidebar'));

      expect(panel.query(By.directive(SidebarNavComponent))).not.toBeNull();
      expect(panel.query(By.directive(SidebarMotivationalCardComponent))).not.toBeNull();
    });

    it('should pass the items and the default active item to the nav', () => {
      expect(getNav().items()).toEqual(NAV_ITEMS);
      expect(getNav().activeItem()).toBe('dashboard');
    });
  });

  describe('active item', () => {
    it('should move aria-current to the selected item', () => {
      click(getNavButton('Quizzes'));

      expect(getNav().activeItem()).toBe('quizzes');
      expect(getNavButton('Quizzes').getAttribute('aria-current')).toBe('page');
      expect(getPanel().querySelectorAll('[aria-current="page"]')).toHaveLength(1);
    });

    it('should select a nested item', () => {
      click(getNavButton('Topics'));
      click(getNavButton('Fundamentals'));

      expect(getNav().activeItem()).toBe('fundamentals');
    });
  });

  describe('menu', () => {
    it('should be closed by default', () => {
      expectMenuOpen(false);
    });

    it('should open and close with the toggle button', () => {
      click(getToggle());
      expectMenuOpen(true);

      click(getToggle());
      expectMenuOpen(false);
    });

    it('should close after an item is selected', () => {
      click(getToggle());
      click(getNavButton('Quizzes'));

      expectMenuOpen(false);
    });

    it('should stay open when a group is expanded', () => {
      click(getToggle());
      click(getNavButton('Topics'));

      expectMenuOpen(true);
    });
  });

  describe('accessibility', () => {
    it('should use a native button linked to the panel', () => {
      expect(getToggle().tagName).toBe('BUTTON');
      expect(getToggle().type).toBe('button');
      expect(getPanel().id).toBeTruthy();
      expect(getToggle().getAttribute('aria-controls')).toBe(getPanel().id);
    });

    it('should update the accessible name of the toggle button', () => {
      expect(getToggle().getAttribute('aria-label')).toBe('Open menu');

      click(getToggle());

      expect(getToggle().getAttribute('aria-label')).toBe('Close menu');
    });

    it('should place the toggle button before the panel in the tab order', () => {
      const position = getToggle().compareDocumentPosition(getPanel());

      expect(position & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    });

    // jsdom is 1024px wide, so the toggle is hidden there and cannot really take focus
    it('should close on Escape and return focus to the toggle button', () => {
      const focusSpy = vi.spyOn(getToggle(), 'focus');
      getToggle().click();

      getNavButton('Quizzes').dispatchEvent(
        new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }),
      );
      fixture.detectChanges();

      expectMenuOpen(false);
      expect(focusSpy).toHaveBeenCalledOnce();
    });

    it('should return focus to the toggle button after an item is selected', () => {
      const focusSpy = vi.spyOn(getToggle(), 'focus');
      click(getToggle());
      click(getNavButton('Quizzes'));

      expect(focusSpy).toHaveBeenCalledOnce();
    });

    it('should not move focus when the menu is already closed', () => {
      const focusSpy = vi.spyOn(getToggle(), 'focus');

      click(getNavButton('Quizzes'));
      document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));

      expect(focusSpy).not.toHaveBeenCalled();
    });
  });
});
