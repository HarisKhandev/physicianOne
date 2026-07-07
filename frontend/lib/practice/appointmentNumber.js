const STORAGE_KEY = 'physicianone-appointment-counters';

let memoryCounters = {};

function counterKey(hospitalId, dateStr) {
  return `${hospitalId}|${dateStr}`;
}

function loadCounters() {
  if (typeof window === 'undefined') return memoryCounters;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : {};
    memoryCounters = parsed;
    return parsed;
  } catch {
    return memoryCounters;
  }
}

function saveCounters(counters) {
  memoryCounters = counters;
  if (typeof window !== 'undefined') {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(counters));
  }
}

/**
 * Daily queue number per hospital — resets to 1 each new date.
 * Hospital A on 1 July: 1, 2, 3… · Hospital B on 1 July: 1, 2, 3… (separate counter).
 */
export function generateAppointmentNumber(hospitalId, dateStr) {
  if (!hospitalId || !dateStr) return '1';

  const key = counterKey(hospitalId, dateStr);
  const counters = loadCounters();
  const next = (counters[key] ?? 0) + 1;
  counters[key] = next;
  saveCounters(counters);
  return String(next);
}

/** Peek current count without incrementing (e.g. for display). */
export function getNextAppointmentNumber(hospitalId, dateStr) {
  if (!hospitalId || !dateStr) return 1;
  const counters = loadCounters();
  return (counters[counterKey(hospitalId, dateStr)] ?? 0) + 1;
}
