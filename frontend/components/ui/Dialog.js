'use client';

import { forwardRef } from 'react';
import * as DialogPrimitive from '@radix-ui/react-dialog';
import { X } from 'lucide-react';
import { cn } from '@/lib/utils/cn';
import { Z_INDEX } from '@/constants';
import { Button } from './Button';

export const Dialog = DialogPrimitive.Root;
export const DialogTrigger = DialogPrimitive.Trigger;
export const DialogClose = DialogPrimitive.Close;
export const DialogPortal = DialogPrimitive.Portal;

/** Keep dialog open when interacting with portaled selects, popovers, etc. */
export function preventDialogDismissOnNestedPortal(event) {
  const target = event.target;
  if (!(target instanceof Element)) return;
  if (
    target.closest('[data-radix-select-content]')
    || target.closest('[data-radix-popper-content-wrapper]')
    || target.closest('[role="listbox"]')
  ) {
    event.preventDefault();
  }
}

export const DialogOverlay = forwardRef(function DialogOverlay({ className, ...props }, ref) {
  return (
    <DialogPrimitive.Overlay
      ref={ref}
      className={cn(
        'fixed inset-0 bg-foreground/40 backdrop-blur-sm',
        'data-[state=open]:animate-fade-in data-[state=closed]:animate-fade-out',
        className,
      )}
      style={{ zIndex: Z_INDEX.modal }}
      {...props}
    />
  );
});

export const DialogContent = forwardRef(function DialogContent(
  { className, children, showClose = true, onPointerDownOutside, onInteractOutside, ...props },
  ref,
) {
  return (
    <DialogPortal>
      <DialogOverlay />
      <DialogPrimitive.Content
        ref={ref}
        className={cn(
          'fixed left-1/2 top-1/2 grid w-full max-w-lg -translate-x-1/2 -translate-y-1/2 gap-4',
          'rounded-xl border border-border-subtle bg-card p-6 shadow-luxury',
          'duration-200 data-[state=open]:animate-fade-in data-[state=closed]:animate-fade-out',
          className,
        )}
        style={{ zIndex: Z_INDEX.modal + 1 }}
        onPointerDownOutside={(event) => {
          preventDialogDismissOnNestedPortal(event);
          onPointerDownOutside?.(event);
        }}
        onInteractOutside={(event) => {
          preventDialogDismissOnNestedPortal(event);
          onInteractOutside?.(event);
        }}
        {...props}
      >
        {children}
        {showClose && (
          <DialogClose asChild>
            <Button
              variant="ghost"
              size="icon"
              className="absolute right-4 top-4"
              aria-label="Close dialog"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </Button>
          </DialogClose>
        )}
      </DialogPrimitive.Content>
    </DialogPortal>
  );
});

export function DialogHeader({ className, ...props }) {
  return (
    <div
      className={cn('flex flex-col gap-1.5 text-center sm:text-left', className)}
      {...props}
    />
  );
}

export const DialogTitle = forwardRef(function DialogTitle({ className, ...props }, ref) {
  return (
    <DialogPrimitive.Title
      ref={ref}
      className={cn('text-lg font-semibold leading-none tracking-tight', className)}
      {...props}
    />
  );
});

export const DialogDescription = forwardRef(function DialogDescription(
  { className, ...props },
  ref,
) {
  return (
    <DialogPrimitive.Description
      ref={ref}
      className={cn('text-sm text-muted-foreground', className)}
      {...props}
    />
  );
});

export function DialogFooter({ className, ...props }) {
  return (
    <div
      className={cn('flex flex-col-reverse gap-2 sm:flex-row sm:justify-end', className)}
      {...props}
    />
  );
}
