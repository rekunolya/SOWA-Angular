import { Component, ElementRef, signal, viewChild } from '@angular/core';
import { SidebarMotivationalCardComponent } from '../sidebar-motivational-card/sidebar-motivational-card.component';
import { SidebarNavComponent } from '../sidebar-nav/sidebar-nav.component';
import { NavItem } from '../../../../core/models/nav-item.model';
import { NAV_ITEMS } from '../../../mocks/nav-items.mock';

@Component({
  imports: [SidebarNavComponent, SidebarMotivationalCardComponent],
  selector: 'app-sidebar',
  styleUrl: './sidebar.component.scss',
  templateUrl: './sidebar.component.html',
  host: {
    '(document:keydown.escape)': 'closeMenu()',
  },
})
export class SidebarComponent {
  protected activeItem = signal('dashboard');
  protected navItems: NavItem[] = NAV_ITEMS;

  protected isOpen = signal(false);

  private toggleButton = viewChild.required<ElementRef<HTMLButtonElement>>('toggleButton');

  protected toggleMenu(): void {
    this.isOpen.update((open) => !open);
  }

  protected closeMenu(): void {
    if (!this.isOpen()) {
      return;
    }

    this.isOpen.set(false);
    this.toggleButton().nativeElement.focus();
  }

  protected selectItem(id: string) {
    this.activeItem.set(id);
    this.closeMenu();
  }
}
