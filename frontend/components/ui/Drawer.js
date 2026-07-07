'use client';

import { useEffect, useId, useRef } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from '@/lib/animations/motion';
import { cn } from '@/lib/utils/cn';
import { Z_INDEX } from '@/constants';
import { Button } from './Button';

export function Drawer({
  open,
  onClose,
  title,
  children,
  side = 'right',
  className,
}) {
  const titleId = useId();
  const closeRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    function handleKeyDown(event) {
      if (event.key === 'Escape') onClose?.();
    }

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onClose]);

  const sideClasses = {
    right: 'right-0 top-0 h-full w-full max-w-md border-l',
    left: 'left-0 top-0 h-full w-full max-w-md border-r',
    bottom: 'bottom-0 left-0 w-full max-h-[85vh] border-t rounded-t-xl',
  };

  const motionProps = {
    right: { initial: { x: '100%' }, animate: { x: 0 }, exit: { x: '100%' } },
    left: { initial: { x: '-100%' }, animate: { x: 0 }, exit: { x: '-100%' } },
    bottom: { initial: { y: '100%' }, animate: { y: 0 }, exit: { y: '100%' } },
  };

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0" style={{ zIndex: Z_INDEX.modal }}>
          <motion.div
            role="presentation"
            className="absolute inset-0 bg-foreground/40 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-labelledby={title ? titleId : undefined}
            {...motionProps[side]}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className={cn(
              'absolute flex flex-col border-border bg-card shadow-xl',
              sideClasses[side],
              className,
            )}
          >
            {title && (
              <div className="flex items-center justify-between border-b border-border px-6 py-4">
                <h2 id={titleId} className="text-lg font-semibold">
                  {title}
                </h2>
                <Button
                  ref={closeRef}
                  variant="ghost"
                  size="icon"
                  onClick={onClose}
                  aria-label="Close drawer"
                >
                  <span aria-hidden="true">×</span>
                </Button>
              </div>
            )}
            <div className="flex-1 overflow-y-auto p-6">{children}</div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
