import appointments from '@/content/doctor/appointments.json';
import patients from '@/content/doctor/patients.json';
import tasks from '@/content/doctor/tasks.json';
import analytics from '@/content/doctor/analytics.json';
import articles from '@/content/doctor/articles.json';
import activity from '@/content/doctor/activity.json';
import broadcasts from '@/content/doctor/broadcasts.json';
import hospitals from '@/content/public/hospitals.json';
import doctorHospitals from '@/content/doctor/hospitals.json';
import clinics from '@/content/public/clinics.json';

export function getDoctorAppointments() {
  return appointments.items;
}

export function getDoctorAppointmentById(id) {
  return appointments.items.find((a) => a.id === id) ?? null;
}

export function getDoctorPatients() {
  return patients.items;
}

export function getDoctorPatientById(id) {
  return patients.items.find((p) => p.id === id) ?? null;
}

export function getDoctorRecentPatients() {
  return [...patients.items]
    .sort((a, b) => new Date(b.lastVisit) - new Date(a.lastVisit))
    .slice(0, 5);
}

export function getDoctorTasks() {
  return tasks.items;
}

export function getDoctorAnalytics() {
  return analytics;
}

export function getDoctorArticles() {
  return articles.items;
}

export function getDoctorArticleById(id) {
  return articles.items.find((a) => a.id === id) ?? null;
}

export function getDoctorActivity() {
  return activity.items;
}

export function getDoctorBroadcasts() {
  return broadcasts.items;
}

export function getDoctorHospitals() {
  return doctorHospitals.items ?? hospitals.items;
}

export function getDoctorClinics() {
  return clinics.items;
}

export function getDoctorOverviewStats() {
  return analytics.overview;
}
