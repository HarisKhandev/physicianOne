'use client';

import { useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils/cn';
import { Button } from './Button';

const WEEKDAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];

function isSameDay(a, b) {
  if (!a || !b) return false;
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

function startOfDay(date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

function isInRange(date, minDate, maxDate) {
  const day = startOfDay(date);
  if (minDate && day < startOfDay(minDate)) return false;
  if (maxDate && day > startOfDay(maxDate)) return false;
  return true;
}

export function Calendar({ value, onChange, minDate, maxDate, className }) {
  const [viewDate, setViewDate] = useState(() => value || new Date());

  const { year, month, days } = useMemo(() => {
    const y = viewDate.getFullYear();
    const m = viewDate.getMonth();
    const firstDay = new Date(y, m, 1).getDay();
    const daysInMonth = new Date(y, m + 1, 0).getDate();
    const calendarDays = [];

    for (let i = 0; i < firstDay; i += 1) calendarDays.push(null);
    for (let d = 1; d <= daysInMonth; d += 1) calendarDays.push(new Date(y, m, d));

    return { year: y, month: m, days: calendarDays };
  }, [viewDate]);

  const monthLabel = viewDate.toLocaleDateString(undefined, {
    month: 'long',
    year: 'numeric',
  });

  return (
    <div className={cn('w-[280px] select-none', className)}>
      <div className="mb-4 flex items-center justify-between">
        <Button
          variant="ghost"
          size="icon"
          type="button"
          aria-label="Previous month"
          onClick={() => setViewDate(new Date(year, month - 1, 1))}
        >
          <ChevronLeft className="h-4 w-4" aria-hidden="true" />
        </Button>
        <span className="text-sm font-medium">{monthLabel}</span>
        <Button
          variant="ghost"
          size="icon"
          type="button"
          aria-label="Next month"
          onClick={() => setViewDate(new Date(year, month + 1, 1))}
        >
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
        </Button>
      </div>
      <div className="grid grid-cols-7 gap-1 text-center" role="grid" aria-label="Calendar">
        {WEEKDAYS.map((day) => (
          <div
            key={day}
            className="py-1 text-xs font-medium text-muted-foreground"
            role="columnheader"
          >
            {day}
          </div>
        ))}
        {days.map((date, index) => {
          if (!date) return <div key={`empty-${index}`} aria-hidden="true" />;

          const selected = isSameDay(date, value);
          const today = isSameDay(date, new Date());
          const disabled = !isInRange(date, minDate, maxDate);

          return (
            <button
              key={date.toISOString()}
              type="button"
              role="gridcell"
              disabled={disabled}
              aria-selected={selected}
              aria-label={date.toLocaleDateString(undefined, {
                weekday: 'long',
                month: 'long',
                day: 'numeric',
                year: 'numeric',
              })}
              className={cn(
                'flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-sm transition-colors',
                'hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                selected && 'bg-primary text-primary-foreground hover:bg-primary-hover',
                today && !selected && 'border border-primary/50',
                disabled && 'pointer-events-none cursor-not-allowed opacity-30',
              )}
              onClick={() => onChange?.(date)}
            >
              {date.getDate()}
            </button>
          );
        })}
      </div>
    </div>
  );
}
