import { Component, computed, input, output, signal } from '@angular/core';
import { IconComponent } from '../../icon/icon.component';
import { NavItem } from '../../../../core/models/nav-item.model';

@Component({
  imports: [IconComponent],
  selector: 'app-sidebar-nav-item',
  styleUrl: './sidebar-nav-item.component.scss',
  templateUrl: './sidebar-nav-item.component.html',
})
export class SidebarNavItemComponent {
  public readonly item = input.required<NavItem>();
  public readonly active = input<boolean>(false);
  public readonly activeChildId = input<string>('');

  public readonly itemSelected = output<string>();

  protected readonly expanded = signal(false);

  protected toggle(): void {
    this.expanded.update((expanded) => !expanded);
  }

  protected hasActiveChild = computed(() =>
    this.item().children?.some((child) => child.id === this.activeChildId()),
  );
}
