import appointments from '@/content/patient/appointments.json';
import history from '@/content/patient/history.json';
import prescriptions from '@/content/patient/prescriptions.json';
import reports from '@/content/patient/reports.json';
import invoices from '@/content/patient/invoices.json';
import messages from '@/content/patient/messages.json';
import hospitals from '@/content/public/hospitals.json';
import { getPatientActionPolicy } from '@/lib/appointments/patientActionPolicy';

export function getPatientAppointments() {
  return appointments.items.map(enrichPatientAppointment);
}

export function getPatientAppointmentById(id) {
  const apt = appointments.items.find((a) => a.id === id) ?? null;
  return apt ? enrichPatientAppointment(apt) : null;
}

function enrichPatientAppointment(apt) {
  const hospital = hospitals.items.find(
    (h) => h.id === apt.hospitalId || h.name === apt.hospital,
  );
  const policy = getPatientActionPolicy(apt);
  const isOnline = apt.mode === 'online'
    || /online|telehealth/i.test(apt.type || '');

  return {
    ...apt,
    doctorName: apt.doctorName || PATIENT_PROFILE.primaryDoctor,
    patientName: apt.patientName || PATIENT_PROFILE.name,
    duration: apt.duration ?? 20,
    mode: apt.mode || (isOnline ? 'online' : 'clinic'),
    appointmentNumber:
      apt.appointmentNumber
      || `PO-${String(apt.id).replace(/[^a-z0-9]/gi, '').slice(-8).toUpperCase()}`,
    feePKR: apt.feePKR ?? hospital?.consultationFeePKR ?? 3500,
    paymentMethod: apt.paymentMethod || 'Pay at hospital reception',
    hospitalAddress: hospital?.address || apt.hospital,
    hospitalPhone: hospital?.reception || hospital?.phone || null,
    hospitalLocation: hospital?.location || null,
    preparation:
      apt.notes
      || apt.preparation
      || 'Arrive 15 minutes early with your CNIC and any previous lab reports.',
    bookedAt: apt.bookedAt || `${apt.date}T08:00:00+05:00`,
    cancelNoticeHours: policy.cancelNoticeHours,
    rescheduleNoticeHours: policy.rescheduleNoticeHours,
    documents: apt.documents || [
      {
        id: `${apt.id}-slip`,
        title: 'Appointment confirmation slip',
        date: apt.date,
        type: 'PDF',
        size: '128 KB',
      },
      {
        id: `${apt.id}-prep`,
        title: 'Visit preparation checklist',
        date: apt.date,
        type: 'PDF',
        size: '84 KB',
      },
    ],
    activity: apt.activity || [
      {
        id: `${apt.id}-act-1`,
        title: 'Appointment booked',
        time: 'Booking confirmed via PhysicianOne portal',
        dateTime: apt.bookedAt || `${apt.date}T08:00:00+05:00`,
      },
      {
        id: `${apt.id}-act-2`,
        title: 'Reminder scheduled',
        time: 'WhatsApp reminder 24 hours before visit',
        dateTime: apt.date,
      },
    ],
  };
}

export function getPatientAppointmentHistory() {
  return appointments.items.filter((a) => a.status === 'completed');
}

export function getPatientMedicalHistory() {
  return history.items;
}

export function getPatientPrescriptions() {
  return prescriptions.items;
}

export function getPatientReports() {
  return reports.items;
}

export function getPatientInvoices() {
  return invoices.items;
}

export function getPatientMessages() {
  return messages.items;
}

export function getPatientHospitals() {
  return hospitals.items;
}

export const PATIENT_PROFILE = {
  name: 'Muhammad Khan',
  age: 52,
  gender: 'Male',
  bloodGroup: 'B+',
  email: 'muhammad.khan@email.pk',
  phone: '+92 300 100 0001',
  cnic: '35201-1234567-1',
  address: 'House 24, Block C, Gulberg III, Lahore 54000',
  city: 'Lahore',
  primaryDoctor: 'Dr. Mohsin Masud',
  memberSince: '2024-03-15',
};

export const EMERGENCY_CONTACTS = [
  { id: 'ec-001', name: 'Ayesha Khan', relation: 'Spouse', phone: '+92 300 100 0002' },
  { id: 'ec-002', name: 'Bilal Khan', relation: 'Son', phone: '+92 301 200 0003' },
];
