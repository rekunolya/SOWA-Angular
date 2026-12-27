import { Component } from '@angular/core';
import { HeaderComponent } from '../../shared/components/header/header.component';
import { SidebarComponent } from '../../shared/components/sidebar/sidebar/sidebar.component';
import { FooterComponent } from '../../shared/components/footer/footer.component';
import { TeamMember } from '../../core/models/team-member.model';
import { TEAM_MEMBERS } from '../../shared/mocks/team-members.mock';

@Component({
  imports: [HeaderComponent, SidebarComponent, FooterComponent],
  selector: 'app-app-layout',
  styleUrl: './app-layout.component.scss',
  templateUrl: './app-layout.component.html',
})
export class AppLayoutComponent {
  protected teamMembers: TeamMember[] = TEAM_MEMBERS;
}
