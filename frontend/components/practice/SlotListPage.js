'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import { PageHeader } from '@/components/shared';
import { PageStates } from '@/components/shared/PageStates';
import { SearchInput } from '@/components/ui/SearchInput';
import { Select } from '@/components/ui/Select';
import { Pagination } from '@/components/ui/Pagination';
import { Button } from '@/components/ui/Button';
import { SlotContextSelector } from './SlotContextSelector';
import { SlotCard } from './SlotCard';
import { SlotQuickCreateButton } from './SlotActions';
import { useSlotContext } from '@/hooks/useSlotContext';
import { getMergedSlotsForContext, getSlotLookups } from '@/services/practiceService';

export function SlotListPage({
  title,
  description,
  filterFn,
  requireContext = true,
  emptyTitle = 'No slots',
  emptyDescription = 'Adjust filters or create slots manually.',
}) {
  const { context, isComplete } = useSlotContext();
  const [slots, setSlots] = useState([]);
  const [lookups, setLookups] = useState({ hospitals: {}, clinics: {}, types: {} });
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState([]);
  const pageSize = 12;

  const load = useCallback(async () => {
    if (requireContext && !isComplete) {
      setSlots([]);
      setLoading(false);
      return;
    }
    setLoading(true);
    try {
      const [merged, lu] = await Promise.all([
        getMergedSlotsForContext(context),
        getSlotLookups(),
      ]);
      setLookups(lu);
      let result = merged;
      if (filterFn) result = result.filter(filterFn);
      setSlots(result);
    } finally {
      setLoading(false);
    }
  }, [context, isComplete, requireContext, filterFn]);

  useEffect(() => { load(); }, [load]);

  const filtered = useMemo(() => {
    let r = slots;
    if (statusFilter !== 'all') r = r.filter((s) => s.status === statusFilter);
    if (search.trim()) {
      const q = search.toLowerCase();
      r = r.filter((s) =>
        [s.startTime, s.endTime, s.date, s.notes, s.patientName, s.source]
          .some((v) => String(v ?? '').toLowerCase().includes(q)),
      );
    }
    return r;
  }, [slots, statusFilter, search]);

  const paged = filtered.slice((page - 1) * pageSize, page * pageSize);
  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));

  const toggleSelect = (id) => {
    setSelected((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title={title}
        description={description}
        actions={<SlotQuickCreateButton />}
      />
      <SlotContextSelector />
      <div className="flex flex-wrap gap-3">
        <SearchInput value={search} onChange={setSearch} placeholder="Search slots…" className="max-w-xs" />
        <Select
          value={statusFilter}
          onValueChange={setStatusFilter}
          options={[
            { value: 'all', label: 'All statuses' },
            { value: 'available', label: 'Available' },
            { value: 'booked', label: 'Booked' },
            { value: 'full', label: 'Full' },
            { value: 'blocked', label: 'Blocked' },
            { value: 'disabled', label: 'Disabled' },
            { value: 'cancelled', label: 'Cancelled' },
          ]}
          className="w-40"
        />
        {selected.length >= 2 && (
          <Button variant="outline" size="sm">Merge {selected.length} slots</Button>
        )}
      </div>
      <PageStates
        isLoading={loading}
        isEmpty={!loading && (!requireContext || isComplete) && filtered.length === 0}
        emptyTitle={emptyTitle}
        emptyDescription={requireContext && !isComplete ? 'Select hospital, clinic, type, and date above.' : emptyDescription}
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {paged.map((slot) => (
            <SlotCard
              key={slot.id}
              slot={slot}
              hospitalName={lookups.hospitals[slot.hospitalId]?.name}
              clinicName={lookups.clinics[slot.clinicId]?.name}
              typeName={lookups.types[slot.consultationTypeId]?.name}
              onRefresh={load}
              selected={selected.includes(slot.id)}
              onSelect={() => toggleSelect(slot.id)}
            />
          ))}
        </div>
        {totalPages > 1 && (
          <Pagination currentPage={page} totalPages={totalPages} onPageChange={setPage} className="mt-6" />
        )}
      </PageStates>
    </div>
  );
}
