'use client';

import { useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { CalendarClock, Eye, XCircle } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Textarea } from '@/components/ui/Textarea';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/Dialog';
import { useToast } from '@/components/providers/ToastProvider';
import {
  getPatientAppointmentActions,
  getPatientActionEligibility,
  resolveHospitalForAppointment,
} from '@/lib/appointments/patientActionPolicy';
import {
  cancelPatientAppointment,
  reschedulePatientAppointment,
} from '@/services/patientAppointmentService';
import { cn } from '@/lib/utils/cn';

const DEFAULT_TIME_SLOTS = [
  { value: '09:00', label: '9:00 AM' },
  { value: '09:30', label: '9:30 AM' },
  { value: '10:00', label: '10:00 AM' },
  { value: '10:30', label: '10:30 AM' },
  { value: '11:00', label: '11:00 AM' },
  { value: '14:00', label: '2:00 PM' },
  { value: '14:30', label: '2:30 PM' },
  { value: '15:00', label: '3:00 PM' },
];

function ActionButton({ disabled, title, onClick, variant, size, children, className }) {
  return (
    <span
      className={cn(
        'inline-flex',
        disabled ? 'cursor-not-allowed' : 'cursor-pointer',
        className,
      )}
      title={disabled ? title : undefined}
    >
      <Button
        type="button"
        variant={variant}
        size={size}
        disabled={disabled}
        onClick={(e) => {
          e.stopPropagation();
          onClick?.(e);
        }}
        onPointerDown={(e) => e.stopPropagation()}
        className={cn(disabled ? 'pointer-events-none' : 'cursor-pointer')}
      >
        {children}
      </Button>
    </span>
  );
}

export function AppointmentActions({
  appointment,
  variant = 'table',
  onUpdated,
  onViewDetail,
  className,
}) {
  const router = useRouter();
  const { toast } = useToast();
  const [cancelOpen, setCancelOpen] = useState(false);
  const [rescheduleOpen, setRescheduleOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [cancelReason, setCancelReason] = useState('');
  const [rescheduleForm, setRescheduleForm] = useState({
    date: '',
    time: '',
    reason: '',
  });

  const actions = useMemo(() => getPatientAppointmentActions(appointment), [appointment]);

  const hospital = resolveHospitalForAppointment(appointment);
  const timeSlotOptions = useMemo(() => {
    const slots = hospital?.appointmentSlots;
    if (!slots?.length) return DEFAULT_TIME_SLOTS;
    return slots.map((t) => ({ value: t, label: t }));
  }, [hospital]);

  const minDate = new Date().toISOString().slice(0, 10);

  const handleCancel = async () => {
    setLoading(true);
    try {
      const eligibility = getPatientActionEligibility(appointment, 'cancel');
      if (!eligibility.allowed) {
        toast({ variant: 'warning', title: 'Cannot cancel', message: eligibility.reason });
        return;
      }
      const result = await cancelPatientAppointment(appointment.id, { reason: cancelReason });
      onUpdated?.({ ...appointment, status: result.status });
      toast({
        variant: 'success',
        title: 'Appointment cancelled',
        message: 'Your visit was cancelled. You can book a new slot anytime.',
      });
      setCancelReason('');
      setCancelOpen(false);
    } catch (err) {
      toast({
        variant: 'error',
        title: 'Cancellation failed',
        message: err.message || 'Please try again or contact the hospital.',
      });
    } finally {
      setLoading(false);
    }
  };

  const handleReschedule = async () => {
    setLoading(true);
    try {
      const eligibility = getPatientActionEligibility(appointment, 'reschedule');
      if (!eligibility.allowed) {
        toast({ variant: 'warning', title: 'Cannot reschedule', message: eligibility.reason });
        return;
      }
      const result = await reschedulePatientAppointment(appointment.id, rescheduleForm);
      onUpdated?.({
        ...appointment,
        date: result.date,
        time: result.time,
        status: result.status,
      });
      toast({
        variant: 'success',
        title: 'Appointment rescheduled',
        message: `Your visit is now on ${result.date} at ${result.time}.`,
      });
      setRescheduleForm({ date: '', time: '', reason: '' });
      setRescheduleOpen(false);
    } catch (err) {
      toast({
        variant: 'error',
        title: 'Reschedule failed',
        message: err.message || 'Please try again or contact the hospital.',
      });
    } finally {
      setLoading(false);
    }
  };

  const openReschedule = () => {
    setRescheduleForm({
      date: appointment.date || '',
      time: appointment.time || appointment.start || '',
      reason: '',
    });
    setRescheduleOpen(true);
  };

  const isCompact = variant === 'table';
  const btnSize = isCompact ? 'sm' : 'md';

  const handleViewDetail = () => {
    if (onViewDetail) {
      onViewDetail(appointment);
      return;
    }
    router.push(`/patient/appointments/${appointment.id}`);
  };

  return (
    <>
    <div
      data-prevent-row-click
      className={cn(
        'flex items-center gap-1.5',
        isCompact ? 'justify-end' : 'flex-wrap',
        className,
      )}
      onClick={(e) => e.stopPropagation()}
      onPointerDown={(e) => e.stopPropagation()}
      onKeyDown={(e) => e.stopPropagation()}
    >
      {isCompact && (
        <ActionButton variant="ghost" size={btnSize} onClick={handleViewDetail}>
          <Eye className="h-3.5 w-3.5 sm:mr-1" />
          <span className="hidden sm:inline">View</span>
        </ActionButton>
      )}

      <ActionButton
        variant="outline"
        size={btnSize}
        disabled={!actions.reschedule.allowed || loading}
        title={actions.reschedule.reason}
        onClick={openReschedule}
      >
        {isCompact ? (
          <CalendarClock className="h-3.5 w-3.5 sm:mr-1" />
        ) : (
          <CalendarClock className="mr-1.5 h-4 w-4" />
        )}
        <span className={isCompact ? 'hidden sm:inline' : undefined}>Reschedule</span>
      </ActionButton>

      <ActionButton
        variant="outline"
        size={btnSize}
        disabled={!actions.cancel.allowed || loading}
        title={actions.cancel.reason}
        onClick={() => setCancelOpen(true)}
        className="text-destructive hover:text-destructive"
      >
        {isCompact ? (
          <XCircle className="h-3.5 w-3.5 sm:mr-1" />
        ) : (
          <XCircle className="mr-1.5 h-4 w-4" />
        )}
        <span className={isCompact ? 'hidden sm:inline' : undefined}>Cancel</span>
      </ActionButton>
    </div>

      <Dialog open={cancelOpen} onOpenChange={setCancelOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Cancel appointment?</DialogTitle>
            <DialogDescription>
              Cancel your visit with {appointment.doctorName || 'your doctor'} on{' '}
              {appointment.date} at {appointment.time} at {appointment.hospital}?
              Payment is collected at the hospital — no online refund applies.
            </DialogDescription>
          </DialogHeader>
          <Textarea
            label="Reason (optional)"
            value={cancelReason}
            onChange={(e) => setCancelReason(e.target.value)}
            placeholder="Brief reason for cancellation"
            rows={2}
          />
          <DialogFooter>
            <Button variant="outline" onClick={() => setCancelOpen(false)} disabled={loading}>
              Keep appointment
            </Button>
            <Button variant="destructive" onClick={handleCancel} isLoading={loading}>
              Yes, cancel
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={rescheduleOpen} onOpenChange={setRescheduleOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Reschedule appointment</DialogTitle>
            <DialogDescription>
              Choose a new date and time at {appointment.hospital}. Must be at least{' '}
              {actions.policy.rescheduleNoticeHours} hours before the new slot.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-2">
            <Input
              label="New date"
              type="date"
              min={minDate}
              value={rescheduleForm.date}
              onChange={(e) => setRescheduleForm((f) => ({ ...f, date: e.target.value }))}
            />
            <Select
              label="New time"
              value={rescheduleForm.time}
              onValueChange={(v) => setRescheduleForm((f) => ({ ...f, time: v }))}
              options={timeSlotOptions}
              placeholder="Select time"
            />
            <Textarea
              label="Reason (optional)"
              value={rescheduleForm.reason}
              onChange={(e) => setRescheduleForm((f) => ({ ...f, reason: e.target.value }))}
              placeholder="Why are you rescheduling?"
              rows={2}
            />
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setRescheduleOpen(false)} disabled={loading}>
              Back
            </Button>
            <Button
              onClick={handleReschedule}
              isLoading={loading}
              disabled={!rescheduleForm.date || !rescheduleForm.time}
            >
              Confirm reschedule
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
