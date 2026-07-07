'use client';

import { SlotListPage } from '@/components/practice/SlotListPage';
import { useSlotContext } from '@/hooks/useSlotContext';

export default function Page() {
  const { context } = useSlotContext();
  return (
    <SlotListPage
      title="Hospital Slots"
      description="All slots for the selected hospital — select hospital first."
      requireContext={false}
      filterFn={context.hospitalId ? (s) => s.hospitalId === context.hospitalId : undefined}
      emptyDescription={context.hospitalId ? 'No slots for this hospital.' : 'Select a hospital in the filter bar.'}
    />
  );
}
