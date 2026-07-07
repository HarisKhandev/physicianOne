'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Calendar, CheckSquare, BarChart3 } from 'lucide-react';
import {
  PageHeader,
  DataTableWithToolbar,
  DetailPageLayout,
  StatusBadge,
  ChartCard,
  SimpleBarChart,
  StatsGrid,
} from '@/components/shared';
import { PageSuccess } from '@/components/shared/PageStates';
import { Card, CardContent } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Switch } from '@/components/ui/Switch';
import {
  getDoctorHospitals,
  getDoctorClinics,
  getDoctorTasks,
  getDoctorArticles,
  getDoctorArticleById,
  getDoctorAnalytics,
  getDoctorAppointments,
} from '@/lib/content/doctor';
import { getNotifications } from '@/lib/content/shared';

export function DoctorHospitals() {
  const hospitals = getDoctorHospitals();
  return (
    <div>
      <PageHeader title="Hospitals" description="Affiliated hospital practice sites." />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {hospitals.map((h) => (
          <Card key={h.id} className="overflow-hidden">
            <CardContent className="pt-6">
              <h3 className="font-semibold">{h.name}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{h.address}</p>
              <p className="mt-2 text-sm">{h.hours || h.timings || 'Mon–Sat'}</p>
              <Badge className="mt-3" variant="outline">{h.departments?.[0] || 'Cardiology'}</Badge>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

export function DoctorClinics() {
  const clinics = getDoctorClinics();
  return (
    <div>
      <PageHeader title="Clinics" description="Outpatient clinic locations." />
      <div className="grid gap-4 sm:grid-cols-2">
        {clinics.map((c) => (
          <Card key={c.id}>
            <CardContent className="pt-6">
              <h3 className="font-semibold">{c.name}</h3>
              <p className="text-sm text-muted-foreground">{c.address || c.location}</p>
              <p className="mt-2 text-sm">{c.facilities?.join(' · ') || c.phone}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

export function DoctorCalendar() {
  const appointments = getDoctorAppointments().filter((a) => a.date === '2026-06-29');
  const hours = ['09:00', '10:00', '11:00', '12:00', '14:00', '15:00', '16:00'];
  return (
    <div>
      <PageHeader title="Calendar" description="Today's schedule — June 29, 2026" />
      <div className="space-y-2">
        {hours.map((hour) => {
          const apt = appointments.find((a) => a.time.startsWith(hour.slice(0, 2)));
          return (
            <div key={hour} className="flex gap-4 rounded-lg border border-border p-4">
              <span className="w-16 text-sm font-medium text-muted-foreground">{hour}</span>
              {apt ? (
                <div className="flex-1 rounded-md bg-primary/5 p-3">
                  <p className="font-medium">{apt.patientName}</p>
                  <p className="text-sm text-muted-foreground">{apt.type} · {apt.hospital}</p>
                </div>
              ) : (
                <div className="flex-1 rounded-md border border-dashed border-border p-3 text-sm text-muted-foreground">Available</div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function DoctorTasks() {
  const tasks = getDoctorTasks();
  const columns = [
    { key: 'title', header: 'Task', sortable: true },
    { key: 'category', header: 'Category', sortable: true },
    { key: 'priority', header: 'Priority', render: (r) => <Badge variant={r.priority === 'high' ? 'destructive' : 'outline'}>{r.priority}</Badge> },
    { key: 'dueDate', header: 'Due', sortable: true },
    { key: 'status', header: 'Status', render: (r) => <StatusBadge status={r.status === 'in-progress' ? 'checked-in' : r.status} /> },
  ];
  return (
    <div>
      <PageHeader title="Tasks" description="Clinical, documentation, and education tasks." />
      <DataTableWithToolbar columns={columns} data={tasks} searchKeys={['title', 'category']} filterKey="status" filterOptions={[{ value: 'pending', label: 'Pending' }, { value: 'in-progress', label: 'In Progress' }, { value: 'completed', label: 'Completed' }]} />
    </div>
  );
}

export function DoctorArticles() {
  const router = useRouter();
  const articles = getDoctorArticles();
  const columns = [
    { key: 'title', header: 'Title', sortable: true },
    { key: 'category', header: 'Category', sortable: true },
    { key: 'status', header: 'Status', render: (r) => <StatusBadge status={r.status === 'published' ? 'confirmed' : 'draft'} /> },
    { key: 'views', header: 'Views', sortable: true },
    { key: 'publishedAt', header: 'Published', sortable: true, accessor: (r) => r.publishedAt || '—' },
  ];
  return (
    <div>
      <PageHeader title="Medical Articles" description="Patient education and clinical content." actions={<Button>New Article</Button>} />
      <DataTableWithToolbar columns={columns} data={articles} searchKeys={['title', 'category']} onRowClick={(r) => router.push(`/doctor/articles/${r.id}`)} />
    </div>
  );
}

export function DoctorArticleDetail({ id }) {
  const article = getDoctorArticleById(id);
  if (!article) return <p className="text-muted-foreground">Article not found.</p>;
  return (
    <DetailPageLayout
      title={article.title}
      subtitle={article.category}
      status={<StatusBadge status={article.status === 'published' ? 'confirmed' : 'draft'} />}
      actions={<><Button>Edit</Button><Button variant="outline">Preview</Button></>}
      overview={
        <Card>
          <CardContent className="pt-6">
            <p>{article.excerpt}</p>
            <p className="mt-4 text-sm text-muted-foreground">{article.views} views · {article.publishedAt || 'Draft'}</p>
          </CardContent>
        </Card>
      }
    />
  );
}

export function DoctorAnalytics() {
  const analytics = getDoctorAnalytics();
  return (
    <div className="space-y-6">
      <PageHeader title="Analytics" description="Cross-hospital operational insights." />
      <StatsGrid stats={[
        { title: 'Appointments This Week', value: analytics.overview.appointmentsWeek, icon: Calendar },
        { title: 'No-Show Rate', value: `${analytics.overview.noShowRate}%`, icon: BarChart3 },
        { title: 'Active Patients', value: analytics.overview.activePatients, icon: CheckSquare },
      ]} columns={3} />
      <div className="grid gap-6 lg:grid-cols-2">
        <ChartCard title="Appointment Trend" description="Monthly volume">
          <SimpleBarChart data={analytics.appointmentTrend.map((d) => ({ label: d.month, value: d.value }))} />
        </ChartCard>
        <ChartCard title="Hospital Utilization" description="Capacity usage %">
          <SimpleBarChart data={analytics.hospitalUtilization.map((d) => ({ label: d.hospital, value: d.utilization, suffix: '%' }))} />
        </ChartCard>
      </div>
    </div>
  );
}

export function DoctorNotifications() {
  const notifications = getNotifications();
  return (
    <div>
      <PageHeader title="Notifications" description="Clinical, education, and system alerts." />
      <div className="space-y-2">
        {notifications.map((n) => (
          <div key={n.id} className={`rounded-lg border p-4 ${!n.read ? 'border-primary/30 bg-primary/5' : 'border-border'}`}>
            <div className="flex justify-between">
              <p className="font-medium">{n.title}</p>
              <span className="text-xs text-muted-foreground">{n.time}</span>
            </div>
            <p className="mt-1 text-sm text-muted-foreground">{n.message}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function DoctorSettings() {
  const [saved, setSaved] = useState(false);
  return (
    <div className="space-y-6">
      <PageHeader title="Settings" description="Portal preferences and notifications." />
      {saved && <PageSuccess message="Settings saved successfully." />}
      <Card>
        <CardContent className="space-y-6 pt-6">
          <Input label="Display Name" defaultValue="Dr. Mohsin Masud" />
          <Input label="Default Hospital" defaultValue="Hameed Latif Hospital" />
          <div className="flex items-center justify-between"><span className="text-sm">Email notifications</span><Switch defaultChecked /></div>
          <div className="flex items-center justify-between"><span className="text-sm">WhatsApp alerts</span><Switch defaultChecked /></div>
          <Button onClick={() => setSaved(true)}>Save Settings</Button>
        </CardContent>
      </Card>
    </div>
  );
}

export function DoctorProfile() {
  return (
    <div className="space-y-6">
      <PageHeader title="Profile" description="Your professional identity on HC-DE." />
      <Card>
        <CardContent className="flex flex-col gap-6 pt-6 sm:flex-row">
          <div className="flex h-24 w-24 items-center justify-center rounded-full bg-primary/10 text-2xl font-semibold text-primary">MM</div>
          <div className="space-y-1">
            <h2 className="text-xl font-semibold">Dr. Mohsin Masud</h2>
            <p className="text-muted-foreground">Physician · Internal Medicine · Medical Educator</p>
            <p className="text-sm">FCPS Internal Medicine (CPSP) · Associate Professor, Rashid Latif Medical College · PhysicianOne</p>
            <Button variant="outline" className="mt-4" asChild><Link href="/doctor/settings">Edit Profile</Link></Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
