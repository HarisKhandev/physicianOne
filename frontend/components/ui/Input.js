import { forwardRef, useId } from 'react';
import { cn } from '@/lib/utils/cn';
import { inputBaseClasses, labelBaseClasses } from './_shared/variants';

export const Input = forwardRef(function Input(
  { className, label, error, hint, id: idProp, type = 'text', required, ...props },
  ref,
) {
  const generatedId = useId();
  const id = idProp || generatedId;
  const errorId = error ? `${id}-error` : undefined;
  const hintId = hint ? `${id}-hint` : undefined;

  return (
    <div className="w-full space-y-2">
      {label && (
        <label htmlFor={id} className={labelBaseClasses}>
          {label}
          {required && (
            <span className="ml-0.5 text-destructive" aria-hidden="true">
              *
            </span>
          )}
        </label>
      )}
      <input
        ref={ref}
        id={id}
        type={type}
        required={required}
        aria-invalid={error ? 'true' : undefined}
        aria-describedby={[hintId, errorId].filter(Boolean).join(' ') || undefined}
        className={cn(
          inputBaseClasses,
          'h-10',
          error && 'border-destructive focus-visible:ring-destructive',
          className,
        )}
        {...props}
      />
      {hint && !error && (
        <p id={hintId} className="text-xs text-muted-foreground">
          {hint}
        </p>
      )}
      {error && (
        <p id={errorId} className="text-xs text-destructive" role="alert">
          {error}
        </p>
      )}
    </div>
  );
});
