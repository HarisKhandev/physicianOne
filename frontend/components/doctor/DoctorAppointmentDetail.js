'use client';

import Link from 'next/link';
import { PageHeader, DetailPageLayout, StatusBadge } from '@/components/shared';
import { Card, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { getDoctorAppointmentById } from '@/lib/content/doctor';

export function DoctorAppointmentDetail({ id }) {
  const apt = getDoctorAppointmentById(id);
  if (!apt) return <p className="text-muted-foreground">Appointment not found.</p>;

  return (
    <DetailPageLayout
      title={`${apt.patientName} — ${apt.type}`}
      subtitle={`${apt.date} at ${apt.time} · ${apt.hospital}`}
      status={<StatusBadge status={apt.status} />}
      actions={<><Button>Mark Complete</Button><Button variant="outline">Reschedule</Button></>}
      overview={
        <div className="grid gap-4 sm:grid-cols-2">
          <Card><CardContent className="pt-6 space-y-2">
            <p><span className="text-muted-foreground">Reason:</span> {apt.reason}</p>
            <p><span className="text-muted-foreground">Duration:</span> {apt.duration} min</p>
            <p><span className="text-muted-foreground">Notes:</span> {apt.notes || '—'}</p>
          </CardContent></Card>
          <Card><CardContent className="pt-6 space-y-2">
            <p><span className="text-muted-foreground">Patient Age:</span> {apt.patientAge}</p>
            <p><span className="text-muted-foreground">Hospital:</span> {apt.hospital}</p>
            <Button variant="link" className="h-auto p-0" asChild><Link href={`/doctor/patients/${apt.patientId}`}>View Patient Profile</Link></Button>
          </CardContent></Card>
        </div>
      }
      timeline={[
        { id: '1', title: 'Appointment booked', time: apt.date, status: 'complete' },
        { id: '2', title: 'Confirmation sent', time: apt.date, status: 'complete' },
        { id: '3', title: 'Consultation', time: apt.time, status: apt.status === 'completed' ? 'complete' : 'current' },
      ]}
      activity={[{ id: 'a1', title: 'Reminder sent via WhatsApp', time: 'Yesterday' }]}
    />
  );
}
