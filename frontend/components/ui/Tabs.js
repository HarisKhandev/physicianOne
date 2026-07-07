'use client';

import { useState } from 'react';
import { cn } from '@/lib/utils/cn';

export function Tabs({ defaultValue, value: controlledValue, onValueChange, children, className }) {
  const [internalValue, setInternalValue] = useState(defaultValue);
  const value = controlledValue ?? internalValue;

  const setValue = (next) => {
    if (controlledValue === undefined) setInternalValue(next);
    onValueChange?.(next);
  };

  return (
    <div className={cn('w-full', className)} data-value={value}>
      {typeof children === 'function' ? children({ value, setValue }) : children}
    </div>
  );
}

export function TabsList({ className, children, value, setValue, ...props }) {
  return (
    <div
      role="tablist"
      className={cn(
        'inline-flex h-10 items-center gap-1 rounded-lg bg-muted p-1',
        className,
      )}
      {...props}
    >
      {typeof children === 'function'
        ? children({ value, setValue })
        : children}
    </div>
  );
}

export function TabsTrigger({ value: tabValue, activeValue, onSelect, className, children, ...props }) {
  const isActive = activeValue === tabValue;

  return (
    <button
      type="button"
      role="tab"
      aria-selected={isActive}
      tabIndex={isActive ? 0 : -1}
      className={cn(
        'inline-flex cursor-pointer items-center justify-center rounded-md px-3 py-1.5 text-sm font-medium transition-all',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
        'disabled:cursor-not-allowed disabled:opacity-50',
        isActive
          ? 'bg-card text-foreground shadow-sm'
          : 'text-muted-foreground hover:text-foreground',
        className,
      )}
      onClick={() => onSelect?.(tabValue)}
      {...props}
    >
      {children}
    </button>
  );
}

export function TabsContent({ value: tabValue, activeValue, className, children, ...props }) {
  if (activeValue !== tabValue) return null;

  return (
    <div
      role="tabpanel"
      tabIndex={0}
      className={cn('mt-4 focus-visible:outline-none', className)}
      {...props}
    >
      {children}
    </div>
  );
}
