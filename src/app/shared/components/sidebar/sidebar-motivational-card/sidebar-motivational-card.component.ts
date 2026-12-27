import { Component, input, output } from '@angular/core';
import { ButtonComponent } from '../../button/button.component';

@Component({
  imports: [ButtonComponent],
  selector: 'app-sidebar-motivational-card',
  styleUrl: './sidebar-motivational-card.component.scss',
  templateUrl: './sidebar-motivational-card.component.html',
})
export class SidebarMotivationalCardComponent {
  readonly title = input<string>('Master Angular');
  readonly text = input<string>('Small steps every day lead to big results');
  readonly buttonLabel = input<string>('Continue learning');

  readonly action = output<void>();
}
