'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils/cn';
import { PUBLIC_NAV_PLACEHOLDER } from '@/constants/navigation';

export function TabletNavigation({ items = PUBLIC_NAV_PLACEHOLDER, className }) {
  const pathname = usePathname();

  return (
    <nav
      className={cn('hidden items-center gap-0.5 overflow-x-auto md:flex lg:hidden', className)}
      aria-label="Main navigation"
    >
      {items.slice(0, 5).map((item) => (
        <Link
          key={item.label}
          href={item.href}
          className={cn(
            'whitespace-nowrap rounded-lg px-2.5 py-2 text-sm font-medium',
            pathname === item.href ? 'bg-accent text-accent-foreground' : 'text-muted-foreground',
          )}
        >
          {item.label}
        </Link>
      ))}
    </nav>
  );
}
