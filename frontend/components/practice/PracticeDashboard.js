'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  Calendar, Building2, Clock, Users, Ban, AlertTriangle, ListOrdered,
  Plus, CalendarDays, Plane,
} from 'lucide-react';
import { PageHeader, StatsGrid, ActivityTimeline } from '@/components/shared';
import { ChartCard, SimpleBarChart } from '@/components/shared/ChartCard';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Skeleton } from '@/components/ui/Skeleton';
import { StatusBadge } from '@/components/shared/DataTableWithToolbar';
import { getPracticeDashboardStats } from '@/services/practiceService';
import { formatPKR } from '@/lib/practice/calendarUtils';
import { PracticeMiniWeek } from './PracticeMiniWeek';

export function PracticeDashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getPracticeDashboardStats().then((d) => { setData(d); setLoading(false); });
  }, []);

  if (loading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-10 w-72" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{[1, 2, 3, 4].map((i) => <Skeleton key={i} className="h-28" />)}</div>
      </div>
    );
  }

  const { stats, upcomingClinics, recentAppointments, upcomingLeaves, upcomingHolidays } = data;

  return (
    <div className="space-y-8">
      <PageHeader
        title="Practice Management"
        description="Dr. Mohsin Masud — multi-hospital scheduling, capacity & PhysicianOne operations."
        actions={
          <>
            <Button asChild variant="outline"><Link href="/doctor/practice/calendar"><CalendarDays className="mr-2 h-4 w-4" />Calendar</Link></Button>
            <Button asChild><Link href="/doctor/practice/blocked-time"><Ban className="mr-2 h-4 w-4" />Block Time</Link></Button>
          </>
        }
      />

      <StatsGrid stats={[
        { title: "Today's Appointments", value: stats.todayAppointments, icon: Calendar, accent: 'primary', description: `${stats.bookedSlots} booked` },
        { title: 'Available Slots', value: stats.availableSlots, icon: Clock, accent: 'success', description: `${stats.capacityUsedPercent}% capacity` },
        { title: 'Waiting List', value: stats.waitingListCount, icon: ListOrdered, accent: 'accent', description: 'Patients queued' },
        { title: "Today's Revenue", value: formatPKR(stats.revenueTodayPKR), icon: Building2, accent: 'secondary', description: 'PKR collected' },
      ]} />

      <div className="grid gap-6 lg:grid-cols-3">
        <Card variant="glass" className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-base">Today&apos;s Schedule</CardTitle>
            <Button asChild variant="ghost" size="sm"><Link href="/doctor/practice/calendar">View all</Link></Button>
          </CardHeader>
          <CardContent className="space-y-3">
            {recentAppointments.slice(0, 5).map((apt) => (
              <div key={apt.id} className="flex items-center justify-between rounded-xl border border-border/60 p-3 transition-colors hover:bg-muted/30">
                <div>
                  <p className="font-medium">{apt.patientName}</p>
                  <p className="text-sm text-muted-foreground">{apt.start} · {apt.hospitalName} · {apt.consultationType}</p>
                </div>
                <StatusBadge status={apt.status} />
              </div>
            ))}
          </CardContent>
        </Card>

        <PracticeMiniWeek />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <ChartCard title="Hospital Distribution" description="Appointments by affiliated hospital">
          <SimpleBarChart data={upcomingClinics.map((c) => ({ label: c.hospitalName?.split(' ')[0] || c.name, value: Math.round(c.feePKR / 100), suffix: ' apt' }))} />
        </ChartCard>
        <Card variant="glass">
          <CardHeader><CardTitle className="text-base">Quick Actions</CardTitle></CardHeader>
          <CardContent className="grid gap-2 sm:grid-cols-2">
            {[
              { href: '/doctor/practice/hospitals/new', label: 'Add Hospital', icon: Building2 },
              { href: '/doctor/practice/clinics/new', label: 'Add Clinic', icon: Plus },
              { href: '/doctor/practice/blocked-time/new', label: 'Block Time', icon: Ban },
              { href: '/doctor/practice/leaves/new', label: 'Add Leave', icon: Plane },
              { href: '/doctor/practice/waiting-list', label: 'Waiting List', icon: Users },
              { href: '/doctor/practice/slots', label: 'Slot Management', icon: Clock },
              { href: '/doctor/practice/appointment-engine', label: 'Slot Engine', icon: AlertTriangle },
            ].map((action) => (
              <Button key={action.href} asChild variant="outline" className="justify-start">
                <Link href={action.href}><action.icon className="mr-2 h-4 w-4" />{action.label}</Link>
              </Button>
            ))}
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader><CardTitle className="text-base">Upcoming Clinics</CardTitle></CardHeader>
          <CardContent className="space-y-3">
            {upcomingClinics.map((c) => (
              <div key={c.id} className="flex justify-between rounded-lg border p-3">
                <div>
                  <p className="font-medium">{c.name}</p>
                  <p className="text-sm text-muted-foreground">{c.hospitalName} · {c.department}</p>
                </div>
                <Badge variant="outline">{formatPKR(c.feePKR)}</Badge>
              </div>
            ))}
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle className="text-base">Leaves & Holidays</CardTitle></CardHeader>
          <CardContent className="space-y-3">
            {upcomingLeaves.map((l) => (
              <div key={l.id} className="flex items-center gap-3 rounded-lg border p-3">
                <Plane className="h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="font-medium">{l.title}</p>
                  <p className="text-sm text-muted-foreground">{l.startDate} — {l.endDate}</p>
                </div>
              </div>
            ))}
            {upcomingHolidays.map((h) => (
              <div key={h.id} className="flex items-center gap-3 rounded-lg border p-3">
                <Calendar className="h-4 w-4 text-warning" />
                <div>
                  <p className="font-medium">{h.name}</p>
                  <p className="text-sm text-muted-foreground">{h.date}{h.endDate ? ` — ${h.endDate}` : ''}</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <ActivityTimeline
        items={recentAppointments.map((a) => ({
          id: a.id,
          title: `${a.patientName} — ${a.consultationType}`,
          time: `${a.date} ${a.start}`,
          description: a.hospitalName,
          status: a.status === 'completed' ? 'complete' : 'current',
        }))}
      />
    </div>
  );
}
