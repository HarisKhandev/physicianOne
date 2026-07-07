'use client';

import { forwardRef, useId } from 'react';
import * as RadioGroupPrimitive from '@radix-ui/react-radio-group';
import { cn } from '@/lib/utils/cn';

export const RadioGroup = forwardRef(function RadioGroup(
  { className, label, error, children, ...props },
  ref,
) {
  const groupId = useId();
  const errorId = error ? `${groupId}-error` : undefined;

  return (
    <div className="space-y-2">
      {label && (
        <p id={groupId} className="text-sm font-medium text-foreground">
          {label}
        </p>
      )}
      <RadioGroupPrimitive.Root
        ref={ref}
        aria-labelledby={label ? groupId : undefined}
        aria-describedby={errorId}
        aria-invalid={error ? 'true' : undefined}
        className={cn('grid gap-2', className)}
        {...props}
      >
        {children}
      </RadioGroupPrimitive.Root>
      {error && (
        <p id={errorId} className="text-xs text-destructive" role="alert">
          {error}
        </p>
      )}
    </div>
  );
});

export const Radio = forwardRef(function Radio(
  { className, label, description, id: idProp, ...props },
  ref,
) {
  const generatedId = useId();
  const id = idProp || generatedId;

  return (
    <div className="flex items-start gap-3">
      <RadioGroupPrimitive.Item
        ref={ref}
        id={id}
        className={cn(
          'mt-0.5 aspect-square h-4 w-4 shrink-0 rounded-full border border-input bg-background',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background',
          'disabled:cursor-not-allowed disabled:opacity-50',
          'data-[state=checked]:border-primary',
          className,
        )}
        {...props}
      >
        <RadioGroupPrimitive.Indicator className="flex items-center justify-center">
          <span className="h-2 w-2 rounded-full bg-primary" aria-hidden="true" />
        </RadioGroupPrimitive.Indicator>
      </RadioGroupPrimitive.Item>
      {(label || description) && (
        <div className="grid gap-0.5 leading-none">
          {label && (
            <label htmlFor={id} className="text-sm font-medium text-foreground">
              {label}
            </label>
          )}
          {description && (
            <p className="text-xs text-muted-foreground">{description}</p>
          )}
        </div>
      )}
    </div>
  );
});
