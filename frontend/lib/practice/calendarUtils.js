/**
 * Calendar utilities for practice management (PKT timezone).
 */

const MONTH_NAMES = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const DAY_LABELS_SHORT = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export function formatPKTDate(dateStr, options = {}) {
  return new Date(`${dateStr}T12:00:00`).toLocaleDateString('en-PK', {
    timeZone: 'Asia/Karachi',
    weekday: options.weekday ? 'short' : undefined,
    day: 'numeric',
    month: options.month ? 'short' : 'long',
    year: options.year ? 'numeric' : undefined,
  });
}

export function formatPKR(amount) {
  return `PKR ${Number(amount).toLocaleString('en-PK')}`;
}

export function formatPKTTime(time24) {
  if (!time24) return '';
  const [h, m] = time24.split(':').map(Number);
  const period = h >= 12 ? 'PM' : 'AM';
  const hour12 = h % 12 || 12;
  return `${hour12}:${String(m).padStart(2, '0')} ${period}`;
}

export function getWeekDates(anchorDate) {
  const d = new Date(`${anchorDate}T12:00:00`);
  const day = d.getDay();
  const monday = new Date(d);
  monday.setDate(d.getDate() - ((day + 6) % 7));
  return Array.from({ length: 7 }, (_, i) => {
    const date = new Date(monday);
    date.setDate(monday.getDate() + i);
    return date.toISOString().slice(0, 10);
  });
}

export function getMonthGrid(year, month) {
  const first = new Date(year, month, 1);
  const last = new Date(year, month + 1, 0);
  const startPad = first.getDay();
  const days = [];

  for (let i = 0; i < startPad; i++) days.push(null);
  for (let d = 1; d <= last.getDate(); d++) {
    days.push(`${year}-${String(month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`);
  }
  return days;
}

export function getMonthLabel(year, month) {
  return `${MONTH_NAMES[month]} ${year}`;
}

export { DAY_LABELS_SHORT, MONTH_NAMES };

export function addDays(dateStr, days) {
  const d = new Date(`${dateStr}T12:00:00`);
  d.setDate(d.getDate() + days);
  return d.toISOString().slice(0, 10);
}

export function isToday(dateStr) {
  return dateStr === new Date().toISOString().slice(0, 10);
}

export function timeToMinutes(t) {
  const [h, m] = t.split(':').map(Number);
  return h * 60 + m;
}

export function minutesToTime(mins) {
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}
