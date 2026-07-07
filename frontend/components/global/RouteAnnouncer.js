'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

export function RouteAnnouncer() {
  const pathname = usePathname();

  useEffect(() => {
    const el = document.getElementById('route-announcer');
    if (el) el.textContent = `Navigated to ${pathname}`;
  }, [pathname]);

  return (
    <div id="route-announcer" className="sr-only" role="status" aria-live="polite" aria-atomic="true" />
  );
}
