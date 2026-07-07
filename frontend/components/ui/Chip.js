'use client';

import { X } from 'lucide-react';
import { cn } from '@/lib/utils/cn';
import { badgeVariants } from './_shared/variants';

export function Chip({
  children,
  onRemove,
  variant = 'default',
  disabled = false,
  className,
  removeLabel = 'Remove',
}) {
  return (
    <span
      className={cn(
        badgeVariants({ variant }),
        'inline-flex items-center gap-1 rounded-full py-1 pl-2.5 pr-1',
        disabled && 'opacity-50',
        className,
      )}
    >
      {children}
      {onRemove && (
        <button
          type="button"
          disabled={disabled}
          onClick={onRemove}
          aria-label={removeLabel}
          className="rounded-full p-0.5 hover:bg-foreground/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <X className="h-3 w-3" aria-hidden="true" />
        </button>
      )}
    </span>
  );
}
