import type { Feature, HowItWorksStep, NavItem, FAQItem, SocialProofItem, FormFieldOption } from './types';

export const SITE_METADATA = {
  title: 'TermPulse - Learn to Estimate Time Accurately',
  description: 'A weekly planner that teaches university students to estimate time accurately. Track, learn, and improve your planning skills.',
  url: 'https://term-pulse.web.app',
} as const;

export const NAV_ITEMS: NavItem[] = [
  { label: 'Features', href: '#features' },
  { label: 'How it Works', href: '#how-it-works' },
  { label: 'Screenshots', href: '#screenshots' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Get Early Access', href: '#signup' },
];

export const HERO_CONTENT = {
  headline: "You\u2019re not bad at planning \u2014 you just don\u2019t have feedback yet",
  subheadline: 'TermPulse tracks how long things actually take, then coaches you to estimate better \u2014 week by week.',
  primaryCta: 'Sign up for early access',
  secondaryCta: 'Try TermPulse on the web',
  secondaryCtaUrl: 'https://term-pulse.web.app',
} as const;

export const FEATURES: Feature[] = [
  {
    title: 'Estimation feedback loop',
    description: 'See exactly where your estimates were off. TermPulse shows per-task-type accuracy with clear bias messaging so you know if you tend to under- or overestimate.',
    icon: 'BarChart3',
  },
  {
    title: 'Weekly planner',
    description: 'Drag tasks to days, spot crunch weeks before they happen, and build a study schedule that actually fits your time.',
    icon: 'Calendar',
  },
  {
    title: 'Time tracking',
    description: 'Start a timer or log hours manually. Your tracked time feeds the estimation engine, making every week smarter than the last.',
    icon: 'Timer',
  },
];

export const FEATURES_HEADING = {
  title: 'Built around one insight',
  subtitle: 'Most students underestimate how long tasks take. TermPulse closes the gap.',
} as const;

export const HOW_IT_WORKS_HEADING = {
  title: 'Four steps to better planning',
} as const;

export const HOW_IT_WORKS: HowItWorksStep[] = [
  {
    number: 1,
    title: 'Estimate',
    description: 'Guess how long a task will take before starting',
    icon: 'Lightbulb',
  },
  {
    number: 2,
    title: 'Track',
    description: 'Time yourself while you work',
    icon: 'Timer',
  },
  {
    number: 3,
    title: 'Learn',
    description: 'See where your estimate was off and why',
    icon: 'TrendingUp',
  },
  {
    number: 4,
    title: 'Improve',
    description: 'Get bias-adjusted hints for next time',
    icon: 'Target',
  },
];

export const FAQ_ITEMS: FAQItem[] = [
  {
    question: 'Is TermPulse free?',
    answer: 'Yes, completely free. No subscriptions, no in-app purchases.',
  },
  {
    question: 'What platforms does it run on?',
    answer: 'Android, iOS, and Web. You can try the web version right now at term-pulse.web.app.',
  },
  {
    question: 'When can I try it?',
    answer: 'The web app is live now. Native mobile apps are in beta \u2014 sign up above to get early access.',
  },
  {
    question: 'Is my data private?',
    answer: 'Your data stays on your device and in your private cloud sync. We never sell or share your information.',
  },
  {
    question: 'Do I need to be a university student?',
    answer: 'TermPulse is designed for students, but anyone who wants to get better at estimating time can use it.',
  },
];

export const SCREENSHOTS_HEADING = {
  title: 'See TermPulse in action',
  subtitle: 'Real screens from the app -- planner, tracking, and insights at a glance.',
} as const;

export const SCREENSHOT_ITEMS = [
  { label: 'Weekly Planner', alt: 'TermPulse weekly planner view showing tasks scheduled across weekdays with time estimates' },
  { label: 'Time Tracking', alt: 'TermPulse time tracking screen with active timer and logged hours for the current task' },
  { label: 'Estimation Insights', alt: 'TermPulse estimation insights dashboard showing accuracy trends and bias indicators' },
  { label: 'Task Detail', alt: 'TermPulse task detail view with estimated and actual time, category, and notes' },
  { label: 'Settings', alt: 'TermPulse settings screen with profile preferences and notification options' },
] as const;

export const FAQ_HEADING = {
  title: 'Frequently asked questions',
} as const;

export const SOCIAL_PROOF: SocialProofItem[] = [
  { value: '11', label: 'releases shipped' },
  { value: '28,000+', label: 'lines of code' },
  { value: '1', label: 'Built by a student, for students' },
];

export const FORM_CONFIG = {
  platformOptions: [
    { label: 'iOS', value: 'ios' },
    { label: 'Android', value: 'android' },
    { label: 'Web', value: 'web' },
  ] as FormFieldOption[],
  fields: {
    email: { label: 'Email address', placeholder: 'you@university.edu', required: true },
    platform: { label: 'Preferred platform', required: false },
    interest: { label: 'What interests you about TermPulse?', placeholder: 'Tell us what caught your eye...', required: false },
  },
  messages: {
    success: 'Thanks for signing up! We\u2019ll be in touch when early access opens.',
    emailInvalid: 'Please enter a valid email address.',
    emailRequired: 'Email address is required.',
    submitButton: 'Sign up for early access',
    submitting: 'Signing up...',
    successHeading: "You're in!",
    submissionError: 'Something went wrong. Please try again.',
  },
} as const;

export const SIGNUP_CONTENT = {
  heading: 'Get Early Access',
  subheading: 'Be among the first to try TermPulse and shape how it evolves.',
  benefits: [
    'Get early access before public launch',
    'Help shape the app with your feedback',
    'Free forever \u2014 no hidden costs',
  ],
  privacyNote: 'Your data stays private. We only use your email to send early access updates.',
} as const;

export const FOOTER = {
  appUrl: 'https://term-pulse.web.app',
  appUrlLabel: 'term-pulse.web.app',
  contactEmail: 'hello@termpulse.app',
  privacyNote: 'Your data stays on your device. We never sell or share your information.',
  copyright: '\u00A9 2026 TermPulse',
  tagline: 'Built by a student, for students.',
} as const;
