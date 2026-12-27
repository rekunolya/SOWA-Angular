import { Component, input, output } from '@angular/core';
import { SidebarNavItemComponent } from '../sidebar-nav-item/sidebar-nav-item.component';
import { NavItem } from '../../../../core/models/nav-item.model';

@Component({
  imports: [SidebarNavItemComponent],
  selector: 'app-sidebar-nav',
  styleUrl: './sidebar-nav.component.scss',
  templateUrl: './sidebar-nav.component.html',
})
export class SidebarNavComponent {
  readonly items = input.required<NavItem[]>();
  readonly activeItem = input<string>('');

  readonly activeItemChange = output<string>();
}
