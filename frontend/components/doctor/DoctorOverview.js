'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  Calendar, Users, Clock, Plus, Megaphone, Upload, HelpCircle, CalendarPlus, PlayCircle,
} from 'lucide-react';
import { PageHeader, StatsGrid } from '@/components/shared';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Skeleton } from '@/components/ui/Skeleton';
import { StatusBadge } from '@/components/shared/DataTableWithToolbar';
import { fetchDoctorOverview } from '@/services/doctorService';
import { getSlotDashboardData } from '@/services/practiceService';
import { getDoctorAnalytics } from '@/lib/content/doctor';
import { cn } from '@/lib/utils/cn';

const QUICK_ACTIONS = [
  { href: '/doctor/appointments/create-slots', label: 'Create Slots', icon: Plus },
  { href: '/doctor/broadcast', label: 'Broadcast WhatsApp', icon: Megaphone },
  { href: '/doctor/academy/lectures/new', label: 'Upload Lecture', icon: Upload },
  { href: '/doctor/academy/mcqs/new', label: 'Create MCQ', icon: HelpCircle },
  { href: '/doctor/appointments/booked', label: "Today's Appointments", icon: Calendar },
  { href: '/doctor/appointments/booked?walkin=1', label: 'Book Appointment (walk-in)', icon: CalendarPlus },
];

const UPCOMING_LECTURES = [
  { id: 'lec-1', title: 'Diabetes Management — FCPS Prep', date: '2026-07-02', time: '18:00' },
  { id: 'lec-2', title: 'NAFLD in Primary Care', date: '2026-07-05', time: '17:30' },
  { id: 'lec-3', title: 'GERD Update 2026', date: '2026-07-08', time: '19:00' },
];

export function DoctorOverview() {
  const [data, setData] = useState(null);
  const [slotsToday, setSlotsToday] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      fetchDoctorOverview(),
      getSlotDashboardData(),
    ]).then(([overview, slots]) => {
      setData(overview);
      setSlotsToday(slots?.stats?.byStatus?.available || 0);
      setLoading(false);
    });
  }, []);

  if (loading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-10 w-64" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{[1, 2, 3, 4].map((i) => <Skeleton key={i} className="h-32" />)}</div>
      </div>
    );
  }

  const { stats, todayAppointments } = data;
  const patientsToday = todayAppointments.length;
  const analytics = getDoctorAnalytics();

  return (
    <div className="space-y-8">
      <PageHeader
        title="Good morning, Dr. Masud"
        description="Your practice at a glance — appointments, patients, slots, and teaching."
        actions={
          <Button asChild>
            <Link href="/doctor/appointments/create-slots"><Plus className="mr-2 h-4 w-4" />Create Slots</Link>
          </Button>
        }
      />

      <StatsGrid stats={[
        { title: "Today's Appointments", value: stats.appointmentsToday, icon: Calendar, accent: 'primary', description: `${patientsToday} on schedule now` },
        { title: 'Patients Today', value: patientsToday, icon: Users, accent: 'secondary' },
        { title: 'Available Slots', value: slotsToday, icon: Clock, accent: 'success', description: 'Open for booking' },
        { title: 'Students Active', value: analytics.overview.studentsEnrolled, icon: PlayCircle, accent: 'accent', description: 'Medical Academy' },
      ]} />

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-base">Upcoming Appointments</CardTitle>
            <Button variant="ghost" size="sm" asChild><Link href="/doctor/appointments/booked">View all</Link></Button>
          </CardHeader>
          <CardContent className="space-y-3">
            {todayAppointments.length === 0 ? (
              <p className="text-sm text-muted-foreground">No appointments scheduled for today.</p>
            ) : todayAppointments.map((apt) => (
              <Link
                key={apt.id}
                href={`/doctor/appointments/${apt.id}`}
                className="group flex items-center justify-between rounded-xl border border-border/60 p-4 transition-all hover:border-primary/30 hover:bg-muted/30"
              >
                <div>
                  <p className="font-medium">{apt.patientName}</p>
                  <p className="text-sm text-muted-foreground">{apt.time} · {apt.hospital}</p>
                </div>
                <StatusBadge status={apt.status} />
              </Link>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-base">Upcoming Lectures</CardTitle>
            <Button variant="ghost" size="sm" asChild><Link href="/doctor/academy/lectures">Academy</Link></Button>
          </CardHeader>
          <CardContent className="space-y-3">
            {UPCOMING_LECTURES.map((lec) => (
              <div key={lec.id} className="rounded-lg border border-border/60 p-3">
                <p className="font-medium text-sm">{lec.title}</p>
                <p className="text-xs text-muted-foreground">{lec.date} · {lec.time} PKT</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader><CardTitle className="text-base">Quick Actions</CardTitle></CardHeader>
        <CardContent className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {QUICK_ACTIONS.map((action) => (
            <Button key={action.href} variant="outline" className="h-auto justify-start p-0" asChild>
              <Link href={action.href} className="flex w-full items-center gap-3 rounded-lg border-0 px-4 py-3">
                <span className={cn('flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10')}>
                  <action.icon className="h-4 w-4 text-primary" />
                </span>
                {action.label}
              </Link>
            </Button>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
