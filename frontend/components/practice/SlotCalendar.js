'use client';

import { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Drawer } from '@/components/ui/Drawer';
import { Skeleton } from '@/components/ui/Skeleton';
import { SlotContextSelector } from './SlotContextSelector';
import { SlotActions } from './SlotActions';
import { useSlotContext } from '@/hooks/useSlotContext';
import { getMergedSlotsForContext, getSlotLookups } from '@/services/practiceService';
import { getWeekDates, addDays, formatPKTDate } from '@/lib/practice/calendarUtils';
import { getSlotStatusColor } from '@/lib/practice/slotEngine';
import { cn } from '@/lib/utils/cn';

const STATUS_BG = {
  available: 'bg-emerald-500/25 border-emerald-500/50',
  booked: 'bg-blue-500/25 border-blue-500/50',
  blocked: 'bg-slate-500/20 border-slate-500/40',
  full: 'bg-orange-500/25 border-orange-500/50',
  disabled: 'bg-muted/40 border-border',
  cancelled: 'bg-red-500/15 border-red-500/30',
  holiday: 'bg-amber-500/25 border-amber-500/50',
  leave: 'bg-purple-500/25 border-purple-500/50',
};

export function SlotCalendar({ compact = false }) {
  const { context, isComplete, setContext } = useSlotContext();
  const [slots, setSlots] = useState([]);
  const [lookups, setLookups] = useState({ hospitals: {}, clinics: {}, types: {} });
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);
  const [dragId, setDragId] = useState(null);

  const anchorDate = context.date;
  const weekDates = getWeekDates(anchorDate);

  const load = async () => {
    if (!isComplete && !compact) {
      setLoading(false);
      return;
    }
    setLoading(true);
    const from = weekDates[0];
    const to = weekDates[weekDates.length - 1];
    const ctx = compact
      ? { from, to }
      : { ...context, from, to };
    const [merged, lu] = await Promise.all([
      getMergedSlotsForContext({ ...ctx, date: undefined }),
      getSlotLookups(),
    ]);
    setSlots(merged);
    setLookups(lu);
    setLoading(false);
  };

  useEffect(() => { load(); }, [context.hospitalId, context.clinicId, context.consultationTypeId, context.date, isComplete, compact]);

  const slotsByDate = useMemo(() => {
    const map = {};
    for (const s of slots) {
      if (!map[s.date]) map[s.date] = [];
      map[s.date].push(s);
    }
    return map;
  }, [slots]);

  const handleDrop = async (date, hour) => {
    if (!dragId) return;
    const startTime = `${String(hour).padStart(2, '0')}:00`;
    const { moveSlot } = await import('@/lib/practice/slotEngine');
    moveSlot(dragId, { date, startTime });
    setDragId(null);
    load();
  };

  if (loading) return <Skeleton className={compact ? 'h-48' : 'h-96'} />;

  return (
    <div className="space-y-4">
      {!compact && <SlotContextSelector compact />}

      <div className="flex items-center justify-between">
        <Button variant="ghost" size="icon" onClick={() => setContext({ date: addDays(anchorDate, -7) })}>
          <ChevronLeft className="h-4 w-4" />
        </Button>
        <p className="text-sm font-medium">{formatPKTDate(weekDates[0], { month: true })} – {formatPKTDate(weekDates[6], { month: true })}</p>
        <Button variant="ghost" size="icon" onClick={() => setContext({ date: addDays(anchorDate, 7) })}>
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>

      <div className="grid grid-cols-7 gap-1 text-center text-xs font-medium text-muted-foreground">
        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => <div key={d}>{d}</div>)}
      </div>

      <div className="grid grid-cols-7 gap-2 min-h-[200px]">
        {weekDates.map((date) => (
          <div
            key={date}
            className={cn(
              'rounded-lg border border-border/60 p-2 min-h-[120px] transition-colors',
              date === anchorDate && 'ring-1 ring-primary/40',
            )}
            onDragOver={(e) => e.preventDefault()}
            onDrop={() => handleDrop(date, 9)}
          >
            <p className="mb-2 text-xs font-medium">{date.slice(8)}</p>
            <div className="space-y-1">
              {(slotsByDate[date] || []).slice(0, compact ? 3 : 8).map((s) => (
                <button
                  key={s.id}
                  type="button"
                  draggable={s.source !== 'auto' || s.id.startsWith('slot-')}
                  onDragStart={() => setDragId(s.id)}
                  onClick={() => setSelected(s)}
                  className={cn(
                    'w-full rounded border px-1 py-0.5 text-left text-[10px] font-mono truncate cursor-grab active:cursor-grabbing',
                    STATUS_BG[s.status] || STATUS_BG.available,
                  )}
                  style={{ borderColor: getSlotStatusColor(s.status) }}
                >
                  {s.startTime} {s.status}
                </button>
              ))}
              {(slotsByDate[date]?.length || 0) > (compact ? 3 : 8) && (
                <Badge variant="secondary" className="text-[10px]">+{(slotsByDate[date].length) - (compact ? 3 : 8)}</Badge>
              )}
            </div>
          </div>
        ))}
      </div>

      <Drawer
        open={!!selected}
        onClose={() => setSelected(null)}
        title={selected ? `${selected.startTime} – ${selected.endTime}` : ''}
        side="bottom"
      >
        {selected && (
          <div className="space-y-3">
            <p className="text-sm">{lookups.hospitals[selected.hospitalId]?.name} · {lookups.clinics[selected.clinicId]?.name}</p>
            <Badge>{selected.status}</Badge>
            <SlotActions slot={selected} onRefresh={load} />
          </div>
        )}
      </Drawer>
    </div>
  );
}
