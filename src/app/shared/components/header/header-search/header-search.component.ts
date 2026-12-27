import { Component, input } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-header-search',
  styleUrl: './header-search.component.scss',
  templateUrl: './header-search.component.html',
})
export class HeaderSearchComponent {
  readonly query = input<string>('');

  readonly placeholder = input<string>('Search courses, lessons, or topics...');
}
