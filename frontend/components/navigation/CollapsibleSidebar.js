'use client';

import { useMemo } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils/cn';
import { Button } from '@/components/ui/Button';
import { NavIcon } from '@/lib/icons';

function getActiveNavHref(pathname, sections) {
  let best = null;
  for (const section of sections) {
    for (const item of section.items) {
      const matches = pathname === item.href || pathname.startsWith(`${item.href}/`);
      if (matches && (!best || item.href.length > best.length)) {
        best = item.href;
      }
    }
  }
  return best;
}

export function CollapsibleSidebar({
  sections,
  brand,
  collapsed = false,
  onCollapsedChange,
  showCollapseToggle = true,
  className,
}) {
  const pathname = usePathname();
  const activeHref = useMemo(() => getActiveNavHref(pathname, sections), [pathname, sections]);

  return (
    <aside
      className={cn(
        'flex h-screen shrink-0 flex-col border-r border-sidebar-border bg-sidebar text-sidebar-foreground transition-[width] duration-normal',
        collapsed ? 'w-16' : 'w-64',
        className,
      )}
      aria-label="Sidebar navigation"
    >
      <div className="flex h-16 items-center border-b border-sidebar-border px-3">
        {!collapsed && brand && (
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold">{brand.name}</p>
            {brand.tagline && (
              <p className="truncate text-xs text-muted-foreground">{brand.tagline}</p>
            )}
          </div>
        )}
        {showCollapseToggle && (
          <Button
            variant="ghost"
            size="icon"
            className="shrink-0"
            onClick={() => onCollapsedChange?.(!collapsed)}
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
          </Button>
        )}
      </div>

      <nav className="flex-1 overflow-y-auto overscroll-contain p-2" data-lenis-prevent>
        {sections.map((section) => (
          <div key={section.title} className="mb-4">
            {!collapsed && (
              <p className="mb-2 px-3 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                {section.title}
              </p>
            )}
            <ul className="space-y-0.5">
              {section.items.map((item) => {
                const active = item.href === activeHref;
                return (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      title={collapsed ? item.label : undefined}
                      className={cn(
                        'group relative flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-all duration-fast',
                        active
                          ? 'bg-sidebar-active font-medium text-primary shadow-sm ring-1 ring-primary/10'
                          : 'text-muted-foreground hover:bg-sidebar-accent hover:text-foreground',
                        collapsed && 'justify-center px-2',
                      )}
                      aria-current={active ? 'page' : undefined}
                    >
                      {active && (
                        <span
                          className="absolute left-0 top-1/2 h-7 w-0.5 -translate-y-1/2 rounded-full bg-primary shadow-glow"
                          aria-hidden="true"
                        />
                      )}
                      {item.icon && (
                        <NavIcon
                          name={item.icon}
                          className={cn(
                            'h-4 w-4 shrink-0 transition-colors',
                            active ? 'text-primary' : 'group-hover:text-primary',
                          )}
                        />
                      )}
                      {!collapsed && <span className="truncate">{item.label}</span>}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>
    </aside>
  );
}
