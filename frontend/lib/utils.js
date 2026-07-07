import { cn } from './utils/cn';

export { cn };

export function formatInitials(name) {
  if (!name) return '?';
  return name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
}

export function generateId(prefix = 'hc') {
  return `${prefix}-${Math.random().toString(36).slice(2, 9)}`;
}
