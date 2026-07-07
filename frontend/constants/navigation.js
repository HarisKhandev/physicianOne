/**
 * Config-driven navigation for PhysicianOne portals.
 */
import { IS_MVP_MODE } from './mvpMode';

export const PORTAL_BRAND = {
  name: 'PhysicianOne',
  tagline: 'Dr. Mohsin Masud — Premium Digital Practice',
};

export const PUBLIC_NAV_PLACEHOLDER = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '#about' },
  { label: 'Journey', href: '#journey' },
  { label: 'Hospitals', href: '#hospitals' },
  { label: 'Services', href: '#services' },
  { label: 'Education', href: '#education' },
  { label: 'Articles', href: '#articles' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
];

/** MVP v1.0 — six sidebar items for Dr. Mohsin Masud */
export const DOCTOR_NAV_MVP = {
  sections: [
    {
      title: 'PhysicianOne',
      items: [
        { label: 'Dashboard', href: '/doctor', icon: 'layout-dashboard' },
        { label: 'Appointments', href: '/doctor/appointments', icon: 'calendar' },
        { label: 'Booking Display', href: '/doctor/booking-display', icon: 'clock' },
        { label: 'Patients', href: '/doctor/patients', icon: 'users' },
        { label: 'Medical Academy', href: '/doctor/academy', icon: 'graduation-cap' },
        { label: 'Profile', href: '/doctor/profile', icon: 'user' },
        { label: 'Settings', href: '/doctor/settings', icon: 'settings' },
      ],
    },
  ],
};

/** Full legacy navigation — accessible when NEXT_PUBLIC_MVP_MODE=false */
export const DOCTOR_NAV_FULL = {
  sections: [
    {
      title: 'Practice Management',
      items: [
        { label: 'Dashboard', href: '/doctor/practice', icon: 'layout-dashboard' },
        { label: 'Calendar', href: '/doctor/practice/calendar', icon: 'calendar-days' },
        { label: 'Hospitals', href: '/doctor/practice/hospitals', icon: 'building-2' },
        { label: 'Clinics', href: '/doctor/practice/clinics', icon: 'map-pin' },
        { label: 'Departments', href: '/doctor/practice/departments', icon: 'layers' },
        { label: 'Consultation Types', href: '/doctor/practice/consultation-types', icon: 'stethoscope' },
        { label: 'Availability Rules', href: '/doctor/practice/availability-rules', icon: 'clock' },
        { label: 'Weekly Schedule', href: '/doctor/practice/weekly-schedule', icon: 'calendar-range' },
        { label: 'Exceptions', href: '/doctor/practice/exceptions', icon: 'alert-circle' },
        { label: 'Blocked Time', href: '/doctor/practice/blocked-time', icon: 'ban' },
        { label: 'Leaves', href: '/doctor/practice/leaves', icon: 'plane' },
        { label: 'Holidays', href: '/doctor/practice/holidays', icon: 'party-popper' },
        { label: 'Ramadan', href: '/doctor/practice/ramadan', icon: 'moon' },
        { label: 'Capacity', href: '/doctor/practice/capacity', icon: 'gauge' },
        { label: 'Waiting List', href: '/doctor/practice/waiting-list', icon: 'list-ordered' },
        { label: 'Slot Management', href: '/doctor/practice/slots', icon: 'layout-grid' },
        { label: 'Slot Engine', href: '/doctor/practice/appointment-engine', icon: 'cpu' },
        { label: 'Pricing', href: '/doctor/practice/pricing', icon: 'banknote' },
        { label: 'WhatsApp Templates', href: '/doctor/practice/whatsapp-templates', icon: 'message-circle' },
        { label: 'Notifications', href: '/doctor/practice/notification-rules', icon: 'bell-ring' },
        { label: 'Announcements', href: '/doctor/practice/announcements', icon: 'megaphone' },
        { label: 'Booking Display', href: '/doctor/booking-display', icon: 'eye' },
        { label: 'Analytics', href: '/doctor/practice/analytics', icon: 'bar-chart-3' },
        { label: 'Settings', href: '/doctor/practice/settings', icon: 'settings' },
      ],
    },
    {
      title: 'Clinical',
      items: [
        { label: 'Overview', href: '/doctor', icon: 'layout-dashboard' },
        { label: 'Appointments', href: '/doctor/appointments', icon: 'calendar' },
        { label: 'Patients', href: '/doctor/patients', icon: 'users' },
        { label: 'Recent Patients', href: '/doctor/patients/recent', icon: 'user-check' },
        { label: 'Medical Records', href: '/doctor/medical-records', icon: 'file-text' },
        { label: 'Prescriptions', href: '/doctor/prescriptions', icon: 'pill' },
        { label: 'Lab Reports', href: '/doctor/laboratory-reports', icon: 'file-text' },
        { label: 'Files', href: '/doctor/files', icon: 'folder' },
        { label: 'Calendar', href: '/doctor/calendar', icon: 'calendar-days' },
        { label: 'Tasks', href: '/doctor/tasks', icon: 'check-square' },
      ],
    },
    {
      title: 'Institutions',
      items: [
        { label: 'Hospitals', href: '/doctor/hospitals', icon: 'building-2' },
        { label: 'Clinics', href: '/doctor/clinics', icon: 'map-pin' },
        { label: 'Broadcast', href: '/doctor/broadcast', icon: 'megaphone' },
      ],
    },
    {
      title: 'Education',
      items: [
        { label: 'Courses', href: '/doctor/education/courses', icon: 'book-open' },
        { label: 'Lectures', href: '/doctor/education/lectures', icon: 'play-circle' },
        { label: 'Assignments', href: '/doctor/education/assignments', icon: 'clipboard-list' },
        { label: 'MCQs', href: '/doctor/education/mcqs', icon: 'help-circle' },
        { label: 'Certificates', href: '/doctor/education/certificates', icon: 'award' },
      ],
    },
    {
      title: 'Content & Insights',
      items: [
        { label: 'Articles', href: '/doctor/articles', icon: 'file-text' },
        { label: 'Research', href: '/doctor/research-publications', icon: 'book-open' },
        { label: 'Videos', href: '/doctor/educational-videos', icon: 'play-circle' },
        { label: 'Analytics', href: '/doctor/analytics', icon: 'bar-chart-3' },
        { label: 'Notifications', href: '/doctor/notifications', icon: 'bell' },
      ],
    },
    {
      title: 'Account',
      items: [
        { label: 'Profile', href: '/doctor/profile', icon: 'user' },
        { label: 'Settings', href: '/doctor/settings', icon: 'settings' },
      ],
    },
  ],
};

export const DOCTOR_NAV = IS_MVP_MODE ? DOCTOR_NAV_MVP : DOCTOR_NAV_FULL;

/** MVP patient portal — essentials only */
export const PATIENT_NAV_MVP = {
  sections: [
    {
      title: 'My Care',
      items: [
        { label: 'Dashboard', href: '/patient', icon: 'home' },
        { label: 'Appointments', href: '/patient/appointments', icon: 'calendar' },
        { label: 'Book Appointment', href: '/patient/appointments/book', icon: 'calendar-plus' },
        { label: 'History', href: '/patient/appointments/history', icon: 'history' },
      ],
    },
    {
      title: 'Account',
      items: [
        { label: 'Profile', href: '/patient/profile', icon: 'user' },
        { label: 'Settings', href: '/patient/settings', icon: 'settings' },
      ],
    },
  ],
};

export const PATIENT_NAV_FULL = {
  sections: [
    {
      title: 'Care',
      items: [
        { label: 'Dashboard', href: '/patient', icon: 'home' },
        { label: 'Appointments', href: '/patient/appointments', icon: 'calendar' },
        { label: 'Book Appointment', href: '/patient/appointments/book', icon: 'calendar-plus' },
        { label: 'History', href: '/patient/appointments/history', icon: 'history' },
        { label: 'Medical History', href: '/patient/medical-history', icon: 'activity' },
        { label: 'Prescriptions', href: '/patient/prescriptions', icon: 'pill' },
        { label: 'Reports', href: '/patient/reports', icon: 'file-text' },
        { label: 'Invoices', href: '/patient/invoices', icon: 'receipt' },
      ],
    },
    {
      title: 'Communication',
      items: [
        { label: 'Messages', href: '/patient/messages', icon: 'message-square' },
        { label: 'Notifications', href: '/patient/notifications', icon: 'bell' },
        { label: 'Emergency Contacts', href: '/patient/emergency-contacts', icon: 'phone' },
      ],
    },
    {
      title: 'Account',
      items: [
        { label: 'Profile', href: '/patient/profile', icon: 'user' },
        { label: 'Settings', href: '/patient/settings', icon: 'settings' },
      ],
    },
  ],
};

export const PATIENT_NAV = IS_MVP_MODE ? PATIENT_NAV_MVP : PATIENT_NAV_FULL;

/** MVP student portal — aligned with Medical Academy */
export const STUDENT_NAV_MVP = {
  sections: [
    {
      title: 'Learning',
      items: [
        { label: 'Dashboard', href: '/student', icon: 'layout-dashboard' },
        { label: 'Lectures', href: '/student/lectures', icon: 'play-circle' },
        { label: 'MCQs', href: '/student/mcqs', icon: 'help-circle' },
        { label: 'Assignments', href: '/student/assignments', icon: 'clipboard-list' },
        { label: 'Results', href: '/student/mcqs/results', icon: 'award' },
      ],
    },
    {
      title: 'Account',
      items: [
        { label: 'Profile', href: '/student/profile', icon: 'user' },
      ],
    },
  ],
};

export const STUDENT_NAV_FULL = {
  sections: [
    {
      title: 'Learning',
      items: [
        { label: 'Dashboard', href: '/student', icon: 'layout-dashboard' },
        { label: 'Courses', href: '/student/courses', icon: 'book-open' },
        { label: 'Lectures', href: '/student/lectures', icon: 'play-circle' },
        { label: 'Assignments', href: '/student/assignments', icon: 'clipboard-list' },
        { label: 'MCQ Hub', href: '/student/mcqs', icon: 'help-circle' },
        { label: 'Leaderboard', href: '/student/leaderboard', icon: 'trophy' },
        { label: 'Certificates', href: '/student/certificates', icon: 'award' },
      ],
    },
    {
      title: 'Resources',
      items: [
        { label: 'Announcements', href: '/student/announcements', icon: 'megaphone' },
        { label: 'Downloads', href: '/student/downloads', icon: 'download' },
        { label: 'Bookmarks', href: '/student/bookmarks', icon: 'bookmark' },
        { label: 'Profile', href: '/student/profile', icon: 'user' },
      ],
    },
  ],
};

export const STUDENT_NAV = IS_MVP_MODE ? STUDENT_NAV_MVP : STUDENT_NAV_FULL;

export const ADMIN_NAV = {
  sections: [
    {
      title: 'Administration',
      items: [
        { label: 'Overview', href: '/admin', icon: 'shield' },
        { label: 'Users & Roles', href: '/placeholder', icon: 'users' },
        { label: 'Audit Logs', href: '/placeholder', icon: 'scroll-text' },
      ],
    },
  ],
};

export const DASHBOARD_NAV = DOCTOR_NAV;

/** Command palette — MVP routes only when MVP mode is on */
export const COMMAND_PALETTE_MVP = [
  { id: 'nav-public', label: 'Go to Public Home', href: '/', group: 'Navigation' },
  { id: 'nav-doctor', label: 'Doctor Dashboard', href: '/doctor', group: 'Doctor' },
  { id: 'nav-doctor-apt', label: 'Appointments', href: '/doctor/appointments', group: 'Doctor' },
  { id: 'nav-doctor-apt-cal', label: 'Appointment Calendar', href: '/doctor/appointments/calendar', group: 'Doctor' },
  { id: 'nav-doctor-apt-slots', label: 'Create Slots', href: '/doctor/appointments/create-slots', group: 'Doctor' },
  { id: 'nav-doctor-patients', label: 'Patients', href: '/doctor/patients', group: 'Doctor' },
  { id: 'nav-doctor-academy', label: 'Medical Academy', href: '/doctor/academy', group: 'Doctor' },
  { id: 'nav-doctor-broadcast', label: 'Broadcast WhatsApp', href: '/doctor/broadcast', group: 'Doctor' },
  { id: 'nav-doctor-profile', label: 'Doctor Profile', href: '/doctor/profile', group: 'Doctor' },
  { id: 'nav-doctor-settings', label: 'Doctor Settings', href: '/doctor/settings', group: 'Doctor' },
  { id: 'nav-patient', label: 'Patient Dashboard', href: '/patient', group: 'Patient' },
  { id: 'nav-patient-book', label: 'Book Appointment', href: '/patient/appointments/book', group: 'Patient' },
  { id: 'nav-student', label: 'Student Dashboard', href: '/student', group: 'Student' },
  { id: 'nav-student-lectures', label: 'Student Lectures', href: '/student/lectures', group: 'Student' },
  { id: 'nav-student-mcqs', label: 'MCQ Practice', href: '/student/mcqs/practice', group: 'Student' },
  { id: 'nav-login', label: 'Go to Login', href: '/login', group: 'Navigation' },
];

export const COMMAND_PALETTE_FULL = [
  { id: 'nav-public', label: 'Go to Public Home', href: '/', group: 'Navigation' },
  { id: 'nav-doctor-practice', label: 'Practice Management', href: '/doctor/practice', group: 'Doctor' },
  { id: 'nav-doctor-practice-cal', label: 'Practice Calendar', href: '/doctor/practice/calendar', group: 'Doctor' },
  { id: 'nav-doctor-practice-hospitals', label: 'Practice Hospitals', href: '/doctor/practice/hospitals', group: 'Doctor' },
  { id: 'nav-doctor-practice-slots-mgmt', label: 'Slot Management', href: '/doctor/practice/slots', group: 'Doctor' },
  { id: 'nav-doctor', label: 'Doctor Overview', href: '/doctor', group: 'Doctor' },
  { id: 'nav-doctor-apt', label: 'Doctor Appointments', href: '/doctor/appointments', group: 'Doctor' },
  { id: 'nav-doctor-patients', label: 'Doctor Patients', href: '/doctor/patients', group: 'Doctor' },
  { id: 'nav-doctor-analytics', label: 'Doctor Analytics', href: '/doctor/analytics', group: 'Doctor' },
  { id: 'nav-doctor-education-lectures', label: 'Manage Lectures', href: '/doctor/education/lectures', group: 'Doctor' },
  { id: 'nav-doctor-education-mcqs', label: 'Manage MCQs', href: '/doctor/education/mcqs', group: 'Doctor' },
  { id: 'nav-patient', label: 'Patient Dashboard', href: '/patient', group: 'Patient' },
  { id: 'nav-patient-book', label: 'Book Appointment', href: '/patient/appointments/book', group: 'Patient' },
  { id: 'nav-student', label: 'Student Dashboard', href: '/student', group: 'Student' },
  { id: 'nav-admin', label: 'Admin Portal', href: '/admin', group: 'Navigation' },
  { id: 'nav-login', label: 'Go to Login', href: '/login', group: 'Navigation' },
];

export const COMMAND_PALETTE_COMMANDS = IS_MVP_MODE ? COMMAND_PALETTE_MVP : COMMAND_PALETTE_FULL;

export const ROLE_HOME_PATHS = {
  doctor: '/doctor',
  patient: '/patient',
  student: '/student',
  admin: '/admin',
  guest: '/login',
};

export const WORKSPACES = [
  { id: 'hos-001', label: 'Hameed Latif Hospital' },
  { id: 'hos-002', label: 'Mid City Hospital' },
  { id: 'hos-004', label: 'Doctors Hospital Lahore' },
];

export const PATIENT_FLOATING_NAV_MVP = [
  { label: 'Home', href: '/patient', icon: 'home' },
  { label: 'Appointments', href: '/patient/appointments', icon: 'calendar' },
  { label: 'Book', href: '/patient/appointments/book', icon: 'calendar-plus' },
  { label: 'Profile', href: '/patient/profile', icon: 'user' },
];

export const PATIENT_FLOATING_NAV_FULL = [
  { label: 'Home', href: '/patient', icon: 'home' },
  { label: 'Appointments', href: '/patient/appointments', icon: 'calendar' },
  { label: 'Messages', href: '/patient/messages', icon: 'message-square' },
  { label: 'Profile', href: '/patient/profile', icon: 'user' },
];

export const PATIENT_FLOATING_NAV = IS_MVP_MODE ? PATIENT_FLOATING_NAV_MVP : PATIENT_FLOATING_NAV_FULL;
