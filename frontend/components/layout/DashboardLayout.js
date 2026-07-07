'use client';

import { useState } from 'react';
import { SkipLink } from './SkipLink';
import { ResponsiveSidebar } from '@/components/navigation/ResponsiveSidebar';
import { Topbar } from '@/components/dashboard/Topbar';
import { CommandPalette } from '@/components/dashboard/CommandPalette';
import { PORTAL_BRAND, DASHBOARD_NAV } from '@/constants/navigation';
import { cn } from '@/lib/utils/cn';

export function DashboardLayout({
  children,
  navSections = DASHBOARD_NAV.sections,
  breadcrumbs = [],
  brand = PORTAL_BRAND,
  className,
}) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className={cn('flex h-screen overflow-hidden bg-background', className)}>
      <SkipLink />
      <CommandPalette />
      <ResponsiveSidebar
        sections={navSections}
        brand={brand}
        collapsed={collapsed}
        onCollapsedChange={setCollapsed}
      />
      <div className="flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden">
        <Topbar breadcrumbs={breadcrumbs} />
        <main
          id="main-content"
          data-lenis-prevent
          className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-4 md:p-6"
          tabIndex={-1}
        >
          {children}
        </main>
      </div>
    </div>
  );
}
