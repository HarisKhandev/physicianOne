'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Suspense } from 'react';
import { cn } from '@/lib/utils/cn';
import { Skeleton } from '@/components/ui/Skeleton';

const APPOINTMENTS_TABS = [
  { href: '/doctor/appointments/calendar', label: 'Calendar' },
  { href: '/doctor/appointments/create-slots', label: 'Create Slots' },
  { href: '/doctor/appointments/booked', label: 'Booked' },
  { href: '/doctor/appointments/completed', label: 'Completed' },
  { href: '/doctor/appointments/cancelled', label: 'Cancelled' },
  { href: '/doctor/appointments/waiting-list', label: 'Waiting List' },
];

function AppointmentsSubNav() {
  const pathname = usePathname();
  return (
    <nav className="mb-6 flex flex-wrap gap-1 border-b border-border/60 pb-3" aria-label="Appointments">
      {APPOINTMENTS_TABS.map((item) => {
        const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              'rounded-lg px-3 py-1.5 text-sm font-medium transition-colors',
              active ? 'bg-primary/10 text-primary' : 'text-muted-foreground hover:bg-muted/50 hover:text-foreground',
            )}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}

export default function AppointmentsLayout({ children }) {
  return (
    <div>
      <Suspense fallback={<Skeleton className="mb-6 h-10 w-full" />}>
        <AppointmentsSubNav />
      </Suspense>
      <Suspense fallback={<Skeleton className="h-64 w-full" />}>{children}</Suspense>
    </div>
  );
}
