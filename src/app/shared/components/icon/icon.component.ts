import { Component, computed, input } from '@angular/core';
import { ICONS } from './icons';

@Component({
  imports: [],
  selector: 'app-icon',
  styleUrl: './icon.component.scss',
  templateUrl: './icon.component.html',
})
export class IconComponent {
  readonly name = input.required<string>();

  protected readonly path = computed(() => ICONS[this.name()]);
}
