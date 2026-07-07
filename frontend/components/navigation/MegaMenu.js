'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils/cn';
import { PUBLIC_NAV_PLACEHOLDER } from '@/constants/navigation';

export function MegaMenu({ items = PUBLIC_NAV_PLACEHOLDER }) {
  const [openIndex, setOpenIndex] = useState(null);
  const ref = useRef(null);

  useEffect(() => {
    const handler = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpenIndex(null);
      if (e.key === 'Escape') setOpenIndex(null);
    };
    document.addEventListener('mousedown', handler);
    document.addEventListener('keydown', handler);
    return () => {
      document.removeEventListener('mousedown', handler);
      document.removeEventListener('keydown', handler);
    };
  }, []);

  return (
    <div ref={ref} className="hidden items-center gap-1 lg:flex" role="menubar" aria-label="Mega menu">
      {items.map((item, index) => {
        const hasChildren = item.children?.length > 0;
        const isOpen = openIndex === index;

        if (!hasChildren) {
          return (
            <Link
              key={item.label}
              href={item.href}
              role="menuitem"
              className="rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-muted hover:text-foreground"
            >
              {item.label}
            </Link>
          );
        }

        return (
          <div key={item.label} className="relative">
            <button
              type="button"
              role="menuitem"
              aria-expanded={isOpen}
              aria-haspopup="true"
              className={cn(
                'inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium',
                isOpen ? 'bg-muted text-foreground' : 'text-muted-foreground hover:bg-muted',
              )}
              onClick={() => setOpenIndex(isOpen ? null : index)}
            >
              {item.label}
              <ChevronDown className={cn('h-4 w-4 transition-transform', isOpen && 'rotate-180')} />
            </button>
            {isOpen && (
              <div
                role="menu"
                className="absolute left-0 top-full z-50 mt-1 w-[32rem] rounded-xl border border-border bg-card p-4 shadow-lg"
              >
                <div className="grid grid-cols-2 gap-2">
                  {item.children.map((child) => (
                    <Link
                      key={child.label}
                      href={child.href}
                      role="menuitem"
                      className="rounded-lg p-3 hover:bg-muted"
                      onClick={() => setOpenIndex(null)}
                    >
                      <p className="text-sm font-medium">{child.label}</p>
                      {child.description && (
                        <p className="mt-0.5 text-xs text-muted-foreground">{child.description}</p>
                      )}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
