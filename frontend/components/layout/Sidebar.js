'use client';

import { cn } from '@/lib/utils/cn';
import { Navigation, NavigationBrand } from './Navigation';
import { Z_INDEX } from '@/constants';

export function Sidebar({ className, collapsed = false, children }) {
  return (
    <aside
      aria-label="Sidebar"
      className={cn(
        'flex h-full flex-col border-r border-border bg-card transition-all duration-normal',
        collapsed ? 'w-16' : 'w-64',
        className,
      )}
      style={{ zIndex: Z_INDEX.sticky }}
    >
      <div className={cn('flex h-16 items-center border-b border-border', collapsed ? 'justify-center px-2' : 'px-4')}>
        {!collapsed && <NavigationBrand />}
        {collapsed && (
          <span
            className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground text-xs font-bold"
            aria-label="HC-DE"
          >
            HC
          </span>
        )}
      </div>
      <div className={cn('flex-1 overflow-y-auto py-4', collapsed ? 'px-2' : 'px-3')}>
        {children || <Navigation orientation="vertical" />}
      </div>
    </aside>
  );
}
