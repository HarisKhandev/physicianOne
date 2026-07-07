'use client';

import { MapPin, Stethoscope, User, CalendarDays } from 'lucide-react';
import { formatPKR, formatPKTDate, formatPKTTime } from '@/lib/practice/calendarUtils';
import { getConsultationTypeDisplayName } from '@/components/patient/ConsultationTypeStep';

function DetailRow({ label, value, sub }) {
  if (!value) return null;
  return (
    <div className="flex flex-col gap-0.5 px-4 py-3 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
      <dt className="shrink-0 text-sm text-muted-foreground">{label}</dt>
      <dd className="text-sm font-medium text-foreground sm:text-right">
        {value}
        {sub && <p className="mt-0.5 text-xs font-normal text-muted-foreground">{sub}</p>}
      </dd>
    </div>
  );
}

function Section({ icon: Icon, title, children }) {
  return (
    <section>
      <div className="mb-2 flex items-center gap-2">
        <Icon className="h-4 w-4 text-primary" aria-hidden />
        <h4 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">{title}</h4>
      </div>
      <dl className="divide-y rounded-xl border bg-card">{children}</dl>
    </section>
  );
}

function formatClinicLocation(clinic) {
  if (!clinic) return null;
  const parts = [clinic.floor, clinic.department].filter(Boolean);
  return parts.length ? parts.join(' · ') : null;
}

export function BookingReviewStep({
  doctorName,
  hospital,
  clinic,
  type,
  date,
  time,
  patient,
  reason,
  fee,
}) {
  return (
    <div className="space-y-5">
      <p className="text-sm text-muted-foreground">
        Please review your appointment details. Tap <strong className="font-medium text-foreground">Confirm Booking</strong> to receive your appointment number.
      </p>

      <Section icon={Stethoscope} title="Consultation">
        <DetailRow label="Doctor" value={doctorName} />
        <DetailRow label="Type" value={getConsultationTypeDisplayName(type)} />
        <DetailRow
          label="Date"
          value={date ? formatPKTDate(date, { weekday: true, year: true }) : ''}
        />
        <DetailRow label="Time" value={time ? `${formatPKTTime(time)} PKT` : ''} />
        <DetailRow label="Fee" value={formatPKR(fee)} />
      </Section>

      <Section icon={MapPin} title="Location">
        <DetailRow label="Hospital" value={hospital?.name} sub={hospital?.address} />
        {clinic && (
          <DetailRow label="OPD" value={clinic.name} sub={formatClinicLocation(clinic)} />
        )}
      </Section>

      <Section icon={User} title="Patient">
        <DetailRow label="Name" value={patient.name} />
        <DetailRow label="Phone" value={patient.phone} />
        {patient.cnic && <DetailRow label="CNIC" value={patient.cnic} />}
        <DetailRow label="Reason for visit" value={reason} />
      </Section>

      <div className="flex items-start gap-2 rounded-lg border border-primary/20 bg-primary/5 px-3 py-2.5 text-sm text-muted-foreground">
        <CalendarDays className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden />
        <p>Arrive 15 minutes early with your CNIC and any previous medical reports.</p>
      </div>
    </div>
  );
}
