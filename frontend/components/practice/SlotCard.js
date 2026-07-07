'use client';

import Link from 'next/link';
import { Clock, Users, Banknote, MoreHorizontal } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { StatusBadge } from '@/components/shared/DataTableWithToolbar';
import { formatPKR, formatPKTDate } from '@/lib/practice/calendarUtils';
import { SlotActions } from './SlotActions';
import { cn } from '@/lib/utils/cn';

const STATUS_STYLES = {
  available: 'border-emerald-500/40 bg-emerald-500/5',
  booked: 'border-blue-500/40 bg-blue-500/5',
  blocked: 'border-slate-500/40 bg-slate-500/10',
  full: 'border-orange-500/40 bg-orange-500/5',
  disabled: 'border-slate-400/30 bg-muted/20 opacity-70',
  cancelled: 'border-red-500/30 bg-red-500/5 line-through opacity-60',
};

export function SlotCard({
  slot,
  hospitalName,
  clinicName,
  typeName,
  onRefresh,
  selected,
  onSelect,
  showActions = true,
}) {
  const status = slot.status || 'available';
  const style = STATUS_STYLES[status] || STATUS_STYLES.available;

  return (
    <Card
      variant="glass"
      className={cn(
        'group relative transition-all hover:shadow-md hover:ring-1 hover:ring-primary/20',
        style,
        selected && 'ring-2 ring-primary',
      )}
    >
      <CardContent className="p-4 space-y-3">
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="font-mono text-lg font-semibold tracking-tight">
              {slot.startTime} – {slot.endTime}
            </p>
            <p className="text-xs text-muted-foreground">{formatPKTDate(slot.date, { month: true })}</p>
          </div>
          <div className="flex items-center gap-1">
            {onSelect && (
              <input type="checkbox" checked={selected} onChange={onSelect} className="rounded" />
            )}
            {showActions && <SlotActions slot={slot} onRefresh={onRefresh} compact />}
          </div>
        </div>

        <div className="space-y-1 text-sm">
          <p className="font-medium truncate">{hospitalName || slot.hospitalId}</p>
          <p className="text-muted-foreground truncate">{clinicName || slot.clinicId}</p>
          {typeName && <p className="text-muted-foreground">{typeName}</p>}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="outline" className="gap-1">
            <Clock className="h-3 w-3" />{slot.duration || 20}m
          </Badge>
          <Badge variant="outline" className="gap-1">
            <Banknote className="h-3 w-3" />{formatPKR(slot.feePKR)}
          </Badge>
          <Badge variant="outline" className="gap-1">
            <Users className="h-3 w-3" />{slot.bookedCount || 0}/{slot.maxPatients || 1}
          </Badge>
        </div>

        <div className="flex items-center justify-between">
          <StatusBadge status={status} />
          <Badge variant="secondary" className="text-xs capitalize">{slot.source || 'manual'}</Badge>
        </div>

        {(slot.waitingCount > 0 || slot.patientName) && (
          <p className="text-xs text-muted-foreground">
            {slot.patientName && <span>Patient: {slot.patientName}</span>}
            {slot.waitingCount > 0 && <span className="ml-2">Waiting: {slot.waitingCount}</span>}
          </p>
        )}

        <Button asChild variant="ghost" size="sm" className="w-full opacity-0 group-hover:opacity-100 transition-opacity">
          <Link href={`/doctor/practice/slots/${slot.id}`}>View details</Link>
        </Button>
      </CardContent>
    </Card>
  );
}
