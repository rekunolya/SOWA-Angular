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
  public items = input.required<NavItem[]>();
  public activeItem = input<string>('');

  public activeItemChange = output<string>();
}
