'use client';

import { Building2, Clock, CheckCircle2, AlertCircle, Info } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { formatPKR, formatPKTDate } from '@/lib/practice/calendarUtils';
import { cn } from '@/lib/utils/cn';

function splitTimingSlots(timing) {
  if (!timing) return [];
  return timing.split(',').map((s) => s.trim()).filter(Boolean);
}

function getCardNotice(hospital) {
  if (hospital.onLeave && hospital.leaveMessage) {
    return { type: 'leave', text: hospital.leaveMessage };
  }
  if (hospital.importantNote) {
    return { type: 'note', text: hospital.importantNote };
  }
  const announcement = hospital.announcements?.[0];
  if (announcement) {
    return { type: 'announcement', text: announcement.body, title: announcement.title };
  }
  return null;
}

export function HospitalBookingCard({ hospital, selected, onSelect }) {
  const slots = splitTimingSlots(hospital.displayTiming);
  const notice = getCardNotice(hospital);

  return (
    <button
      type="button"
      onClick={onSelect}
      className={cn(
        'group relative flex w-full cursor-pointer flex-col overflow-hidden rounded-2xl border text-left transition-all',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2',
        selected
          ? 'border-primary bg-primary/[0.04] shadow-sm ring-1 ring-primary/25'
          : 'border-border bg-card hover:border-primary/30 hover:bg-muted/20',
        hospital.onLeave && !selected && 'border-amber-500/25',
      )}
    >
      {selected && (
        <div className="absolute right-3 top-3 text-primary">
          <CheckCircle2 className="h-5 w-5" aria-hidden />
        </div>
      )}

      {/* Header */}
      <div className="border-b border-border/60 px-4 pb-3 pt-4">
        <div className="flex items-start gap-3 pr-8">
          <div
            className={cn(
              'flex h-10 w-10 shrink-0 items-center justify-center rounded-xl',
              hospital.onLeave ? 'bg-amber-500/10 text-amber-700' : 'bg-primary/10 text-primary',
            )}
          >
            <Building2 className="h-5 w-5" />
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="font-semibold leading-tight text-foreground">{hospital.name}</h3>
              <StatusPill onLeave={hospital.onLeave} />
            </div>
            <p className="mt-0.5 truncate text-sm text-muted-foreground">{hospital.address}</p>
          </div>
        </div>
      </div>

      {/* Timings */}
      {slots.length > 0 && (
        <div className="px-4 py-3">
          <div className="flex gap-3">
            <Clock className="mt-0.5 h-4 w-4 shrink-0 text-primary/70" aria-hidden />
            <div className="min-w-0">
              {hospital.displayDays && (
                <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                  {hospital.displayDays}
                </p>
              )}
              <ul className="mt-1 space-y-0.5">
                {slots.map((slot) => (
                  <li key={slot} className="text-sm font-medium text-foreground">
                    {slot}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* Single notice — leave, note, or announcement */}
      {notice && (
        <div
          className={cn(
            'mx-4 mb-3 flex gap-2.5 rounded-lg px-3 py-2.5 text-sm',
            notice.type === 'leave'
              ? 'bg-amber-500/10 text-amber-900 dark:text-amber-100'
              : 'bg-muted/50 text-muted-foreground',
          )}
        >
          {notice.type === 'leave' ? (
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" aria-hidden />
          ) : (
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-primary/70" aria-hidden />
          )}
          <div className="min-w-0">
            {notice.title && (
              <p className="mb-0.5 font-medium text-foreground">{notice.title}</p>
            )}
            <p className="line-clamp-2 leading-snug">{notice.text}</p>
          </div>
        </div>
      )}

      {/* Footer */}
      <div className="mt-auto flex items-center justify-between border-t border-border/60 bg-muted/20 px-4 py-2.5">
        <span className="text-sm font-semibold text-foreground">{formatPKR(hospital.consultationFeePKR)}</span>
        <span className="text-xs text-muted-foreground">
          {hospital.onLeave
            ? (hospital.leaveEndDate
              ? `Available after ${formatPKTDate(hospital.leaveEndDate, { month: true })}`
              : 'Limited availability')
            : 'Tap to select'}
        </span>
      </div>
    </button>
  );
}

function StatusPill({ onLeave }) {
  if (onLeave) {
    return (
      <Badge
        variant="outline"
        className="shrink-0 border-amber-500/40 bg-amber-500/10 px-2 py-0 text-[11px] font-medium text-amber-800"
      >
        On leave
      </Badge>
    );
  }
  return (
    <Badge
      variant="outline"
      className="shrink-0 border-emerald-500/40 bg-emerald-500/10 px-2 py-0 text-[11px] font-medium text-emerald-800"
    >
      Available
    </Badge>
  );
}
