'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { PageHeader } from '@/components/shared';
import { DataTableWithToolbar, StatusBadge } from '@/components/shared/DataTableWithToolbar';
import { Button } from '@/components/ui/Button';
import { Skeleton } from '@/components/ui/Skeleton';
import { fetchDoctorAppointments } from '@/services/doctorService';

export function AppointmentsFilteredList({ title, description, statusFilter, excludeStatuses = [] }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDoctorAppointments().then((all) => {
      let filtered = all;
      if (statusFilter) {
        filtered = all.filter((a) => a.status === statusFilter);
      } else if (excludeStatuses.length) {
        filtered = all.filter((a) => !excludeStatuses.includes(a.status));
      }
      setItems(filtered);
      setLoading(false);
    });
  }, [statusFilter, excludeStatuses]);

  if (loading) return <Skeleton className="h-64 w-full" />;

  return (
    <div className="space-y-6">
      <PageHeader title={title} description={description} />
      <DataTableWithToolbar
        data={items}
        searchKeys={['patientName', 'hospital', 'type']}
        columns={[
          { key: 'patientName', header: 'Patient' },
          { key: 'date', header: 'Date' },
          { key: 'time', header: 'Time' },
          { key: 'hospital', header: 'Hospital' },
          { key: 'type', header: 'Type' },
          {
            key: 'status',
            header: 'Status',
            render: (row) => <StatusBadge status={row.status} />,
          },
          {
            key: 'actions',
            header: '',
            render: (row) => (
              <Button variant="ghost" size="sm" asChild>
                <Link href={`/doctor/appointments/${row.id}`}>View</Link>
              </Button>
            ),
          },
        ]}
        emptyTitle="No appointments"
        emptyDescription="No records match this filter."
      />
    </div>
  );
}
