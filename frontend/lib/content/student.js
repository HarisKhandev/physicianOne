import courses from '@/content/student/courses.json';
import lectures from '@/content/student/lectures.json';
import assignments from '@/content/student/assignments.json';
import mcqIndex from '@/content/student/mcqs/index.json';
import mcqResults from '@/content/student/mcqs.json';
import diabetesMcqs from '@/content/student/mcqs/diabetes-mellitus.json';
import hypertensionMcqs from '@/content/student/mcqs/hypertension.json';
import gastroMcqs from '@/content/student/mcqs/gastroenterology.json';
import internalMcqs from '@/content/student/mcqs/internal-medicine.json';
import cardiologyMcqs from '@/content/student/mcqs/cardiology-basics.json';
import emergencyMcqs from '@/content/student/mcqs/emergency-medicine.json';
import leaderboard from '@/content/student/leaderboard.json';
import certificates from '@/content/student/certificates.json';

const MCQ_BY_TOPIC = {
  'diabetes-mellitus': diabetesMcqs.items,
  hypertension: hypertensionMcqs.items,
  gastroenterology: gastroMcqs.items,
  'internal-medicine': internalMcqs.items,
  'cardiology-basics': cardiologyMcqs.items,
  'emergency-medicine': emergencyMcqs.items,
};

const ALL_MCQS = Object.values(MCQ_BY_TOPIC).flat();

export function getStudentCourses() {
  return courses.items;
}

export function getStudentCourseById(id) {
  return courses.items.find((c) => c.id === id) ?? null;
}

export function getStudentLectures() {
  return lectures.items;
}

export function getStudentLectureById(id) {
  return lectures.items.find((l) => l.id === id) ?? null;
}

export function getStudentAssignments() {
  return assignments.items;
}

export function getStudentAssignmentById(id) {
  return assignments.items.find((a) => a.id === id) ?? null;
}

export function getStudentMcqBankMeta() {
  return mcqIndex;
}

export function getStudentMcqs({ topic, limit } = {}) {
  let pool = topic && MCQ_BY_TOPIC[topic] ? MCQ_BY_TOPIC[topic] : ALL_MCQS;
  if (limit && limit > 0) {
    return pool.slice(0, limit);
  }
  return pool;
}

export function getStudentMcqResults() {
  return mcqResults.results;
}

export function getStudentLeaderboard() {
  return leaderboard.items;
}

export function getStudentCertificates() {
  return certificates.items;
}

export const STUDENT_ANNOUNCEMENTS = [
  { id: 'ann-001', title: 'Diabetes Case Study Due July 10', date: '2026-06-28', priority: 'high' },
  { id: 'ann-002', title: 'Guest Lecture: Fatty Liver Disease', date: '2026-06-25', priority: 'medium' },
  { id: 'ann-003', title: 'Midterm Results Published', date: '2026-06-20', priority: 'low' },
  { id: 'ann-004', title: 'New MCQ Bank — 250 Questions Available', date: '2026-06-18', priority: 'medium' },
];

export const STUDENT_DOWNLOADS = [
  { id: 'dl-001', title: 'Diabetes Management Cheat Sheet', type: 'PDF', size: '2.4 MB' },
  { id: 'dl-002', title: 'Gastroenterology Clinical Notes', type: 'PDF', size: '5.1 MB' },
  { id: 'dl-003', title: 'Internal Medicine Module 2 Slides', type: 'PPTX', size: '12.8 MB' },
  { id: 'dl-004', title: 'Hypertension Guidelines — Pakistan', type: 'PDF', size: '1.8 MB' },
];

export const STUDENT_BOOKMARKS = [
  { id: 'bm-001', title: 'Diabetes Mellitus — Pathophysiology', type: 'lecture', href: '/student/lectures/lec-001' },
  { id: 'bm-002', title: 'Diabetes Case Study Assignment', type: 'assignment', href: '/student/assignments/asg-001' },
  { id: 'bm-003', title: 'GERD — Diagnosis & Treatment', type: 'lecture', href: '/student/lectures/lec-006' },
];

export const STUDENT_PROFILE = {
  name: 'Hassan Ahmed',
  batch: 'MBBS Batch 2022 — King Edward Medical University',
  institution: 'King Edward Medical University, Lahore',
  email: 'hassan.ahmed@kemu.edu.pk',
  enrollmentDate: '2022-09-01',
  coursesEnrolled: 5,
  averageScore: 82,
};
