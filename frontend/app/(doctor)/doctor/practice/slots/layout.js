'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Suspense } from 'react';
import { cn } from '@/lib/utils/cn';
import { Skeleton } from '@/components/ui/Skeleton';

const SUB_NAV = [
  { href: '/doctor/practice/slots', label: 'Dashboard', exact: true },
  { href: '/doctor/practice/slots/hospital', label: 'Hospital' },
  { href: '/doctor/practice/slots/clinic', label: 'Clinic' },
  { href: '/doctor/practice/slots/daily', label: 'Daily' },
  { href: '/doctor/practice/slots/weekly', label: 'Weekly' },
  { href: '/doctor/practice/slots/manual', label: 'Manual' },
  { href: '/doctor/practice/slots/generator', label: 'Generator' },
  { href: '/doctor/practice/slots/exceptions', label: 'Exceptions' },
  { href: '/doctor/practice/slots/booked', label: 'Booked' },
  { href: '/doctor/practice/slots/cancelled', label: 'Cancelled' },
  { href: '/doctor/practice/slots/waiting-list', label: 'Waiting' },
];

function SlotsSubNav() {
  const pathname = usePathname();
  return (
    <nav className="flex flex-wrap gap-1 border-b border-border/60 pb-3 mb-6">
      {SUB_NAV.map((item) => {
        const active = item.exact ? pathname === item.href : pathname.startsWith(item.href);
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

export default function SlotsLayout({ children }) {
  return (
    <div>
      <Suspense fallback={<Skeleton className="h-10 w-full mb-6" />}>
        <SlotsSubNav />
      </Suspense>
      <Suspense fallback={<Skeleton className="h-64 w-full" />}>{children}</Suspense>
    </div>
  );
}
