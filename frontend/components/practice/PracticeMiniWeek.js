'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { getGeneratedSlots } from '@/services/practiceService';
import { getPracticeHospitals, getPracticeConsultationTypes } from '@/lib/content/practice';
import { getWeekDates, formatPKTDate, isToday } from '@/lib/practice/calendarUtils';
import { cn } from '@/lib/utils/cn';

export function PracticeMiniWeek({ anchorDate = '2026-06-29' }) {
  const [slotsByDay, setSlotsByDay] = useState({});
  const hospitals = getPracticeHospitals();
  const types = getPracticeConsultationTypes();
  const weekDates = getWeekDates(anchorDate);

  useEffect(() => {
    const hospitalId = hospitals[0]?.id;
    const typeId = types[0]?.id;
    if (!hospitalId || !typeId) return;

    Promise.all(
      weekDates.map((date) =>
        getGeneratedSlots(hospitalId, typeId, date).then((slots) => [date, slots]),
      ),
    ).then((entries) => setSlotsByDay(Object.fromEntries(entries)));
  }, [anchorDate]);

  return (
    <div className="rounded-2xl border border-border/60 bg-card/80 p-4 backdrop-blur-sm">
      <div className="mb-3 flex items-center justify-between">
        <p className="text-sm font-semibold">Week Preview</p>
        <Link href="/doctor/practice/calendar" className="text-xs text-primary hover:underline">Open calendar</Link>
      </div>
      <div className="grid grid-cols-7 gap-1">
        {weekDates.map((date) => {
          const slots = slotsByDay[date] || [];
          const available = slots.filter((s) => s.status === 'available').length;
          const booked = slots.filter((s) => s.status === 'booked').length;
          const d = new Date(`${date}T12:00:00`);
          return (
            <div
              key={date}
              className={cn(
                'rounded-lg p-2 text-center text-xs',
                isToday(date) ? 'bg-primary/10 ring-1 ring-primary/30' : 'bg-muted/40',
              )}
            >
              <p className="font-medium text-muted-foreground">{d.toLocaleDateString('en-PK', { weekday: 'narrow' })}</p>
              <p className="text-sm font-semibold">{d.getDate()}</p>
              <div className="mt-1 flex justify-center gap-0.5">
                {available > 0 && <span className="h-1.5 w-1.5 rounded-full bg-success" title={`${available} available`} />}
                {booked > 0 && <span className="h-1.5 w-1.5 rounded-full bg-primary" title={`${booked} booked`} />}
              </div>
            </div>
          );
        })}
      </div>
      <p className="mt-2 text-xs text-muted-foreground">{formatPKTDate(anchorDate)} · PKT</p>
    </div>
  );
}
