'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils/cn';
import { APP_SHORT_NAME } from '@/constants';
import { DesktopNavigation } from './DesktopNavigation';
import { TabletNavigation } from './TabletNavigation';
import { MobileNavigation } from './MobileNavigation';
import { MegaMenu } from './MegaMenu';
import { ThemeSwitch } from '@/components/dashboard/ThemeSwitch';

export function StickyHeader({ useMegaMenu = false }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 8);
    handler();
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  return (
    <header
      className={cn(
        'sticky top-0 z-50 w-full border-b transition-shadow',
        scrolled
          ? 'border-border bg-background/95 shadow-sm backdrop-blur'
          : 'border-transparent bg-background',
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="shrink-0 text-lg font-semibold">
          {APP_SHORT_NAME}
        </Link>
        {useMegaMenu ? <MegaMenu /> : <DesktopNavigation />}
        <TabletNavigation />
        <div className="flex items-center gap-2">
          <ThemeSwitch />
          <Link
            href="/login"
            className="hidden h-9 items-center rounded-lg border border-border px-3 text-sm font-medium hover:bg-muted sm:inline-flex"
          >
            Sign in
          </Link>
          <MobileNavigation />
        </div>
      </div>
    </header>
  );
}
