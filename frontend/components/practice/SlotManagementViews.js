'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Cpu, Save } from 'lucide-react';
import { PageHeader } from '@/components/shared';
import { PageSuccess } from '@/components/shared/PageStates';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Textarea } from '@/components/ui/Textarea';
import { TimePicker } from '@/components/ui/TimePicker';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/Tabs';
import { SlotContextSelector } from './SlotContextSelector';
import { SlotListPage } from './SlotListPage';
import { SlotCalendar } from './SlotCalendar';
import { useSlotContext } from '@/hooks/useSlotContext';
import { useEntityCrud } from '@/hooks/useEntityCrud';
import {
  getHospitals, getClinics, getConsultationTypes, getPricing,
  saveManualSlot, saveBulkSlots, runAutoSlotGenerator, getExceptions,
} from '@/services/practiceService';
import { formatPKR } from '@/lib/practice/calendarUtils';
import { SlotActions } from './SlotActions';
import { StatusBadge } from '@/components/shared/DataTableWithToolbar';
import { AuditTrail } from '@/components/crud/AuditTrail';

const manualSchema = z.object({
  hospitalId: z.string().min(1),
  clinicId: z.string().min(1),
  consultationTypeId: z.string().min(1),
  date: z.string().min(1),
  startTime: z.string().min(1),
  endTime: z.string().min(1),
  duration: z.coerce.number().min(5),
  feePKR: z.coerce.number().min(0),
  maxPatients: z.coerce.number().min(1),
  notes: z.string().optional(),
  status: z.string().default('available'),
});

export function SlotManualBuilder() {
  const { context } = useSlotContext();
  const [saved, setSaved] = useState(false);
  const [bulkRange, setBulkRange] = useState('day');
  const [clinics, setClinics] = useState([]);
  const [types, setTypes] = useState([]);
  const [hospitals, setHospitals] = useState([]);

  const form = useForm({
    resolver: zodResolver(manualSchema),
    defaultValues: {
      hospitalId: context.hospitalId || '',
      clinicId: context.clinicId || '',
      consultationTypeId: context.consultationTypeId || '',
      date: context.date || new Date().toISOString().slice(0, 10),
      startTime: '09:00',
      endTime: '09:20',
      duration: 20,
      feePKR: 3500,
      maxPatients: 1,
      notes: '',
      status: 'available',
    },
  });

  useEffect(() => {
    getHospitals().then(setHospitals);
    getConsultationTypes().then(setTypes);
  }, []);

  const watchH = form.watch('hospitalId');
  useEffect(() => {
    if (watchH) getClinics(watchH).then(setClinics);
  }, [watchH]);

  useEffect(() => {
    if (context.hospitalId) form.setValue('hospitalId', context.hospitalId);
    if (context.clinicId) form.setValue('clinicId', context.clinicId);
    if (context.consultationTypeId) form.setValue('consultationTypeId', context.consultationTypeId);
    if (context.date) form.setValue('date', context.date);
  }, [context, form]);

  const onSubmit = async (data) => {
    await saveManualSlot(data);
    setSaved(true);
  };

  const onBulk = async () => {
    const template = form.getValues();
    await saveBulkSlots({ range: bulkRange, from: template.date, to: template.date, template });
    setSaved(true);
  };

  if (saved) {
    return (
      <div className="space-y-4">
        <PageSuccess message="Slot(s) saved to local store." />
        <Button onClick={() => setSaved(false)}>Create another</Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <PageHeader title="Manual Slot Builder" description="Create individual or bulk slots — merged with auto engine." />
      <SlotContextSelector compact />
      <Tabs defaultValue="single">
        <TabsList>
          <TabsTrigger value="single">Single Slot</TabsTrigger>
          <TabsTrigger value="bulk">Bulk Creation</TabsTrigger>
        </TabsList>
        <TabsContent value="single">
          <Card><CardContent className="space-y-4 pt-6">
            <Select label="Hospital" value={form.watch('hospitalId')} onValueChange={(v) => form.setValue('hospitalId', v)} options={hospitals.map((h) => ({ value: h.id, label: h.name }))} />
            <Select label="Clinic" value={form.watch('clinicId')} onValueChange={(v) => form.setValue('clinicId', v)} options={clinics.map((c) => ({ value: c.id, label: c.name }))} />
            <Select label="Consultation Type" value={form.watch('consultationTypeId')} onValueChange={(v) => form.setValue('consultationTypeId', v)} options={types.map((t) => ({ value: t.id, label: t.name }))} />
            <Input label="Date" type="date" {...form.register('date')} />
            <div className="grid gap-4 sm:grid-cols-2">
              <TimePicker label="Start" value={form.watch('startTime')} onChange={(v) => form.setValue('startTime', v)} />
              <TimePicker label="End" value={form.watch('endTime')} onChange={(v) => form.setValue('endTime', v)} />
            </div>
            <Input label="Duration (min)" type="number" {...form.register('duration')} />
            <Input label="Fee (PKR)" type="number" {...form.register('feePKR')} />
            <Input label="Max Patients" type="number" {...form.register('maxPatients')} />
            <Select label="Status" value={form.watch('status')} onValueChange={(v) => form.setValue('status', v)} options={[
              { value: 'available', label: 'Available' },
              { value: 'blocked', label: 'Blocked' },
              { value: 'disabled', label: 'Disabled' },
            ]} />
            <Textarea label="Notes" {...form.register('notes')} />
            <Button onClick={form.handleSubmit(onSubmit)}><Save className="mr-2 h-4 w-4" />Save Slot</Button>
          </CardContent></Card>
        </TabsContent>
        <TabsContent value="bulk">
          <Card><CardContent className="space-y-4 pt-6">
            <p className="text-sm text-muted-foreground">Uses current form as template across dates.</p>
            <Select label="Range" value={bulkRange} onValueChange={setBulkRange} options={[
              { value: 'day', label: 'One Day' },
              { value: 'week', label: 'One Week' },
              { value: 'month', label: 'One Month' },
              { value: 'custom', label: 'Custom (from date)' },
            ]} />
            <Button onClick={onBulk}>Create Bulk Slots</Button>
          </CardContent></Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

export function SlotAutoGenerator() {
  const { context, isComplete } = useSlotContext();
  const [generating, setGenerating] = useState(false);
  const [result, setResult] = useState(null);
  const [from, setFrom] = useState(context.date);
  const [to, setTo] = useState(context.date);
  const [fee, setFee] = useState(3500);

  useEffect(() => {
    if (context.hospitalId && context.consultationTypeId) {
      getPricing(context.hospitalId).then((items) => {
        const p = items.find((x) => x.consultationTypeId === context.consultationTypeId);
        if (p) setFee(p.feePKR);
      });
    }
  }, [context.hospitalId, context.consultationTypeId]);

  const handleGenerate = async () => {
    if (!isComplete) return;
    setGenerating(true);
    const created = await runAutoSlotGenerator({
      hospitalId: context.hospitalId,
      clinicId: context.clinicId,
      consultationTypeId: context.consultationTypeId,
      from,
      to,
      feePKR: fee,
      maxPatients: 1,
    });
    setResult(created.length);
    setGenerating(false);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Auto Slot Generator"
        description="Extends availability rules — morning 9–1, evening 4–8, prayer breaks. Saves as source: auto."
        actions={<Button asChild variant="outline"><Link href="/doctor/practice/availability-rules">Edit Rules</Link></Button>}
      />
      <SlotContextSelector />
      <Card variant="glass">
        <CardHeader><CardTitle className="text-base flex items-center gap-2"><Cpu className="h-5 w-5" />Generate Slots</CardTitle></CardHeader>
        <CardContent className="flex flex-wrap gap-4">
          <Input label="From" type="date" value={from} onChange={(e) => setFrom(e.target.value)} className="w-40" />
          <Input label="To" type="date" value={to} onChange={(e) => setTo(e.target.value)} className="w-40" />
          <Input label="Fee (PKR)" type="number" value={fee} onChange={(e) => setFee(Number(e.target.value))} className="w-32" />
          <Button onClick={handleGenerate} disabled={!isComplete || generating}>
            {generating ? 'Generating…' : 'Generate & Save'}
          </Button>
        </CardContent>
      </Card>
      {result !== null && (
        <p className="text-sm text-emerald-600">Generated {result} auto slots (merged with existing manual slots).</p>
      )}
      <SlotCalendar />
    </div>
  );
}

export function SlotExceptionsPage() {
  const [exceptions, setExceptions] = useState([]);
  useEffect(() => { getExceptions().then(setExceptions); }, []);
  return (
    <div className="space-y-6">
      <PageHeader
        title="Slot Exceptions"
        description="Override or cancel specific auto slots for dates."
        actions={<Button asChild variant="outline"><Link href="/doctor/practice/exceptions">Manage Exceptions</Link></Button>}
      />
      <SlotListPage
        title="Exception-Affected Slots"
        description="Slots on dates with availability exceptions."
        requireContext
        filterFn={(s) => exceptions.some((e) => e.date === s.date && (!e.hospitalId || e.hospitalId === s.hospitalId))}
      />
    </div>
  );
}

export function SlotBookedPage() {
  return (
    <SlotListPage
      title="Booked Slots"
      description="Confirmed appointments linked to slots."
      filterFn={(s) => ['booked', 'full'].includes(s.status) || (s.bookedCount > 0)}
    />
  );
}

export function SlotCancelledPage() {
  return (
    <SlotListPage
      title="Cancelled Slots"
      description="Cancelled slot records."
      filterFn={(s) => s.status === 'cancelled'}
    />
  );
}

export function SlotWaitingListPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Waiting List"
        description="Patients queued when slots are full."
        actions={<Button asChild><Link href="/doctor/practice/waiting-list">Full Waiting List</Link></Button>}
      />
      <SlotListPage
        title="Full Slots with Waiting"
        description="Slots at capacity with waiting list entries."
        filterFn={(s) => s.status === 'full' || (s.waitingCount > 0)}
      />
    </div>
  );
}

export function SlotDetailPage({ id }) {
  const { item, loading, auditLog } = useEntityCrud('slots', { id });
  const [lookups, setLookups] = useState({});

  useEffect(() => {
    import('@/services/practiceService').then((m) => m.getSlotLookups().then(setLookups));
  }, []);

  if (loading) return <p className="text-muted-foreground">Loading…</p>;
  if (!item) return <p className="text-muted-foreground">Slot not found.</p>;

  return (
    <div className="space-y-6">
      <PageHeader
        title={`${item.startTime} – ${item.endTime}`}
        description={`${item.date} · ${lookups.hospitals?.[item.hospitalId]?.name || item.hospitalId}`}
        actions={<SlotActions slot={item} />}
      />
      <Card variant="glass">
        <CardContent className="grid gap-4 pt-6 sm:grid-cols-2">
          <div><p className="text-sm text-muted-foreground">Clinic</p><p className="font-medium">{lookups.clinics?.[item.clinicId]?.name}</p></div>
          <div><p className="text-sm text-muted-foreground">Type</p><p className="font-medium">{lookups.types?.[item.consultationTypeId]?.name}</p></div>
          <div><p className="text-sm text-muted-foreground">Fee</p><p className="font-medium">{formatPKR(item.feePKR)}</p></div>
          <div><p className="text-sm text-muted-foreground">Status</p><StatusBadge status={item.status} /></div>
          <div><p className="text-sm text-muted-foreground">Booked</p><p>{item.bookedCount}/{item.maxPatients}</p></div>
          <div><p className="text-sm text-muted-foreground">Source</p><p className="capitalize">{item.source}</p></div>
          {item.patientName && <div><p className="text-sm text-muted-foreground">Patient</p><p>{item.patientName}</p></div>}
          {item.notes && <div className="sm:col-span-2"><p className="text-sm text-muted-foreground">Notes</p><p>{item.notes}</p></div>}
        </CardContent>
      </Card>
      <AuditTrail entries={auditLog} />
      <Button asChild variant="outline"><Link href={`/doctor/practice/slots/${id}/edit`}>Edit Slot</Link></Button>
    </div>
  );
}

export function SlotEditPage({ id }) {
  const router = useRouter();
  const { item, update, loading } = useEntityCrud('slots', { id });
  const form = useForm({ defaultValues: item || {} });

  useEffect(() => {
    if (item) form.reset(item);
  }, [item, form]);

  if (loading) return <p>Loading…</p>;
  if (!item) return <p>Slot not found.</p>;

  return (
    <div className="space-y-6">
      <PageHeader title="Edit Slot" description={item.id} />
      <Card><CardContent className="space-y-4 pt-6">
        <Input label="Date" type="date" {...form.register('date')} />
        <TimePicker label="Start" value={form.watch('startTime')} onChange={(v) => form.setValue('startTime', v)} />
        <TimePicker label="End" value={form.watch('endTime')} onChange={(v) => form.setValue('endTime', v)} />
        <Input label="Fee (PKR)" type="number" {...form.register('feePKR')} />
        <Textarea label="Notes" {...form.register('notes')} />
        <Button onClick={form.handleSubmit(async (data) => {
          await update(id, data);
          router.push(`/doctor/practice/slots/${id}`);
        })}>Save Changes</Button>
      </CardContent></Card>
    </div>
  );
}
