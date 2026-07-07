'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  CheckCircle2, Copy, Check, Printer, Camera, MapPin, CalendarDays, User,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { formatPKR, formatPKTDate, formatPKTTime } from '@/lib/practice/calendarUtils';
import { getConsultationTypeDisplayName } from '@/components/patient/ConsultationTypeStep';
import { cn } from '@/lib/utils/cn';

function TicketRow({ label, value, highlight }) {
  if (!value) return null;
  return (
    <div className="flex items-start justify-between gap-4 text-sm">
      <span className="text-muted-foreground">{label}</span>
      <span className={cn('text-right font-medium', highlight && 'text-primary')}>{value}</span>
    </div>
  );
}

export function AppointmentConfirmationTicket({
  appointmentNo,
  doctorName,
  hospital,
  clinic,
  type,
  date,
  time,
  patient,
  fee,
  className,
  onBookAnother,
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(appointmentNo);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      /* clipboard unavailable */
    }
  };

  const handlePrint = () => window.print();

  const clinicSub = [clinic?.floor, clinic?.department].filter(Boolean).join(' · ');

  return (
    <div className={cn('mx-auto w-full max-w-lg', className)}>
      <div className="mb-6 text-center">
        <CheckCircle2 className="mx-auto mb-3 h-14 w-14 text-emerald-500" aria-hidden />
        <h2 className="text-2xl font-semibold text-foreground">Booking Confirmed</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Save or screenshot your appointment slip below
        </p>
      </div>

      <div
        id="appointment-ticket"
        className="overflow-hidden rounded-2xl border-2 border-primary/20 bg-card shadow-lg print:shadow-none"
      >
        <div className="bg-primary px-5 py-4 text-primary-foreground">
          <p className="text-xs font-medium uppercase tracking-widest opacity-80">PhysicianOne</p>
          <p className="mt-0.5 text-sm font-medium">Appointment Slip</p>
        </div>

        <div className="border-b border-dashed border-border px-5 py-6 text-center">
          <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Appointment Number
          </p>
          <p
            className="mt-2 font-mono text-5xl font-bold tracking-wide text-primary sm:text-6xl"
            aria-label={`Appointment number ${appointmentNo}`}
          >
            {appointmentNo}
          </p>
          <p className="mt-2 text-xs text-muted-foreground">
            Daily queue number for {hospital?.name}
            {date && ` · ${formatPKTDate(date, { month: true })}`}
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            Show this number at hospital reception
          </p>
        </div>

        <div className="space-y-3 px-5 py-5">
          <TicketRow label="Doctor" value={doctorName} />
          <TicketRow label="Hospital" value={hospital?.name} />
          {hospital?.address && (
            <p className="text-right text-xs text-muted-foreground">{hospital.address}</p>
          )}
          {clinic && (
            <>
              <TicketRow label="OPD" value={clinic.name} />
              {clinicSub && (
                <p className="text-right text-xs text-muted-foreground">{clinicSub}</p>
              )}
            </>
          )}
          <div className="my-2 border-t border-dashed border-border" />
          <TicketRow
            label="Date"
            value={date ? formatPKTDate(date, { weekday: true, year: true }) : ''}
          />
          <TicketRow label="Time" value={time ? `${formatPKTTime(time)} PKT` : ''} />
          <TicketRow label="Type" value={getConsultationTypeDisplayName(type)} />
          <TicketRow label="Patient" value={patient?.name} />
          <TicketRow label="Phone" value={patient?.phone} />
          <div className="my-2 border-t border-dashed border-border" />
          <TicketRow label="Consultation Fee" value={formatPKR(fee)} highlight />
        </div>

        <div className="border-t border-border bg-muted/30 px-5 py-4">
          <div className="flex items-start gap-2 text-xs text-muted-foreground">
            <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden />
            <p>Arrive 15 minutes early. Bring CNIC and previous reports if available.</p>
          </div>
        </div>
      </div>

      <div className="mt-5 flex flex-col gap-2 sm:flex-row print:hidden">
        <Button
          type="button"
          variant="outline"
          className="flex-1"
          onClick={handleCopy}
        >
          {copied ? (
            <><Check className="mr-2 h-4 w-4 text-emerald-600" />Copied</>
          ) : (
            <><Copy className="mr-2 h-4 w-4" />Copy Number</>
          )}
        </Button>
        <Button type="button" variant="outline" className="flex-1" onClick={handlePrint}>
          <Printer className="mr-2 h-4 w-4" />
          Print Slip
        </Button>
      </div>

      <div className="mt-4 flex items-center justify-center gap-2 rounded-lg border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-sm text-amber-900 print:hidden dark:text-amber-100">
        <Camera className="h-4 w-4 shrink-0" aria-hidden />
        <span>Screenshot this page as proof when you arrive at the hospital</span>
      </div>

      <div className="mt-6 flex flex-col gap-2 sm:flex-row print:hidden">
        <Button asChild className="flex-1">
          <Link href="/patient/appointments">
            <CalendarDays className="mr-2 h-4 w-4" />
            My Appointments
          </Link>
        </Button>
        {onBookAnother ? (
          <Button type="button" variant="outline" className="flex-1" onClick={onBookAnother}>
            <User className="mr-2 h-4 w-4" />
            Book Another
          </Button>
        ) : (
          <Button asChild variant="outline" className="flex-1">
            <Link href="/patient/appointments/book">
              <User className="mr-2 h-4 w-4" />
              Book Another
            </Link>
          </Button>
        )}
      </div>
    </div>
  );
}
