'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils/cn';
import { APP_SHORT_NAME } from '@/constants';

/**
 * Navigation shell — structure only, no feature routes.
 * Items are placeholders for Phase 1+ portal routing.
 */
const NAV_ITEMS = [
  { label: 'Overview', href: '#', disabled: true },
  { label: 'Appointments', href: '#', disabled: true },
  { label: 'Hospitals', href: '#', disabled: true },
  { label: 'Settings', href: '#', disabled: true },
];

export function Navigation({ className, orientation = 'horizontal', onNavigate }) {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Main navigation"
      className={cn(
        orientation === 'vertical' ? 'flex flex-col gap-1' : 'flex items-center gap-1',
        className,
      )}
    >
      {NAV_ITEMS.map((item) => {
        const isActive = pathname === item.href;

        if (item.disabled) {
          return (
            <span
              key={item.label}
              className={cn(
                'rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground/60 cursor-not-allowed',
                orientation === 'vertical' && 'w-full',
              )}
              aria-disabled="true"
            >
              {item.label}
            </span>
          );
        }

        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            className={cn(
              'rounded-lg px-3 py-2 text-sm font-medium transition-colors',
              'hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
              isActive ? 'bg-muted text-foreground' : 'text-muted-foreground',
              orientation === 'vertical' && 'w-full',
            )}
            aria-current={isActive ? 'page' : undefined}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}

export function NavigationBrand({ className }) {
  return (
    <Link
      href="/"
      className={cn(
        'flex items-center gap-2 font-semibold tracking-tight text-foreground',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-md',
        className,
      )}
    >
      <span
        className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground text-xs font-bold"
        aria-hidden="true"
      >
        HC
      </span>
      <span>{APP_SHORT_NAME}</span>
    </Link>
  );
}
