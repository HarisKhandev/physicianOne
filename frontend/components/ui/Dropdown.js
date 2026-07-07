'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { cn } from '@/lib/utils/cn';
import { Z_INDEX } from '@/constants';

export function Dropdown({
  trigger,
  children,
  align = 'start',
  className,
  menuClassName,
  label = 'Menu',
}) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);
  const menuId = useId();

  useEffect(() => {
    if (!open) return undefined;

    function handleClickOutside(event) {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setOpen(false);
      }
    }

    function handleEscape(event) {
      if (event.key === 'Escape') setOpen(false);
    }

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [open]);

  return (
    <div ref={containerRef} className={cn('relative inline-block', className)}>
      <div
        role="button"
        tabIndex={0}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={menuId}
        aria-label={label}
        className="cursor-pointer"
        onClick={() => setOpen((v) => !v)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            setOpen((v) => !v);
          }
        }}
      >
        {trigger}
      </div>
      {open && (
        <div
          id={menuId}
          role="menu"
          className={cn(
            'absolute top-full mt-1 min-w-[10rem] rounded-lg border border-border bg-card p-1 shadow-lg',
            'animate-fade-in',
            align === 'end' ? 'right-0' : 'left-0',
            menuClassName,
          )}
          style={{ zIndex: Z_INDEX.dropdown }}
        >
          {typeof children === 'function' ? children({ close: () => setOpen(false) }) : children}
        </div>
      )}
    </div>
  );
}

export function DropdownItem({ className, children, onClick, ...props }) {
  return (
    <button
      type="button"
      role="menuitem"
      className={cn(
        'flex w-full cursor-pointer items-center rounded-md px-3 py-2 text-sm text-foreground',
        'transition-colors hover:bg-muted focus-visible:bg-muted focus-visible:outline-none',
        'disabled:cursor-not-allowed disabled:opacity-50',
        className,
      )}
      onClick={onClick}
      {...props}
    >
      {children}
    </button>
  );
}
