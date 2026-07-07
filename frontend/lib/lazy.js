import dynamic from 'next/dynamic';

/**
 * Lazy loading patterns for Phase 1+ feature modules.
 *
 * Usage:
 *   const HeavyComponent = lazyLoad(() => import('@/components/features/SomeFeature'));
 *
 * Components are SSR-disabled by default for client-only heavy widgets.
 * Set { ssr: true } when server rendering is required.
 */
export function lazyLoad(importFn, options = {}) {
  return dynamic(importFn, {
    loading: () => null,
    ssr: false,
    ...options,
  });
}
