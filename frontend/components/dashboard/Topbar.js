'use client';

import { BreadcrumbSystem } from '@/components/navigation/BreadcrumbSystem';
import { QuickSearch } from './QuickSearch';
import { Notifications } from './Notifications';
import { WorkspaceSwitcher } from './WorkspaceSwitcher';
import { ThemeSwitch } from './ThemeSwitch';
import { ProfileMenu } from './ProfileMenu';
import { cn } from '@/lib/utils/cn';

export function Topbar({
  breadcrumbs = [],
  showSearch = true,
  showNotifications = true,
  showWorkspace = true,
  showTheme = true,
  showProfile = true,
  className,
  children,
}) {
  return (
    <header
      className={cn(
        'sticky top-0 z-40 flex h-16 shrink-0 items-center gap-4 border-b border-border-subtle bg-card/75 px-4 shadow-sm backdrop-blur-xl sm:px-6',
        className,
      )}
    >
      <div className="min-w-0 flex-1">
        {breadcrumbs.length > 0 && <BreadcrumbSystem items={breadcrumbs} />}
        {children}
      </div>
      <div className="flex items-center gap-1 sm:gap-2">
        {showSearch && <QuickSearch />}
        {showWorkspace && <WorkspaceSwitcher />}
        {showNotifications && <Notifications />}
        {showTheme && <ThemeSwitch />}
        {showProfile && <ProfileMenu />}
      </div>
    </header>
  );
}
