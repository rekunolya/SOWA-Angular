import { Component, input } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-header-brand',
  styleUrl: './header-brand.component.scss',
  templateUrl: './header-brand.component.html',
})
export class HeaderBrandComponent {
  readonly name = input<string>('SOWA');
  readonly logoUrl = input<string>('assets/sowa-icon-dark-512.png');
  readonly lightLogoUrl = input<string>('assets/sowa-icon-light-512.png');
  readonly tagline = input<string>('Angular Learn');
}
