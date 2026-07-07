'use client';

import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { PageHeader, DataTableWithToolbar, StatusBadge } from '@/components/shared';
import { Button } from '@/components/ui/Button';
import { getDoctorAppointments } from '@/lib/content/doctor';

const appointments = getDoctorAppointments();

const columns = [
  { key: 'time', header: 'Time', sortable: true, accessor: (r) => `${r.date} ${r.time}` },
  { key: 'patientName', header: 'Patient', sortable: true },
  { key: 'type', header: 'Type', sortable: true },
  { key: 'hospital', header: 'Hospital', sortable: true },
  { key: 'status', header: 'Status', render: (r) => <StatusBadge status={r.status} /> },
];

export function DoctorAppointments() {
  const router = useRouter();
  return (
    <div>
      <PageHeader title="Appointments" description="Today's and upcoming appointments across all hospitals." actions={
        <>
          <Button asChild variant="outline"><Link href="/doctor/calendar">Legacy Calendar</Link></Button>
          <Button asChild><Link href="/doctor/practice/calendar">Practice Calendar</Link></Button>
        </>
      } />
      <DataTableWithToolbar
        columns={columns}
        data={appointments}
        searchKeys={['patientName', 'hospital', 'type']}
        searchPlaceholder="Search appointments..."
        filterKey="status"
        filterOptions={[
          { value: 'confirmed', label: 'Confirmed' },
          { value: 'checked-in', label: 'Checked In' },
          { value: 'pending', label: 'Pending' },
          { value: 'completed', label: 'Completed' },
          { value: 'no-show', label: 'No Show' },
        ]}
        onRowClick={(row) => router.push(`/doctor/appointments/${row.id}`)}
        emptyTitle="No appointments found"
      />
    </div>
  );
}
