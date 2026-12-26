import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TEAM_MEMBERS } from '../../mocks/team-members.mock';
import { FooterComponent } from './footer.component';

describe('FooterComponent', () => {
  let component: FooterComponent;
  let fixture: ComponentFixture<FooterComponent>;
  let host: HTMLElement;

  const getFooter = () => host.querySelector('footer') as HTMLElement;
  const getLinks = () => Array.from(host.querySelectorAll('a'));
  const getMembers = () => Array.from(host.querySelectorAll('.team__members li'));

  const getLink = (text: string) => {
    const link = getLinks().find((element) => element.textContent?.trim() === text);

    if (!link) {
      throw new Error(`Link "${text}" not found`);
    }

    return link;
  };

  const setInput = (name: string, value: unknown) => {
    fixture.componentRef.setInput(name, value);
    fixture.detectChanges();
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FooterComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(FooterComponent);
    component = fixture.componentInstance;
    host = fixture.nativeElement as HTMLElement;
    setInput('teamMembers', TEAM_MEMBERS);
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render a semantic footer with the class used in styles', () => {
    expect(host.querySelectorAll('footer')).toHaveLength(1);
    expect(getFooter().classList).toContain('footer');
  });

  describe('default values', () => {
    it('should render the team name and the repository link', () => {
      expect(getFooter().textContent).toContain('SOWA-Angular');
      expect(getLink('Project GitHub').getAttribute('href')).toBe(
        'https://github.com/rekunolya/SOWA-Angular',
      );
    });

    it('should render the course name as a link to the course', () => {
      expect(getLink('RS School Angular Course').getAttribute('href')).toBe(
        'https://rs.school/courses/angular',
      );
    });

    it('should render the current year', () => {
      expect(getFooter().textContent).toContain(String(new Date().getFullYear()));
    });
  });

  describe('custom inputs', () => {
    it('should render a custom team name and repository url', () => {
      setInput('teamName', 'Owls');
      setInput('teamGitHubUrl', 'https://github.com/owls/project');

      expect(getFooter().textContent).toContain('Owls');
      expect(getLink('Project GitHub').getAttribute('href')).toBe(
        'https://github.com/owls/project',
      );
    });

    it('should render a custom course name and url', () => {
      setInput('courseName', 'React Course');
      setInput('courseUrl', 'https://rs.school/courses/reactjs');

      expect(getLink('React Course').getAttribute('href')).toBe(
        'https://rs.school/courses/reactjs',
      );
    });

    it('should render a custom year', () => {
      setInput('year', 2030);

      expect(getFooter().textContent).toContain('2030');
    });
  });

  describe('team members', () => {
    it('should render exactly three team members', () => {
      expect(getMembers()).toHaveLength(3);
    });

    it('should render the name, position and GitHub link of each member in order', () => {
      getMembers().forEach((element, index) => {
        const member = TEAM_MEMBERS[index];
        const link = element.querySelector('a');

        expect(link?.textContent?.trim()).toBe(member.name);
        expect(link?.getAttribute('href')).toBe(member.githubUrl);
        expect(element.textContent).toContain(member.position);
      });
    });

    it('should use different GitHub profile urls', () => {
      const urls = TEAM_MEMBERS.map((member) => member.githubUrl);

      expect(new Set(urls).size).toBe(3);
      urls.forEach((url) => expect(url).toMatch(/^https:\/\/github\.com\/[\w-]+$/));
    });

    it('should render an empty list when there are no members', () => {
      setInput('teamMembers', []);

      expect(host.querySelector('.team__members')).not.toBeNull();
      expect(getMembers()).toHaveLength(0);
    });
  });

  describe('accessibility', () => {
    it('should open every link in a new tab', () => {
      expect(getLinks()).toHaveLength(5);
      getLinks().forEach((link) => expect(link.getAttribute('target')).toBe('_blank'));
    });

    it('should give every link a visible text', () => {
      getLinks().forEach((link) => expect(link.textContent?.trim()).toBeTruthy());
    });
  });
});
