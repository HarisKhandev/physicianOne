'use client';

import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Calendar, Clock, AlertCircle } from 'lucide-react';
import { PageHeader } from '@/components/shared';
import { Card, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Textarea } from '@/components/ui/Textarea';
import { Badge } from '@/components/ui/Badge';
import { MultiStepForm } from '@/components/auth/MultiStepForm';
import {
  getClinics, getConsultationTypes,
  getAvailableDatesForBooking, getBookableSlotsForBooking, getPricing,
  getBookingStepContext,
} from '@/services/practiceService';
import { isSlotBookable } from '@/lib/practice/slotEngine';
import { formatPKTDate } from '@/lib/practice/calendarUtils';
import { HospitalBookingCard } from '@/components/patient/HospitalBookingCard';
import { ConsultationTypeStep } from '@/components/patient/ConsultationTypeStep';
import { BookingReviewStep } from '@/components/patient/BookingReviewStep';
import { AppointmentConfirmationTicket } from '@/components/patient/AppointmentConfirmationTicket';
import { generateAppointmentNumber } from '@/lib/practice/appointmentNumber';
import { PATIENT_PROFILE } from '@/lib/content/patient';

const schema = z.object({
  hospitalId: z.string().min(1),
  clinicId: z.string().min(1),
  consultationTypeId: z.string().min(1),
  date: z.string().min(1),
  time: z.string().min(1),
  name: z.string().min(2),
  phone: z.string().min(10),
  cnic: z.string().optional(),
  reason: z.string().trim().min(3, 'Please describe your reason (at least 3 characters)'),
});

export function BookingWizard() {
  const [step, setStep] = useState(0);
  const [success, setSuccess] = useState(false);
  const [hospitals, setHospitals] = useState([]);
  const [clinics, setClinics] = useState([]);
  const [types, setTypes] = useState([]);
  const [dates, setDates] = useState([]);
  const [slots, setSlots] = useState([]);
  const [fee, setFee] = useState(0);
  const [appointmentNo, setAppointmentNo] = useState('');

  const form = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      hospitalId: '', clinicId: '', consultationTypeId: '', date: '', time: '',
      name: PATIENT_PROFILE?.name || '', phone: PATIENT_PROFILE?.phone || '+92 ',
      cnic: PATIENT_PROFILE?.cnic || '', reason: '',
    },
  });

  const watch = form.watch();

  useEffect(() => {
    getBookingStepContext().then((ctx) => setHospitals(ctx.hospitals));
    getConsultationTypes().then(setTypes);
  }, []);

  useEffect(() => {
    if (watch.hospitalId) {
      getClinics(watch.hospitalId).then((list) => {
        setClinics(list);
        if (list.length > 0) {
          form.setValue('clinicId', list[0].id);
        }
      });
      form.setValue('date', '');
      form.setValue('time', '');
    } else {
      setClinics([]);
      form.setValue('clinicId', '');
      form.setValue('date', '');
      form.setValue('time', '');
    }
  }, [watch.hospitalId, form]);

  useEffect(() => {
    if (watch.hospitalId && watch.consultationTypeId) {
      const start = new Date().toISOString().slice(0, 10);
      getAvailableDatesForBooking(watch.hospitalId, watch.consultationTypeId, start, '2026-08-31').then(setDates);
    }
  }, [watch.hospitalId, watch.consultationTypeId]);

  useEffect(() => {
    if (watch.hospitalId && watch.consultationTypeId && watch.date && watch.clinicId) {
      getBookableSlotsForBooking(watch.hospitalId, watch.clinicId, watch.consultationTypeId, watch.date).then(setSlots);
    } else {
      setSlots([]);
    }
  }, [watch.hospitalId, watch.clinicId, watch.consultationTypeId, watch.date]);

  useEffect(() => {
    if (watch.hospitalId && watch.consultationTypeId) {
      getPricing(watch.hospitalId).then((items) => {
        const p = items.find((x) => x.consultationTypeId === watch.consultationTypeId);
        setFee(p?.feePKR || types.find((t) => t.id === watch.consultationTypeId)?.fee || 0);
      });
    }
  }, [watch.hospitalId, watch.consultationTypeId, types]);

  const steps = [
    { id: 'hospital', label: 'Hospital' },
    { id: 'type', label: 'Type' },
    { id: 'date', label: 'Date' },
    { id: 'time', label: 'Time' },
    { id: 'patient', label: 'Patient' },
    { id: 'review', label: 'Review' },
    { id: 'confirm', label: 'Done' },
  ];

  const hospital = hospitals.find((h) => h.id === watch.hospitalId);
  const clinic = clinics.find((c) => c.id === watch.clinicId);
  const type = types.find((t) => t.id === watch.consultationTypeId);

  const stepContent = [
    <div key="hospital" className="space-y-3">
      <p className="text-sm text-muted-foreground">
        Choose where you&apos;d like to see the doctor. Timings and availability are shown for each hospital.
      </p>
      <div className="grid gap-4 sm:grid-cols-2">
        {hospitals.map((h) => (
          <HospitalBookingCard
            key={h.id}
            hospital={h}
            selected={watch.hospitalId === h.id}
            onSelect={() => form.setValue('hospitalId', h.id)}
          />
        ))}
      </div>
    </div>,
    <ConsultationTypeStep
      key="type"
      types={types}
      selectedId={watch.consultationTypeId}
      onSelect={(id) => form.setValue('consultationTypeId', id)}
    />,
    <div key="date" className="space-y-4">
      {hospital?.onLeave && hospital.leaveEndDate && (
        <div className="flex gap-2.5 rounded-lg bg-amber-500/10 px-3 py-2.5 text-sm text-amber-900 dark:text-amber-100">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" aria-hidden />
          <div>
            <p className="font-medium">
              Doctor on leave until {formatPKTDate(hospital.leaveEndDate, { month: true })}
            </p>
            <p className="mt-0.5 text-amber-800 dark:text-amber-200">
              {hospital.leaveMessage || 'Appointments during the leave period are not available. Please choose a date after the leave ends.'}
            </p>
          </div>
        </div>
      )}
      <p className="text-sm text-muted-foreground">
        {hospital?.onLeave
          ? 'Only dates after the leave period are shown below.'
          : 'Only dates with available slots (from engine)'}
      </p>
      <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
        {dates.slice(0, 20).map((d) => (
          <button
            key={d}
            type="button"
            onClick={() => { form.setValue('date', d); form.setValue('time', ''); }}
            className={`cursor-pointer rounded-lg border p-3 text-sm ${watch.date === d ? 'border-primary bg-primary/10' : 'hover:bg-muted/30'}`}
          >
            <Calendar className="mx-auto mb-1 h-4 w-4" />
            {formatPKTDate(d, { month: true })}
          </button>
        ))}
      </div>
      {dates.length === 0 && (
        <p className="text-sm text-warning">
          {hospital?.onLeave
            ? 'No bookable dates yet — the doctor is on leave. Try a date after the leave period ends, or choose another hospital.'
            : 'No available dates — try another hospital or type.'}
        </p>
      )}
    </div>,
    <div key="time" className="space-y-4">
      <p className="text-sm text-muted-foreground">Hospital-scoped merged slots — {watch.date && formatPKTDate(watch.date)}</p>
      <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
        {slots.map((s) => {
          const bookable = isSlotBookable(s);
          const isFull = s.status === 'full' || (!bookable && s.bookedCount >= (s.maxPatients || 1));
          const time = s.startTime || s.start;
          return (
            <button
              key={time}
              type="button"
              disabled={!bookable}
              onClick={() => bookable && form.setValue('time', time)}
              className={`rounded-lg border p-3 font-mono text-sm ${
                isFull ? 'border-orange-500/50 bg-orange-500/10 opacity-80 cursor-not-allowed' :
                watch.time === time ? 'border-emerald-500 bg-emerald-500/10 cursor-pointer' :
                bookable ? 'cursor-pointer hover:bg-muted/30' : 'cursor-not-allowed opacity-50'
              }`}
            >
              <Clock className="mx-auto mb-1 h-4 w-4" />
              {time}
              {isFull && <Badge variant="outline" className="mt-1 text-[10px]">FULL</Badge>}
            </button>
          );
        })}
      </div>
      {slots.length === 0 && watch.date && <p className="text-sm text-muted-foreground">No slots for this hospital/clinic/date.</p>}
    </div>,
    <div key="patient" className="space-y-4">
      <Input label="Full Name" {...form.register('name')} error={form.formState.errors.name?.message} />
      <Input label="Phone (+92)" {...form.register('phone')} error={form.formState.errors.phone?.message} />
      <Input label="CNIC" placeholder="35201-1234567-1" {...form.register('cnic')} />
      <Textarea label="Reason for visit" {...form.register('reason')} error={form.formState.errors.reason?.message} hint="Briefly describe why you need to see the doctor" />
    </div>,
    <BookingReviewStep
      key="review"
      doctorName={PATIENT_PROFILE.primaryDoctor}
      hospital={hospital}
      clinic={clinic}
      type={type}
      date={watch.date}
      time={watch.time}
      patient={{ name: watch.name, phone: watch.phone, cnic: watch.cnic }}
      reason={watch.reason}
      fee={fee}
    />,
    null,
  ];

  const canProceed = () => {
    const reasonLen = watch.reason?.trim().length ?? 0;
    const phoneDigits = (watch.phone || '').replace(/\D/g, '').length;
    const checks = [
      !!watch.hospitalId,
      !!watch.consultationTypeId,
      !!watch.date,
      !!watch.time,
      !!watch.name?.trim() && watch.name.trim().length >= 2 && phoneDigits >= 10 && reasonLen >= 3,
      true,
      true,
    ];
    return checks[step];
  };

  const handleNext = () => {
    if (step === 5) {
      form.handleSubmit(
        (data) => {
          setAppointmentNo(generateAppointmentNumber(data.hospitalId, data.date));
          setStep(6);
          setSuccess(true);
        },
        () => {
          setStep(4);
        },
      )();
      return;
    }
    if (canProceed()) setStep(step + 1);
  };

  const handleBookAnother = () => {
    setSuccess(false);
    setStep(0);
    setAppointmentNo('');
    setClinics([]);
    setDates([]);
    setSlots([]);
    setFee(0);
    form.reset({
      hospitalId: '',
      clinicId: '',
      consultationTypeId: '',
      date: '',
      time: '',
      name: PATIENT_PROFILE?.name || '',
      phone: PATIENT_PROFILE?.phone || '+92 ',
      cnic: PATIENT_PROFILE?.cnic || '',
      reason: '',
    });
  };

  if (success && step === 6) {
    return (
      <div className="py-6 print:py-0">
        <AppointmentConfirmationTicket
          appointmentNo={appointmentNo}
          doctorName={PATIENT_PROFILE.primaryDoctor}
          hospital={hospital}
          clinic={clinic}
          type={type}
          date={watch.date}
          time={watch.time}
          patient={{ name: watch.name, phone: watch.phone }}
          fee={fee}
          onBookAnother={handleBookAnother}
        />
      </div>
    );
  }

  return (
    <div>
      <PageHeader title="Book Appointment" description="7-step wizard — hospital-scoped merged slots from PhysicianOne engine." />
      <Card><CardContent className="pt-6">
        <MultiStepForm
          steps={steps.slice(0, 6)}
          currentStep={Math.min(step, 5)}
          onStepChange={(next) => {
            if (next > step && !canProceed()) return;
            setStep(next);
          }}
          onSubmit={handleNext}
          nextDisabled={!canProceed()}
          submitLabel="Confirm Booking"
        >
          {stepContent[step]}
        </MultiStepForm>
      </CardContent></Card>
    </div>
  );
}
