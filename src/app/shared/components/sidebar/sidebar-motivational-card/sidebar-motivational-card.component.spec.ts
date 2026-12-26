import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SidebarMotivationalCardComponent } from './sidebar-motivational-card.component';

describe('SidebarMotivationalCardComponent', () => {
  let component: SidebarMotivationalCardComponent;
  let fixture: ComponentFixture<SidebarMotivationalCardComponent>;
  let host: HTMLElement;
  let actionCount: number;

  const getTitle = () => host.querySelector('h2') as HTMLHeadingElement;
  const getText = () => host.querySelector('p') as HTMLParagraphElement;
  const getButton = () => host.querySelector('button') as HTMLButtonElement;

  const setInput = (name: 'title' | 'text' | 'buttonLabel', value: string) => {
    fixture.componentRef.setInput(name, value);
    fixture.detectChanges();
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SidebarMotivationalCardComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(SidebarMotivationalCardComponent);
    component = fixture.componentInstance;
    host = fixture.nativeElement as HTMLElement;

    actionCount = 0;
    component.action.subscribe(() => actionCount++);

    fixture.detectChanges();
  });

  describe('content', () => {
    it('should render default title, text and button label', () => {
      expect(getTitle().textContent?.trim()).toBe('Master Angular');
      expect(getText().textContent?.trim()).toBe('Small steps every day lead to big results');
      expect(getButton().textContent?.trim()).toBe('Continue learning');
    });

    it('should render custom title, text and button label', () => {
      setInput('title', 'Great progress');
      setInput('text', 'Only two lessons left');
      setInput('buttonLabel', 'Open lesson');

      expect(getTitle().textContent?.trim()).toBe('Great progress');
      expect(getText().textContent?.trim()).toBe('Only two lessons left');
      expect(getButton().textContent?.trim()).toBe('Open lesson');
    });

    it('should render HTML in inputs as plain text', () => {
      setInput('text', '<b>Keep going</b>');

      expect(getText().querySelector('b')).toBeNull();
      expect(getText().textContent).toContain('<b>Keep going</b>');
    });

    it('should use a small primary button', () => {
      expect(getButton().classList).toContain('button--primary');
      expect(getButton().classList).toContain('button--sm');
    });
  });

  describe('action', () => {
    it('should not emit on render or when inputs change', () => {
      setInput('title', 'New title');
      setInput('buttonLabel', 'New label');

      expect(actionCount).toBe(0);
    });

    it('should emit once per button click', () => {
      getButton().click();
      expect(actionCount).toBe(1);

      getButton().click();
      expect(actionCount).toBe(2);
    });

    it('should not emit when the area outside the button is clicked', () => {
      host.querySelector<HTMLElement>('.motivational-card')?.click();
      getTitle().click();
      getText().click();
      host.querySelector<HTMLElement>('app-button')?.click();

      expect(actionCount).toBe(0);
    });

    it('should not send backend requests when the button is clicked', () => {
      const fetchSpy = vi.spyOn(globalThis, 'fetch');
      const xhrSpy = vi.spyOn(XMLHttpRequest.prototype, 'send');

      getButton().click();

      expect(fetchSpy).not.toHaveBeenCalled();
      expect(xhrSpy).not.toHaveBeenCalled();

      fetchSpy.mockRestore();
      xhrSpy.mockRestore();
    });
  });

  describe('accessibility', () => {
    it('should have exactly one heading', () => {
      expect(host.querySelectorAll('h1, h2, h3, h4, h5, h6')).toHaveLength(1);
    });

    it('should use a focusable native button that does not submit forms', () => {
      expect(host.querySelectorAll('button')).toHaveLength(1);
      expect(getButton().type).toBe('button');
      expect(getButton().disabled).toBe(false);
      expect(getButton().tabIndex).toBe(0);
    });

    it('should not override the visible button label with aria-label', () => {
      expect(getButton().hasAttribute('aria-label')).toBe(false);
    });
  });
});
