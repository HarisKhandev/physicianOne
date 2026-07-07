'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  MoreHorizontal, Pencil, Copy, Trash2, Archive, RotateCcw,
  Ban, CheckCircle, XCircle, Move, Merge, Split, Plus,
} from 'lucide-react';
import {
  Dropdown, DropdownItem,
} from '@/components/ui/Dropdown';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/Dialog';
import {
  DeleteConfirmDialog, ArchiveConfirmDialog, RestoreConfirmDialog,
} from '@/components/crud/ConfirmDialogs';
import {
  blockSlot, unblockSlot, disableSlot, enableSlot, moveSlot, splitSlot, mergeSlots,
} from '@/lib/practice/slotEngine';
import { entitySoftDelete, entityRestore, entityArchive, entityDuplicate } from '@/services/entityCrudService';

export function SlotActions({ slot, onRefresh, compact = false, mergeSelection = [], onMerge }) {
  const router = useRouter();
  const [confirm, setConfirm] = useState(null);
  const [moveOpen, setMoveOpen] = useState(false);
  const [splitOpen, setSplitOpen] = useState(false);
  const [moveData, setMoveData] = useState({ date: slot?.date, startTime: slot?.startTime, endTime: slot?.endTime });
  const [splitTime, setSplitTime] = useState('12:00');
  const [loading, setLoading] = useState(false);

  if (!slot?.id) return null;

  const run = async (fn) => {
    setLoading(true);
    try {
      await fn();
      onRefresh?.();
    } finally {
      setLoading(false);
      setConfirm(null);
      setMoveOpen(false);
      setSplitOpen(false);
    }
  };

  const menu = ({ close }) => (
    <>
      <DropdownItem onClick={() => { close(); router.push(`/doctor/practice/slots/${slot.id}`); }}>View</DropdownItem>
      <DropdownItem onClick={() => { close(); router.push(`/doctor/practice/slots/${slot.id}/edit`); }}>
        <Pencil className="mr-2 h-4 w-4 inline" />Edit
      </DropdownItem>
      <DropdownItem onClick={() => { close(); run(() => entityDuplicate('slots', slot.id)); }}>
        <Copy className="mr-2 h-4 w-4 inline" />Duplicate
      </DropdownItem>
      <div className="my-1 h-px bg-border" />
      {slot.status === 'blocked' ? (
        <DropdownItem onClick={() => { close(); run(() => unblockSlot(slot.id)); }}>
          <CheckCircle className="mr-2 h-4 w-4 inline" />Unblock
        </DropdownItem>
      ) : (
        <DropdownItem onClick={() => { close(); run(() => blockSlot(slot.id)); }}>
          <Ban className="mr-2 h-4 w-4 inline" />Block
        </DropdownItem>
      )}
      {slot.status === 'disabled' ? (
        <DropdownItem onClick={() => { close(); run(() => enableSlot(slot.id)); }}>
          <CheckCircle className="mr-2 h-4 w-4 inline" />Enable
        </DropdownItem>
      ) : (
        <DropdownItem onClick={() => { close(); run(() => disableSlot(slot.id)); }}>
          <XCircle className="mr-2 h-4 w-4 inline" />Disable
        </DropdownItem>
      )}
      <DropdownItem onClick={() => { close(); setMoveOpen(true); }}>
        <Move className="mr-2 h-4 w-4 inline" />Move
      </DropdownItem>
      <DropdownItem onClick={() => { close(); setSplitOpen(true); }}>
        <Split className="mr-2 h-4 w-4 inline" />Split
      </DropdownItem>
      {mergeSelection?.length >= 2 && (
        <DropdownItem onClick={() => { close(); run(() => mergeSlots(mergeSelection)); }}>
          <Merge className="mr-2 h-4 w-4 inline" />Merge selected
        </DropdownItem>
      )}
      <div className="my-1 h-px bg-border" />
      <DropdownItem onClick={() => { close(); setConfirm('archive'); }}>
        <Archive className="mr-2 h-4 w-4 inline" />Archive
      </DropdownItem>
      {slot.deletedAt ? (
        <DropdownItem onClick={() => { close(); setConfirm('restore'); }}>
          <RotateCcw className="mr-2 h-4 w-4 inline" />Restore
        </DropdownItem>
      ) : (
        <DropdownItem className="text-destructive" onClick={() => { close(); setConfirm('delete'); }}>
          <Trash2 className="mr-2 h-4 w-4 inline" />Delete
        </DropdownItem>
      )}
    </>
  );

  return (
    <>
      <Dropdown
        align="end"
        label="Slot actions"
        trigger={
          <Button variant="ghost" size={compact ? 'icon' : 'sm'} disabled={loading}>
            <MoreHorizontal className="h-4 w-4" />
            {!compact && <span className="ml-1">Actions</span>}
          </Button>
        }
      >
        {menu}
      </Dropdown>

      <DeleteConfirmDialog
        open={confirm === 'delete'}
        onOpenChange={(o) => !o && setConfirm(null)}
        loading={loading}
        onConfirm={() => run(() => entitySoftDelete('slots', slot.id))}
      />
      <ArchiveConfirmDialog
        open={confirm === 'archive'}
        onOpenChange={(o) => !o && setConfirm(null)}
        loading={loading}
        onConfirm={() => run(() => entityArchive('slots', slot.id))}
      />
      <RestoreConfirmDialog
        open={confirm === 'restore'}
        onOpenChange={(o) => !o && setConfirm(null)}
        loading={loading}
        onConfirm={() => run(() => entityRestore('slots', slot.id))}
      />

      <Dialog open={moveOpen} onOpenChange={setMoveOpen}>
        <DialogContent>
          <DialogHeader><DialogTitle>Move Slot</DialogTitle></DialogHeader>
          <div className="space-y-3">
            <Input label="Date" type="date" value={moveData.date} onChange={(e) => setMoveData({ ...moveData, date: e.target.value })} />
            <Input label="Start" value={moveData.startTime} onChange={(e) => setMoveData({ ...moveData, startTime: e.target.value })} />
            <Input label="End" value={moveData.endTime} onChange={(e) => setMoveData({ ...moveData, endTime: e.target.value })} />
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setMoveOpen(false)}>Cancel</Button>
            <Button onClick={() => run(() => moveSlot(slot.id, moveData))}>Move</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={splitOpen} onOpenChange={setSplitOpen}>
        <DialogContent>
          <DialogHeader><DialogTitle>Split Slot at {splitTime}</DialogTitle></DialogHeader>
          <Input label="Split Time" value={splitTime} onChange={(e) => setSplitTime(e.target.value)} placeholder="12:00" />
          <DialogFooter>
            <Button variant="outline" onClick={() => setSplitOpen(false)}>Cancel</Button>
            <Button onClick={() => run(() => splitSlot(slot.id, splitTime))}>Split</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}

export function SlotQuickCreateButton() {
  return (
    <Button asChild>
      <Link href="/doctor/practice/slots/manual"><Plus className="mr-2 h-4 w-4" />Create Slot</Link>
    </Button>
  );
}
