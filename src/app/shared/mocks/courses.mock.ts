import { Course } from '../../core/models/course.model';

export const COURSES: Course[] = [
  {
    id: 'fundamentals',
    title: 'Angular Fundamentals',
    description: 'Learn the core concepts of Angular and build your first application.',
    progress: 67,
  },
  {
    id: 'components',
    title: 'Components & Templates',
    description: 'Build dynamic interfaces with inputs, outputs and control flow.',
    progress: 42,
  },
  {
    id: 'signals',
    title: 'Angular Signals',
    description: 'Manage component state with signals and computed values.',
    progress: 0,
  },
];
