'use client';

import { SlotListPage } from '@/components/practice/SlotListPage';
import { useSlotContext } from '@/hooks/useSlotContext';

export default function Page() {
  const { context } = useSlotContext();
  return (
    <SlotListPage
      title="Daily Slots"
      description="All slots for the selected date."
      filterFn={(s) => s.date === context.date}
    />
  );
}
