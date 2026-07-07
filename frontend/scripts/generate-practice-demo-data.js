/**
 * Practice Management Module — Demo Data Generator
 * Run: node scripts/generate-practice-demo-data.js
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const PRACTICE = path.join(ROOT, 'content', 'practice');

function writeJson(name, data) {
  fs.mkdirSync(PRACTICE, { recursive: true });
  const full = path.join(PRACTICE, name);
  fs.writeFileSync(full, JSON.stringify(data, null, 2) + '\n', 'utf8');
  return full;
}

const HOSPITALS = [
  { id: 'hos-001', name: 'Hameed Latif Hospital', branch: 'Main Campus', area: 'DHA Phase 1', fee: 3500 },
  { id: 'hos-002', name: 'Mid City Hospital', branch: 'Jail Road', area: 'Jail Road', fee: 3000 },
  { id: 'hos-003', name: 'Niazi Medical Center', branch: 'Gulberg', area: 'Gulberg III', fee: 2800 },
  { id: 'hos-004', name: 'Doctors Hospital Lahore', branch: 'Main', area: 'Jail Road', fee: 4000 },
  { id: 'hos-005', name: 'Farooq Hospital', branch: 'West Wood', area: 'West Wood Colony', fee: 2500 },
];

const CONSULTATION_TYPES = [
  { id: 'ct-001', name: 'Physical Consultation', slug: 'physical', duration: 20, buffer: 5, fee: 3500, color: '#3b82f6', mode: 'clinic', prepInstructions: 'Bring previous reports and CNIC.' },
  { id: 'ct-002', name: 'Online Consultation', slug: 'online', duration: 15, buffer: 5, fee: 2500, color: '#8b5cf6', mode: 'online', prepInstructions: 'Stable internet required. Join 5 min early.' },
  { id: 'ct-003', name: 'Video Consultation', slug: 'video', duration: 20, buffer: 5, fee: 3000, color: '#06b6d4', mode: 'video', prepInstructions: 'Camera and microphone required.' },
  { id: 'ct-004', name: 'Diabetes Clinic', slug: 'diabetes', duration: 30, buffer: 10, fee: 4000, color: '#f59e0b', mode: 'clinic', prepInstructions: 'Fasting blood sugar if advised.' },
  { id: 'ct-005', name: 'Gastroenterology', slug: 'gastro', duration: 25, buffer: 5, fee: 3800, color: '#10b981', mode: 'clinic', prepInstructions: 'Bring endoscopy reports if any.' },
  { id: 'ct-006', name: 'Follow-up Visit', slug: 'follow-up', duration: 15, buffer: 5, fee: 2000, color: '#6366f1', mode: 'clinic', prepInstructions: 'Bring medication list.' },
  { id: 'ct-007', name: 'Emergency Consultation', slug: 'emergency', duration: 15, buffer: 0, fee: 5000, color: '#ef4444', mode: 'emergency', prepInstructions: 'Emergency slots — limited availability.' },
  { id: 'ct-008', name: 'Corporate Health Check', slug: 'corporate', duration: 45, buffer: 15, fee: 6000, color: '#64748b', mode: 'clinic', prepInstructions: 'Corporate ID and prior lab work.' },
];

const DAYS = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
const DAY_LABELS = { monday: 'Monday', tuesday: 'Tuesday', wednesday: 'Wednesday', thursday: 'Thursday', friday: 'Friday', saturday: 'Saturday', sunday: 'Sunday' };

function hospitalRecord(h) {
  return {
    id: h.id,
    name: h.name,
    branch: h.branch,
    address: `${h.area}, Lahore`,
    city: 'Lahore',
    province: 'Punjab',
    country: 'Pakistan',
    phone: `+92 42 ${String(1110000 + parseInt(h.id.slice(-1)) * 111).slice(0, 7)}`,
    emergency: `+92 42 ${String(1110001 + parseInt(h.id.slice(-1)) * 111).slice(0, 7)}`,
    email: `opd@${h.name.toLowerCase().replace(/[^a-z]/g, '').slice(0, 10)}.pk`,
    timezone: 'Asia/Karachi',
    consultationFeePKR: h.fee,
    departments: ['Internal Medicine', 'Diabetology', 'Gastroenterology', 'General OPD'],
    workingDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    parking: 'Available on-site',
    status: 'active',
    facilities: ['Parking', 'Pharmacy', 'Laboratory', 'Ultrasound'],
  };
}

const hospitals = { items: HOSPITALS.map(hospitalRecord) };

const clinics = {
  items: [
    { id: 'cln-001', hospitalId: 'hos-001', name: 'OPD Block A — Room 204', room: '204', floor: '2nd Floor', department: 'Internal Medicine', consultationTypeIds: ['ct-001', 'ct-006'], feePKR: 3500, status: 'active' },
    { id: 'cln-002', hospitalId: 'hos-001', name: 'Diabetes Clinic — Room 108', room: '108', floor: '1st Floor', department: 'Diabetology', consultationTypeIds: ['ct-004'], feePKR: 4000, status: 'active' },
    { id: 'cln-003', hospitalId: 'hos-002', name: 'Gastro OPD — Room 312', room: '312', floor: '3rd Floor', department: 'Gastroenterology', consultationTypeIds: ['ct-005', 'ct-001'], feePKR: 3800, status: 'active' },
    { id: 'cln-004', hospitalId: 'hos-003', name: 'General OPD — Room 15', room: '15', floor: 'Ground Floor', department: 'General OPD', consultationTypeIds: ['ct-001', 'ct-002', 'ct-006'], feePKR: 2800, status: 'active' },
    { id: 'cln-005', hospitalId: 'hos-004', name: 'PhysicianOne Suite — Room 501', room: '501', floor: '5th Floor', department: 'Internal Medicine', consultationTypeIds: ['ct-001', 'ct-003', 'ct-007', 'ct-008'], feePKR: 4000, status: 'active' },
  ],
};

const consultationTypes = { items: CONSULTATION_TYPES };

const availabilityRules = {
  items: HOSPITALS.flatMap((h, hi) =>
    DAYS.slice(0, 5 + (hi % 2)).map((day, di) => ({
      id: `ar-${h.id}-${day}`,
      hospitalId: h.id,
      dayOfWeek: day,
      label: `${DAY_LABELS[day]} — ${h.name}`,
      isActive: true,
      morningSession: { start: '09:00', end: '12:30' },
      eveningSession: di % 2 === 0 ? { start: '16:00', end: '19:00' } : null,
      breaks: [
        { type: 'prayer', start: '12:30', end: '13:00', label: 'Zuhr Prayer Break' },
        { type: 'lunch', start: '13:00', end: '14:00', label: 'Lunch Break' },
      ],
      slotDuration: 20,
      bufferMinutes: 5,
      maxPatientsPerSession: 12,
      maxPatientsPerDay: 24,
      emergencySlotsReserved: 2,
      consultationTypeIds: CONSULTATION_TYPES.slice(0, 4).map((c) => c.id),
    })),
  ),
};

const weeklySchedule = {
  doctorId: 'doc-001',
  timezone: 'Asia/Karachi',
  days: DAYS.map((day, i) => ({
    dayOfWeek: day,
    label: DAY_LABELS[day],
    isWorking: day !== 'saturday' || i < 5,
    morningSession: { start: '09:00', end: '12:30', enabled: true },
    eveningSession: { start: '16:00', end: '19:00', enabled: day !== 'friday' },
    prayerBreak: { start: '12:30', end: '13:00' },
    lunchBreak: { start: '13:00', end: '14:00' },
    slotDuration: 20,
    bufferMinutes: 5,
    maxPatients: 20,
    emergencySlots: 2,
    hospitalIds: HOSPITALS.slice(0, 2 + (i % 3)).map((h) => h.id),
  })),
};

function dateOffset(days) {
  const d = new Date('2026-06-29');
  d.setDate(d.getDate() + days);
  return d.toISOString().slice(0, 10);
}

const APT_STATUS = ['confirmed', 'completed', 'cancelled', 'no-show', 'pending', 'checked-in'];
const appointments = {
  items: Array.from({ length: 30 }, (_, i) => {
    const h = HOSPITALS[i % HOSPITALS.length];
    const ct = CONSULTATION_TYPES[i % CONSULTATION_TYPES.length];
    const dayOffset = i < 8 ? 0 : i < 18 ? i - 7 : -(i - 17);
    const hour = 9 + Math.floor((i % 8) * 1.5);
    const min = (i % 2) * 30;
    return {
      id: `apt-pr-${String(i + 1).padStart(3, '0')}`,
      patientId: `pat-${String((i % 100) + 1).padStart(3, '0')}`,
      patientName: `Patient ${i + 1}`,
      hospitalId: h.id,
      hospitalName: h.name,
      clinicId: clinics.items[i % clinics.items.length].id,
      consultationTypeId: ct.id,
      consultationType: ct.name,
      date: dateOffset(dayOffset),
      start: `${String(hour).padStart(2, '0')}:${String(min).padStart(2, '0')}`,
      end: `${String(hour).padStart(2, '0')}:${String(min + ct.duration).padStart(2, '0')}`,
      status: i < 3 ? 'confirmed' : APT_STATUS[i % APT_STATUS.length],
      mode: ct.mode,
      feePKR: ct.fee,
      isFollowUp: ct.slug === 'follow-up',
      isEmergency: ct.slug === 'emergency',
      isOnline: ct.mode === 'online' || ct.mode === 'video',
    };
  }),
};

const blockedTime = {
  items: [
    { id: 'blk-001', hospitalId: 'hos-001', title: 'Faculty Meeting', date: dateOffset(2), start: '14:00', end: '16:00', reason: 'KEMU faculty meeting', recurring: false },
    { id: 'blk-002', hospitalId: null, title: 'Teaching Block', date: dateOffset(5), start: '09:00', end: '12:00', reason: 'Medical student lecture', recurring: false },
    { id: 'blk-003', hospitalId: 'hos-002', title: 'Hospital Round', date: dateOffset(1), start: '08:00', end: '09:00', reason: 'Ward round', recurring: true, recurrence: 'weekly' },
  ],
};

const leaves = {
  items: [
    { id: 'lv-001', title: 'Annual Leave', startDate: dateOffset(14), endDate: dateOffset(16), type: 'annual', status: 'approved', notes: 'Family wedding in Islamabad' },
    { id: 'lv-002', title: 'Conference — APG', startDate: dateOffset(30), endDate: dateOffset(32), type: 'conference', status: 'approved', notes: 'Asia Pacific Gastroenterology Week' },
  ],
};

const holidays = {
  items: [
    { id: 'hol-001', name: 'Pakistan Independence Day', date: '2026-08-14', type: 'public', recurring: true },
    { id: 'hol-002', name: 'Eid ul Adha', date: '2026-06-07', endDate: '2026-06-09', type: 'eid', recurring: false },
    { id: 'hol-003', name: 'Eid ul Fitr', date: '2026-03-30', endDate: '2026-04-01', type: 'eid', recurring: false },
    { id: 'hol-004', name: 'Ashura', date: '2026-07-05', type: 'public', recurring: false },
  ],
};

const ramadanSchedule = {
  year: 2026,
  startDate: '2026-02-18',
  endDate: '2026-03-19',
  adjustedHours: {
    morningSession: { start: '09:00', end: '12:00' },
    eveningSession: { start: '20:30', end: '22:30' },
    prayerBreak: { start: '12:00', end: '12:30' },
    noLunchBreak: true,
  },
  notes: 'Ramadan adjusted schedule — evening clinics after Iftar.',
};

const capacityRules = {
  items: [
    { id: 'cap-001', hospitalId: 'hos-001', maxDailyPatients: 30, maxPerSession: 15, emergencyReserve: 2, overbookingAllowed: false },
    { id: 'cap-002', hospitalId: 'hos-002', maxDailyPatients: 25, maxPerSession: 12, emergencyReserve: 2, overbookingAllowed: false },
    { id: 'cap-003', hospitalId: null, maxDailyPatients: 50, maxPerSession: 20, emergencyReserve: 3, overbookingAllowed: false, label: 'Global daily cap' },
  ],
};

const waitingList = {
  items: [
    { id: 'wl-001', patientId: 'pat-015', patientName: 'Ahmed Malik', phone: '+92 300 215 4890', hospitalId: 'hos-001', consultationTypeId: 'ct-001', preferredDate: dateOffset(3), priority: 1, status: 'waiting', addedAt: '2026-06-28T10:00:00+05:00' },
    { id: 'wl-002', patientId: 'pat-022', patientName: 'Fatima Khan', phone: '+92 301 882 3341', hospitalId: 'hos-001', consultationTypeId: 'ct-004', preferredDate: dateOffset(3), priority: 2, status: 'waiting', addedAt: '2026-06-28T14:30:00+05:00' },
    { id: 'wl-003', patientId: 'pat-031', patientName: 'Hassan Raza', phone: '+92 302 991 2200', hospitalId: 'hos-002', consultationTypeId: 'ct-006', preferredDate: dateOffset(5), priority: 1, status: 'waiting', addedAt: '2026-06-29T09:00:00+05:00' },
  ],
};

const pricing = {
  items: HOSPITALS.flatMap((h) =>
    CONSULTATION_TYPES.map((ct) => ({
      id: `prc-${h.id}-${ct.id}`,
      hospitalId: h.id,
      hospitalName: h.name,
      consultationTypeId: ct.id,
      consultationType: ct.name,
      feePKR: Math.round(ct.fee * (h.fee / 3500)),
      currency: 'PKR',
      effectiveFrom: '2026-01-01',
      status: 'active',
    })),
  ),
};

const whatsappTemplates = {
  items: [
    { id: 'wa-001', type: 'appointment_confirmation', name: 'Appointment Confirmation', body: 'Assalam-o-Alaikum {{patient_name}}, your appointment with Dr. Mohsin Masud is confirmed for {{date}} at {{time}} at {{hospital}}. Fee: PKR {{fee}}. PhysicianOne', variables: ['patient_name', 'date', 'time', 'hospital', 'fee'], status: 'active' },
    { id: 'wa-002', type: 'appointment_reminder', name: 'Appointment Reminder', body: 'Reminder: You have an appointment tomorrow {{date}} at {{time}} with Dr. Mohsin Masud at {{hospital}}. Reply YES to confirm.', variables: ['date', 'time', 'hospital'], status: 'active' },
    { id: 'wa-003', type: 'rescheduled', name: 'Appointment Rescheduled', body: 'Your appointment has been rescheduled to {{new_date}} at {{new_time}} at {{hospital}}. — PhysicianOne', variables: ['new_date', 'new_time', 'hospital'], status: 'active' },
    { id: 'wa-004', type: 'doctor_on_leave', name: 'Doctor On Leave', body: 'Dr. Mohsin Masud will be unavailable from {{start_date}} to {{end_date}}. Please reschedule via PhysicianOne portal.', variables: ['start_date', 'end_date'], status: 'active' },
    { id: 'wa-005', type: 'cancelled', name: 'Appointment Cancelled', body: 'Your appointment on {{date}} at {{time}} has been cancelled. Book a new slot at physicianone.pk', variables: ['date', 'time'], status: 'active' },
    { id: 'wa-006', type: 'follow_up_reminder', name: 'Follow-up Reminder', body: 'Time for your follow-up visit with Dr. Mohsin Masud. Last visit: {{last_visit}}. Book at {{hospital}} — PhysicianOne', variables: ['last_visit', 'hospital'], status: 'active' },
    { id: 'wa-007', type: 'broadcast', name: 'Health Broadcast', body: '{{message}} — Dr. Mohsin Masud | PhysicianOne', variables: ['message'], status: 'active' },
  ],
};

const notificationRules = {
  items: [
    { id: 'nr-001', event: 'appointment_booked', channels: ['whatsapp', 'email', 'in_app'], timing: 'immediate', enabled: true },
    { id: 'nr-002', event: 'appointment_reminder', channels: ['whatsapp', 'sms'], timing: '24h_before', enabled: true },
    { id: 'nr-003', event: 'appointment_cancelled', channels: ['whatsapp', 'in_app'], timing: 'immediate', enabled: true },
    { id: 'nr-004', event: 'follow_up_due', channels: ['whatsapp'], timing: '7d_after_visit', enabled: true },
  ],
};

const departments = {
  items: [
    { id: 'dept-001', name: 'Internal Medicine', hospitalIds: ['hos-001', 'hos-002', 'hos-004'], head: 'Dr. Mohsin Masud', status: 'active' },
    { id: 'dept-002', name: 'Diabetology', hospitalIds: ['hos-001', 'hos-003'], head: 'Dr. Mohsin Masud', status: 'active' },
    { id: 'dept-003', name: 'Gastroenterology', hospitalIds: ['hos-002', 'hos-004'], head: 'Dr. Mohsin Masud', status: 'active' },
    { id: 'dept-004', name: 'General OPD', hospitalIds: HOSPITALS.map((h) => h.id), head: 'OPD Coordinator', status: 'active' },
  ],
};

const exceptions = {
  items: [
    { id: 'exc-001', date: dateOffset(7), hospitalId: 'hos-001', type: 'extended_hours', morningSession: null, eveningSession: { start: '16:00', end: '21:00' }, reason: 'Extra clinic — high demand' },
    { id: 'exc-002', date: dateOffset(10), hospitalId: null, type: 'closed', reason: 'National holiday observance' },
  ],
};

const settings = {
  timezone: 'Asia/Karachi',
  currency: 'PKR',
  defaultSlotDuration: 20,
  defaultBuffer: 5,
  bookingLeadTimeHours: 2,
  cancellationPolicyHours: 24,
  followUpIntervals: [7, 15, 30, 60, 90],
  brandName: 'PhysicianOne',
  doctorName: 'Dr. Mohsin Masud',
};

const analytics = {
  overview: {
    totalAppointments: 1247,
    noShowRate: 4.2,
    utilizationRate: 78,
    revenuePKR: 4850000,
    waitingListCount: 3,
    hospitalsActive: 5,
  },
  byHospital: HOSPITALS.map((h, i) => ({
    hospitalId: h.id,
    name: h.name,
    appointments: 200 + i * 45,
    revenuePKR: (200 + i * 45) * h.fee,
    utilization: 70 + i * 3,
  })),
  monthlyTrend: [
    { month: 'Jan', appointments: 180, revenuePKR: 540000 },
    { month: 'Feb', appointments: 195, revenuePKR: 585000 },
    { month: 'Mar', appointments: 210, revenuePKR: 630000 },
    { month: 'Apr', appointments: 225, revenuePKR: 675000 },
    { month: 'May', appointments: 240, revenuePKR: 720000 },
    { month: 'Jun', appointments: 197, revenuePKR: 591000 },
  ],
};

const dashboard = {
  todayDate: '2026-06-29',
  stats: {
    todayAppointments: 8,
    availableSlots: 14,
    bookedSlots: 8,
    blockedSlots: 2,
    emergencySlots: 2,
    waitingListCount: 3,
    revenueTodayPKR: 28000,
    capacityUsedPercent: 57,
  },
  upcomingClinics: clinics.items.slice(0, 3).map((c) => ({
    ...c,
    nextDate: dateOffset(0),
    hospitalName: HOSPITALS.find((h) => h.id === c.hospitalId)?.name,
  })),
  recentAppointments: appointments.items.slice(0, 5),
  upcomingLeaves: leaves.items,
  upcomingHolidays: holidays.items.filter((h) => h.date >= '2026-06-29').slice(0, 2),
};

[
  ['hospitals.json', hospitals],
  ['clinics.json', clinics],
  ['consultation-types.json', consultationTypes],
  ['availability-rules.json', availabilityRules],
  ['weekly-schedule.json', weeklySchedule],
  ['appointments.json', appointments],
  ['blocked-time.json', blockedTime],
  ['leaves.json', leaves],
  ['holidays.json', holidays],
  ['ramadan-schedule.json', ramadanSchedule],
  ['capacity-rules.json', capacityRules],
  ['waiting-list.json', waitingList],
  ['pricing.json', pricing],
  ['whatsapp-templates.json', whatsappTemplates],
  ['notification-rules.json', notificationRules],
  ['departments.json', departments],
  ['exceptions.json', exceptions],
  ['settings.json', settings],
  ['analytics.json', analytics],
  ['dashboard.json', dashboard],
].forEach(([name, data]) => writeJson(name, data));

console.log('Practice demo data generated in content/practice/');
