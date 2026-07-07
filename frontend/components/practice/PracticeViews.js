'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Plus, ArrowUpCircle } from 'lucide-react';
import {
  PageHeader, DataTableWithToolbar, StatusBadge, StatsGrid,
} from '@/components/shared';
import { PageSuccess, PageStates } from '@/components/shared/PageStates';
import { ChartCard, SimpleBarChart } from '@/components/shared/ChartCard';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Input } from '@/components/ui/Input';
import { Textarea } from '@/components/ui/Textarea';
import { Select } from '@/components/ui/Select';
import { Switch } from '@/components/ui/Switch';
import { Skeleton } from '@/components/ui/Skeleton';
import {
  getHospitals, getClinics, getConsultationTypes, getAvailabilityRules,
  getBlockedTime, getLeaves, getHolidays, getRamadanSchedule, getCapacityRules,
  getWaitingList, promoteWaitingList, getPricing, getWhatsAppTemplates,
  getNotificationRules, getDepartments, getExceptions, getPracticeSettings,
  getPracticeAnalyticsData, getGeneratedSlots, getWeeklySchedule,
} from '@/services/practiceService';
import { formatPKR, formatPKTDate } from '@/lib/practice/calendarUtils';
import { FollowUpEngine } from './FollowUpEngine';

const hospitalSchema = z.object({
  name: z.string().min(2),
  branch: z.string().min(1),
  address: z.string().min(5),
  phone: z.string().min(10),
  consultationFeePKR: z.coerce.number().min(0),
});

function useAsyncData(loader) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  useEffect(() => {
    loader().then(setData).catch((e) => setError(e)).finally(() => setLoading(false));
  }, []);
  return { data, loading, error };
}

export function PracticeHospitalsList() {
  const { data, loading } = useAsyncData(getHospitals);
  const columns = [
    { key: 'name', header: 'Hospital', sortable: true },
    { key: 'branch', header: 'Branch', sortable: true },
    { key: 'city', header: 'City', sortable: true },
    { key: 'phone', header: 'Phone' },
    { key: 'consultationFeePKR', header: 'Fee', render: (r) => formatPKR(r.consultationFeePKR) },
    { key: 'status', header: 'Status', render: (r) => <StatusBadge status={r.status} /> },
  ];
  return (
    <div>
      <PageHeader title="Hospitals" description="Affiliated hospital practice sites across Lahore." actions={<Button asChild><Link href="/doctor/practice/hospitals/new"><Plus className="mr-2 h-4 w-4" />Add Hospital</Link></Button>} />
      <PageStates isLoading={loading} isEmpty={!data?.length} emptyTitle="No hospitals" emptyDescription="Add your first hospital.">
        <DataTableWithToolbar columns={columns} data={data || []} searchKeys={['name', 'branch', 'city']} onRowClick={(r) => window.location.href = `/doctor/practice/hospitals/${r.id}`} />
      </PageStates>
    </div>
  );
}

export function PracticeHospitalForm({ id }) {
  const router = useRouter();
  const [saved, setSaved] = useState(false);
  const form = useForm({ resolver: zodResolver(hospitalSchema), defaultValues: { name: '', branch: '', address: '', phone: '+92 ', consultationFeePKR: 3000 } });
  useEffect(() => {
    if (id && id !== 'new') {
      getHospitals().then((items) => {
        const h = items.find((x) => x.id === id);
        if (h) form.reset({ name: h.name, branch: h.branch, address: h.address, phone: h.phone, consultationFeePKR: h.consultationFeePKR });
      });
    }
  }, [id, form]);
  if (saved) return <PageSuccess message="Hospital saved successfully." />;
  return (
    <div>
      <PageHeader title={id === 'new' ? 'Add Hospital' : 'Edit Hospital'} description="Pakistan hospital configuration — PKR fees, +92 phone." />
      <Card><CardContent className="space-y-4 pt-6">
        <Input label="Hospital Name" {...form.register('name')} error={form.formState.errors.name?.message} />
        <Input label="Branch" {...form.register('branch')} />
        <Input label="Address" {...form.register('address')} />
        <Input label="Phone (+92)" {...form.register('phone')} />
        <Input label="Consultation Fee (PKR)" type="number" {...form.register('consultationFeePKR')} />
        <Button onClick={form.handleSubmit(() => setSaved(true))}>Save Hospital</Button>
        <Button variant="ghost" onClick={() => router.push('/doctor/practice/hospitals')}>Cancel</Button>
      </CardContent></Card>
    </div>
  );
}

export function PracticeClinicsList() {
  const { data, loading } = useAsyncData(getClinics);
  const columns = [
    { key: 'name', header: 'Clinic', sortable: true },
    { key: 'hospitalId', header: 'Hospital' },
    { key: 'department', header: 'Department', sortable: true },
    { key: 'room', header: 'Room' },
    { key: 'feePKR', header: 'Fee', render: (r) => formatPKR(r.feePKR) },
    { key: 'status', header: 'Status', render: (r) => <StatusBadge status={r.status} /> },
  ];
  return (
    <div>
      <PageHeader title="Clinics" description="OPD rooms and consultation locations." actions={<Button asChild><Link href="/doctor/practice/clinics/new"><Plus className="mr-2 h-4 w-4" />Add Clinic</Link></Button>} />
      <PageStates isLoading={loading} isEmpty={!data?.length} emptyTitle="No clinics">
        <DataTableWithToolbar columns={columns} data={data || []} searchKeys={['name', 'department']} onRowClick={(r) => window.location.href = `/doctor/practice/clinics/${r.id}`} />
      </PageStates>
    </div>
  );
}

export function PracticeClinicForm({ id }) {
  const [saved, setSaved] = useState(false);
  return (
    <div>
      <PageHeader title={id === 'new' ? 'Add Clinic' : 'Clinic Details'} />
      <Card><CardContent className="space-y-4 pt-6">
        <Input label="Clinic Name" placeholder="OPD Block A — Room 204" />
        <Input label="Room" />
        <Input label="Floor" />
        <Input label="Department" />
        <Button onClick={() => setSaved(true)}>Save Clinic</Button>
      </CardContent></Card>
      {saved && <PageSuccess message="Clinic saved." className="mt-4" />}
    </div>
  );
}

export function PracticeDepartmentsList() {
  const { data, loading } = useAsyncData(getDepartments);
  const columns = [
    { key: 'name', header: 'Department', sortable: true },
    { key: 'head', header: 'Head' },
    { key: 'hospitalIds', header: 'Hospitals', render: (r) => r.hospitalIds?.length },
    { key: 'status', header: 'Status', render: (r) => <StatusBadge status={r.status} /> },
  ];
  return (
    <div>
      <PageHeader title="Departments" description="Hospital departments under Dr. Mohsin Masud." />
      <PageStates isLoading={loading} isEmpty={!data?.length} emptyTitle="No departments">
        <DataTableWithToolbar columns={columns} data={data || []} searchKeys={['name', 'head']} />
      </PageStates>
    </div>
  );
}

export function PracticeConsultationTypesList() {
  const { data, loading } = useAsyncData(getConsultationTypes);
  const columns = [
    { key: 'name', header: 'Type', sortable: true },
    { key: 'duration', header: 'Duration', render: (r) => `${r.duration} min` },
    { key: 'buffer', header: 'Buffer', render: (r) => `${r.buffer} min` },
    { key: 'fee', header: 'Fee', render: (r) => formatPKR(r.fee) },
    { key: 'mode', header: 'Mode', render: (r) => <Badge variant="outline" style={{ borderColor: r.color, color: r.color }}>{r.mode}</Badge> },
  ];
  return (
    <div>
      <PageHeader title="Consultation Types" description="Physical, online, diabetes clinic, gastro & more." />
      <PageStates isLoading={loading} isEmpty={!data?.length} emptyTitle="No types">
        <DataTableWithToolbar columns={columns} data={data || []} searchKeys={['name', 'mode']} />
      </PageStates>
    </div>
  );
}

export function PracticeAvailabilityRulesList() {
  const { data, loading } = useAsyncData(getAvailabilityRules);
  const columns = [
    { key: 'label', header: 'Rule', sortable: true },
    { key: 'dayOfWeek', header: 'Day', render: (r) => r.dayOfWeek },
    { key: 'hospitalId', header: 'Hospital' },
    { key: 'slotDuration', header: 'Slot', render: (r) => `${r.slotDuration}m` },
    { key: 'isActive', header: 'Active', render: (r) => <StatusBadge status={r.isActive ? 'active' : 'inactive'} /> },
  ];
  return (
    <div>
      <PageHeader title="Availability Rules" description="Weekly rules that drive slot generation." actions={<Button asChild><Link href="/doctor/practice/availability-rules/new"><Plus className="mr-2 h-4 w-4" />New Rule</Link></Button>} />
      <PageStates isLoading={loading} isEmpty={!data?.length} emptyTitle="No rules">
        <DataTableWithToolbar columns={columns} data={data || []} searchKeys={['label', 'dayOfWeek']} onRowClick={(r) => window.location.href = `/doctor/practice/availability-rules/${r.id}`} />
      </PageStates>
    </div>
  );
}

export function PracticeAvailabilityRuleForm({ id }) {
  const [saved, setSaved] = useState(false);
  return (
    <div>
      <PageHeader title={id === 'new' ? 'Create Availability Rule' : 'Edit Rule'} description="Define sessions, breaks & capacity." />
      <Card><CardContent className="space-y-4 pt-6">
        <Select label="Hospital" options={[]} />
        <Select label="Day" options={['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'].map((d) => ({ value: d, label: d }))} />
        <div className="grid gap-4 sm:grid-cols-2">
          <Input label="Morning Start" defaultValue="09:00" />
          <Input label="Morning End" defaultValue="12:30" />
        </div>
        <Input label="Slot Duration (min)" type="number" defaultValue={20} />
        <Input label="Buffer (min)" type="number" defaultValue={5} />
        <Input label="Max Patients / Session" type="number" defaultValue={12} />
        <Input label="Emergency Slots Reserved" type="number" defaultValue={2} />
        <Button onClick={() => setSaved(true)}>Save Rule</Button>
      </CardContent></Card>
      {saved && <PageSuccess message="Availability rule saved." className="mt-4" />}
    </div>
  );
}

export function PracticeWeeklySchedule() {
  const { data, loading } = useAsyncData(getWeeklySchedule);
  const [schedule, setSchedule] = useState(null);
  const [saved, setSaved] = useState(false);

  useEffect(() => { if (data) setSchedule(data); }, [data]);

  if (loading || !schedule) return <Skeleton className="h-96" />;

  return (
    <div>
      <PageHeader title="Weekly Schedule Builder" description="Per-day sessions, prayer break, buffer & emergency slots." />
      {saved && <PageSuccess message="Schedule saved (demo — localStorage optional)." className="mb-4" />}
      <div className="space-y-4">
        {schedule.days.map((day, idx) => (
          <Card key={day.dayOfWeek} variant="glass">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-base capitalize">{day.label}</CardTitle>
              <Switch checked={day.isWorking} onCheckedChange={(v) => {
                const next = { ...schedule, days: [...schedule.days] };
                next.days[idx] = { ...day, isWorking: v };
                setSchedule(next);
              }} />
            </CardHeader>
            <CardContent className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <Input label="Morning" defaultValue={`${day.morningSession?.start} – ${day.morningSession?.end}`} disabled={!day.isWorking} />
              <Input label="Evening" defaultValue={day.eveningSession?.enabled ? `${day.eveningSession.start} – ${day.eveningSession.end}` : 'Off'} disabled={!day.isWorking} />
              <Input label="Prayer Break" defaultValue={`${day.prayerBreak?.start} – ${day.prayerBreak?.end}`} disabled={!day.isWorking} />
              <Input label="Max Patients" type="number" defaultValue={day.maxPatients} disabled={!day.isWorking} />
            </CardContent>
          </Card>
        ))}
        <Button onClick={() => setSaved(true)}>Save Weekly Schedule</Button>
      </div>
    </div>
  );
}

export function PracticeExceptionsList() {
  const { data, loading } = useAsyncData(getExceptions);
  const columns = [
    { key: 'date', header: 'Date', sortable: true },
    { key: 'type', header: 'Type', render: (r) => <Badge variant="outline">{r.type}</Badge> },
    { key: 'reason', header: 'Reason' },
    { key: 'hospitalId', header: 'Hospital', render: (r) => r.hospitalId || 'All' },
  ];
  return (
    <div>
      <PageHeader title="Availability Exceptions" description="One-off schedule overrides." />
      <PageStates isLoading={loading} isEmpty={!data?.length} emptyTitle="No exceptions">
        <DataTableWithToolbar columns={columns} data={data || []} searchKeys={['reason', 'type']} />
      </PageStates>
    </div>
  );
}

export function PracticeBlockedTimeList() {
  const { data, loading } = useAsyncData(getBlockedTime);
  const columns = [
    { key: 'title', header: 'Title', sortable: true },
    { key: 'date', header: 'Date', sortable: true },
    { key: 'start', header: 'Start' },
    { key: 'end', header: 'End' },
    { key: 'reason', header: 'Reason' },
  ];
  return (
    <div>
      <PageHeader title="Blocked Time" description="Meetings, rounds, teaching blocks." />
      <PageStates isLoading={loading} isEmpty={!data?.length} emptyTitle="No blocked time">
        <DataTableWithToolbar columns={columns} data={data || []} searchKeys={['title', 'reason']} />
      </PageStates>
    </div>
  );
}

export function PracticeLeavesList() {
  const { data, loading } = useAsyncData(getLeaves);
  const columns = [
    { key: 'title', header: 'Leave', sortable: true },
    { key: 'startDate', header: 'From', sortable: true },
    { key: 'endDate', header: 'To' },
    { key: 'type', header: 'Type' },
    { key: 'status', header: 'Status', render: (r) => <StatusBadge status={r.status} /> },
  ];
  return (
    <div>
      <PageHeader title="Leaves" description="Doctor leave blocks slot generation." />
      <PageStates isLoading={loading} isEmpty={!data?.length} emptyTitle="No leaves">
        <DataTableWithToolbar columns={columns} data={data || []} searchKeys={['title', 'type']} />
      </PageStates>
    </div>
  );
}

export function PracticeHolidaysList() {
  const { data, loading } = useAsyncData(getHolidays);
  const columns = [
    { key: 'name', header: 'Holiday', sortable: true },
    { key: 'date', header: 'Date', sortable: true },
    { key: 'endDate', header: 'End' },
    { key: 'type', header: 'Type', render: (r) => <Badge variant={r.type === 'eid' ? 'default' : 'outline'}>{r.type}</Badge> },
  ];
  return (
    <div>
      <PageHeader title="Public Holidays & Eid" description="Pakistan public holidays and Eid observances." />
      <PageStates isLoading={loading} isEmpty={!data?.length} emptyTitle="No holidays">
        <DataTableWithToolbar columns={columns} data={data || []} searchKeys={['name', 'type']} />
      </PageStates>
    </div>
  );
}

export function PracticeRamadanPage() {
  const { data, loading } = useAsyncData(getRamadanSchedule);
  if (loading) return <Skeleton className="h-64" />;
  return (
    <div>
      <PageHeader title="Ramadan Schedule" description="Adjusted clinic hours during Ramadan — PKT." />
      <Card variant="glass">
        <CardContent className="space-y-4 pt-6">
          <p className="text-sm text-muted-foreground">{data.startDate} — {data.endDate}</p>
          <p>{data.notes}</p>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-lg border p-4">
              <p className="font-medium">Morning Session</p>
              <p className="text-sm">{data.adjustedHours.morningSession.start} – {data.adjustedHours.morningSession.end}</p>
            </div>
            <div className="rounded-lg border p-4">
              <p className="font-medium">Evening (Post-Iftar)</p>
              <p className="text-sm">{data.adjustedHours.eveningSession.start} – {data.adjustedHours.eveningSession.end}</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export function PracticeCapacityList() {
  const { data, loading } = useAsyncData(getCapacityRules);
  const columns = [
    { key: 'hospitalId', header: 'Hospital', render: (r) => r.hospitalId || 'Global' },
    { key: 'maxDailyPatients', header: 'Max/Day' },
    { key: 'maxPerSession', header: 'Max/Session' },
    { key: 'emergencyReserve', header: 'Emergency' },
    { key: 'overbookingAllowed', header: 'Overbook', render: (r) => r.overbookingAllowed ? 'Yes' : 'No' },
  ];
  return (
    <div>
      <PageHeader title="Capacity Rules" description="Max patients per day/session & emergency reserve." />
      <PageStates isLoading={loading} isEmpty={!data?.length} emptyTitle="No rules">
        <DataTableWithToolbar columns={columns} data={data || []} searchKeys={['hospitalId']} />
      </PageStates>
    </div>
  );
}

export function PracticeWaitingList() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState('');

  useEffect(() => { getWaitingList().then(setItems).finally(() => setLoading(false)); }, []);

  const handlePromote = async (entry) => {
    await promoteWaitingList(entry.id);
    setToast(`${entry.patientName} promoted to available slot — notification queued.`);
    setItems((prev) => prev.map((w) => w.id === entry.id ? { ...w, status: 'promoted' } : w));
    setTimeout(() => setToast(''), 4000);
  };

  const columns = [
    { key: 'patientName', header: 'Patient', sortable: true },
    { key: 'phone', header: 'Phone' },
    { key: 'hospitalId', header: 'Hospital' },
    { key: 'preferredDate', header: 'Preferred', sortable: true },
    { key: 'priority', header: 'Priority' },
    { key: 'status', header: 'Status', render: (r) => <StatusBadge status={r.status} /> },
    { key: 'actions', header: '', render: (r) => r.status === 'waiting' && r.priority === 1 ? (
      <Button size="sm" variant="outline" onClick={() => handlePromote(r)}><ArrowUpCircle className="mr-1 h-4 w-4" />Promote</Button>
    ) : null },
  ];

  return (
    <div>
      <PageHeader title="Waiting List" description="Promote first patient when a slot is cancelled." />
      {toast && <PageSuccess message={toast} className="mb-4" />}
      <PageStates isLoading={loading} isEmpty={!items.length} emptyTitle="Waiting list empty">
        <DataTableWithToolbar columns={columns} data={items} searchKeys={['patientName', 'phone']} />
      </PageStates>
    </div>
  );
}

export function PracticeAppointmentEngine() {
  const [slots, setSlots] = useState([]);
  const [loading, setLoading] = useState(true);
  const [date, setDate] = useState('2026-06-29');
  const [hospitalId, setHospitalId] = useState('hos-001');
  const [typeId, setTypeId] = useState('ct-001');

  useEffect(() => {
    setLoading(true);
    getGeneratedSlots(hospitalId, typeId, date).then(setSlots).finally(() => setLoading(false));
  }, [date, hospitalId, typeId]);

  return (
    <div>
      <PageHeader
        title="Appointment Engine"
        description="Slots generated from rules — merged with manual slots in Slot Management."
        actions={<Button asChild variant="outline"><Link href="/doctor/practice/slots">Slot Dashboard</Link></Button>}
      />
      <Card className="mb-6"><CardContent className="flex flex-wrap gap-4 pt-6">
        <Input label="Date" type="date" value={date} onChange={(e) => setDate(e.target.value)} className="w-40" />
        <Input label="Hospital ID" value={hospitalId} onChange={(e) => setHospitalId(e.target.value)} className="w-40" />
        <Input label="Consultation Type" value={typeId} onChange={(e) => setTypeId(e.target.value)} className="w-40" />
      </CardContent></Card>
      {loading ? <Skeleton className="h-48" /> : (
        <div className="grid gap-2 sm:grid-cols-4 md:grid-cols-6">
          {slots.filter((s) => s.start !== '00:00').map((s) => (
            <div key={`${s.start}-${s.status}`} className={`rounded-lg border p-3 text-center text-sm ${s.status === 'available' ? 'border-emerald-500/50 bg-emerald-500/10' : s.status === 'booked' ? 'border-blue-500/50 bg-blue-500/10' : 'border-slate-500/30 bg-muted/30'}`}>
              <p className="font-mono font-medium">{s.start}</p>
              <p className="text-xs capitalize text-muted-foreground">{s.status}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export function PracticePricingList() {
  const { data, loading } = useAsyncData(() => getPricing());
  const columns = [
    { key: 'hospitalName', header: 'Hospital', sortable: true },
    { key: 'consultationType', header: 'Type', sortable: true },
    { key: 'feePKR', header: 'Fee', render: (r) => formatPKR(r.feePKR) },
    { key: 'status', header: 'Status', render: (r) => <StatusBadge status={r.status} /> },
  ];
  return (
    <div>
      <PageHeader title="Pricing" description="Fees by hospital and consultation type (PKR)." />
      <PageStates isLoading={loading} isEmpty={!data?.length} emptyTitle="No pricing">
        <DataTableWithToolbar columns={columns} data={data || []} searchKeys={['hospitalName', 'consultationType']} />
      </PageStates>
    </div>
  );
}

export function PracticeWhatsAppTemplates() {
  const { data, loading } = useAsyncData(getWhatsAppTemplates);
  const [selected, setSelected] = useState(null);
  const [body, setBody] = useState('');

  useEffect(() => {
    if (data?.[0] && !selected) {
      setSelected(data[0]);
      setBody(data[0].body);
    }
  }, [data, selected]);

  if (loading) return <Skeleton className="h-96" />;

  return (
    <div className="space-y-6">
      <PageHeader title="WhatsApp Templates" description="Preview only — no API integration." />
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader><CardTitle className="text-base">Templates</CardTitle></CardHeader>
          <CardContent className="space-y-2">
            {(data || []).map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => { setSelected(t); setBody(t.body); }}
                className={`w-full rounded-lg border p-3 text-left text-sm ${selected?.id === t.id ? 'border-primary bg-primary/5' : 'hover:bg-muted/30'}`}
              >
                <p className="font-medium">{t.name}</p>
                <p className="text-xs text-muted-foreground">{t.type}</p>
              </button>
            ))}
          </CardContent>
        </Card>
        <div className="space-y-4">
          <Card>
            <CardHeader><CardTitle className="text-base">Editor</CardTitle></CardHeader>
            <CardContent>
              <Textarea rows={6} value={body} onChange={(e) => setBody(e.target.value)} />
              <p className="mt-2 text-xs text-muted-foreground">Variables: {selected?.variables?.join(', ')}</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader><CardTitle className="text-base">Preview</CardTitle></CardHeader>
            <CardContent>
              <div className="rounded-xl border border-border bg-[#e7fce8]/40 p-4 dark:bg-emerald-950/20">
                <p className="mb-2 text-xs text-muted-foreground">PhysicianOne · +92 300 000 0000</p>
                <p className="text-sm leading-relaxed whitespace-pre-wrap">
                  {body.replace(/\{\{(\w+)\}\}/g, (_, k) => ({
                    patient_name: 'Ahmed Malik', date: '30 Jun 2026', time: '10:00 AM',
                    hospital: 'Hameed Latif Hospital', fee: '3,500', new_date: '1 Jul 2026',
                    new_time: '11:00 AM', start_date: '15 Jul', end_date: '17 Jul',
                    last_visit: '22 Jun 2026', message: 'Ramadan health advisory',
                  }[k] || `[${k}]`))}
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

export function PracticeNotificationRules() {
  const { data, loading } = useAsyncData(getNotificationRules);
  const columns = [
    { key: 'event', header: 'Event', sortable: true, render: (r) => r.event.replace(/_/g, ' ') },
    { key: 'channels', header: 'Channels', render: (r) => r.channels.join(', ') },
    { key: 'timing', header: 'Timing' },
    { key: 'enabled', header: 'Enabled', render: (r) => <Switch checked={r.enabled} disabled /> },
  ];
  return (
    <div>
      <PageHeader title="Notification Rules" description="Orchestrate WhatsApp, SMS, email & in-app." />
      <PageStates isLoading={loading} isEmpty={!data?.length} emptyTitle="No rules">
        <DataTableWithToolbar columns={columns} data={data || []} searchKeys={['event']} />
      </PageStates>
    </div>
  );
}

export function PracticeAnalytics() {
  const { data, loading } = useAsyncData(getPracticeAnalyticsData);
  if (loading) return <Skeleton className="h-96" />;
  const { overview, byHospital, monthlyTrend } = data;
  return (
    <div className="space-y-8">
      <PageHeader title="Practice Analytics" description="Utilization, revenue & no-show metrics." />
      <StatsGrid stats={[
        { title: 'Total Appointments', value: overview.totalAppointments.toLocaleString(), accent: 'primary' },
        { title: 'No-Show Rate', value: `${overview.noShowRate}%`, accent: 'accent' },
        { title: 'Utilization', value: `${overview.utilizationRate}%`, accent: 'success' },
        { title: 'Revenue (PKR)', value: formatPKR(overview.revenuePKR), accent: 'secondary' },
      ]} />
      <div className="grid gap-6 lg:grid-cols-2">
        <ChartCard title="By Hospital">
          <SimpleBarChart data={byHospital.map((h) => ({ label: h.name.split(' ')[0], value: h.appointments }))} />
        </ChartCard>
        <ChartCard title="Monthly Trend">
          <SimpleBarChart data={monthlyTrend.map((m) => ({ label: m.month, value: m.appointments }))} />
        </ChartCard>
      </div>
      <FollowUpEngine lastVisitDate="2026-06-22" hospitalId="hos-001" consultationTypeId="ct-006" />
    </div>
  );
}

export function PracticeSettingsPage() {
  const { data, loading } = useAsyncData(getPracticeSettings);
  const [saved, setSaved] = useState(false);
  if (loading) return <Skeleton className="h-64" />;
  return (
    <div>
      <PageHeader title="Practice Settings" description="PhysicianOne module configuration." />
      {saved && <PageSuccess message="Settings saved." className="mb-4" />}
      <Card><CardContent className="space-y-4 pt-6">
        <Input label="Timezone" defaultValue={data.timezone} disabled />
        <Input label="Currency" defaultValue={data.currency} disabled />
        <Input label="Default Slot Duration" type="number" defaultValue={data.defaultSlotDuration} />
        <Input label="Booking Lead Time (hours)" type="number" defaultValue={data.bookingLeadTimeHours} />
        <p className="text-sm text-muted-foreground">Follow-up intervals: {data.followUpIntervals?.join(', ')} days</p>
        <Button onClick={() => setSaved(true)}>Save Settings</Button>
      </CardContent></Card>
      <div className="mt-8">
        <FollowUpEngine lastVisitDate="2026-06-22" hospitalId="hos-001" consultationTypeId="ct-006" />
      </div>
    </div>
  );
}
