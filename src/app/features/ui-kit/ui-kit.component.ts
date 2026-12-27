import { Component } from '@angular/core';
import {
  ButtonComponent,
  ButtonSize,
  ButtonVariant,
} from '../../shared/components/button/button.component';
import { COMMUNITY_TASKS } from '../../shared/mocks/community-tasks.mock';
import { COURSES } from '../../shared/mocks/courses.mock';

@Component({
  imports: [ButtonComponent],
  selector: 'app-ui-kit',
  styleUrl: './ui-kit.component.scss',
  templateUrl: './ui-kit.component.html',
})
export class UiKitComponent {
  readonly variants: ButtonVariant[] = ['primary', 'secondary', 'success', 'danger', 'ghost'];
  readonly sizes: ButtonSize[] = ['sm', 'md', 'lg'];

  readonly courses = COURSES;
  readonly tasks = COMMUNITY_TASKS;
}
