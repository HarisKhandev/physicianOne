'use client';

import { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { PageHeader } from '@/components/shared';
import { Card, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/Dialog';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/Tabs';
import { Skeleton } from '@/components/ui/Skeleton';
import { getGeneratedSlots, getAppointments } from '@/services/practiceService';
import { getPracticeHospitals, getPracticeConsultationTypes } from '@/lib/content/practice';
import {
  getWeekDates, getMonthGrid, getMonthLabel, addDays, formatPKTDate, timeToMinutes, DAY_LABELS_SHORT,
} from '@/lib/practice/calendarUtils';
import { getSlotStatusColor } from '@/lib/practice/slotEngine';
import { cn } from '@/lib/utils/cn';

const VIEWS = ['day', 'week', 'month', 'agenda', 'timeline'];
const STATUS_COLORS = {
  available: 'bg-emerald-500/20 border-emerald-500/40 text-emerald-700 dark:text-emerald-300',
  booked: 'bg-blue-500/20 border-blue-500/40 text-blue-700 dark:text-blue-300',
  blocked: 'bg-slate-500/20 border-slate-500/40 text-slate-600',
  holiday: 'bg-amber-500/20 border-amber-500/40',
  leave: 'bg-purple-500/20 border-purple-500/40',
  emergency: 'bg-red-500/20 border-red-500/40',
};

export function PracticeCalendar() {
  const [view, setView] = useState('week');
  const [anchorDate, setAnchorDate] = useState('2026-06-29');
  const [hospitalId, setHospitalId] = useState('');
  const [slots, setSlots] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);

  const hospitals = getPracticeHospitals();
  const types = getPracticeConsultationTypes();
  const typeId = types[0]?.id;

  useEffect(() => {
    if (!hospitalId && hospitals[0]) setHospitalId(hospitals[0].id);
  }, [hospitals, hospitalId]);

  useEffect(() => {
    if (!hospitalId || !typeId) return;
    setLoading(true);
    const dates = view === 'day' ? [anchorDate] : view === 'week' ? getWeekDates(anchorDate) : getWeekDates(anchorDate);
    Promise.all([
      ...dates.map((d) => getGeneratedSlots(hospitalId, typeId, d)),
      getAppointments({ hospitalId }),
    ]).then((results) => {
      const appts = results.pop();
      const allSlots = results.flat();
      setSlots(allSlots);
      setAppointments(appts);
      setLoading(false);
    });
  }, [anchorDate, hospitalId, typeId, view]);

  const weekDates = getWeekDates(anchorDate);
  const [year, month] = anchorDate.split('-').map(Number);
  const monthGrid = getMonthGrid(year, month - 1);

  const events = useMemo(() => {
    const fromSlots = slots.map((s) => ({
      id: `${s.date}-${s.start}`,
      date: s.date,
      start: s.start,
      end: s.end,
      title: s.patientName || (s.status === 'available' ? 'Available' : s.blockReason || s.status),
      status: s.status,
      type: 'slot',
      raw: s,
    }));
    const fromAppts = appointments.map((a) => ({
      id: a.id,
      date: a.date,
      start: a.start,
      end: a.end,
      title: a.patientName,
      status: a.isEmergency ? 'emergency' : a.isOnline ? 'online' : 'booked',
      type: 'appointment',
      raw: a,
    }));
    return [...fromSlots, ...fromAppts];
  }, [slots, appointments]);

  const navigate = (dir) => {
    const days = view === 'month' ? 30 : view === 'week' ? 7 : 1;
    setAnchorDate(addDays(anchorDate, dir * days));
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Practice Calendar"
        description="Day, week, month, agenda & timeline views — PKT timezone."
        actions={
          <select
            className="rounded-lg border border-border bg-background px-3 py-2 text-sm"
            value={hospitalId}
            onChange={(e) => setHospitalId(e.target.value)}
          >
            {hospitals.map((h) => <option key={h.id} value={h.id}>{h.name}</option>)}
          </select>
        }
      />

      <div className="flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-1">
          <Button variant="outline" size="icon" onClick={() => navigate(-1)}><ChevronLeft className="h-4 w-4" /></Button>
          <Button variant="outline" size="icon" onClick={() => navigate(1)}><ChevronRight className="h-4 w-4" /></Button>
          <span className="ml-2 text-sm font-medium">{formatPKTDate(anchorDate, { year: true, month: true })}</span>
        </div>
        <Tabs value={view} onValueChange={setView}>
          <TabsList>
            {VIEWS.map((v) => <TabsTrigger key={v} value={v} className="capitalize">{v}</TabsTrigger>)}
          </TabsList>
        </Tabs>
        <div className="ml-auto flex flex-wrap gap-2">
          {Object.entries(STATUS_COLORS).slice(0, 4).map(([k, cls]) => (
            <Badge key={k} variant="outline" className={cn('text-xs capitalize', cls)}>{k}</Badge>
          ))}
        </div>
      </div>

      {loading ? (
        <Skeleton className="h-96 w-full" />
      ) : (
        <Card variant="glass">
          <CardContent className="pt-6">
            {view === 'day' && <DayView date={anchorDate} events={events.filter((e) => e.date === anchorDate)} onSelect={setSelected} />}
            {view === 'week' && <WeekView dates={weekDates} events={events} onSelect={setSelected} />}
            {view === 'month' && <MonthView grid={monthGrid} label={getMonthLabel(year, month - 1)} events={events} onSelect={setSelected} onDateClick={setAnchorDate} />}
            {view === 'agenda' && <AgendaView events={events.sort((a, b) => `${a.date}${a.start}`.localeCompare(`${b.date}${b.start}`))} onSelect={setSelected} />}
            {view === 'timeline' && <TimelineView events={events} onSelect={setSelected} />}
          </CardContent>
        </Card>
      )}

      <Dialog open={!!selected} onOpenChange={() => setSelected(null)}>
        <DialogContent>
          <DialogHeader><DialogTitle>Event Details</DialogTitle></DialogHeader>
          {selected && (
            <div className="space-y-2 text-sm">
              <p><span className="text-muted-foreground">Title:</span> {selected.title}</p>
              <p><span className="text-muted-foreground">Date:</span> {formatPKTDate(selected.date)}</p>
              <p><span className="text-muted-foreground">Time:</span> {selected.start} — {selected.end}</p>
              <Badge className={STATUS_COLORS[selected.status] || ''}>{selected.status}</Badge>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

function DayView({ date, events, onSelect }) {
  const hours = Array.from({ length: 12 }, (_, i) => 8 + i);
  return (
    <div className="space-y-1">
      <p className="mb-4 font-medium">{formatPKTDate(date, { weekday: true })}</p>
      {hours.map((h) => {
        const hourEvents = events.filter((e) => parseInt(e.start, 10) === h);
        return (
          <div key={h} className="flex gap-3 border-t border-border/40 py-2">
            <span className="w-14 shrink-0 text-xs text-muted-foreground">{String(h).padStart(2, '0')}:00</span>
            <div className="flex flex-1 flex-wrap gap-2">
              {hourEvents.map((e) => (
                <button
                  key={e.id}
                  type="button"
                  onClick={() => onSelect(e)}
                  className={cn('rounded-lg border px-3 py-1.5 text-xs', STATUS_COLORS[e.status] || STATUS_COLORS.available)}
                >
                  {e.start} {e.title}
                </button>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}

function WeekView({ dates, events, onSelect }) {
  return (
    <div className="overflow-x-auto">
      <div className="grid min-w-[700px] grid-cols-8 gap-px bg-border/40">
        <div className="bg-background p-2" />
        {dates.map((d) => (
          <div key={d} className="bg-background p-2 text-center text-xs font-medium">
            {DAY_LABELS_SHORT[new Date(`${d}T12:00:00`).getDay()]}<br />{d.slice(8)}
          </div>
        ))}
        {Array.from({ length: 10 }, (_, row) => {
          const hour = 8 + row;
          return (
            <div key={hour} className="contents">
              <div className="bg-background p-1 text-xs text-muted-foreground">{hour}:00</div>
              {dates.map((d) => {
                const cellEvents = events.filter((e) => e.date === d && parseInt(e.start, 10) === hour);
                return (
                  <div key={`${d}-${hour}`} className="min-h-[48px] bg-background p-1">
                    {cellEvents.map((e) => (
                      <button
                        key={e.id}
                        type="button"
                        onClick={() => onSelect(e)}
                        className={cn('mb-0.5 w-full truncate rounded px-1 py-0.5 text-left text-[10px]', STATUS_COLORS[e.status])}
                      >
                        {e.title}
                      </button>
                    ))}
                  </div>
                );
              })}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function MonthView({ grid, label, events, onSelect, onDateClick }) {
  return (
    <div>
      <p className="mb-4 text-center font-semibold">{label}</p>
      <div className="grid grid-cols-7 gap-1">
        {DAY_LABELS_SHORT.map((d) => <div key={d} className="p-2 text-center text-xs font-medium text-muted-foreground">{d}</div>)}
        {grid.map((date, i) => {
          if (!date) return <div key={`empty-${i}`} />;
          const dayEvents = events.filter((e) => e.date === date);
          const hasBooked = dayEvents.some((e) => e.status === 'booked');
          const hasAvailable = dayEvents.some((e) => e.status === 'available');
          return (
            <button
              key={date}
              type="button"
              onClick={() => onDateClick(date)}
              className="min-h-[72px] rounded-lg border border-border/50 p-2 text-left hover:bg-muted/40"
            >
              <span className="text-sm font-medium">{parseInt(date.slice(8), 10)}</span>
              <div className="mt-1 space-y-0.5">
                {dayEvents.slice(0, 2).map((e) => (
                  <div key={e.id} onClick={(ev) => { ev.stopPropagation(); onSelect(e); }} className={cn('cursor-pointer truncate rounded px-1 text-[10px]', STATUS_COLORS[e.status])}>
                    {e.start}
                  </div>
                ))}
                {dayEvents.length > 2 && <span className="text-[10px] text-muted-foreground">+{dayEvents.length - 2}</span>}
              </div>
              <div className="mt-1 flex gap-0.5">
                {hasAvailable && <span className="h-1 w-1 rounded-full bg-emerald-500" />}
                {hasBooked && <span className="h-1 w-1 rounded-full bg-blue-500" />}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function AgendaView({ events, onSelect }) {
  if (!events.length) return <p className="text-sm text-muted-foreground">No events in range.</p>;
  return (
    <div className="space-y-2">
      {events.map((e) => (
        <button
          key={e.id}
          type="button"
          onClick={() => onSelect(e)}
          className="flex w-full items-center gap-4 rounded-xl border p-3 text-left hover:bg-muted/30"
        >
          <div className="w-24 shrink-0 text-sm text-muted-foreground">{formatPKTDate(e.date, { month: true })}</div>
          <div className="w-20 shrink-0 font-mono text-sm">{e.start}</div>
          <div className="flex-1 font-medium">{e.title}</div>
          <Badge variant="outline" className={STATUS_COLORS[e.status]}>{e.status}</Badge>
        </button>
      ))}
    </div>
  );
}

function TimelineView({ events, onSelect }) {
  const sorted = [...events].sort((a, b) => timeToMinutes(a.start) - timeToMinutes(b.start));
  return (
    <div className="relative ml-4 border-l-2 border-primary/30 pl-6">
      {sorted.slice(0, 20).map((e) => (
        <button
          key={e.id}
          type="button"
          onClick={() => onSelect(e)}
          className="relative mb-4 block w-full text-left"
        >
          <span className="absolute -left-[31px] top-1 h-3 w-3 rounded-full border-2 border-primary bg-background" style={{ backgroundColor: getSlotStatusColor(e.status) }} />
          <p className="font-medium">{e.title}</p>
          <p className="text-sm text-muted-foreground">{e.date} · {e.start} — {e.end}</p>
        </button>
      ))}
    </div>
  );
}
