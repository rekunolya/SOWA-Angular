import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HeaderSearchComponent } from './header-search.component';

describe('HeaderSearchComponent', () => {
  let component: HeaderSearchComponent;
  let fixture: ComponentFixture<HeaderSearchComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HeaderSearchComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(HeaderSearchComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create with default inputs', () => {
    const input = fixture.nativeElement.querySelector('input') as HTMLInputElement;

    expect(component).toBeTruthy();
    expect(component.query()).toBe('');
    expect(component.placeholder()).toBe('Search courses, lessons, or topics...');
    expect(input.type).toBe('search');
    expect(input.value).toBe('');
    expect(input.placeholder).toBe('Search courses, lessons, or topics...');
  });

  it('should bind custom query and placeholder inputs', () => {
    fixture.componentRef.setInput('query', 'Angular Quest');
    fixture.componentRef.setInput('placeholder', 'Search quizzes');
    fixture.detectChanges();

    const input = fixture.nativeElement.querySelector('input') as HTMLInputElement;

    expect(component.query()).toBe('Angular Quest');
    expect(component.placeholder()).toBe('Search quizzes');
    expect(input.value).toBe('Angular Quest');
    expect(input.placeholder).toBe('Search quizzes');
  });

  it('should be labeled for assistive technologies', () => {
    const input = fixture.nativeElement.querySelector('input') as HTMLInputElement;

    expect(input.getAttribute('aria-label')).toBe('Search courses, lessons, or topics');
  });

  it('should render the search icon as decorative content', () => {
    const icon = fixture.nativeElement.querySelector('svg') as SVGElement;

    expect(icon).not.toBeNull();
    expect(icon.getAttribute('aria-hidden')).toBe('true');
  });

  it('should remain static and not submit or emit search behavior', () => {
    const root = fixture.nativeElement.querySelector('.header-search') as HTMLElement;
    const input = fixture.nativeElement.querySelector('input') as HTMLInputElement;

    expect(root.tagName).toBe('DIV');
    expect(root.closest('form')).toBeNull();
    expect(input.closest('form')).toBeNull();
    expect((component as unknown as Record<string, unknown>)['queryChange']).toBeUndefined();
    expect((component as unknown as Record<string, unknown>)['search']).toBeUndefined();
  });
});
