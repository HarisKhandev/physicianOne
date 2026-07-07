const names = [
  'PatientDashboard', 'PatientAppointments', 'PatientBookAppointment', 'PatientAppointmentHistory',
  'PatientAppointmentDetail', 'PatientMedicalHistory', 'PatientPrescriptions', 'PatientReports',
  'PatientInvoices', 'PatientNotifications', 'PatientMessages', 'PatientEmergencyContacts',
  'PatientProfile', 'PatientSettings',
];

for (const name of names) {
  const fs = require('fs');
  const path = require('path');
  const content = `export { ${name} } from './PatientViews';\n`;
  fs.writeFileSync(path.join(__dirname, '..', 'components', 'patient', `${name}.js`), content);
}

const studentNames = [
  'StudentDashboard', 'StudentCourses', 'StudentCourseDetail', 'StudentLectures', 'StudentLecturePlayer',
  'StudentAssignments', 'StudentAssignmentDetail', 'StudentMcqHub', 'StudentMcqPractice', 'StudentMcqExam',
  'StudentMcqResults', 'StudentLeaderboard', 'StudentCertificates', 'StudentAnnouncements',
  'StudentDownloads', 'StudentBookmarks', 'StudentProfile',
];

for (const name of studentNames) {
  const fs = require('fs');
  const path = require('path');
  const content = `export { ${name} } from './StudentViews';\n`;
  fs.writeFileSync(path.join(__dirname, '..', 'components', 'student', `${name}.js`), content);
}

console.log('Re-exports created');
