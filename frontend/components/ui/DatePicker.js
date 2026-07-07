'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { Calendar as CalendarIcon } from 'lucide-react';
import { cn } from '@/lib/utils/cn';
import { Button } from './Button';
import { Calendar } from './Calendar';
import { inputBaseClasses } from './_shared/variants';

function formatDate(date) {
  if (!date) return '';
  return date.toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

export function DatePicker({
  value,
  onChange,
  label,
  error,
  hint,
  disabled,
  minDate,
  maxDate,
  placeholder = 'Pick a date',
  className,
}) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);
  const buttonId = useId();
  const errorId = error ? `${buttonId}-error` : undefined;
  const hintId = hint ? `${buttonId}-hint` : undefined;

  useEffect(() => {
    if (!open) return undefined;

    function handleClickOutside(event) {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setOpen(false);
      }
    }

    function handleEscape(event) {
      if (event.key === 'Escape') setOpen(false);
    }

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [open]);

  return (
    <div ref={containerRef} className={cn('relative w-full space-y-1.5', className)}>
      {label && (
        <label htmlFor={buttonId} className="block text-sm font-medium text-foreground">
          {label}
        </label>
      )}
      <Button
        id={buttonId}
        type="button"
        variant="secondary"
        disabled={disabled}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-invalid={error ? 'true' : undefined}
        aria-describedby={[hintId, errorId].filter(Boolean).join(' ') || undefined}
        className={cn(
          'h-10 w-full justify-start gap-2 px-3 font-normal',
          !value && 'text-muted-foreground',
          error && 'border-destructive',
        )}
        onClick={() => setOpen((v) => !v)}
      >
        <CalendarIcon className="h-4 w-4 shrink-0" aria-hidden="true" />
        {value ? formatDate(value) : placeholder}
      </Button>
      {open && (
        <div
          role="dialog"
          aria-label="Choose date"
          className="absolute left-0 top-full z-50 mt-1 rounded-xl border border-border bg-popover p-3 shadow-lg"
        >
          <Calendar
            value={value}
            onChange={(date) => {
              onChange?.(date);
              setOpen(false);
            }}
            minDate={minDate}
            maxDate={maxDate}
          />
        </div>
      )}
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
}
