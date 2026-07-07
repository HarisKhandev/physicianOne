'use client';

import { cn } from '@/lib/utils/cn';
import { Z_INDEX } from '@/constants';

export function ProgressBar({ active, className }) {
  if (!active) return null;

  return (
    <div
      className={cn('fixed top-0 left-0 right-0 h-1 overflow-hidden bg-muted', className)}
      style={{ zIndex: Z_INDEX.loader }}
      role="progressbar"
      aria-label="Page loading"
    >
      <div className="h-full w-1/4 animate-pulse bg-primary" />
    </div>
  );
}
