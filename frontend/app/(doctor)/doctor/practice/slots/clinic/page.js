'use client';

import { SlotListPage } from '@/components/practice/SlotListPage';
import { useSlotContext } from '@/hooks/useSlotContext';

export default function Page() {
  const { context } = useSlotContext();
  return (
    <SlotListPage
      title="Clinic Slots"
      description="Slots scoped to hospital + clinic."
      filterFn={context.clinicId ? (s) => s.clinicId === context.clinicId : undefined}
    />
  );
}
