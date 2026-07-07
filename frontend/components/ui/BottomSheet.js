'use client';

import { forwardRef } from 'react';
import * as DialogPrimitive from '@radix-ui/react-dialog';
import { cn } from '@/lib/utils/cn';
import { Button } from './Button';

export const BottomSheet = DialogPrimitive.Root;
export const BottomSheetTrigger = DialogPrimitive.Trigger;
export const BottomSheetClose = DialogPrimitive.Close;

export const BottomSheetContent = forwardRef(function BottomSheetContent(
  { className, children, showClose = true, title, ...props },
  ref,
) {
  return (
    <DialogPrimitive.Portal>
      <DialogPrimitive.Overlay
        className={cn(
          'fixed inset-0 z-[100] bg-foreground/40 backdrop-blur-sm',
          'transition-opacity duration-300 data-[state=closed]:opacity-0 data-[state=open]:opacity-100',
        )}
      />
      <DialogPrimitive.Content
        ref={ref}
        className={cn(
          'fixed inset-x-0 bottom-0 z-[100] max-h-[85vh] overflow-hidden rounded-t-xl border border-border bg-card shadow-xl',
          'transition-transform duration-300 data-[state=closed]:translate-y-full data-[state=open]:translate-y-0',
          className,
        )}
        {...props}
      >
        <div className="mx-auto mt-3 h-1 w-10 shrink-0 rounded-full bg-muted" aria-hidden="true" />
        {(title || showClose) && (
          <div className="flex items-center justify-between border-b border-border px-6 py-4">
            {title ? (
              <DialogPrimitive.Title className="text-lg font-semibold tracking-tight">
                {title}
              </DialogPrimitive.Title>
            ) : (
              <span />
            )}
            {showClose && (
              <BottomSheetClose asChild>
                <Button variant="ghost" size="icon" aria-label="Close sheet">
                  <span aria-hidden="true">×</span>
                </Button>
              </BottomSheetClose>
            )}
          </div>
        )}
        <div className="overflow-y-auto px-6 py-4">{children}</div>
      </DialogPrimitive.Content>
    </DialogPrimitive.Portal>
  );
});

export const BottomSheetTitle = forwardRef(function BottomSheetTitle({ className, ...props }, ref) {
  return (
    <DialogPrimitive.Title
      ref={ref}
      className={cn('text-lg font-semibold tracking-tight', className)}
      {...props}
    />
  );
});
