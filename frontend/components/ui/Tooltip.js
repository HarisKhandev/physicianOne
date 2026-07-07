'use client';

import { useId, useState } from 'react';
import { cn } from '@/lib/utils/cn';

export function Tooltip({ content, children, side = 'top', className, delay = 300 }) {
  const [visible, setVisible] = useState(false);
  const tooltipId = useId();
  let timeoutId;

  const show = () => {
    timeoutId = setTimeout(() => setVisible(true), delay);
  };

  const hide = () => {
    clearTimeout(timeoutId);
    setVisible(false);
  };

  const sideClasses = {
    top: 'bottom-full left-1/2 mb-2 -translate-x-1/2',
    bottom: 'top-full left-1/2 mt-2 -translate-x-1/2',
    left: 'right-full top-1/2 mr-2 -translate-y-1/2',
    right: 'left-full top-1/2 ml-2 -translate-y-1/2',
  };

  return (
    <span
      className={cn('relative inline-flex', className)}
      onMouseEnter={show}
      onMouseLeave={hide}
      onFocus={show}
      onBlur={hide}
    >
      <span aria-describedby={visible ? tooltipId : undefined}>{children}</span>
      {visible && content && (
        <span
          id={tooltipId}
          role="tooltip"
          className={cn(
            'pointer-events-none absolute z-50 whitespace-nowrap rounded-md bg-foreground px-2 py-1 text-xs text-background shadow-md',
            sideClasses[side],
          )}
        >
          {content}
        </span>
      )}
    </span>
  );
}
