export const HOME_SHORTCUTS = [
  {
    id: 'practice',
    title: 'Quick Practice',
    subtitle: 'Browse sample tests',
    icon: 'flash-outline',
    color: '#2563EB',
    bg: '#EFF6FF',
    route: '/exam',
  },
  {
    id: 'mock',
    title: 'Exam Catalog',
    subtitle: 'Explore categories',
    icon: 'document-text-outline',
    color: '#0EA5E9',
    bg: '#E0F2FE',
    route: '/exam',
  },
  {
    id: 'profile',
    title: 'My Profile',
    subtitle: 'Account overview',
    icon: 'person-outline',
    color: '#16A34A',
    bg: '#DCFCE7',
    route: '/profile',
  },
  {
    id: 'settings',
    title: 'Preferences',
    subtitle: 'App configuration',
    icon: 'settings-outline',
    color: '#D97706',
    bg: '#FEF3C7',
    route: '/settings',
  },
];

export const EXAM_PROGRESS_SUMMARY = {
  completedCount: 0,
  targetCount: 5,
  averageScore: '--',
  streakDays: 0,
  note: 'Placeholder progress metrics — real scores will sync once exams and database tables are added.',
};

export const RECENT_ACTIVITY_ITEMS = [
  {
    id: 'act-1',
    title: 'Welcome to My Super App',
    subtitle: 'Core mobile and web navigation layout initialized',
    time: 'Today',
    icon: 'sparkles-outline',
    tint: '#2563EB',
    tintBg: '#EFF6FF',
  },
  {
    id: 'act-2',
    title: 'No exam attempts yet',
    subtitle: 'Open the Exam tab to preview available categories',
    time: 'Placeholder',
    icon: 'time-outline',
    tint: '#64748B',
    tintBg: '#F1F5F9',
  },
];

export const EXAM_CATEGORIES = [
  'All',
  'Mathematics',
  'Science',
  'General',
  'Coding',
];

export const AVAILABLE_EXAMS = [
  {
    id: 'exam-math-101',
    title: 'Foundations of Algebra',
    category: 'Mathematics',
    questions: 20,
    durationMinutes: 25,
    difficulty: 'Beginner',
    description: 'Linear equations, ratios, and core algebraic reasoning.',
  },
  {
    id: 'exam-sci-101',
    title: 'General Physics & Mechanics',
    category: 'Science',
    questions: 25,
    durationMinutes: 30,
    difficulty: 'Intermediate',
    description: 'Motion, forces, energy conservation, and unit analysis.',
  },
  {
    id: 'exam-code-101',
    title: 'JavaScript & Logic Basics',
    category: 'Coding',
    questions: 15,
    durationMinutes: 20,
    difficulty: 'Beginner',
    description: 'Variables, functions, arrays, and problem-solving patterns.',
  },
  {
    id: 'exam-gen-101',
    title: 'Critical Thinking Mock Test',
    category: 'General',
    questions: 30,
    durationMinutes: 35,
    difficulty: 'Intermediate',
    description: 'Timed analytical reading and structured reasoning.',
  },
];

export const PROFILE_PLACEHOLDER = {
  initials: 'MS',
  displayName: 'Guest Learner',
  roleLabel: 'Local Preview Profile',
  email: 'Not signed in (auth not connected yet)',
  studyTrack: 'General Exam Readiness',
  accountType: 'Local Preview',
  stats: [
    { label: 'Exams Done', value: '0' },
    { label: 'Avg Score', value: '--' },
    { label: 'Study Goal', value: '30m/day' },
  ],
};
