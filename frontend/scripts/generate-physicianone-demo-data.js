/**
 * Phase 1.7.1 — PhysicianOne Premium Demo Data Generator
 * Run: node scripts/generate-physicianone-demo-data.js
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const CONTENT = path.join(ROOT, 'content');

function writeJson(relPath, data) {
  const full = path.join(CONTENT, relPath);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, JSON.stringify(data, null, 2) + '\n', 'utf8');
  return full;
}

const DOCTOR = 'Dr. Mohsin Masud';
const BRAND = 'PhysicianOne';

const HOSPITALS = [
  { id: 'hos-001', name: 'Hameed Latif Hospital', area: 'DHA Phase 1', city: 'Lahore', lat: 31.4697, lng: 74.3574, phone: '+92 42 111 111 456', emergency: '+92 42 111 111 457', fee: 3500 },
  { id: 'hos-002', name: 'Mid City Hospital', area: 'Jail Road', city: 'Lahore', lat: 31.5433, lng: 74.3056, phone: '+92 42 111 000 200', emergency: '+92 42 111 000 201', fee: 3000 },
  { id: 'hos-003', name: 'Niazi Medical Center', area: 'Gulberg III', city: 'Lahore', lat: 31.5102, lng: 74.3441, phone: '+92 42 3575 0000', emergency: '+92 42 3575 0001', fee: 2800 },
  { id: 'hos-004', name: 'Doctors Hospital Lahore', area: 'Jail Road', city: 'Lahore', lat: 31.5289, lng: 74.3123, phone: '+92 42 111 000 044', emergency: '+92 42 111 000 045', fee: 4000 },
  { id: 'hos-005', name: 'Farooq Hospital', area: 'West Wood Colony', city: 'Lahore', lat: 31.4921, lng: 74.3812, phone: '+92 42 111 000 377', emergency: '+92 42 111 000 378', fee: 2500 },
  { id: 'hos-006', name: 'National Hospital', area: 'DHA Phase 2', city: 'Lahore', lat: 31.4621, lng: 74.4012, phone: '+92 42 111 000 600', emergency: '+92 42 111 000 601', fee: 3200 },
  { id: 'hos-007', name: 'Shaukat Khanum Memorial Cancer Hospital', area: 'Johar Town', city: 'Lahore', lat: 31.4678, lng: 74.2891, phone: '+92 42 3590 5000', emergency: '+92 42 3590 5001', fee: 0 },
  { id: 'hos-008', name: 'Services Hospital', area: 'Jail Road', city: 'Lahore', lat: 31.5512, lng: 74.3211, phone: '+92 42 9920 3800', emergency: '+92 42 9920 3801', fee: 1500 },
  { id: 'hos-009', name: 'Jinnah Hospital', area: 'Ferozepur Road', city: 'Lahore', lat: 31.4712, lng: 74.3012, phone: '+92 42 9920 4000', emergency: '+92 42 9920 4001', fee: 1200 },
  { id: 'hos-010', name: 'Mayo Hospital', area: 'Anarkali', city: 'Lahore', lat: 31.5612, lng: 74.3123, phone: '+92 42 9920 4100', emergency: '+92 42 9920 4101', fee: 1000 },
];

const CITIES = ['Lahore', 'Kasur', 'Sheikhupura', 'Faisalabad', 'Islamabad', 'Rawalpindi', 'Multan', 'Sahiwal', 'Okara', 'Gujranwala', 'Sialkot', 'Bahawalpur'];
const FIRST = ['Muhammad', 'Ahmed', 'Fatima', 'Ayesha', 'Hassan', 'Zainab', 'Usman', 'Sana', 'Bilal', 'Hina', 'Ali', 'Maryam', 'Omar', 'Sadia', 'Imran', 'Nadia', 'Kamran', 'Rabia', 'Tariq', 'Amna'];
const LAST = ['Khan', 'Malik', 'Butt', 'Sheikh', 'Raza', 'Iqbal', 'Hussain', 'Abbas', 'Qureshi', 'Chaudhry', 'Siddiqui', 'Mirza', 'Akhtar', 'Yousaf', 'Nawaz', 'Bashir', 'Tahir', 'Javed', 'Aslam', 'Farooq'];
const CONDITIONS = ['Type 2 Diabetes Mellitus', 'Hypertension', 'Fatty Liver Disease', 'GERD', 'Peptic Ulcer Disease', 'IBS', 'Hepatitis B', 'Dyslipidemia', 'Anemia', 'Hypothyroidism', 'Obesity', 'Chronic Kidney Disease Stage 2'];
const BLOOD = ['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'];
const APT_TYPES = ['Follow-up', 'New Consultation', 'Urgent', 'Telehealth', 'Clinic Visit', 'Emergency', 'Online'];
const APT_STATUS = ['confirmed', 'checked-in', 'pending', 'completed', 'cancelled', 'no-show'];

function pick(arr, i) { return arr[i % arr.length]; }
function pad(n, w = 3) { return String(n).padStart(w, '0'); }
function cnic(i) {
  const a = 35201 + (i % 89);
  const b = 1000000 + i * 137;
  const c = i % 9;
  return `${a}-${String(b).slice(0, 7)}-${c}`;
}
function phone(i) {
  const prefixes = ['300', '301', '302', '303', '304', '305', '306', '307', '308', '309', '310', '311', '312', '313', '314', '315', '316', '317', '318', '319', '320', '321', '322', '323', '324', '325', '330', '331', '332', '333', '334', '335'];
  const p = prefixes[i % prefixes.length];
  const n = String(1000000 + (i * 7919) % 9000000).slice(0, 7);
  return `+92 ${p} ${n.slice(0, 3)} ${n.slice(3)}`;
}
function dateOffset(days) {
  const d = new Date('2026-06-29');
  d.setDate(d.getDate() + days);
  return d.toISOString().slice(0, 10);
}
function timeSlot(i) {
  const h = 9 + Math.floor(i / 4);
  const m = (i % 4) * 15;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}

// --- Hospitals ---
function buildHospital(h) {
  return {
    id: h.id,
    name: h.name,
    location: `${h.area}, ${h.city}`,
    address: `${h.area}, ${h.city}, Punjab, Pakistan`,
    phone: h.phone,
    emergency: h.emergency,
    reception: h.phone,
    email: `reception@${h.name.toLowerCase().replace(/[^a-z]/g, '').slice(0, 12)}.pk`,
    image: { src: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800&h=500&fit=crop', alt: `${h.name} building` },
    map: { lat: h.lat, lng: h.lng, placeholder: true },
    departments: ['Internal Medicine', 'Diabetology', 'Gastroenterology', 'General OPD', 'Laboratory'],
    facilities: ['Parking', 'Pharmacy', 'Laboratory', 'Ultrasound', 'Emergency'],
    consultationTimings: 'Mon–Sat: 9:00 AM – 5:00 PM',
    consultationFeePKR: h.fee,
    hours: 'Mon–Sat: 9:00 AM – 5:00 PM',
    parking: 'Available on-site',
    appointmentSlots: ['09:00', '09:30', '10:00', '10:30', '11:00', '11:30', '14:00', '14:30', '15:00', '15:30'],
    statistics: { beds: 150 + (parseInt(h.id.slice(-1)) * 30), dailyOPD: 200 + parseInt(h.id.slice(-1)) * 25, satisfaction: 4.2 + (parseInt(h.id.slice(-1)) * 0.05) },
  };
}

const hospitalItems = HOSPITALS.map(buildHospital);
writeJson('public/hospitals.json', { items: hospitalItems });
writeJson('doctor/hospitals.json', {
  items: hospitalItems.map((h) => ({
    ...h,
    doctorSchedule: {
      days: ['Monday', 'Wednesday', 'Friday'].slice(0, 1 + (parseInt(h.id.slice(-1)) % 3)),
      time: '10:00 AM – 2:00 PM',
      room: `OPD-${parseInt(h.id.slice(-2))}`,
    },
  })),
});

// --- Patients (100) ---
const patients = Array.from({ length: 100 }, (_, i) => {
  const fn = pick(FIRST, i);
  const ln = pick(LAST, i + 3);
  const name = `${fn} ${ln}`;
  const age = 8 + (i * 7) % 72;
  const gender = i % 3 === 0 ? 'Female' : 'Male';
  const city = pick(CITIES, i);
  const h = pick(HOSPITALS, i);
  const height = 145 + (i % 45);
  const weight = 48 + (i % 55);
  const bmi = Math.round((weight / ((height / 100) ** 2)) * 10) / 10;
  return {
    id: `pat-${pad(i + 1)}`,
    patientId: `PO-${2026}-${pad(i + 1)}`,
    name,
    age,
    gender,
    phone: phone(i),
    email: `${fn.toLowerCase()}.${ln.toLowerCase()}${i % 10}@email.pk`,
    cnic: cnic(i),
    city,
    address: `House ${10 + (i % 90)}, Block ${String.fromCharCode(65 + (i % 6))}, ${city}`,
    bloodGroup: pick(BLOOD, i),
    heightCm: height,
    weightKg: weight,
    bmi,
    condition: pick(CONDITIONS, i),
    medicalHistory: [pick(CONDITIONS, i), ...(i % 4 === 0 ? [pick(CONDITIONS, i + 5)] : [])],
    diabetes: i % 5 === 0,
    hypertension: i % 3 === 0,
    medications: i % 2 === 0 ? ['Metformin 500mg', 'Amlodipine 5mg'] : ['Omeprazole 20mg'],
    allergies: i % 7 === 0 ? ['Penicillin'] : [],
    insurance: i % 4 === 0 ? 'EFU Health Insurance' : 'Self-pay',
    emergencyContact: { name: `${pick(FIRST, i + 7)} ${ln}`, relation: i % 2 === 0 ? 'Spouse' : 'Sibling', phone: phone(i + 50) },
    lastVisit: dateOffset(-(i % 60)),
    hospital: h.name,
    hospitalId: h.id,
    status: i % 12 === 0 ? 'inactive' : 'active',
    riskLevel: i % 9 === 0 ? 'high' : i % 4 === 0 ? 'moderate' : 'low',
    visitHistory: [
      { date: dateOffset(-(i % 60)), type: 'OPD', hospital: h.name },
      { date: dateOffset(-(i % 60 + 30)), type: 'Follow-up', hospital: h.name },
    ],
    followUp: { date: dateOffset(7 + (i % 14)), reason: 'Routine review' },
  };
});
writeJson('doctor/patients.json', { items: patients });

// --- Appointments (doctor: 75) ---
const doctorAppointments = Array.from({ length: 75 }, (_, i) => {
  const p = patients[i % patients.length];
  const h = HOSPITALS[i % HOSPITALS.length];
  const dayOffset = Math.floor(i / 8) - 3;
  return {
    id: `apt-${pad(i + 1)}`,
    patientId: p.id,
    patientName: p.name,
    patientAge: p.age,
    type: pick(APT_TYPES, i),
    status: pick(APT_STATUS, i),
    mode: i % 5 === 0 ? 'online' : 'clinic',
    hospitalId: h.id,
    hospital: h.name,
    date: dateOffset(dayOffset),
    time: timeSlot(i),
    duration: 20 + (i % 3) * 10,
    reason: p.condition + ' review',
    notes: i % 4 === 0 ? 'Fasting blood sample required' : '',
  };
});
writeJson('doctor/appointments.json', { items: doctorAppointments });

// Patient portal appointments (demo patient pat-001 perspective + history)
const demoPatient = patients[0];
writeJson('patient/appointments.json', {
  items: [
    ...doctorAppointments.filter((a) => a.patientId === demoPatient.id).slice(0, 4),
    ...doctorAppointments.slice(0, 12).map((a, i) => ({
      id: `papt-${pad(i + 1)}`,
      doctorName: DOCTOR,
      hospital: a.hospital,
      date: a.date,
      time: a.time,
      type: a.type,
      status: a.status,
      reason: a.reason,
    })),
  ],
});

// --- Prescriptions ---
writeJson('patient/prescriptions.json', {
  items: [
    { id: 'rx-001', date: '2026-06-20', diagnosis: 'Type 2 Diabetes Mellitus', doctor: DOCTOR, medicines: [{ name: 'Metformin', dosage: '500mg', morning: 1, afternoon: 0, night: 1, instructions: 'After meals' }, { name: 'Glimepiride', dosage: '2mg', morning: 1, afternoon: 0, night: 0, instructions: 'Before breakfast' }], reviewDate: '2026-07-20' },
    { id: 'rx-002', date: '2026-05-15', diagnosis: 'Hypertension', doctor: DOCTOR, medicines: [{ name: 'Amlodipine', dosage: '5mg', morning: 1, afternoon: 0, night: 0, instructions: 'Once daily' }, { name: 'Losartan', dosage: '50mg', morning: 0, afternoon: 0, night: 1, instructions: 'At bedtime' }], reviewDate: '2026-06-15' },
    { id: 'rx-003', date: '2026-04-10', diagnosis: 'GERD', doctor: DOCTOR, medicines: [{ name: 'Omeprazole', dosage: '20mg', morning: 1, afternoon: 0, night: 0, instructions: 'Before breakfast' }], reviewDate: '2026-05-10' },
    { id: 'rx-004', date: '2026-03-22', diagnosis: 'Dyslipidemia', doctor: DOCTOR, medicines: [{ name: 'Atorvastatin', dosage: '20mg', morning: 0, afternoon: 0, night: 1, instructions: 'After dinner' }], reviewDate: '2026-06-22' },
    { id: 'rx-005', date: '2026-02-14', diagnosis: 'Fatty Liver Disease', doctor: DOCTOR, medicines: [{ name: 'Ursodeoxycholic Acid', dosage: '300mg', morning: 1, afternoon: 1, night: 1, instructions: 'With meals' }, { name: 'Vitamin E', dosage: '400 IU', morning: 1, afternoon: 0, night: 0, instructions: 'Once daily' }], reviewDate: '2026-05-14' },
    { id: 'rx-006', date: '2026-01-08', diagnosis: 'Peptic Ulcer Disease', doctor: DOCTOR, medicines: [{ name: 'Pantoprazole', dosage: '40mg', morning: 1, afternoon: 0, night: 0, instructions: 'Empty stomach' }, { name: 'Sucralfate', dosage: '1g', morning: 1, afternoon: 1, night: 1, instructions: 'Before meals' }], reviewDate: '2026-02-08' },
  ],
});

// --- Lab Reports ---
const reportTypes = [
  { title: 'HbA1c', type: 'Lab', values: '7.2%', normal: '4.0–5.6%' },
  { title: 'CBC', type: 'Lab', values: 'Hb 12.8 g/dL', normal: '12–16 g/dL' },
  { title: 'LFT', type: 'Lab', values: 'ALT 42 U/L', normal: '< 40 U/L' },
  { title: 'RFT', type: 'Lab', values: 'Creatinine 0.9 mg/dL', normal: '0.7–1.2 mg/dL' },
  { title: 'Lipid Profile', type: 'Lab', values: 'LDL 118 mg/dL', normal: '< 100 mg/dL' },
  { title: 'FBS', type: 'Lab', values: '142 mg/dL', normal: '70–100 mg/dL' },
  { title: 'RBS', type: 'Lab', values: '198 mg/dL', normal: '< 140 mg/dL' },
  { title: 'Abdominal Ultrasound', type: 'Imaging', values: 'Grade I fatty liver', normal: '—' },
  { title: 'Upper GI Endoscopy', type: 'Procedure', values: 'Mild antral gastritis', normal: '—' },
];
writeJson('patient/reports.json', {
  items: reportTypes.map((r, i) => ({
    id: `rep-${pad(i + 1)}`,
    title: r.title,
    date: dateOffset(-(i * 18 + 5)),
    type: r.type,
    hospital: pick(HOSPITALS, i).name,
    size: `${120 + i * 45} KB`,
    results: r.values,
    referenceRange: r.normal,
    orderedBy: DOCTOR,
  })),
});

// --- Invoices ---
writeJson('patient/invoices.json', {
  items: [
    { id: 'inv-001', number: 'INV-2026-0847', date: '2026-06-20', description: 'Internal Medicine Consultation', amount: 3500, currency: 'PKR', status: 'paid', hospital: 'Hameed Latif Hospital' },
    { id: 'inv-002', number: 'INV-2026-0723', date: '2026-05-15', description: 'Follow-up Visit', amount: 2500, currency: 'PKR', status: 'paid', hospital: 'Mid City Hospital' },
    { id: 'inv-003', number: 'INV-2026-0591', date: '2026-04-10', description: 'Initial Consultation + Labs', amount: 8500, currency: 'PKR', status: 'paid', hospital: 'Doctors Hospital Lahore' },
    { id: 'inv-004', number: 'INV-2026-0412', date: '2026-03-22', description: 'Endoscopy Procedure', amount: 15000, currency: 'PKR', status: 'pending', hospital: 'Farooq Hospital' },
    { id: 'inv-005', number: 'INV-2026-0318', date: '2026-02-14', description: 'Diabetes Package', amount: 6200, currency: 'PKR', status: 'paid', hospital: 'Niazi Medical Center' },
    { id: 'inv-006', number: 'INV-2026-0205', date: '2026-01-08', description: 'Teleconsultation', amount: 2000, currency: 'PKR', status: 'paid', hospital: 'PhysicianOne Clinic' },
  ],
});

// --- Medical History ---
writeJson('patient/history.json', {
  items: [
    { id: 'hist-001', date: '2024-03-15', title: 'Diagnosed Type 2 Diabetes', category: 'Diagnosis', hospital: 'Hameed Latif Hospital', notes: 'HbA1c 8.1% at presentation' },
    { id: 'hist-002', date: '2024-06-20', title: 'Started Metformin therapy', category: 'Treatment', hospital: 'Hameed Latif Hospital', notes: 'Lifestyle counselling provided' },
    { id: 'hist-003', date: '2025-01-10', title: 'Hypertension identified', category: 'Diagnosis', hospital: 'Mid City Hospital', notes: 'BP 148/92 mmHg' },
    { id: 'hist-004', date: '2025-04-05', title: 'Fatty liver on ultrasound', category: 'Investigation', hospital: 'Doctors Hospital Lahore', notes: 'Advised weight reduction' },
    { id: 'hist-005', date: '2025-09-18', title: 'GERD symptoms controlled', category: 'Treatment', hospital: 'Niazi Medical Center', notes: 'PPI therapy effective' },
    { id: 'hist-006', date: '2026-02-14', title: 'Endoscopy — mild gastritis', category: 'Procedure', hospital: 'Farooq Hospital', notes: 'H. pylori negative' },
  ],
});

// --- Messages ---
writeJson('patient/messages.json', {
  items: [
    { id: 'msg-001', from: DOCTOR, subject: 'Follow-up reminder', preview: 'Please bring your latest HbA1c report for Monday appointment.', date: '2026-06-28', read: false },
    { id: 'msg-002', from: 'Hameed Latif Hospital Reception', subject: 'Appointment confirmed', preview: 'Your appointment on July 5 at 10:00 AM is confirmed.', date: '2026-06-25', read: true },
    { id: 'msg-003', from: DOCTOR, subject: 'Prescription update', preview: 'Metformin dose adjusted. Please review updated prescription.', date: '2026-06-20', read: true },
    { id: 'msg-004', from: 'PhysicianOne Support', subject: 'Lab report uploaded', preview: 'Your Lipid Profile report is now available in the portal.', date: '2026-06-18', read: true },
    { id: 'msg-005', from: DOCTOR, subject: 'Ramadan health advisory', preview: 'Guidelines for diabetes management during fasting.', date: '2026-03-01', read: true },
  ],
});

// --- Students (40) ---
const studentNames = Array.from({ length: 40 }, (_, i) => ({
  id: `stu-${pad(i + 1)}`,
  rollNumber: `MBBS-${2022 + (i % 3)}-${pad(i + 1)}`,
  name: `${pick(FIRST, i + 2)} ${pick(LAST, i + 5)}`,
  batch: 'MBBS Batch 2022',
  institution: 'King Edward Medical University, Lahore',
  city: pick(CITIES, i),
  email: `student${i + 1}@kemu.edu.pk`,
  phone: phone(i + 100),
  course: pick(['Internal Medicine', 'Diabetology Elective', 'Gastroenterology Rotation'], i),
  attendance: 72 + (i % 25),
  progress: 40 + (i % 55),
  assignmentsCompleted: 8 + (i % 12),
  averageScore: 65 + (i % 30),
}));
writeJson('student/students.json', { items: studentNames });

// --- Courses ---
writeJson('student/courses.json', {
  items: [
    { id: 'crs-001', title: 'Internal Medicine — Foundations', code: 'MED-301', instructor: DOCTOR, progress: 72, modules: 10, completedModules: 7, students: 40, status: 'active', thumbnail: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=400&h=240&fit=crop' },
    { id: 'crs-002', title: 'Diabetes Mellitus — Clinical Approach', code: 'MED-302', instructor: DOCTOR, progress: 45, modules: 8, completedModules: 4, students: 38, status: 'active', thumbnail: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=400&h=240&fit=crop' },
    { id: 'crs-003', title: 'Gastroenterology for Undergraduates', code: 'MED-303', instructor: DOCTOR, progress: 60, modules: 9, completedModules: 5, students: 35, status: 'active', thumbnail: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400&h=240&fit=crop' },
    { id: 'crs-004', title: 'Emergency Medicine Essentials', code: 'MED-304', instructor: DOCTOR, progress: 100, modules: 6, completedModules: 6, students: 42, status: 'completed', thumbnail: 'https://images.unsplash.com/photo-1587351021759-3e566b6adf7c?w=400&h=240&fit=crop' },
    { id: 'crs-005', title: 'Cardiology Basics', code: 'MED-305', instructor: DOCTOR, progress: 30, modules: 7, completedModules: 2, students: 40, status: 'active', thumbnail: 'https://images.unsplash.com/photo-1538108149393-fbbd81895907?w=400&h=240&fit=crop' },
  ],
});

// --- Lectures ---
const lectureTopics = [
  'Diabetes Mellitus — Pathophysiology', 'Diabetes Mellitus — Management', 'Hypertension — Guidelines', 'Fatty Liver Disease', 'Hepatitis B & C Overview',
  'GERD — Diagnosis & Treatment', 'Peptic Ulcer Disease', 'IBS — Rome IV Criteria', 'Internal Medicine — Fever Workup', 'Cardiology Basics — ECG',
  'Emergency Medicine — ACLS Overview', 'Diabetes — Insulin Therapy', 'Hypertension — Resistant Cases', 'NAFLD to NASH Progression', 'Hepatitis — Serology',
  'GERD — PPI Therapy', 'H. pylori Management', 'IBS — Dietary Approach', 'Anemia Workup', 'Acute Abdomen Assessment',
];
writeJson('student/lectures.json', {
  items: lectureTopics.map((title, i) => ({
    id: `lec-${pad(i + 1)}`,
    title,
    courseId: `crs-${pad((i % 5) + 1, 3).replace(/^0+/, '')}`.replace('crs-1', 'crs-001').replace('crs-2', 'crs-002').replace('crs-3', 'crs-003').replace('crs-4', 'crs-004').replace('crs-5', 'crs-005'),
    duration: `${35 + (i % 25)}:${String((i * 7) % 60).padStart(2, '0')}`,
    progress: i < 8 ? 100 : i < 14 ? 50 + (i % 40) : 0,
    module: `Module ${1 + Math.floor(i / 4)}`,
    videoUrl: 'https://www.youtube.com/watch?v=placeholder',
    zoomUrl: 'https://zoom.us/j/placeholder',
    slides: `/downloads/lecture-${pad(i + 1)}-slides.pdf`,
    notes: `/downloads/lecture-${pad(i + 1)}-notes.pdf`,
  })).map((l, i) => ({ ...l, courseId: ['crs-001', 'crs-002', 'crs-003', 'crs-004', 'crs-005'][i % 5] })),
});

// --- Assignments (25) ---
const asgStatuses = ['pending', 'submitted', 'late', 'reviewed', 'graded'];
writeJson('student/assignments.json', {
  items: Array.from({ length: 25 }, (_, i) => ({
    id: `asg-${pad(i + 1)}`,
    title: [
      'Diabetes Case Study — Newly Diagnosed Patient', 'Hypertension Protocol Review', 'Fatty Liver Ultrasound Interpretation',
      'GERD vs PUD Differentiation', 'Hepatitis Serology Worksheet', 'IBS Management Plan', 'Internal Medicine Ward Round Notes',
      'Emergency Triage Scenarios', 'Cardiology ECG — 5 Cases', 'Peptic Ulcer H. pylori Flowchart',
      'Diabetes Insulin Regimen Design', 'Hypertension Drug Selection', 'LFT Abnormality Algorithm', 'Endoscopy Report Analysis',
      'Fever of Unknown Origin', 'Diabetic Foot Examination', 'NAFLD Lifestyle Prescription', 'Acute GI Bleed Protocol',
      'Oral Hypoglycemic Comparison', 'Resistant Hypertension Workup', 'Celiac vs IBS Distinction', 'CKD Staging Exercise',
      'Dyslipidemia Guidelines', 'Acute Pancreatitis Scoring', 'Medical Ethics Case Discussion',
    ][i],
    courseId: ['crs-001', 'crs-002', 'crs-003', 'crs-004', 'crs-005'][i % 5],
    dueDate: dateOffset(5 + i * 2),
    status: pick(asgStatuses, i),
    maxScore: 100,
    score: i % 3 !== 0 ? 70 + (i % 28) : undefined,
    feedback: i % 3 !== 0 ? 'Good clinical reasoning. Review guideline references.' : undefined,
    submitted: i % 3 !== 0,
    attachment: i % 2 === 0 ? `/uploads/asg-${pad(i + 1)}.pdf` : undefined,
  })),
});

// --- MCQs (250 across topics) ---
const MCQ_TOPICS = [
  { slug: 'diabetes-mellitus', topic: 'Diabetes Mellitus', count: 42 },
  { slug: 'hypertension', topic: 'Hypertension', count: 42 },
  { slug: 'gastroenterology', topic: 'Gastroenterology', count: 42 },
  { slug: 'internal-medicine', topic: 'Internal Medicine', count: 42 },
  { slug: 'cardiology-basics', topic: 'Cardiology Basics', count: 42 },
  { slug: 'emergency-medicine', topic: 'Emergency Medicine', count: 40 },
];

const MCQ_POOLS = {
  'Diabetes Mellitus': [
    ['Diagnostic criterion for diabetes (fasting plasma glucose)?', ['≥ 100 mg/dL', '≥ 126 mg/dL', '≥ 140 mg/dL', '≥ 160 mg/dL'], 1],
    ['First-line oral agent for type 2 diabetes without contraindication?', ['Glimepiride', 'Metformin', 'Pioglitazone', 'Sitagliptin'], 1],
    ['Target HbA1c for most non-pregnant adults?', ['< 5.5%', '< 6.0%', '< 7.0%', '< 8.5%'], 2],
    ['Most common acute complication of uncontrolled diabetes?', ['DKA', 'HHS', 'Hypoglycemia', 'Lactic acidosis'], 2],
    ['Diabetic nephropathy earliest detectable sign?', ['Proteinuria', 'Elevated creatinine', 'Microalbuminuria', 'Hypertension'], 2],
  ],
  'Hypertension': [
    ['Stage 1 hypertension (JNC/AHA) is defined as?', ['< 120/80', '120-129/<80', '130-139 or 80-89', '≥ 140/90'], 2],
    ['First-line for uncomplicated hypertension in Pakistan context?', ['Beta-blocker', 'Thiazide or CCB', 'Alpha-blocker', 'Clonidine'], 1],
    ['Secondary hypertension workup indicated when?', ['Age > 40', 'Resistant HTN', 'Family history', 'Mild elevation'], 1],
    ['Hypertensive emergency requires BP reduction within?', ['24 hours', '1 hour', '1 week', '1 month'], 1],
    ['ACE inhibitor contraindicated in?', ['Diabetes', 'Pregnancy', 'CKD', 'Heart failure'], 1],
  ],
  'Gastroenterology': [
    ['Most common cause of chronic liver disease in Pakistan?', ['Hepatitis C', 'Alcohol', 'Autoimmune', 'Wilson disease'], 0],
    ['GERD diagnosis gold standard?', ['Barium swallow', 'pH monitoring', 'Upper endoscopy', 'CT abdomen'], 2],
    ['H. pylori first-line eradication in Pakistan?', ['Single antibiotic', 'Triple therapy', 'Quadruple therapy only', 'No treatment'], 1],
    ['IBS diagnosis is primarily?', ['Radiological', 'Endoscopic', 'Clinical (Rome criteria)', 'Serological'], 2],
    ['NAFLD associated most strongly with?', ['Hypothyroidism', 'Metabolic syndrome', 'Celiac disease', 'IBD'], 1],
  ],
  'Internal Medicine': [
    ['Most common cause of community-acquired pneumonia?', ['Viral', 'Streptococcus pneumoniae', 'Klebsiella', 'TB'], 1],
    ['Iron deficiency anemia — first investigation?', ['Bone marrow', 'Serum ferritin', 'Hb electrophoresis', 'Coombs test'], 1],
    ['Fever of unknown origin duration criterion?', ['> 3 days', '> 1 week', '> 3 weeks', '> 3 months'], 2],
    ['Hypothyroidism most sensitive screening test?', ['T3', 'T4', 'TSH', 'Anti-TPO only'], 2],
    ['CKD stage 3 is eGFR?', ['≥ 90', '60-89', '30-59', '< 30'], 2],
  ],
  'Cardiology Basics': [
    ['Normal resting heart rate range?', ['40-60', '60-100', '100-120', '120-140'], 1],
    ['STEMI management priority?', ['Oral beta-blocker', 'Reperfusion therapy', 'Diuretics', 'Antibiotics'], 1],
    ['Atrial fibrillation increases risk of?', ['Seizure', 'Stroke', 'Pancreatitis', 'Cirrhosis'], 1],
    ['JVP reflects pressure in?', ['Pulmonary artery', 'Right atrium', 'Left ventricle', 'Aorta'], 1],
    ['First heart sound (S1) corresponds to?', ['Aortic valve closure', 'Mitral/tricuspid closure', 'Pulmonary closure', 'Ventricular filling'], 1],
  ],
  'Emergency Medicine': [
    ['ABCDE approach — first priority?', ['Circulation', 'Airway', 'Disability', 'Exposure'], 1],
    ['Anaphylaxis first-line treatment?', ['Antihistamine only', 'IM adrenaline', 'IV fluids only', 'Steroids alone'], 1],
    ['GCS motor response — localizes pain scores?', ['2', '4', '5', '6'], 2],
    ['Cardiac arrest — compression rate?', ['60/min', '80/min', '100-120/min', '150/min'], 2],
    ['Tension pneumothorax immediate management?', ['Chest X-ray first', 'Needle decompression', 'ABG', 'CT chest'], 1],
  ],
};

let mcqGlobalId = 1;
const mcqIndex = { total: 250, topics: [] };
const allMcqsForLegacy = [];

MCQ_TOPICS.forEach(({ slug, topic, count }) => {
  const pool = MCQ_POOLS[topic] || MCQ_POOLS['Internal Medicine'];
  const items = Array.from({ length: count }, (_, i) => {
    const [question, options, correctIndex] = pool[i % pool.length];
    const difficulty = i % 3 === 0 ? 'easy' : i % 3 === 1 ? 'medium' : 'hard';
    const item = {
      id: `mcq-${pad(mcqGlobalId++)}`,
      question: i >= pool.length ? `${question} (Case ${Math.floor(i / pool.length) + 1})` : question,
      options,
      correctIndex,
      explanation: `Per current clinical guidelines, the correct answer reflects standard ${topic} practice per Dr. Mohsin Masud's teaching modules.`,
      difficulty,
      topic,
      category: topic,
      marks: difficulty === 'hard' ? 2 : 1,
      estimatedTimeSeconds: difficulty === 'hard' ? 90 : 60,
    };
    allMcqsForLegacy.push(item);
    return item;
  });
  writeJson(`student/mcqs/${slug}.json`, { items });
  mcqIndex.topics.push({ slug, topic, count, file: `student/mcqs/${slug}.json` });
});
writeJson('student/mcqs/index.json', mcqIndex);

// Legacy mcqs.json — metadata + results only (practice loads from topic files)
writeJson('student/mcqs.json', {
  total: 250,
  items: allMcqsForLegacy.slice(0, 5),
  results: [
    { id: 'res-001', exam: 'Diabetes Module Assessment', score: 38, total: 42, date: '2026-06-18', passed: true },
    { id: 'res-002', exam: 'Gastroenterology Practice Quiz', score: 36, total: 42, date: '2026-06-10', passed: true },
    { id: 'res-003', exam: 'Internal Medicine Midterm', score: 35, total: 42, date: '2026-05-22', passed: true },
    { id: 'res-004', exam: 'Emergency Medicine Timed Exam', score: 34, total: 40, date: '2026-05-08', passed: true },
    { id: 'res-005', exam: 'Hypertension Guidelines Quiz', score: 40, total: 42, date: '2026-04-28', passed: true },
  ],
});

// --- Leaderboard ---
writeJson('student/leaderboard.json', {
  items: studentNames.slice(0, 15).map((s, i) => ({
    rank: i + 1,
    name: s.name,
    score: 3200 - i * 45 + (i % 3) * 12,
    coursesCompleted: 2 + (i % 3),
    avatar: s.name.split(' ').map((w) => w[0]).join('').slice(0, 2),
  })),
});

// --- Certificates ---
writeJson('student/certificates.json', {
  items: [
    { id: 'cert-001', title: 'Emergency Medicine Essentials', date: '2026-05-20', courseId: 'crs-004', credentialId: 'PO-CERT-2026-0041' },
    { id: 'cert-002', title: 'Diabetes Clinical Workshop', date: '2026-04-15', courseId: 'crs-002', credentialId: 'PO-CERT-2026-0038' },
    { id: 'cert-003', title: 'MCQ Excellence Award — Q1 2026', date: '2026-03-30', courseId: 'crs-001', credentialId: 'PO-CERT-2026-0035' },
  ],
});

// --- Notifications ---
writeJson('shared/notifications.json', {
  items: [
    { id: 'notif-001', title: 'Appointment reminder', message: `${patients[1].name} checked in for 10:30 AM slot at Mid City Hospital`, type: 'appointment', read: false, time: '10:15 AM', date: '2026-06-29', portal: 'doctor' },
    { id: 'notif-002', title: 'Task due today', message: `Review HbA1c results for ${patients[1].name}`, type: 'task', read: false, time: '9:00 AM', date: '2026-06-29', portal: 'doctor' },
    { id: 'notif-003', title: 'Assignment submitted', message: '18 students submitted Diabetes Case Study assignment', type: 'education', read: true, time: 'Yesterday', date: '2026-06-28', portal: 'doctor' },
    { id: 'notif-004', title: 'Broadcast delivered', message: 'Ramadan diabetes advisory sent to 892 patients via WhatsApp', type: 'communication', read: true, time: 'Yesterday', date: '2026-06-28', portal: 'doctor' },
    { id: 'notif-005', title: 'Appointment confirmed', message: 'Your appointment with Dr. Mohsin Masud on July 5 is confirmed', type: 'appointment', read: false, time: '2:30 PM', date: '2026-06-28', portal: 'patient' },
    { id: 'notif-006', title: 'Follow-up reminder', message: 'HbA1c review due in 7 days', type: 'reminder', read: true, time: '9:00 AM', date: '2026-06-27', portal: 'patient' },
    { id: 'notif-007', title: 'Lecture uploaded', message: 'New lecture: Fatty Liver Disease — now available', type: 'education', read: false, time: '11:00 AM', date: '2026-06-29', portal: 'student' },
    { id: 'notif-008', title: 'Assignment due soon', message: 'Hypertension Protocol Review due July 3', type: 'assignment', read: false, time: '8:00 AM', date: '2026-06-29', portal: 'student' },
    { id: 'notif-009', title: 'Clinic timing changed', message: 'Saturday PhysicianOne Clinic opens 11 AM – 4 PM this week', type: 'schedule', read: true, time: 'Yesterday', date: '2026-06-28', portal: 'patient' },
    { id: 'notif-010', title: 'Hospital schedule updated', message: 'Dr. Masud OPD at Shaukat Khanum moved to Wednesday 2–5 PM', type: 'schedule', read: true, time: 'Jun 25', date: '2026-06-25', portal: 'doctor' },
  ],
});

// --- WhatsApp ---
writeJson('shared/whatsapp.json', {
  items: [
    { id: 'wa-001', type: 'appointment_confirmation', contact: patients[0].name, phone: patients[0].phone, direction: 'outbound', timestamp: '2026-06-28T14:30:00', preview: 'Assalam-o-Alaikum Muhammad Khan, your appointment with Dr. Mohsin Masud is confirmed for Mon 5 Jul, 10:00 AM at Hameed Latif Hospital. Reply YES to confirm.', status: 'delivered' },
    { id: 'wa-002', type: 'reminder', contact: patients[1].name, phone: patients[1].phone, direction: 'outbound', timestamp: '2026-06-29T08:00:00', preview: 'Reminder: Your follow-up with Dr. Mohsin Masud is tomorrow at 10:30 AM, Mid City Hospital. Please bring recent lab reports.', status: 'read' },
    { id: 'wa-003', type: 'rescheduled', contact: patients[2].name, phone: patients[2].phone, direction: 'outbound', timestamp: '2026-06-27T16:15:00', preview: 'Your appointment has been rescheduled to Thu 3 Jul, 2:00 PM at Niazi Medical Center. — PhysicianOne', status: 'delivered' },
    { id: 'wa-004', type: 'broadcast', contact: 'All Patients', phone: '+92 300 123 4567', direction: 'outbound', timestamp: '2026-06-28T09:30:00', preview: 'PhysicianOne Health Tip: Monitor blood sugar during Ramadan. Book consultation for personalised advice. — Dr. Mohsin Masud', status: 'delivered' },
    { id: 'wa-005', type: 'follow_up', contact: patients[3].name, phone: patients[3].phone, direction: 'outbound', timestamp: '2026-06-26T11:00:00', preview: 'Hope you are feeling better. Please schedule your 2-week follow-up for GERD management via patient portal.', status: 'delivered' },
    { id: 'wa-006', type: 'inbound', contact: patients[4].name, phone: patients[4].phone, direction: 'inbound', timestamp: '2026-06-29T09:45:00', preview: 'Doctor sahab, fasting ke dauraan medicine ka time change karna hai? Shukriya.', status: 'received' },
  ],
});

// --- Analytics ---
writeJson('doctor/analytics.json', {
  overview: {
    appointmentsToday: 12,
    appointmentsWeek: 68,
    noShowRate: 3.8,
    patientSatisfaction: 4.9,
    activePatients: 1842,
    pendingTasks: 15,
    revenueMonthPKR: 485000,
    studentsEnrolled: 40,
    studentAvgScore: 78,
    lectureAttendance: 86,
  },
  appointmentTrend: [
    { month: 'Jan', value: 142 }, { month: 'Feb', value: 156 }, { month: 'Mar', value: 168 },
    { month: 'Apr', value: 175 }, { month: 'May', value: 189 }, { month: 'Jun', value: 204 },
  ],
  revenueTrendPKR: [
    { month: 'Jan', value: 380000 }, { month: 'Feb', value: 395000 }, { month: 'Mar', value: 410000 },
    { month: 'Apr', value: 425000 }, { month: 'May', value: 460000 }, { month: 'Jun', value: 485000 },
  ],
  hospitalUtilization: HOSPITALS.slice(0, 6).map((h, i) => ({ hospital: h.name.split(' ').slice(0, 2).join(' '), utilization: 72 + (i * 3) })),
  appointmentTypes: [
    { type: 'Follow-up', count: 52 }, { type: 'New Consultation', count: 34 }, { type: 'Urgent', count: 12 },
    { type: 'Telehealth', count: 18 }, { type: 'Clinic Visit', count: 28 },
  ],
  diseaseDistribution: [
    { disease: 'Diabetes', count: 420 }, { disease: 'Hypertension', count: 380 }, { disease: 'GERD', count: 145 },
    { disease: 'Fatty Liver', count: 198 }, { disease: 'IBS', count: 87 }, { disease: 'Hepatitis', count: 62 },
  ],
  ageGroups: [
    { group: '0-18', count: 85 }, { group: '19-35', count: 312 }, { group: '36-50', count: 498 },
    { group: '51-65', count: 620 }, { group: '65+', count: 327 },
  ],
  studentPerformance: [
    { month: 'Jan', avgScore: 72 }, { month: 'Feb', avgScore: 74 }, { month: 'Mar', avgScore: 76 },
    { month: 'Apr', avgScore: 77 }, { month: 'May', avgScore: 78 }, { month: 'Jun', avgScore: 80 },
  ],
  monthlyTrends: {
    patients: [1200, 1250, 1320, 1380, 1450, 1520],
    appointments: [142, 156, 168, 175, 189, 204],
    revenue: [380000, 395000, 410000, 425000, 460000, 485000],
  },
});

// --- Tasks, Activity, Broadcasts, Articles ---
writeJson('doctor/tasks.json', {
  items: Array.from({ length: 15 }, (_, i) => ({
    id: `task-${pad(i + 1)}`,
    title: [
      `Review HbA1c for ${patients[i + 1].name}`, 'Approve student assignment batch', 'Update Shaukat Khanum OPD schedule',
      'Respond to patient WhatsApp query', 'Prepare Diabetes lecture slides', 'Sign off lab reports — batch 12',
      `Follow-up call — ${patients[i + 5].name}`, 'Review broadcast template', 'MCQ bank quality check',
      'Update PhysicianOne clinic fees', 'Coordinate with Mid City admin', 'Student mentorship session',
      'Publish gastroenterology article', 'Audit prescription templates', 'Monthly analytics review',
    ][i],
    priority: i % 3 === 0 ? 'high' : i % 3 === 1 ? 'medium' : 'low',
    dueDate: dateOffset(i % 5),
    status: i % 4 === 0 ? 'completed' : i % 3 === 0 ? 'in-progress' : 'pending',
    category: ['clinical', 'education', 'scheduling', 'communication'][i % 4],
  })),
});

writeJson('doctor/activity.json', {
  items: [
    { id: 'act-001', type: 'appointment', title: `${patients[1].name} checked in`, time: '10:15 AM', dateTime: '2026-06-29T10:15:00' },
    { id: 'act-002', type: 'prescription', title: `Prescription issued — ${patients[0].name}`, time: '9:45 AM', dateTime: '2026-06-29T09:45:00' },
    { id: 'act-003', type: 'task', title: 'Completed: Update Doctors Hospital schedule', time: 'Yesterday', dateTime: '2026-06-28T16:00:00' },
    { id: 'act-004', type: 'education', title: 'Uploaded lecture: Fatty Liver Disease', time: 'Yesterday', dateTime: '2026-06-28T11:30:00' },
    { id: 'act-005', type: 'communication', title: 'WhatsApp broadcast sent to 892 patients', time: 'Jun 28', dateTime: '2026-06-28T09:30:00' },
    { id: 'act-006', type: 'appointment', title: `${patients[5].name} — teleconsult completed`, time: 'Jun 27', dateTime: '2026-06-27T15:00:00' },
  ],
});

writeJson('doctor/broadcasts.json', {
  items: [
    { id: 'brd-001', title: 'Ramadan Diabetes Health Advisory', audience: 'All Patients', sentAt: '2026-06-28T09:30:00', recipients: 892, status: 'delivered', channel: 'whatsapp' },
    { id: 'brd-002', title: 'Diabetes Case Study — Due Reminder', audience: 'MBBS Batch 2022', sentAt: '2026-06-27T14:00:00', recipients: 40, status: 'delivered', channel: 'email' },
    { id: 'brd-003', title: 'Eid Holiday Schedule Update', audience: 'All Patients', sentAt: '2026-06-20T10:00:00', recipients: 1842, status: 'delivered', channel: 'whatsapp' },
    { id: 'brd-004', title: 'New Lecture: Hepatitis Overview', audience: 'Medical Students', sentAt: '2026-06-18T11:00:00', recipients: 40, status: 'delivered', channel: 'portal' },
  ],
});

writeJson('doctor/articles.json', {
  items: [
    { id: 'dart-001', title: 'Managing Type 2 Diabetes in Pakistani Adults', category: 'Diabetology', status: 'published', excerpt: 'Evidence-based approach to glycemic control in South Asian population.', views: 1240, publishedAt: '2026-05-15' },
    { id: 'dart-002', title: 'NAFLD: From Diagnosis to Management', category: 'Gastroenterology', status: 'published', excerpt: 'Practical guide for primary care and specialists.', views: 890, publishedAt: '2026-04-22' },
    { id: 'dart-003', title: 'Hypertension Guidelines — Pakistan Context', category: 'Internal Medicine', status: 'draft', excerpt: 'Adapting international guidelines for local practice.', views: 0, publishedAt: null },
  ],
});

// --- Auth hospitals ---
writeJson('auth/hospitals.json', HOSPITALS.map((h) => ({
    id: h.id,
    name: h.name,
    clinics: [
      { id: `${h.id}-c1`, name: 'Internal Medicine OPD' },
      { id: `${h.id}-c2`, name: 'Diabetes Clinic' },
      { id: `${h.id}-c3`, name: 'Gastroenterology Clinic' },
    ],
  })));

console.log('Generated PhysicianOne demo data:');
console.log(`  Patients: ${patients.length}`);
console.log(`  Doctor appointments: ${doctorAppointments.length}`);
console.log(`  MCQs: ${mcqGlobalId - 1}`);
console.log(`  Students: ${studentNames.length}`);
console.log(`  Hospitals: ${HOSPITALS.length}`);
