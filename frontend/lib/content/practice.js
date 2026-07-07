import hospitals from '@/content/practice/hospitals.json';
import clinics from '@/content/practice/clinics.json';
import consultationTypes from '@/content/practice/consultation-types.json';
import availabilityRules from '@/content/practice/availability-rules.json';
import weeklySchedule from '@/content/practice/weekly-schedule.json';
import appointments from '@/content/practice/appointments.json';
import blockedTime from '@/content/practice/blocked-time.json';
import leaves from '@/content/practice/leaves.json';
import holidays from '@/content/practice/holidays.json';
import ramadanSchedule from '@/content/practice/ramadan-schedule.json';
import capacityRules from '@/content/practice/capacity-rules.json';
import waitingList from '@/content/practice/waiting-list.json';
import pricing from '@/content/practice/pricing.json';
import whatsappTemplates from '@/content/practice/whatsapp-templates.json';
import notificationRules from '@/content/practice/notification-rules.json';
import departments from '@/content/practice/departments.json';
import exceptions from '@/content/practice/exceptions.json';
import settings from '@/content/practice/settings.json';
import bookingDisplay from '@/content/practice/booking-display.json';
import analytics from '@/content/practice/analytics.json';
import dashboard from '@/content/practice/dashboard.json';
import slots from '@/content/practice/slots.json';

export function getPracticeHospitals() {
  return hospitals.items;
}

export function getPracticeHospitalById(id) {
  return hospitals.items.find((h) => h.id === id) ?? null;
}

export function getPracticeClinics(hospitalId) {
  if (!hospitalId) return clinics.items;
  return clinics.items.filter((c) => c.hospitalId === hospitalId);
}

export function getPracticeClinicById(id) {
  return clinics.items.find((c) => c.id === id) ?? null;
}

export function getPracticeConsultationTypes() {
  return consultationTypes.items;
}

export function getPracticeConsultationTypeById(id) {
  return consultationTypes.items.find((c) => c.id === id) ?? null;
}

export function getPracticeAvailabilityRules(hospitalId) {
  if (!hospitalId) return availabilityRules.items;
  return availabilityRules.items.filter((r) => r.hospitalId === hospitalId);
}

export function getPracticeAvailabilityRuleById(id) {
  return availabilityRules.items.find((r) => r.id === id) ?? null;
}

export function getPracticeWeeklySchedule() {
  return weeklySchedule;
}

export function getPracticeAppointments() {
  return appointments.items;
}

export function getPracticeBlockedTime() {
  return blockedTime.items;
}

export function getPracticeLeaves() {
  return leaves.items;
}

export function getPracticeHolidays() {
  return holidays.items;
}

export function getPracticeRamadanSchedule() {
  return ramadanSchedule;
}

export function getPracticeCapacityRules() {
  return capacityRules.items;
}

export function getPracticeWaitingList(hospitalId) {
  if (!hospitalId) return waitingList.items;
  return waitingList.items.filter((w) => w.hospitalId === hospitalId);
}

export function getPracticePricing(hospitalId) {
  if (!hospitalId) return pricing.items;
  return pricing.items.filter((p) => p.hospitalId === hospitalId);
}

export function getPracticeWhatsAppTemplates() {
  return whatsappTemplates.items;
}

export function getPracticeNotificationRules() {
  return notificationRules.items;
}

export function getPracticeDepartments() {
  return departments.items;
}

export function getPracticeExceptions() {
  return exceptions.items;
}

export function getPracticeSettings() {
  return settings;
}

export function getPracticeBookingDisplay() {
  return bookingDisplay;
}

export function getPracticeAnalytics() {
  return analytics;
}

export function getPracticeDashboard() {
  return dashboard;
}

export function getPracticeSlots() {
  return slots.items;
}

export function getPracticeSlotById(id) {
  return slots.items.find((s) => s.id === id) ?? null;
}

export function getPracticeSlotEngineInput() {
  return {
    rules: availabilityRules.items,
    consultationTypes: consultationTypes.items,
    blockedTimes: blockedTime.items,
    leaves: leaves.items,
    holidays: holidays.items,
    ramadanSchedule,
    existingBookings: appointments.items,
    capacityRules: capacityRules.items,
    exceptions: exceptions.items,
  };
}
