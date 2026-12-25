import { Component, input, output } from '@angular/core';
import { ButtonComponent } from '../../button/button.component';

@Component({
  imports: [ButtonComponent],
  selector: 'app-sidebar-motivational-card',
  styleUrl: './sidebar-motivational-card.component.scss',
  templateUrl: './sidebar-motivational-card.component.html',
})
export class SidebarMotivationalCardComponent {
  public title = input<string>('Master Angular');
  public text = input<string>('Small steps every day lead to big results');
  public buttonLabel = input<string>('Continue learning');

  public action = output<void>();
}
