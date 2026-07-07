'use client';

import { useRouter } from 'next/navigation';
import { PageHeader, DataTableWithToolbar, StatusBadge, DetailPageLayout } from '@/components/shared';
import { Card, CardContent } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { getDoctorPatients, getDoctorRecentPatients, getDoctorPatientById } from '@/lib/content/doctor';

const patients = getDoctorPatients();

const columns = [
  { key: 'name', header: 'Name', sortable: true },
  { key: 'age', header: 'Age', sortable: true },
  { key: 'condition', header: 'Condition', sortable: true },
  { key: 'hospital', header: 'Hospital', sortable: true },
  { key: 'lastVisit', header: 'Last Visit', sortable: true },
  { key: 'riskLevel', header: 'Risk', render: (r) => <Badge variant={r.riskLevel === 'high' ? 'destructive' : 'outline'}>{r.riskLevel}</Badge> },
];

export function DoctorPatients() {
  const router = useRouter();
  return (
    <div>
      <PageHeader title="Patients" description="Your active patient roster across all practice sites." />
      <DataTableWithToolbar columns={columns} data={patients} searchKeys={['name', 'condition', 'hospital']} onRowClick={(r) => router.push(`/doctor/patients/${r.id}`)} />
    </div>
  );
}

export function DoctorRecentPatients() {
  const recent = getDoctorRecentPatients();
  const router = useRouter();
  return (
    <div>
      <PageHeader title="Recent Patients" description="Patients seen in the last 30 days." />
      <DataTableWithToolbar columns={columns} data={recent} searchKeys={['name']} onRowClick={(r) => router.push(`/doctor/patients/${r.id}`)} />
    </div>
  );
}

export function DoctorPatientDetail({ id }) {
  const patient = getDoctorPatientById(id);
  if (!patient) return <p className="text-muted-foreground">Patient not found.</p>;

  return (
    <DetailPageLayout
      title={patient.name}
      subtitle={`${patient.age}y · ${patient.gender} · ${patient.bloodGroup}`}
      status={<StatusBadge status={patient.status} />}
      overview={
        <div className="grid gap-4 sm:grid-cols-2">
          <Card><CardContent className="space-y-2 pt-6">
            <p><span className="text-muted-foreground">Condition:</span> {patient.condition}</p>
            <p><span className="text-muted-foreground">Hospital:</span> {patient.hospital}</p>
            <p><span className="text-muted-foreground">Phone:</span> {patient.phone}</p>
            <p><span className="text-muted-foreground">Email:</span> {patient.email}</p>
          </CardContent></Card>
          <Card><CardContent className="space-y-2 pt-6">
            <p><span className="text-muted-foreground">Last Visit:</span> {patient.lastVisit}</p>
            <p><span className="text-muted-foreground">Risk Level:</span> {patient.riskLevel}</p>
          </CardContent></Card>
        </div>
      }
      timeline={[
        { id: '1', title: 'Initial consultation', time: '2026-04-10', status: 'complete' },
        { id: '2', title: 'Follow-up visit', time: patient.lastVisit, status: 'complete' },
        { id: '3', title: 'Next appointment', time: 'Scheduled', status: 'upcoming' },
      ]}
      documents={[
        { id: 'd1', title: 'ECG Report', date: '2026-06-20', size: '245 KB' },
        { id: 'd2', title: 'Echocardiography', date: '2026-04-10', size: '1.2 MB' },
      ]}
      activity={[{ id: 'a1', title: 'Prescription updated', time: 'Jun 20' }]}
    />
  );
}
