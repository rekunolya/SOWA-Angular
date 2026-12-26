import { Component, input } from '@angular/core';
import { TeamMember } from '../../../core/models/team-member.model';

@Component({
  imports: [],
  selector: 'app-footer',
  styleUrl: './footer.component.scss',
  templateUrl: './footer.component.html',
})
export class FooterComponent {
  public readonly teamName = input<string>('SOWA-Angular');
  public readonly teamGitHubUrl = input<string>('https://github.com/rekunolya/SOWA-Angular');
  public readonly teamMembers = input<TeamMember[]>([]);

  public readonly courseName = input<string>('RS School Angular Course');
  public readonly courseUrl = input<string>('https://rs.school/courses/angular');
  public readonly year = input<number>(new Date().getFullYear());
}
