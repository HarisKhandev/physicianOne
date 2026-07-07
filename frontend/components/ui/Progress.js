'use client';

import { forwardRef } from 'react';
import * as ProgressPrimitive from '@radix-ui/react-progress';
import { cn } from '@/lib/utils/cn';

export const Progress = forwardRef(function Progress(
  { className, value = 0, max = 100, indicatorClassName, ...props },
  ref,
) {
  const percentage = max > 0 ? Math.min(100, Math.max(0, (value / max) * 100)) : 0;

  return (
    <ProgressPrimitive.Root
      ref={ref}
      value={value}
      max={max}
      className={cn(
        'relative h-2 w-full overflow-hidden rounded-full bg-muted',
        className,
      )}
      {...props}
    >
      <ProgressPrimitive.Indicator
        className={cn(
          'h-full rounded-full bg-primary transition-all duration-normal ease-out',
          indicatorClassName,
        )}
        style={{ width: `${percentage}%` }}
      />
    </ProgressPrimitive.Root>
  );
});
