'use client';

import { useCallback, useId, useRef } from 'react';
import { cn } from '@/lib/utils/cn';
import { OTP_LENGTH_DEFAULT } from '@/constants';
import { inputBaseClasses } from './_shared/variants';

export function OtpInput({
  length = OTP_LENGTH_DEFAULT,
  value = '',
  onChange,
  onComplete,
  disabled = false,
  error,
  label,
  className,
  autoFocus = false,
}) {
  const inputRefs = useRef([]);
  const groupId = useId();
  const errorId = error ? `${groupId}-error` : undefined;
  const digits = Array.from({ length }, (_, i) => value[i] || '');

  const focusInput = useCallback((index) => {
    inputRefs.current[index]?.focus();
    inputRefs.current[index]?.select();
  }, []);

  const updateValue = useCallback(
    (nextDigits) => {
      const next = nextDigits.join('');
      onChange?.(next);
      if (next.length === length && !nextDigits.includes('')) {
        onComplete?.(next);
      }
    },
    [length, onChange, onComplete],
  );

  const handleChange = (index, char) => {
    if (!/^\d?$/.test(char)) return;
    const next = [...digits];
    next[index] = char;
    updateValue(next);
    if (char && index < length - 1) focusInput(index + 1);
  };

  const handleKeyDown = (index, event) => {
    if (event.key === 'Backspace') {
      event.preventDefault();
      const next = [...digits];
      if (digits[index]) {
        next[index] = '';
        updateValue(next);
      } else if (index > 0) {
        next[index - 1] = '';
        updateValue(next);
        focusInput(index - 1);
      }
    } else if (event.key === 'ArrowLeft' && index > 0) {
      event.preventDefault();
      focusInput(index - 1);
    } else if (event.key === 'ArrowRight' && index < length - 1) {
      event.preventDefault();
      focusInput(index + 1);
    }
  };

  const handlePaste = (event) => {
    event.preventDefault();
    const pasted = event.clipboardData.getData('text').replace(/\D/g, '').slice(0, length);
    if (!pasted) return;
    const next = Array.from({ length }, (_, i) => pasted[i] || '');
    updateValue(next);
    focusInput(Math.min(pasted.length, length - 1));
  };

  return (
    <div className={cn('space-y-1.5', className)}>
      {label && (
        <p id={groupId} className="text-sm font-medium text-foreground">
          {label}
        </p>
      )}
      <div
        role="group"
        aria-labelledby={label ? groupId : undefined}
        aria-describedby={errorId}
        aria-invalid={error ? 'true' : undefined}
        className="flex items-center gap-2"
        onPaste={handlePaste}
      >
        {digits.map((digit, index) => (
          <input
            key={index}
            ref={(el) => {
              inputRefs.current[index] = el;
            }}
            type="text"
            inputMode="numeric"
            pattern="[0-9]*"
            maxLength={1}
            value={digit}
            disabled={disabled}
            autoFocus={autoFocus && index === 0}
            aria-label={`Digit ${index + 1} of ${length}`}
            className={cn(
              inputBaseClasses,
              'h-12 w-10 text-center text-lg font-semibold tracking-widest',
              error && 'border-destructive focus-visible:ring-destructive',
            )}
            onChange={(e) => handleChange(index, e.target.value)}
            onKeyDown={(e) => handleKeyDown(index, e)}
            onFocus={(e) => e.target.select()}
          />
        ))}
      </div>
      {error && (
        <p id={errorId} className="text-xs text-destructive" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
