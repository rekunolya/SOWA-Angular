import { Component, input } from '@angular/core';
import { TeamMember } from '../../../core/models/team-member.model';

@Component({
  imports: [],
  selector: 'app-footer',
  styleUrl: './footer.component.scss',
  templateUrl: './footer.component.html',
})
export class FooterComponent {
  readonly teamName = input<string>('SOWA-Angular');
  readonly teamGitHubUrl = input<string>('https://github.com/rekunolya/SOWA-Angular');
  readonly teamMembers = input<TeamMember[]>([]);

  readonly courseName = input<string>('RS School Angular Course');
  readonly courseUrl = input<string>('https://rs.school/courses/angular');
  readonly year = input<number>(new Date().getFullYear());
}
