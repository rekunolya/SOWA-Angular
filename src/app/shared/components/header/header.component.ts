import { Component, input, signal, inject, DOCUMENT, output } from '@angular/core';
import { HeaderActionsComponent } from './header-actions/header-actions.component';
import { HeaderSearchComponent } from './header-search/header-search.component';
import {
  HeaderUser,
  HeaderUserProfileComponent,
} from './header-user-profile/header-user-profile.component';
import { HeaderBrandComponent } from './header-brand/header-brand.component';

@Component({
  imports: [
    HeaderUserProfileComponent,
    HeaderSearchComponent,
    HeaderActionsComponent,
    HeaderBrandComponent,
  ],
  selector: 'app-header',
  styleUrl: './header.component.scss',
  templateUrl: './header.component.html',
})
export class HeaderComponent {
  private readonly root = inject(DOCUMENT).documentElement;

  readonly currentUser = input<HeaderUser>({
    displayName: 'Alex Morgan',
    role: 'Student',
  });

  readonly searchQuery = input('');

  readonly profileMenuToggle = output<void>();

  protected readonly darkTheme = signal(this.root.getAttribute('data-theme') !== 'light');

  protected toggleTheme(): void {
    this.darkTheme.update((dark) => !dark);

    this.root.setAttribute('data-theme', this.darkTheme() ? 'dark' : 'light');
  }
}
