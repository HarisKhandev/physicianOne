'use client';

import { useId } from 'react';
import { Clock } from 'lucide-react';
import { cn } from '@/lib/utils/cn';
import { inputBaseClasses } from './_shared/variants';

const HOURS = Array.from({ length: 24 }, (_, i) => String(i).padStart(2, '0'));
const MINUTES = Array.from({ length: 12 }, (_, i) => String(i * 5).padStart(2, '0'));

export function TimePicker({
  value = '',
  onChange,
  label,
  error,
  hint,
  disabled,
  step = 5,
  className,
}) {
  const inputId = useId();
  const errorId = error ? `${inputId}-error` : undefined;
  const hintId = hint ? `${inputId}-hint` : undefined;

  const minuteOptions =
    step === 5
      ? MINUTES
      : Array.from({ length: 60 / step }, (_, i) => String(i * step).padStart(2, '0'));

  const [hour = '', minute = ''] = value ? value.split(':') : ['', ''];

  const updateTime = (nextHour, nextMinute) => {
    if (!nextHour && !nextMinute) {
      onChange?.('');
      return;
    }
    onChange?.(`${nextHour || '00'}:${nextMinute || '00'}`);
  };

  return (
    <div className={cn('w-full space-y-1.5', className)}>
      {label && (
        <p id={inputId} className="text-sm font-medium text-foreground">
          {label}
        </p>
      )}
      <div
        role="group"
        aria-labelledby={label ? inputId : undefined}
        aria-describedby={[hintId, errorId].filter(Boolean).join(' ') || undefined}
        className="flex items-center gap-2"
      >
        <Clock className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden="true" />
        <select
          aria-label="Hour"
          disabled={disabled}
          value={hour}
          className={cn(inputBaseClasses, 'h-10 w-20', error && 'border-destructive')}
          onChange={(e) => updateTime(e.target.value, minute)}
        >
          <option value="">HH</option>
          {HOURS.map((h) => (
            <option key={h} value={h}>
              {h}
            </option>
          ))}
        </select>
        <span className="text-muted-foreground" aria-hidden="true">
          :
        </span>
        <select
          aria-label="Minute"
          disabled={disabled}
          value={minute}
          className={cn(inputBaseClasses, 'h-10 w-20', error && 'border-destructive')}
          onChange={(e) => updateTime(hour, e.target.value)}
        >
          <option value="">MM</option>
          {minuteOptions.map((m) => (
            <option key={m} value={m}>
              {m}
            </option>
          ))}
        </select>
      </div>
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
