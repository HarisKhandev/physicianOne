const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..', 'app');

const pages = [
  // Doctor
  ['(doctor)/doctor/page.js', 'DoctorOverview', '@/components/doctor/DoctorOverview'],
  ['(doctor)/doctor/appointments/page.js', 'DoctorAppointments', '@/components/doctor/DoctorAppointments'],
  ['(doctor)/doctor/appointments/[id]/page.js', 'DoctorAppointmentDetail', '@/components/doctor/DoctorAppointmentDetail', true],
  ['(doctor)/doctor/patients/page.js', 'DoctorPatients', '@/components/doctor/DoctorPatients'],
  ['(doctor)/doctor/patients/[id]/page.js', 'DoctorPatientDetail', '@/components/doctor/DoctorPatientDetail', true],
  ['(doctor)/doctor/patients/recent/page.js', 'DoctorRecentPatients', '@/components/doctor/DoctorRecentPatients'],
  ['(doctor)/doctor/broadcast/page.js', 'DoctorBroadcast', '@/components/doctor/DoctorBroadcast'],
  ['(doctor)/doctor/hospitals/page.js', 'DoctorHospitals', '@/components/doctor/DoctorHospitals'],
  ['(doctor)/doctor/clinics/page.js', 'DoctorClinics', '@/components/doctor/DoctorClinics'],
  ['(doctor)/doctor/calendar/page.js', 'DoctorCalendar', '@/components/doctor/DoctorCalendar'],
  ['(doctor)/doctor/tasks/page.js', 'DoctorTasks', '@/components/doctor/DoctorTasks'],
  ['(doctor)/doctor/articles/page.js', 'DoctorArticles', '@/components/doctor/DoctorArticles'],
  ['(doctor)/doctor/articles/[id]/page.js', 'DoctorArticleDetail', '@/components/doctor/DoctorArticleDetail', true],
  ['(doctor)/doctor/analytics/page.js', 'DoctorAnalytics', '@/components/doctor/DoctorAnalytics'],
  ['(doctor)/doctor/notifications/page.js', 'DoctorNotifications', '@/components/doctor/DoctorNotifications'],
  ['(doctor)/doctor/settings/page.js', 'DoctorSettings', '@/components/doctor/DoctorSettings'],
  ['(doctor)/doctor/profile/page.js', 'DoctorProfile', '@/components/doctor/DoctorProfile'],
  // Patient
  ['(patient)/patient/page.js', 'PatientDashboard', '@/components/patient/PatientDashboard'],
  ['(patient)/patient/appointments/page.js', 'PatientAppointments', '@/components/patient/PatientAppointments'],
  ['(patient)/patient/appointments/book/page.js', 'PatientBookAppointment', '@/components/patient/PatientBookAppointment'],
  ['(patient)/patient/appointments/history/page.js', 'PatientAppointmentHistory', '@/components/patient/PatientAppointmentHistory'],
  ['(patient)/patient/appointments/[id]/page.js', 'PatientAppointmentDetail', '@/components/patient/PatientAppointmentDetail', true],
  ['(patient)/patient/medical-history/page.js', 'PatientMedicalHistory', '@/components/patient/PatientMedicalHistory'],
  ['(patient)/patient/prescriptions/page.js', 'PatientPrescriptions', '@/components/patient/PatientPrescriptions'],
  ['(patient)/patient/reports/page.js', 'PatientReports', '@/components/patient/PatientReports'],
  ['(patient)/patient/invoices/page.js', 'PatientInvoices', '@/components/patient/PatientInvoices'],
  ['(patient)/patient/notifications/page.js', 'PatientNotifications', '@/components/patient/PatientNotifications'],
  ['(patient)/patient/messages/page.js', 'PatientMessages', '@/components/patient/PatientMessages'],
  ['(patient)/patient/emergency-contacts/page.js', 'PatientEmergencyContacts', '@/components/patient/PatientEmergencyContacts'],
  ['(patient)/patient/profile/page.js', 'PatientProfile', '@/components/patient/PatientProfile'],
  ['(patient)/patient/settings/page.js', 'PatientSettings', '@/components/patient/PatientSettings'],
  // Student
  ['(student)/student/page.js', 'StudentDashboard', '@/components/student/StudentDashboard'],
  ['(student)/student/courses/page.js', 'StudentCourses', '@/components/student/StudentCourses'],
  ['(student)/student/courses/[id]/page.js', 'StudentCourseDetail', '@/components/student/StudentCourseDetail', true],
  ['(student)/student/lectures/page.js', 'StudentLectures', '@/components/student/StudentLectures'],
  ['(student)/student/lectures/[id]/page.js', 'StudentLecturePlayer', '@/components/student/StudentLecturePlayer', true],
  ['(student)/student/assignments/page.js', 'StudentAssignments', '@/components/student/StudentAssignments'],
  ['(student)/student/assignments/[id]/page.js', 'StudentAssignmentDetail', '@/components/student/StudentAssignmentDetail', true],
  ['(student)/student/mcqs/page.js', 'StudentMcqHub', '@/components/student/StudentMcqHub'],
  ['(student)/student/mcqs/practice/page.js', 'StudentMcqPractice', '@/components/student/StudentMcqPractice'],
  ['(student)/student/mcqs/exam/page.js', 'StudentMcqExam', '@/components/student/StudentMcqExam'],
  ['(student)/student/mcqs/results/page.js', 'StudentMcqResults', '@/components/student/StudentMcqResults'],
  ['(student)/student/leaderboard/page.js', 'StudentLeaderboard', '@/components/student/StudentLeaderboard'],
  ['(student)/student/certificates/page.js', 'StudentCertificates', '@/components/student/StudentCertificates'],
  ['(student)/student/announcements/page.js', 'StudentAnnouncements', '@/components/student/StudentAnnouncements'],
  ['(student)/student/downloads/page.js', 'StudentDownloads', '@/components/student/StudentDownloads'],
  ['(student)/student/bookmarks/page.js', 'StudentBookmarks', '@/components/student/StudentBookmarks'],
  ['(student)/student/profile/page.js', 'StudentProfile', '@/components/student/StudentProfile'],
];

for (const [relPath, name, importPath, isDynamic] of pages) {
  const fullPath = path.join(root, relPath);
  fs.mkdirSync(path.dirname(fullPath), { recursive: true });
  const content = isDynamic
    ? `import { ${name} } from '${importPath}';\n\nexport default async function Page({ params }) {\n  const { id } = await params;\n  return <${name} id={id} />;\n}\n`
    : `import { ${name} } from '${importPath}';\n\nexport default function Page() {\n  return <${name} />;\n}\n`;
  fs.writeFileSync(fullPath, content);
}

console.log(`Generated ${pages.length} pages`);
