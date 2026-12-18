export const APPLICATION_STATUSES = [
  'Applied',
  'Screening',
  'Interviewing',
  'Offer',
  'Rejected',
  'Withdrawn',
];

export const WORK_MODES = ['Remote', 'Hybrid', 'On-site'];

export const PRIORITIES = ['Low', 'Medium', 'High'];

export const SORT_OPTIONS = [
  { value: 'newest', label: 'Newest Applied' },
  { value: 'oldest', label: 'Oldest Applied' },
  { value: 'company', label: 'Company (A–Z)' },
  { value: 'deadline', label: 'Upcoming Deadline' },
  { value: 'updated', label: 'Recently Updated' },
];

export const STATUS_COLORS = {
  Applied: { bg: '#eff6ff', text: '#1d4ed8', border: '#bfdbfe', bar: '#3b82f6' },
  Screening: { bg: '#f5f3ff', text: '#6d28d9', border: '#ddd6fe', bar: '#8b5cf6' },
  Interviewing: { bg: '#fffbeb', text: '#b45309', border: '#fde68a', bar: '#f59e0b' },
  Offer: { bg: '#ecfdf5', text: '#047857', border: '#a7f3d0', bar: '#10b981' },
  Rejected: { bg: '#fef2f2', text: '#b91c1c', border: '#fecaca', bar: '#ef4444' },
  Withdrawn: { bg: '#f1f5f9', text: '#475569', border: '#cbd5e1', bar: '#64748b' },
};

export const PRIORITY_COLORS = {
  High: { bg: '#fef2f2', text: '#b91c1c', border: '#fecaca' },
  Medium: { bg: '#fffbeb', text: '#b45309', border: '#fde68a' },
  Low: { bg: '#f1f5f9', text: '#475569', border: '#cbd5e1' },
};
