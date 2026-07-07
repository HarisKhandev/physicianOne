/**
 * Check if user prefers reduced motion.
 * Respects system accessibility settings for all animation libraries.
 */
export function prefersReducedMotion() {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Subscribe to reduced-motion preference changes.
 */
export function onReducedMotionChange(callback) {
  if (typeof window === 'undefined') return () => {};

  const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  const handler = (event) => callback(event.matches);

  mediaQuery.addEventListener('change', handler);
  return () => mediaQuery.removeEventListener('change', handler);
}

/**
 * Returns animation duration — zero when reduced motion is preferred.
 */
export function getSafeDuration(durationMs) {
  return prefersReducedMotion() ? 0 : durationMs;
}
