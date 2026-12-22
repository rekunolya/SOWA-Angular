import { Component, input, output } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-header-actions',
  styleUrl: './header-actions.component.scss',
  templateUrl: './header-actions.component.html',
})
export class HeaderActionsComponent {
  readonly darkTheme = input<boolean>(true);
  readonly themeToggle = output<void>();
}
