'use client';

import {
  Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle,
} from '@/components/ui/Dialog';
import { Button } from '@/components/ui/Button';

function ConfirmDialog({ open, onOpenChange, title, description, confirmLabel, variant, onConfirm, loading }) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)} disabled={loading}>Cancel</Button>
          <Button variant={variant || 'default'} onClick={onConfirm} disabled={loading}>{confirmLabel}</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export function DeleteConfirmDialog(props) {
  return (
    <ConfirmDialog
      title="Delete record?"
      description="This will soft-delete the record. You can restore it from the archived/deleted view."
      confirmLabel="Delete"
      variant="destructive"
      {...props}
    />
  );
}

export function ArchiveConfirmDialog(props) {
  return (
    <ConfirmDialog
      title="Archive record?"
      description="Archived records are hidden from the main list but can be restored."
      confirmLabel="Archive"
      {...props}
    />
  );
}

export function RestoreConfirmDialog(props) {
  return (
    <ConfirmDialog
      title="Restore record?"
      description="This record will be restored to the active list."
      confirmLabel="Restore"
      {...props}
    />
  );
}

export function CancelConfirmDialog({ open, onOpenChange, onConfirm }) {
  return (
    <ConfirmDialog
      open={open}
      onOpenChange={onOpenChange}
      title="Discard unsaved changes?"
      description="You have unsaved changes. Are you sure you want to leave?"
      confirmLabel="Discard"
      variant="destructive"
      onConfirm={onConfirm}
    />
  );
}
