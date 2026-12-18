export function formatDate(value) {
  if (!value) return '—';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '—';
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function toInputDate(value) {
  if (!value) return '';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '';
  const year = date.getUTCFullYear();
  const month = String(date.getUTCMonth() + 1).padStart(2, '0');
  const day = String(date.getUTCDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function getTodayInputDate() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function getDeadlineInfo(deadline, status) {
  if (!deadline) return null;
  const closedStatuses = ['Offer', 'Rejected', 'Withdrawn'];
  if (closedStatuses.includes(status)) {
    return { label: formatDate(deadline), tone: 'neutral' };
  }

  const target = new Date(deadline);
  const now = new Date();
  target.setHours(0, 0, 0, 0);
  now.setHours(0, 0, 0, 0);

  const diffDays = Math.round((target.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));

  if (diffDays < 0) {
    return { label: `Overdue (${formatDate(deadline)})`, tone: 'danger' };
  }
  if (diffDays === 0) {
    return { label: 'Due Today', tone: 'warning' };
  }
  if (diffDays <= 3) {
    return { label: `Due in ${diffDays}d`, tone: 'warning' };
  }
  return { label: formatDate(deadline), tone: 'neutral' };
}
