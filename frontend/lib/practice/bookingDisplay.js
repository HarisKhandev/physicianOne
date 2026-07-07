/**
 * Patient-facing booking display — per-hospital timings, leave, and notes.
 * Persisted in localStorage on the client; seeded from booking-display.json.
 */
import bookingDisplaySeed from '@/content/practice/booking-display.json';

const STORAGE_KEY = 'hcde-booking-display-v2';

const HOSPITAL_DEFAULTS = {
  displayTiming: '',
  displayDays: '',
  onLeave: false,
  leaveStartDate: '',
  leaveEndDate: '',
  leaveMessage: '',
  importantNote: '',
};

export function getBookingDisplaySeed() {
  return {
    hospitalTimings: (bookingDisplaySeed.hospitalTimings || []).map((t) => ({ ...HOSPITAL_DEFAULTS, ...t })),
  };
}

export function loadBookingDisplay() {
  if (typeof window === 'undefined') return getBookingDisplaySeed();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return getBookingDisplaySeed();
    const stored = JSON.parse(raw);
    return mergeBookingDisplay(stored, getBookingDisplaySeed());
  } catch {
    return getBookingDisplaySeed();
  }
}

export function saveBookingDisplay(data) {
  if (typeof window === 'undefined') return data;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    /* quota exceeded — demo only */
  }
  return data;
}

function mergeHospitalEntry(seedEntry, storedEntry) {
  return {
    ...HOSPITAL_DEFAULTS,
    ...seedEntry,
    ...storedEntry,
    hospitalId: storedEntry?.hospitalId || seedEntry?.hospitalId,
  };
}

function mergeBookingDisplay(stored, seed) {
  const timingByHospital = new Map(
    (seed.hospitalTimings || []).map((t) => [t.hospitalId, mergeHospitalEntry(t, {})]),
  );

  for (const t of stored.hospitalTimings || []) {
    const existing = timingByHospital.get(t.hospitalId) || { hospitalId: t.hospitalId };
    timingByHospital.set(t.hospitalId, mergeHospitalEntry(existing, t));
  }

  // Migrate legacy global fields onto all hospitals if present in old localStorage
  if (stored.onLeave != null || stored.leaveMessage || stored.importantNote) {
    for (const [id, entry] of timingByHospital) {
      timingByHospital.set(id, mergeHospitalEntry(entry, {
        onLeave: stored.onLeave ?? entry.onLeave,
        leaveMessage: stored.leaveMessage || entry.leaveMessage,
        importantNote: stored.importantNote || entry.importantNote,
      }));
    }
  }

  return { hospitalTimings: Array.from(timingByHospital.values()) };
}

export function getHospitalTiming(display, hospitalId) {
  return (display?.hospitalTimings || []).find((t) => t.hospitalId === hospitalId) || null;
}

export function resolveHospitalBookingInfo(timing, announcements = []) {
  const entry = { ...HOSPITAL_DEFAULTS, ...timing };
  const hospitalNews = (announcements || []).filter(
    (a) => a.status === 'published'
      && ['patients', 'all'].includes(a.audience)
      && a.hospitalId === entry.hospitalId,
  );

  return {
    displayTiming: entry.displayTiming || '',
    displayDays: entry.displayDays || '',
    onLeave: Boolean(entry.onLeave),
    leaveStartDate: entry.leaveStartDate || '',
    leaveEndDate: entry.leaveEndDate || '',
    leaveMessage: entry.leaveMessage || '',
    importantNote: entry.importantNote || '',
    announcements: hospitalNews.sort((a, b) => (b.publishedAt || '').localeCompare(a.publishedAt || '')),
  };
}

/** Convert per-hospital booking display leave flags into slot-engine leave entries. */
export function getHospitalLeaveEntries(display) {
  return (display?.hospitalTimings || [])
    .filter((t) => t.onLeave && t.leaveEndDate)
    .map((t) => ({
      id: `display-leave-${t.hospitalId}`,
      hospitalId: t.hospitalId,
      startDate: t.leaveStartDate || t.leaveEndDate,
      endDate: t.leaveEndDate,
      status: 'approved',
      title: 'On leave',
    }));
}

export function getPatientAnnouncements(announcements) {
  return (announcements || [])
    .filter((a) => a.status === 'published' && ['patients', 'all'].includes(a.audience))
    .sort((a, b) => (b.publishedAt || '').localeCompare(a.publishedAt || ''));
}
