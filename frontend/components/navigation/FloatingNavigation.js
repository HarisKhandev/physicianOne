'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils/cn';
import { Home, Calendar, User, MessageSquare } from 'lucide-react';
import { PATIENT_FLOATING_NAV } from '@/constants/navigation';

const ICON_MAP = { home: Home, calendar: Calendar, user: User, 'message-square': MessageSquare };

const DEFAULT_ITEMS = PATIENT_FLOATING_NAV.map((item) => ({
  ...item,
  icon: ICON_MAP[item.icon] || Home,
}));

export function FloatingNavigation({ items = DEFAULT_ITEMS, className }) {
  const pathname = usePathname();

  return (
    <nav
      className={cn(
        'fixed bottom-0 left-0 right-0 z-40 border-t border-border/60 bg-card/90 shadow-[0_-4px_24px_-4px_rgba(0,0,0,0.08)] backdrop-blur-xl md:hidden',
        className,
      )}
      aria-label="Bottom navigation"
    >
      <ul className="flex items-center justify-around px-2 py-2">
        {items.map((item) => {
          const Icon = item.icon;
          const active = pathname === item.href;
          return (
            <li key={item.label}>
              <Link
                href={item.href}
                className={cn(
                  'flex flex-col items-center gap-0.5 rounded-xl px-4 py-2 text-xs transition-colors',
                  active ? 'text-primary' : 'text-muted-foreground hover:text-foreground',
                )}
                aria-current={active ? 'page' : undefined}
              >
                <span
                  className={cn(
                    'flex h-8 w-8 items-center justify-center rounded-xl transition-all',
                    active && 'bg-primary/10 shadow-sm',
                  )}
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="font-medium">{item.label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
