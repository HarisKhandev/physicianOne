'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Calendar, Plus, Cpu, Clock, Building2 } from 'lucide-react';
import { PageHeader, StatsGrid } from '@/components/shared';
import { Timeline } from '@/components/ui/Timeline';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Skeleton } from '@/components/ui/Skeleton';
import { SlotCalendar } from './SlotCalendar';
import { getSlotDashboardData } from '@/services/practiceService';
import { formatPKTDate } from '@/lib/practice/calendarUtils';

export function SlotDashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getSlotDashboardData().then((d) => { setData(d); setLoading(false); });
  }, []);

  if (loading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-10 w-72" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{[1, 2, 3, 4].map((i) => <Skeleton key={i} className="h-28" />)}</div>
      </div>
    );
  }

  const { stats, byHospital, activity, today } = data;

  return (
    <div className="space-y-8">
      <PageHeader
        title="Slot Management"
        description="Hybrid manual + auto slots — Hameed Latif, Mid City, Niazi Medical Center."
        actions={
          <>
            <Button asChild variant="outline"><Link href="/doctor/practice/slots/manual"><Plus className="mr-2 h-4 w-4" />Manual Create</Link></Button>
            <Button asChild variant="outline"><Link href="/doctor/practice/slots/generator"><Cpu className="mr-2 h-4 w-4" />Auto Generate</Link></Button>
            <Button asChild><Link href="/doctor/practice/calendar"><Calendar className="mr-2 h-4 w-4" />Calendar</Link></Button>
          </>
        }
      />

      <StatsGrid stats={[
        { title: 'Available Today', value: stats.byStatus?.available || 0, icon: Clock, accent: 'success' },
        { title: 'Booked / Full', value: (stats.byStatus?.booked || 0) + (stats.byStatus?.full || 0), icon: Calendar, accent: 'primary' },
        { title: 'Blocked', value: stats.byStatus?.blocked || 0, icon: Building2, accent: 'secondary' },
        { title: 'Total Slots', value: stats.total || 0, icon: Cpu, accent: 'accent', description: formatPKTDate(today, { month: true }) },
      ]} />

      <div className="grid gap-6 lg:grid-cols-3">
        <Card variant="glass" className="lg:col-span-2">
          <CardHeader><CardTitle className="text-base">Per-Hospital Breakdown</CardTitle></CardHeader>
          <CardContent className="space-y-3">
            {byHospital.map((h) => (
              <div key={h.id} className="flex items-center justify-between rounded-xl border border-border/60 p-4">
                <div>
                  <p className="font-medium">{h.name}</p>
                  <p className="text-sm text-muted-foreground">{h.available} available · {h.booked} booked · {h.blocked} blocked</p>
                </div>
                <Button asChild variant="ghost" size="sm">
                  <Link href={`/doctor/practice/slots/hospital?hospitalId=${h.id}`}>View</Link>
                </Button>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card variant="glass">
          <CardHeader><CardTitle className="text-base">Recent Activity</CardTitle></CardHeader>
          <CardContent>
            <Timeline items={activity} />
          </CardContent>
        </Card>
      </div>

      <Card variant="glass">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-base">Mini Calendar Preview</CardTitle>
          <Button asChild variant="ghost" size="sm"><Link href="/doctor/practice/slots/daily">Daily view</Link></Button>
        </CardHeader>
        <CardContent>
          <SlotCalendar compact />
        </CardContent>
      </Card>
    </div>
  );
}
