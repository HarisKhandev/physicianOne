'use client';

import { cn } from '@/lib/utils/cn';
import { Sidebar } from './Sidebar';
import { Topbar } from './Topbar';
import { Container } from './Container';

/**
 * App shell — layout structure only.
 * Used when authenticated portal layouts are built in later phases.
 */
export function AppShell({
  children,
  className,
  showSidebar = true,
  sidebarCollapsed = false,
}) {
  return (
    <div className={cn('flex min-h-screen bg-background', className)}>
      {showSidebar && <Sidebar collapsed={sidebarCollapsed} />}
      <div className="flex min-h-screen flex-1 flex-col">
        <Topbar />
        <main id="main-content" className="flex-1" tabIndex={-1}>
          <Container className="py-6">{children}</Container>
        </main>
      </div>
    </div>
  );
}
