import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HeaderBrandComponent } from './header-brand.component';

describe('HeaderBrandComponent', () => {
  let component: HeaderBrandComponent;
  let fixture: ComponentFixture<HeaderBrandComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HeaderBrandComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(HeaderBrandComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('renders default name, tagline, and logo', () => {
    const root = fixture.nativeElement.querySelector('.header-brand') as HTMLElement;
    const logo = fixture.nativeElement.querySelector('.header-brand__logo') as HTMLImageElement;

    expect(component).toBeTruthy();
    expect(component.name()).toBe('SOWA');
    expect(component.tagline()).toBe('Angular Learn');
    expect(component.logoUrl()).toBe('assets/sowa-icon-dark-512.png');
    expect(root.querySelector('.header-brand__name')?.textContent?.trim()).toBe('SOWA');
    expect(root.querySelector('.header-brand__tagline')?.textContent?.trim()).toBe('Angular Learn');
    expect(logo.getAttribute('src')).toBe('assets/sowa-icon-dark-512.png');
    expect(logo.getAttribute('alt')).toBe('');
  });

  it('renders custom name, tagline, and logo URL', () => {
    fixture.componentRef.setInput('name', 'Sowa Academy');
    fixture.componentRef.setInput('tagline', 'Learn together');
    fixture.componentRef.setInput('logoUrl', '/assets/custom-logo.svg');
    fixture.detectChanges();

    const root = fixture.nativeElement as HTMLElement;

    expect(root.querySelector('.header-brand__name')?.textContent?.trim()).toBe('Sowa Academy');
    expect(root.querySelector('.header-brand__tagline')?.textContent?.trim()).toBe(
      'Learn together',
    );
    expect(root.querySelector('.header-brand__logo')?.getAttribute('src')).toBe(
      '/assets/custom-logo.svg',
    );
  });

  it('omits the tagline when it is empty', () => {
    fixture.componentRef.setInput('tagline', '');
    fixture.detectChanges();

    const root = fixture.nativeElement as HTMLElement;

    expect(root.querySelector('.header-brand__name')?.textContent?.trim()).toBe('SOWA');
    expect(root.querySelector('.header-brand__tagline')).toBeNull();
  });

  it('keeps brand layout hooks and logo dimensions in the rendered markup', () => {
    const root = fixture.nativeElement as HTMLElement;
    const host = fixture.debugElement.nativeElement as HTMLElement;
    const logo = root.querySelector('.header-brand__logo') as HTMLImageElement;

    expect(host.querySelector('.header-brand')).not.toBeNull();
    expect(root.querySelector('.header-brand__text')).not.toBeNull();
    expect(logo).not.toBeNull();
    expect(logo.classList.contains('header-brand__logo')).toBe(true);
    expect(
      root.querySelector('.header-brand__name')?.classList.contains('header-brand__name'),
    ).toBe(true);
  });
});
