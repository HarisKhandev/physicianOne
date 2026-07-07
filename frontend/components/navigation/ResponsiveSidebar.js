'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu } from 'lucide-react';
import { cn } from '@/lib/utils/cn';
import { Button } from '@/components/ui/Button';
import { Drawer } from '@/components/ui/Drawer';
import { CollapsibleSidebar } from './CollapsibleSidebar';
import { MEDIA_QUERIES, useMediaQuery } from '@/hooks/useMediaQuery';

export function ResponsiveSidebar({
  sections,
  brand,
  collapsed: controlledCollapsed,
  onCollapsedChange,
}) {
  const [internalCollapsed, setInternalCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const isMobile = useMediaQuery(MEDIA_QUERIES.tabletDown);
  const collapsed = controlledCollapsed ?? internalCollapsed;
  const setCollapsed = onCollapsedChange ?? setInternalCollapsed;
  const pathname = usePathname();

  if (isMobile) {
    return (
      <>
        <Button
          variant="outline"
          size="icon"
          className="fixed bottom-4 left-4 z-40 shadow-lg md:hidden"
          onClick={() => setMobileOpen(true)}
          aria-label="Open sidebar"
        >
          <Menu className="h-5 w-5" />
        </Button>
        <Drawer open={mobileOpen} onClose={() => setMobileOpen(false)} title={brand?.name || 'Navigation'} side="left">
          <nav aria-label="Sidebar navigation">
            {sections.map((section) => (
              <div key={section.title} className="mb-4">
                <p className="mb-2 px-3 text-xs font-semibold uppercase text-muted-foreground">
                  {section.title}
                </p>
                <ul className="space-y-1">
                  {section.items.map((item) => (
                    <li key={item.label}>
                      <Link
                        href={item.href}
                        className={cn(
                          'block rounded-lg px-3 py-2 text-sm',
                          pathname === item.href ? 'bg-muted font-medium' : 'hover:bg-muted/50',
                        )}
                        onClick={() => setMobileOpen(false)}
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </Drawer>
      </>
    );
  }

  return (
    <CollapsibleSidebar
      sections={sections}
      brand={brand}
      collapsed={collapsed}
      onCollapsedChange={setCollapsed}
      className="hidden md:flex"
    />
  );
}
