import { Component, input, linkedSignal, computed, output } from '@angular/core';

export interface HeaderUser {
  displayName: string;
  role: string;
  avatarUrl?: string;
}

@Component({
  imports: [],
  selector: 'app-header-user-profile',
  styleUrl: './header-user-profile.component.scss',
  templateUrl: './header-user-profile.component.html',
})
export class HeaderUserProfileComponent {
  readonly user = input.required<HeaderUser>();
  readonly profileMenuToggle = output<void>();

  protected readonly avatar = linkedSignal(() => this.user().avatarUrl?.trim() || null);

  protected readonly initials = computed(() => {
    const words = this.user().displayName.trim().split(/\s+/);
    const first = Array.from(words[0] ?? '')[0] ?? '?';
    const last = words.length > 1 ? (Array.from(words.at(-1) ?? '')[0] ?? '') : '';

    return (first + last).toUpperCase();
  });
}
