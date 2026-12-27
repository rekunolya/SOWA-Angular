import { NavItem } from '../../core/models/nav-item.model';

export const NAV_ITEMS: NavItem[] = [
  { id: 'dashboard', label: 'Dashboard', icon: 'dashboard' },
  {
    id: 'topics',
    label: 'Topics',
    icon: 'topics',
    children: [
      { id: 'fundamentals', label: 'Fundamentals', icon: '' },
      { id: 'components', label: 'Components & Templates', icon: '' },
    ],
  },
  { id: 'quizzes', label: 'Quizzes', icon: 'quizzes' },
  { id: 'practice-lab', label: 'Practice Lab', icon: 'practice-lab' },
  { id: 'tasks', label: 'Tasks', icon: 'tasks' },
  { id: 'community', label: 'Community', icon: 'community' },
  { id: 'profile', label: 'Profile', icon: 'profile' },
  { id: 'admin', label: 'Admin / Moderation', icon: 'admin' },
];
