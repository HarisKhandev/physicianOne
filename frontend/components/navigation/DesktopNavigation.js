'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils/cn';
import { PUBLIC_NAV_PLACEHOLDER } from '@/constants/navigation';

export function DesktopNavigation({ items = PUBLIC_NAV_PLACEHOLDER, className }) {
  const pathname = usePathname();

  return (
    <nav className={cn('hidden items-center gap-1 lg:flex', className)} aria-label="Main navigation">
      {items.map((item) => (
        <Link
          key={item.label}
          href={item.href}
          className={cn(
            'rounded-lg px-3 py-2 text-sm font-medium transition-colors',
            pathname === item.href
              ? 'bg-accent text-accent-foreground'
              : 'text-muted-foreground hover:bg-muted hover:text-foreground',
          )}
        >
          {item.label}
        </Link>
      ))}
    </nav>
  );
}
