'use client';

import { useMemo } from 'react';
import { SlotListPage } from '@/components/practice/SlotListPage';
import { useSlotContext } from '@/hooks/useSlotContext';
import { getWeekDates } from '@/lib/practice/calendarUtils';

export default function Page() {
  const { context } = useSlotContext();
  const weekDates = useMemo(() => getWeekDates(context.date), [context.date]);
  const weekSet = useMemo(() => new Set(weekDates), [weekDates]);

  return (
    <SlotListPage
      title="Weekly Slots"
      description={`Week of ${weekDates[0]} — merged manual + auto.`}
      requireContext={false}
      filterFn={(s) => weekSet.has(s.date) && (!context.hospitalId || s.hospitalId === context.hospitalId)}
    />
  );
}
