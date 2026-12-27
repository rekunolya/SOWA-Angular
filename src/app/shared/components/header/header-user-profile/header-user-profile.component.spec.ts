import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HeaderUser, HeaderUserProfileComponent } from './header-user-profile.component';

describe('HeaderUserProfileComponent', () => {
  let component: HeaderUserProfileComponent;
  let fixture: ComponentFixture<HeaderUserProfileComponent>;
  let root: HTMLElement;
  let button: HTMLButtonElement;

  const defaultUser: HeaderUser = {
    displayName: 'Alex Morgan',
    role: 'Student',
  };

  const customUser: HeaderUser = {
    displayName: 'Jamie Rivera',
    role: 'Frontend Mentor',
    avatarUrl: '/assets/jamie.png',
  };

  const getAvatar = () => root.querySelector<HTMLImageElement>('img.header-profile__avatar');

  const getFallback = () => root.querySelector<HTMLSpanElement>('span.header-profile__avatar');

  const getName = () => root.querySelector('.header-profile__text strong');

  const getRole = () => root.querySelector('.header-profile__text small');

  function setUser(user: HeaderUser): void {
    fixture.componentRef.setInput('user', user);
    fixture.detectChanges();
  }

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HeaderUserProfileComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(HeaderUserProfileComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('user', defaultUser);
    fixture.detectChanges();
    root = fixture.nativeElement;
    button = root.querySelector<HTMLButtonElement>('.header-profile')!;
  });

  it('renders initials when the avatar URL is missing', () => {
    const fallback = getFallback();

    expect(getAvatar()).toBeNull();
    expect(fallback?.textContent?.trim()).toBe('AM');
    expect(fallback?.getAttribute('aria-hidden')).toBe('true');
  });

  it('creates the component with default user data and fallback initials', () => {
    const fallback = getFallback();

    expect(component).toBeTruthy();
    expect(component.user()).toEqual(defaultUser);
    expect(fallback?.tagName).toBe('SPAN');
    expect(fallback?.textContent?.trim()).toBe('AM');
  });

  it('renders custom user text and an accessible button label', () => {
    setUser(customUser);

    expect(getName()?.textContent?.trim()).toBe('Jamie Rivera');
    expect(getRole()?.textContent?.trim()).toBe('Frontend Mentor');
    expect(button.getAttribute('aria-label')).toBe(
      'Open profile menu for Jamie Rivera, Frontend Mentor',
    );
  });

  it('renders a trimmed avatar URL', () => {
    setUser({
      ...customUser,
      avatarUrl: `  ${customUser.avatarUrl}  `,
    });

    const avatar = getAvatar();

    expect(avatar?.getAttribute('src')).toBe(customUser.avatarUrl);
    expect(avatar?.alt).toBe('');
    expect(getFallback()).toBeNull();
  });

  it('renders initials when the avatar URL contains only whitespace', () => {
    setUser({ ...defaultUser, avatarUrl: '   ' });

    expect(getAvatar()).toBeNull();
    expect(getFallback()?.textContent?.trim()).toBe('AM');
  });

  it('replaces a broken avatar image with initials', () => {
    setUser(customUser);

    const avatar = getAvatar();

    expect(avatar).not.toBeNull();

    avatar?.dispatchEvent(new Event('error'));
    fixture.detectChanges();

    expect(getAvatar()).toBeNull();
    expect(getFallback()?.textContent?.trim()).toBe('JR');
  });

  it('renders a new avatar after the previous image failed', () => {
    setUser(customUser);

    const avatar = getAvatar();

    expect(avatar).not.toBeNull();

    avatar?.dispatchEvent(new Event('error'));
    fixture.detectChanges();

    expect(getFallback()?.textContent?.trim()).toBe('JR');

    const avatarUrl = '/assets/alex.png';

    setUser({ ...defaultUser, avatarUrl });

    expect(getAvatar()?.getAttribute('src')).toBe(avatarUrl);
    expect(getFallback()).toBeNull();
  });

  it('uses safe initials for a blank display name', () => {
    setUser({ ...defaultUser, displayName: '   ' });

    expect(getFallback()?.textContent?.trim()).toBe('?');
  });

  it('renders the full display name and role for long values', () => {
    const longNameUser: HeaderUser = {
      displayName: 'Alexandria Catherine Morgan-Smith',
      role: 'Senior Angular Platform Engineering Mentor',
    };

    setUser(longNameUser);

    expect(getName()?.textContent?.trim()).toBe(longNameUser.displayName);
    expect(getRole()?.textContent?.trim()).toBe(longNameUser.role);
  });

  it('uses native button semantics', () => {
    expect(button.tagName).toBe('BUTTON');
    expect(button.type).toBe('button');
  });

  it('emits profileMenuToggle for repeated native activations', () => {
    let emittedCount = 0;
    component.profileMenuToggle.subscribe(() => emittedCount++);

    button.click();

    expect(emittedCount).toBe(1);

    button.click();

    expect(emittedCount).toBe(2);
  });
});
