/**
 * Format a date for display (locale-aware).
 * All storage should remain UTC per FR-X-007.
 */
export function formatDate(date, options = {}) {
  const value = date instanceof Date ? date : new Date(date);
  if (Number.isNaN(value.getTime())) return '';

  return new Intl.DateTimeFormat(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    ...options,
  }).format(value);
}

/**
 * Truncate text with ellipsis.
 */
export function truncate(text, maxLength = 50) {
  if (!text || text.length <= maxLength) return text || '';
  return `${text.slice(0, maxLength).trim()}…`;
}

/**
 * Delay utility for async patterns.
 */
export function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
