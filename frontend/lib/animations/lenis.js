'use client';

import { useEffect, useRef } from 'react';
import Lenis from 'lenis';
import { prefersReducedMotion } from './reduced-motion';

/**
 * Lenis smooth scroll infrastructure.
 * Disabled when prefers-reduced-motion is active.
 */

export function useLenis(options = {}) {
  const lenisRef = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion()) return undefined;

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - 2 ** (-10 * t)),
      smoothWheel: true,
      ...options,
    });

    lenisRef.current = lenis;

    let rafId;
    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }

    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [options]);

  return lenisRef;
}

export { Lenis };
