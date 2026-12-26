import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NavItem } from '../../../../core/models/nav-item.model';
import { SidebarNavItemComponent } from './sidebar-nav-item.component';

const simpleItem: NavItem = { id: 'dashboard', label: 'Dashboard', icon: 'dashboard' };

const parentItem: NavItem = {
  id: 'topics',
  label: 'Topics',
  icon: 'topics',
  children: [
    { id: 'fundamentals', label: 'Fundamentals', icon: '' },
    { id: 'components', label: 'Components & Templates', icon: '' },
  ],
};

describe('SidebarNavItemComponent', () => {
  let component: SidebarNavItemComponent;
  let fixture: ComponentFixture<SidebarNavItemComponent>;
  let host: HTMLElement;
  let selectedIds: string[];

  const getItemButton = () => host.querySelector('.sidebar-nav-item') as HTMLButtonElement;
  const getSubitemButtons = () =>
    Array.from(host.querySelectorAll<HTMLButtonElement>('.sidebar-nav-subitem'));

  const setInput = (name: string, value: unknown) => {
    fixture.componentRef.setInput(name, value);
    fixture.detectChanges();
  };

  const click = (button: HTMLButtonElement) => {
    button.click();
    fixture.detectChanges();
  };

  // jsdom does not turn key presses into clicks, so this repeats the native button behavior
  const pressKey = (button: HTMLButtonElement, key: string) => {
    button.focus();
    expect(document.activeElement).toBe(button);

    const event = new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true });
    if (button.dispatchEvent(event)) {
      click(button);
    }
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SidebarNavItemComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(SidebarNavItemComponent);
    component = fixture.componentInstance;
    host = fixture.nativeElement as HTMLElement;
    document.body.appendChild(host);

    selectedIds = [];
    component.itemSelected.subscribe((id) => selectedIds.push(id));
  });

  afterEach(() => host.remove());

  describe('item without children', () => {
    beforeEach(() => setInput('item', simpleItem));

    it('should render label and icon with default inputs', () => {
      const button = getItemButton();

      expect(component.active()).toBe(false);
      expect(component.activeChildId()).toBe('');
      expect(button.type).toBe('button');
      expect(button.textContent).toContain('Dashboard');
      expect(button.getAttribute('aria-label')).toBe('Dashboard');
      expect(button.querySelector('app-icon svg')).not.toBeNull();
    });

    it('should not render an accordion', () => {
      expect(getItemButton().hasAttribute('aria-expanded')).toBe(false);
      expect(host.querySelector('.sidebar-nav-item__arrow')).toBeNull();
      expect(host.querySelector('ul')).toBeNull();
    });

    it('should treat an empty children array as no children', () => {
      setInput('item', { ...simpleItem, children: [] });

      expect(getItemButton().hasAttribute('aria-expanded')).toBe(false);
    });

    it('should change the active class and aria-current with the active input', () => {
      expect(getItemButton().classList).not.toContain('sidebar-nav-item--active');
      expect(getItemButton().hasAttribute('aria-current')).toBe(false);

      setInput('active', true);

      expect(getItemButton().classList).toContain('sidebar-nav-item--active');
      expect(getItemButton().getAttribute('aria-current')).toBe('page');
    });

    it('should emit the item id on click', () => {
      click(getItemButton());

      expect(selectedIds).toEqual(['dashboard']);
    });

    it.each(['Enter', ' '])('should emit the item id on "%s" key', (key) => {
      pressKey(getItemButton(), key);

      expect(selectedIds).toEqual(['dashboard']);
    });
  });

  describe('item with children', () => {
    beforeEach(() => setInput('item', parentItem));

    it('should be collapsed by default', () => {
      const arrow = host.querySelector('.sidebar-nav-item__arrow');

      expect(getItemButton().getAttribute('aria-expanded')).toBe('false');
      expect(arrow?.getAttribute('aria-hidden')).toBe('true');
      expect(host.querySelector('ul')).toBeNull();
    });

    it('should expand and collapse on click without emitting', () => {
      click(getItemButton());

      expect(getItemButton().getAttribute('aria-expanded')).toBe('true');
      expect(host.querySelectorAll('ul > li > button')).toHaveLength(2);

      click(getItemButton());

      expect(getItemButton().getAttribute('aria-expanded')).toBe('false');
      expect(host.querySelector('ul')).toBeNull();
      expect(selectedIds).toEqual([]);
    });

    it.each(['Enter', ' '])('should toggle on "%s" key', (key) => {
      pressKey(getItemButton(), key);
      expect(getItemButton().getAttribute('aria-expanded')).toBe('true');

      pressKey(getItemButton(), key);
      expect(getItemButton().getAttribute('aria-expanded')).toBe('false');
    });

    it('should highlight only the active sub-item', () => {
      setInput('activeChildId', 'components');
      click(getItemButton());

      const [inactive, active] = getSubitemButtons();

      expect(active.classList).toContain('sidebar-nav-subitem--active');
      expect(active.getAttribute('aria-current')).toBe('page');
      expect(inactive.classList).not.toContain('sidebar-nav-subitem--active');
      expect(inactive.hasAttribute('aria-current')).toBe(false);
    });

    it('should emit the sub-item id on click', () => {
      click(getItemButton());
      click(getSubitemButtons()[1]);

      expect(selectedIds).toEqual(['components']);
    });
  });
});
