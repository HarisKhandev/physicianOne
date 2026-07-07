'use client';

import { forwardRef, useId } from 'react';
import * as CheckboxPrimitive from '@radix-ui/react-checkbox';
import { Check } from 'lucide-react';
import { cn } from '@/lib/utils/cn';

export const Checkbox = forwardRef(function Checkbox(
  { className, label, description, id: idProp, error, ...props },
  ref,
) {
  const generatedId = useId();
  const id = idProp || generatedId;
  const errorId = error ? `${id}-error` : undefined;

  const control = (
    <CheckboxPrimitive.Root
      ref={ref}
      id={id}
      aria-invalid={error ? 'true' : undefined}
      aria-describedby={errorId}
      className={cn(
        'peer h-4 w-4 shrink-0 rounded-md border border-input bg-background shadow-xs',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background',
        'disabled:cursor-not-allowed disabled:opacity-50',
        'data-[state=checked]:border-primary data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground',
        error && 'border-destructive',
        className,
      )}
      {...props}
    >
      <CheckboxPrimitive.Indicator className="flex items-center justify-center text-current">
        <Check className="h-3 w-3" strokeWidth={3} aria-hidden="true" />
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  );

  if (!label && !description && !error) return control;

  return (
    <div className="space-y-1.5">
      <div className="flex items-start gap-3">
        {control}
        {(label || description) && (
          <div className="grid gap-1 leading-none">
            {label && (
              <label
                htmlFor={id}
                className="text-sm font-medium text-foreground peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
              >
                {label}
              </label>
            )}
            {description && (
              <p className="text-xs text-muted-foreground">{description}</p>
            )}
          </div>
        )}
      </div>
      {error && (
        <p id={errorId} className="text-xs text-destructive" role="alert">
          {error}
        </p>
      )}
    </div>
  );
});
