'use client';

import { useEffect, useRef } from 'react';
import { cn } from '@/lib/utils/cn';
import { useReducedMotion } from '@/hooks/useReducedMotion';

export function ParallaxBackground({ children, className, speed = 0.15 }) {
  const ref = useRef(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !ref.current) return undefined;

    const node = ref.current;
    const onScroll = () => {
      const offset = window.scrollY * speed;
      node.style.transform = `translate3d(0, ${offset}px, 0)`;
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [speed, reducedMotion]);

  return (
    <div ref={ref} className={cn('will-change-transform', className)}>
      {children}
    </div>
  );
}
