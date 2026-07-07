'use client';

import { Stethoscope, Video, RotateCcw, AlertTriangle, Briefcase, CheckCircle2 } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { formatPKR } from '@/lib/practice/calendarUtils';
import { cn } from '@/lib/utils/cn';

export const PHYSICAL_CONSULTATION_ID = 'ct-001';

const COVERED_CONDITIONS = ['Diabetes', 'Gastroenterology', 'General medicine', 'Follow-up care'];

const UPCOMING_GROUPS = [
  {
    key: 'online-video',
    mergeIds: ['ct-002', 'ct-003'],
    name: 'Online / Video Consultation',
    description: 'Consult from home via chat or video call',
    icon: Video,
    color: '#8b5cf6',
  },
  {
    key: 'follow-up',
    id: 'ct-006',
    name: 'Follow-up Visit',
    description: 'Shorter visit for existing patients',
    icon: RotateCcw,
    color: '#6366f1',
  },
  {
    key: 'emergency',
    id: 'ct-007',
    name: 'Emergency Consultation',
    description: 'Urgent same-day appointments',
    icon: AlertTriangle,
    color: '#ef4444',
  },
  {
    key: 'corporate',
    id: 'ct-008',
    name: 'Corporate Health Check',
    description: 'Comprehensive workplace health screening',
    icon: Briefcase,
    color: '#64748b',
  },
];

export function getConsultationTypeDisplayName(type) {
  return type?.name || '';
}

function UpcomingBadge() {
  return (
    <Badge
      variant="outline"
      className="shrink-0 border-muted-foreground/30 bg-muted/60 px-2 py-0 text-[11px] font-medium text-muted-foreground"
    >
      Upcoming
    </Badge>
  );
}

function PhysicalConsultationCard({ type, selected, onSelect }) {
  if (!type) return null;

  return (
    <button
      type="button"
      onClick={onSelect}
      className={cn(
        'col-span-full w-full cursor-pointer overflow-hidden rounded-2xl border text-left transition-all',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2',
        selected
          ? 'border-primary bg-primary/[0.04] ring-1 ring-primary/25'
          : 'border-border bg-card hover:border-primary/30 hover:bg-muted/20',
      )}
    >
      <div className="border-b border-border/60 px-4 pb-3 pt-4">
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <Stethoscope className="h-5 w-5" />
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="font-semibold text-foreground">{type.name}</h3>
              <Badge
                variant="outline"
                className="border-emerald-500/40 bg-emerald-500/10 px-2 py-0 text-[11px] font-medium text-emerald-800"
              >
                Available
              </Badge>
            </div>
            <p className="mt-0.5 text-sm text-muted-foreground">
              In-person visit with a physician — all conditions are assessed in one consultation
            </p>
          </div>
          {selected && (
            <CheckCircle2 className="h-5 w-5 shrink-0 text-primary" aria-hidden />
          )}
        </div>
      </div>

      <div className="px-4 py-3">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Includes
        </p>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {COVERED_CONDITIONS.map((label) => (
            <span
              key={label}
              className="rounded-md bg-muted/60 px-2 py-0.5 text-xs text-foreground"
            >
              {label}
            </span>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-border/60 bg-muted/20 px-4 py-2.5">
        <span className="text-sm font-semibold text-foreground">
          {type.duration} min · {formatPKR(type.fee)}
        </span>
        <span className="text-xs text-muted-foreground">
          {selected ? 'Selected' : 'Tap to select'}
        </span>
      </div>
    </button>
  );
}

function UpcomingTypeCard({ group, types }) {
  const Icon = group.icon;
  let duration;
  let feeText;

  if (group.mergeIds) {
    const merged = group.mergeIds.map((id) => types.find((t) => t.id === id)).filter(Boolean);
    const durations = merged.map((t) => t.duration);
    const fees = merged.map((t) => t.fee);
    duration = `${Math.min(...durations)}–${Math.max(...durations)} min`;
    const minFee = Math.min(...fees);
    const maxFee = Math.max(...fees);
    feeText = minFee !== maxFee ? `${formatPKR(minFee)} – ${formatPKR(maxFee)}` : formatPKR(minFee);
  } else {
    const t = types.find((x) => x.id === group.id);
    duration = t ? `${t.duration} min` : '';
    feeText = t ? formatPKR(t.fee) : '';
  }

  return (
    <div
      aria-disabled
      className="relative flex cursor-not-allowed flex-col rounded-2xl border border-border/60 bg-muted/20 p-4 opacity-60"
    >
      <div className="mb-3 flex items-start justify-between gap-2">
        <div
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg"
          style={{ backgroundColor: `${group.color}18`, color: group.color }}
        >
          <Icon className="h-4 w-4" />
        </div>
        <UpcomingBadge />
      </div>
      <p className="font-medium text-foreground">{group.name}</p>
      <p className="mt-0.5 line-clamp-2 text-xs text-muted-foreground">{group.description}</p>
      {(duration || feeText) && (
        <p className="mt-2 text-sm text-muted-foreground">
          {duration}{duration && feeText ? ' · ' : ''}{feeText}
        </p>
      )}
    </div>
  );
}

export function ConsultationTypeStep({ types, selectedId, onSelect }) {
  const physicalType = types.find((t) => t.id === PHYSICAL_CONSULTATION_ID);

  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">
        Dr. Mohsin Masud is a physician — book a physical consultation for any health concern. Other consultation modes are coming soon.
      </p>
      <div className="grid gap-4 sm:grid-cols-2">
        <PhysicalConsultationCard
          type={physicalType}
          selected={selectedId === PHYSICAL_CONSULTATION_ID}
          onSelect={() => onSelect(PHYSICAL_CONSULTATION_ID)}
        />
        {UPCOMING_GROUPS.map((group) => (
          <UpcomingTypeCard key={group.key} group={group} types={types} />
        ))}
      </div>
    </div>
  );
}
