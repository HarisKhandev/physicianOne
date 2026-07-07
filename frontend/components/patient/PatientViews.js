'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Calendar, FileText, Pill, MessageSquare, Bell, FlaskConical, Receipt, ChevronRight } from 'lucide-react';
import {
  PageHeader,
  DataTableWithToolbar,
  DetailPageLayout,
  StatusBadge,
  StatsGrid,
} from '@/components/shared';
import { PageSuccess } from '@/components/shared/PageStates';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Textarea } from '@/components/ui/Textarea';
import { Switch } from '@/components/ui/Switch';
import { Timeline } from '@/components/ui/Timeline';
import { Badge } from '@/components/ui/Badge';
import { Skeleton } from '@/components/ui/Skeleton';
import { MultiStepForm } from '@/components/auth/MultiStepForm';
import { AppointmentActions } from '@/components/patient/AppointmentActions';
import { fetchPatientDashboard } from '@/services/patientService';
import {
  getPatientAppointments,
  getPatientAppointmentById,
  getPatientAppointmentHistory,
  getPatientMedicalHistory,
  getPatientPrescriptions,
  getPatientReports,
  getPatientInvoices,
  getPatientMessages,
  getPatientHospitals,
  PATIENT_PROFILE,
  EMERGENCY_CONTACTS,
} from '@/lib/content/patient';
import { getNotifications } from '@/lib/content/shared';
import { formatPKTTime } from '@/lib/practice/calendarUtils';

const bookSchema = z.object({
  hospital: z.string().min(1, 'Select a hospital'),
  date: z.string().min(1, 'Select a date'),
  time: z.string().min(1, 'Select a time'),
  reason: z.string().min(10, 'Please describe your reason'),
});

export function PatientDashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPatientDashboard().then((d) => {
      setData(d);
      setLoading(false);
    });
  }, []);

  if (loading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-10 w-72" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[1, 2, 3, 4].map((i) => <Skeleton key={i} className="h-28" />)}
        </div>
        <div className="grid gap-6 lg:grid-cols-2">
          <Skeleton className="h-64" />
          <Skeleton className="h-64" />
        </div>
      </div>
    );
  }

  if (!data) return null;

  const { healthSummary } = data;

  return (
    <div className="space-y-8">
      <PageHeader
        title={`Welcome, ${data.profile.name.split(' ')[0]}`}
        description={`${data.profile.primaryDoctor} · Member since ${new Date(data.profile.memberSince).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}`}
        actions={<Button asChild><Link href="/patient/appointments/book">Book Appointment</Link></Button>}
      />

      <StatsGrid
        columns={4}
        stats={[
          { title: 'Upcoming Visits', value: data.upcomingAppointments.length, icon: Calendar, accent: 'primary', description: 'Scheduled appointments' },
          { title: 'Active Medications', value: data.activeMedicationCount, icon: Pill, accent: 'secondary', description: `${data.prescriptionsCount} prescriptions on file` },
          { title: 'Unread Messages', value: data.unreadMessages.length, icon: MessageSquare, accent: 'accent', description: 'From your care team' },
          { title: 'Lab Reports', value: data.recentReports.length, icon: FlaskConical, accent: 'success', description: 'Recent results available' },
        ]}
      />

      <div className="grid gap-6 lg:grid-cols-3">
        <Card variant="glass" hover="lift" className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-base">Upcoming Appointments</CardTitle>
            <Button asChild variant="ghost" size="sm">
              <Link href="/patient/appointments">View all <ChevronRight className="ml-1 h-4 w-4" /></Link>
            </Button>
          </CardHeader>
          <CardContent className="space-y-3">
            {data.upcomingAppointments.length > 0 ? (
              data.upcomingAppointments.slice(0, 4).map((apt) => (
                <Link
                  key={apt.id}
                  href={`/patient/appointments/${apt.id}`}
                  className="flex items-center justify-between rounded-xl border border-border/60 bg-gradient-to-br from-primary/5 to-transparent p-4 transition-colors hover:border-primary/30"
                >
                  <div>
                    <p className="font-semibold">{apt.doctorName}</p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {apt.date} at {apt.time} · {apt.hospital}
                    </p>
                    <p className="mt-0.5 text-xs text-muted-foreground">{apt.type} — {apt.reason}</p>
                  </div>
                  <StatusBadge status={apt.status} />
                </Link>
              ))
            ) : (
              <p className="text-muted-foreground">No upcoming appointments. <Link href="/patient/appointments/book" className="text-primary hover:underline">Book one now</Link></p>
            )}
          </CardContent>
        </Card>

        <Card variant="glass" hover="lift">
          <CardHeader>
            <CardTitle className="text-base">Health Summary</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-sm">
            <div className="flex flex-wrap gap-2">
              {healthSummary.conditions.map((c) => (
                <Badge key={c} variant="outline">{c}</Badge>
              ))}
            </div>
            {healthSummary.lastVisit && (
              <p className="text-muted-foreground">
                Last visit: <span className="font-medium text-foreground">{healthSummary.lastVisit.date}</span>
                <br />
                <span className="text-xs">{healthSummary.lastVisit.reason}</span>
              </p>
            )}
            {healthSummary.latestHbA1c && (
              <p className="text-muted-foreground">
                Latest HbA1c: <span className="font-medium text-warning">{healthSummary.latestHbA1c}</span>
                <span className="text-xs"> (target &lt; 7%)</span>
              </p>
            )}
            <p className="text-muted-foreground">
              Blood pressure trend: <span className="font-medium text-success">{healthSummary.bloodPressureTrend}</span>
            </p>
            <div className="rounded-lg border border-border/60 bg-muted/30 p-3">
              <p className="text-xs font-medium text-muted-foreground">Primary physician</p>
              <p className="font-medium">{data.profile.primaryDoctor}</p>
              <p className="text-xs text-muted-foreground">{data.profile.bloodGroup} · {data.profile.age} yrs</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card variant="glass" hover="lift">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-base">Active Medications</CardTitle>
            <Button asChild variant="ghost" size="sm">
              <Link href="/patient/prescriptions">View all</Link>
            </Button>
          </CardHeader>
          <CardContent className="space-y-3">
            {data.activePrescriptions.map((rx) => (
              <div key={rx.id} className="rounded-xl border border-border/60 p-4">
                <div className="mb-2 flex items-center justify-between">
                  <p className="font-medium">{rx.diagnosis}</p>
                  <span className="text-xs text-muted-foreground">{rx.date}</span>
                </div>
                <div className="space-y-1.5">
                  {(rx.medicines ?? []).map((m) => (
                    <div key={`${rx.id}-${m.name}`} className="flex items-center justify-between text-sm">
                      <span>{m.name} <span className="text-muted-foreground">{m.dosage}</span></span>
                      <span className="text-xs text-muted-foreground">{m.instructions}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card variant="glass" hover="lift">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-base">Recent Lab Results</CardTitle>
            <Button asChild variant="ghost" size="sm">
              <Link href="/patient/reports">View all</Link>
            </Button>
          </CardHeader>
          <CardContent className="space-y-2">
            {data.recentReports.map((rep) => (
              <div key={rep.id} className="flex items-center justify-between rounded-lg border border-border/60 p-3">
                <div>
                  <p className="font-medium">{rep.title}</p>
                  <p className="text-xs text-muted-foreground">{rep.date} · {rep.hospital}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold">{rep.results}</p>
                  <p className="text-xs text-muted-foreground">Ref: {rep.referenceRange}</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card variant="glass" hover="lift">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-base">Messages</CardTitle>
            <Button asChild variant="ghost" size="sm">
              <Link href="/patient/messages">View all</Link>
            </Button>
          </CardHeader>
          <CardContent className="space-y-2">
            {data.messages.slice(0, 4).map((m) => (
              <div
                key={m.id}
                className={`rounded-lg border p-3 ${!m.read ? 'border-primary/30 bg-primary/5' : 'border-border/60'}`}
              >
                <div className="flex justify-between">
                  <p className="text-sm font-medium">{m.from}</p>
                  <span className="text-xs text-muted-foreground">{m.date}</span>
                </div>
                <p className="text-sm font-medium">{m.subject}</p>
                <p className="text-xs text-muted-foreground line-clamp-1">{m.preview}</p>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card variant="glass" hover="lift">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-base">Care Timeline</CardTitle>
            <Button asChild variant="ghost" size="sm">
              <Link href="/patient/medical-history">Full history</Link>
            </Button>
          </CardHeader>
          <CardContent>
            <Timeline
              items={data.medicalHistory.map((h) => ({
                id: h.id,
                title: h.title,
                time: h.date,
                description: `${h.category} · ${h.hospital}`,
                status: 'complete',
              }))}
            />
          </CardContent>
        </Card>
      </div>

      {(data.pendingInvoices.length > 0 || data.notifications.length > 0) && (
        <div className="grid gap-6 lg:grid-cols-2">
          {data.pendingInvoices.length > 0 && (
            <Card variant="glass" hover="lift">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="text-base flex items-center gap-2">
                  <Receipt className="h-4 w-4" />
                  Pending Invoices
                </CardTitle>
                <Button asChild variant="ghost" size="sm">
                  <Link href="/patient/invoices">View all</Link>
                </Button>
              </CardHeader>
              <CardContent className="space-y-2">
                {data.pendingInvoices.map((inv) => (
                  <div key={inv.id} className="flex items-center justify-between rounded-lg border border-warning/30 bg-warning/5 p-3">
                    <div>
                      <p className="font-medium">{inv.number}</p>
                      <p className="text-xs text-muted-foreground">{inv.description}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold">₨{inv.amount.toLocaleString()}</p>
                      <StatusBadge status={inv.status} />
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          )}

          {data.notifications.length > 0 && (
            <Card variant="glass" hover="lift">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="text-base flex items-center gap-2">
                  <Bell className="h-4 w-4" />
                  Notifications
                </CardTitle>
                <Button asChild variant="ghost" size="sm">
                  <Link href="/patient/notifications">View all</Link>
                </Button>
              </CardHeader>
              <CardContent className="space-y-2">
                {data.notifications.slice(0, 3).map((n) => (
                  <div key={n.id} className="rounded-lg border border-primary/30 bg-primary/5 p-3">
                    <p className="text-sm font-medium">{n.title}</p>
                    <p className="text-xs text-muted-foreground">{n.message}</p>
                  </div>
                ))}
              </CardContent>
            </Card>
          )}
        </div>
      )}

      <Card variant="glass">
        <CardHeader>
          <CardTitle className="text-base">Quick Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { href: '/patient/appointments/book', label: 'Book Appointment', icon: Calendar },
              { href: '/patient/prescriptions', label: 'View Prescriptions', icon: Pill },
              { href: '/patient/reports', label: 'Lab Reports', icon: FileText },
              { href: '/patient/messages', label: 'Message Doctor', icon: MessageSquare },
            ].map(({ href, label, icon: Icon }) => (
              <Link
                key={href}
                href={href}
                className="flex items-center gap-3 rounded-xl border border-border/60 p-4 transition-colors hover:border-primary/30 hover:bg-primary/5"
              >
                <Icon className="h-5 w-5 text-primary" />
                <span className="text-sm font-medium">{label}</span>
              </Link>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export function PatientAppointments() {
  const [appointments, setAppointments] = useState(() => getPatientAppointments());

  const handleAppointmentUpdated = (updated) => {
    setAppointments((prev) =>
      prev.map((apt) => (apt.id === updated.id ? { ...apt, ...updated } : apt)),
    );
  };

  const columns = [
    { key: 'date', header: 'Date', sortable: true },
    { key: 'time', header: 'Time', sortable: true },
    { key: 'doctorName', header: 'Doctor', sortable: true },
    { key: 'hospital', header: 'Hospital', sortable: true },
    { key: 'type', header: 'Type', sortable: true },
    { key: 'status', header: 'Status', render: (r) => <StatusBadge status={r.status} /> },
    {
      key: 'actions',
      header: 'Actions',
      headerClassName: 'text-right',
      cellClassName: 'text-right',
      render: (r) => (
        <AppointmentActions
          appointment={r}
          variant="table"
          onUpdated={handleAppointmentUpdated}
        />
      ),
    },
  ];

  return (
    <div>
      <PageHeader
        title="Appointments"
        description="Upcoming and scheduled visits. Reschedule or cancel before your hospital's notice period."
        actions={
          <Button asChild>
            <Link href="/patient/appointments/book">Book New</Link>
          </Button>
        }
      />
      <DataTableWithToolbar
        columns={columns}
        data={appointments}
        searchKeys={['doctorName', 'hospital']}
      />
    </div>
  );
}

export function PatientAppointmentHistory() {
  const history = getPatientAppointmentHistory();
  const columns = [
    { key: 'date', header: 'Date', sortable: true },
    { key: 'doctorName', header: 'Doctor', sortable: true },
    { key: 'hospital', header: 'Hospital', sortable: true },
    { key: 'reason', header: 'Reason', sortable: true },
  ];
  return (
    <div>
      <PageHeader title="Appointment History" description="Past completed visits." />
      <DataTableWithToolbar columns={columns} data={history} searchKeys={['doctorName', 'reason']} />
    </div>
  );
}

export function PatientAppointmentDetail({ id }) {
  const initial = getPatientAppointmentById(id);
  const [apt, setApt] = useState(initial);

  if (!apt) return <p className="text-muted-foreground">Appointment not found.</p>;

  const modeLabel = apt.mode === 'online' ? 'Online consultation' : 'In-person visit';
  const endTime = (() => {
    const [h, m] = (apt.time || '09:00').split(':').map(Number);
    const endMins = h * 60 + m + (apt.duration || 20);
    return `${String(Math.floor(endMins / 60)).padStart(2, '0')}:${String(endMins % 60).padStart(2, '0')}`;
  })();

  const timeline = [
    { id: '1', title: 'Appointment booked', time: apt.date, description: 'Via PhysicianOne patient portal', status: 'complete' },
    { id: '2', title: 'Confirmation sent', time: apt.date, description: 'WhatsApp & email reminder scheduled', status: 'complete' },
    {
      id: '3',
      title: 'Clinic visit',
      time: `${apt.date} · ${formatPKTTime(apt.time)}`,
      description: apt.hospital,
      status: ['completed', 'cancelled', 'no-show'].includes(apt.status) ? 'complete' : 'current',
    },
  ];

  if (apt.status === 'completed') {
    timeline.push({ id: '4', title: 'Visit completed', time: apt.date, description: 'Consultation notes added to your record', status: 'complete' });
  }
  if (apt.status === 'cancelled') {
    timeline.push({ id: '4', title: 'Appointment cancelled', time: apt.date, description: 'You can book a new slot anytime', status: 'complete' });
  }

  return (
    <DetailPageLayout
      title={`${apt.type} with ${apt.doctorName}`}
      subtitle={`${apt.date} at ${formatPKTTime(apt.time)} · ${apt.hospital}`}
      status={<StatusBadge status={apt.status} />}
      actions={
        <AppointmentActions
          appointment={apt}
          variant="detail"
          onUpdated={(updated) => setApt((prev) => ({ ...prev, ...updated }))}
        />
      }
      overview={
        <div className="grid gap-4 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Visit details</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-3 text-sm sm:grid-cols-2">
              <div>
                <p className="text-muted-foreground">Appointment #</p>
                <p className="font-medium">{apt.appointmentNumber}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Patient</p>
                <p className="font-medium">{apt.patientName}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Doctor</p>
                <p className="font-medium">{apt.doctorName}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Visit type</p>
                <p className="font-medium">{apt.type}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Mode</p>
                <Badge variant="outline">{modeLabel}</Badge>
              </div>
              <div>
                <p className="text-muted-foreground">Duration</p>
                <p className="font-medium">{apt.duration} minutes ({formatPKTTime(apt.time)} – {formatPKTTime(endTime)})</p>
              </div>
              <div className="sm:col-span-2">
                <p className="text-muted-foreground">Reason for visit</p>
                <p className="font-medium">{apt.reason}</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Hospital & payment</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-3 text-sm">
              <div>
                <p className="text-muted-foreground">Hospital</p>
                <p className="font-medium">{apt.hospital}</p>
                {apt.hospitalLocation && (
                  <p className="text-xs text-muted-foreground">{apt.hospitalLocation}</p>
                )}
              </div>
              {apt.hospitalAddress && (
                <div>
                  <p className="text-muted-foreground">Address</p>
                  <p className="font-medium">{apt.hospitalAddress}</p>
                </div>
              )}
              {apt.hospitalPhone && (
                <div>
                  <p className="text-muted-foreground">Reception</p>
                  <p className="font-medium">{apt.hospitalPhone}</p>
                </div>
              )}
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <p className="text-muted-foreground">Consultation fee</p>
                  <p className="font-medium">₨{Number(apt.feePKR).toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Payment</p>
                  <p className="font-medium">{apt.paymentMethod}</p>
                </div>
              </div>
              <div className="rounded-lg border border-border/60 bg-muted/30 p-3 text-xs text-muted-foreground">
                Cancel at least {apt.cancelNoticeHours}h before · Reschedule at least {apt.rescheduleNoticeHours}h before your visit.
              </div>
            </CardContent>
          </Card>

          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle className="text-base">Before your visit</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
              <p>{apt.preparation}</p>
              {apt.notes && apt.notes !== apt.preparation && (
                <p className="text-muted-foreground">
                  <span className="font-medium text-foreground">Doctor notes:</span> {apt.notes}
                </p>
              )}
            </CardContent>
          </Card>
        </div>
      }
      timeline={timeline}
      documents={apt.documents}
      activity={apt.activity.map((item) => ({
        id: item.id,
        title: item.title,
        time: item.time,
        description: item.dateTime,
        status: 'complete',
      }))}
    />
  );
}

export function PatientBookAppointment() {
  const [step, setStep] = useState(0);
  const [success, setSuccess] = useState(false);
  const hospitals = getPatientHospitals();
  const form = useForm({ resolver: zodResolver(bookSchema), defaultValues: { hospital: '', date: '', time: '', reason: '' } });

  const steps = [
    { id: 'hospital', label: 'Hospital' },
    { id: 'datetime', label: 'Date & Time' },
    { id: 'details', label: 'Details' },
  ];

  const stepContent = [
    <Select key="hospital" label="Hospital" options={hospitals.map((h) => ({ value: h.id, label: h.name }))} onValueChange={(v) => form.setValue('hospital', v)} />,
    <div key="datetime" className="space-y-4">
      <Input label="Preferred Date" type="date" {...form.register('date')} />
      <Select label="Time Slot" options={[{ value: '09:00', label: '9:00 AM' }, { value: '10:30', label: '10:30 AM' }, { value: '14:00', label: '2:00 PM' }]} onValueChange={(v) => form.setValue('time', v)} />
    </div>,
    <Textarea key="reason" label="Reason for visit" {...form.register('reason')} error={form.formState.errors.reason?.message} />,
  ];

  if (success) return <PageSuccess message="Appointment request submitted! You'll receive confirmation shortly." />;

  return (
    <div>
      <PageHeader title="Book Appointment" description="Schedule a visit with Dr. Mohsin Masud at a Lahore hospital or PhysicianOne Clinic." />
      <Card><CardContent className="pt-6">
        <MultiStepForm
          steps={steps}
          currentStep={step}
          onStepChange={setStep}
          onSubmit={form.handleSubmit(() => setSuccess(true))}
        >
          {stepContent[step]}
        </MultiStepForm>
      </CardContent></Card>
    </div>
  );
}

export function PatientMedicalHistory() {
  const history = getPatientMedicalHistory();
  return (
    <div>
      <PageHeader title="Medical History" description="Your care timeline and records." />
      <Timeline items={history.map((h) => ({ id: h.id, title: h.title, time: h.date, description: h.notes ?? h.description, status: 'complete' }))} />
    </div>
  );
}

export function PatientPrescriptions() {
  const rx = getPatientPrescriptions();
  return (
    <div>
      <PageHeader title="Prescriptions" description="Active and past medications." />
      <div className="space-y-3">
        {rx.map((p) => (
          <Card key={p.id}>
            <CardContent className="pt-6">
              <div className="mb-3">
                <p className="font-medium">{p.diagnosis}</p>
                <p className="text-xs text-muted-foreground">Prescribed {p.date} by {p.doctor}</p>
              </div>
              <div className="space-y-2">
                {(p.medicines ?? []).map((m) => (
                  <div key={`${p.id}-${m.name}`} className="flex justify-between rounded-lg border border-border/60 p-3">
                    <div>
                      <p className="font-medium">{m.name}</p>
                      <p className="text-sm text-muted-foreground">{m.dosage}</p>
                      {m.instructions && <p className="text-xs text-muted-foreground">{m.instructions}</p>}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

export function PatientReports() {
  const reports = getPatientReports();
  const columns = [
    { key: 'title', header: 'Report', sortable: true },
    { key: 'type', header: 'Type', sortable: true },
    { key: 'date', header: 'Date', sortable: true },
    { key: 'hospital', header: 'Hospital', sortable: true },
    { key: 'size', header: 'Size' },
  ];
  return (
    <div>
      <PageHeader title="Medical Reports" description="Lab results, imaging, and documents." />
      <DataTableWithToolbar columns={columns} data={reports} searchKeys={['title', 'type']} />
    </div>
  );
}

export function PatientInvoices() {
  const invoices = getPatientInvoices();
  const columns = [
    { key: 'number', header: 'Invoice #', sortable: true },
    { key: 'date', header: 'Date', sortable: true },
    { key: 'description', header: 'Description', sortable: true },
    { key: 'amount', header: 'Amount', render: (r) => `₹${r.amount.toLocaleString()}` },
    { key: 'status', header: 'Status', render: (r) => <StatusBadge status={r.status} /> },
  ];
  return (
    <div>
      <PageHeader title="Invoices" description="Billing and payment history." />
      <DataTableWithToolbar columns={columns} data={invoices} searchKeys={['number', 'description']} filterKey="status" filterOptions={[{ value: 'paid', label: 'Paid' }, { value: 'pending', label: 'Pending' }]} />
    </div>
  );
}

export function PatientMessages() {
  const messages = getPatientMessages();
  return (
    <div>
      <PageHeader title="Messages" description="Secure communication with your care team." />
      <div className="space-y-2">
        {messages.map((m) => (
          <div key={m.id} className={`rounded-lg border p-4 ${!m.read ? 'border-primary/30 bg-primary/5' : ''}`}>
            <div className="flex justify-between"><p className="font-medium">{m.from}</p><span className="text-xs text-muted-foreground">{m.date}</span></div>
            <p className="text-sm font-medium">{m.subject}</p>
            <p className="text-sm text-muted-foreground">{m.preview}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function PatientNotifications() {
  const notifications = getNotifications();
  return (
    <div>
      <PageHeader title="Notifications" description="Appointment reminders and updates." />
      <div className="space-y-2">
        {notifications.map((n) => (
          <div key={n.id} className={`rounded-lg border p-4 ${!n.read ? 'border-primary/30 bg-primary/5' : ''}`}>
            <p className="font-medium">{n.title}</p>
            <p className="text-sm text-muted-foreground">{n.message}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function PatientEmergencyContacts() {
  return (
    <div>
      <PageHeader title="Emergency Contacts" description="People to notify in case of emergency." actions={<Button>Add Contact</Button>} />
      <div className="grid gap-4 sm:grid-cols-2">
        {EMERGENCY_CONTACTS.map((c) => (
          <Card key={c.id}><CardContent className="pt-6">
            <p className="font-medium">{c.name}</p>
            <p className="text-sm text-muted-foreground">{c.relation}</p>
            <p className="mt-2 text-sm">{c.phone}</p>
          </CardContent></Card>
        ))}
      </div>
    </div>
  );
}

export function PatientProfile() {
  const p = PATIENT_PROFILE;
  return (
    <div>
      <PageHeader title="Profile" description="Your personal health profile." />
      <Card><CardContent className="grid gap-4 pt-6 sm:grid-cols-2">
        <div><p className="text-sm text-muted-foreground">Name</p><p className="font-medium">{p.name}</p></div>
        <div><p className="text-sm text-muted-foreground">Blood Group</p><p className="font-medium">{p.bloodGroup}</p></div>
        <div><p className="text-sm text-muted-foreground">Email</p><p className="font-medium">{p.email}</p></div>
        <div><p className="text-sm text-muted-foreground">Phone</p><p className="font-medium">{p.phone}</p></div>
        <div className="sm:col-span-2"><p className="text-sm text-muted-foreground">Address</p><p className="font-medium">{p.address}</p></div>
      </CardContent></Card>
    </div>
  );
}

export function PatientSettings() {
  const [saved, setSaved] = useState(false);
  return (
    <div className="space-y-6">
      <PageHeader title="Settings" description="Communication preferences and account." />
      {saved && <PageSuccess message="Preferences saved." />}
      <Card><CardContent className="space-y-6 pt-6">
        <div className="flex items-center justify-between"><span className="text-sm">WhatsApp reminders</span><Switch defaultChecked /></div>
        <div className="flex items-center justify-between"><span className="text-sm">Email notifications</span><Switch defaultChecked /></div>
        <div className="flex items-center justify-between"><span className="text-sm">SMS alerts</span><Switch /></div>
        <Button onClick={() => setSaved(true)}>Save Preferences</Button>
      </CardContent></Card>
    </div>
  );
}
