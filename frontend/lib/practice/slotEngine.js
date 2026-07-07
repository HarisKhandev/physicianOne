/**
 * Practice slot engine — generates available slots from rules, not manual creation.
 * Pakistan timezone (PKT / Asia/Karachi) assumed for demo dates.
 */

import { getEntityStore, registerEntityStore } from '@/lib/crud/entityStore';
import { getPracticeSlots } from '@/lib/content/practice';

const DAY_NAMES = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];

function parseTime(t) {
  const [h, m] = t.split(':').map(Number);
  return h * 60 + m;
}

function formatTime(mins) {
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}

function addMinutes(time, mins) {
  return formatTime(parseTime(time) + mins);
}

function getDayOfWeek(dateStr) {
  return DAY_NAMES[new Date(`${dateStr}T12:00:00`).getDay()];
}

function isDateInRange(dateStr, start, end) {
  return dateStr >= start && dateStr <= (end || start);
}

function isHoliday(dateStr, holidays) {
  return (holidays || []).some((h) => {
    if (h.endDate) return isDateInRange(dateStr, h.date, h.endDate);
    return h.date === dateStr;
  });
}

export function isOnLeave(dateStr, leaves, hospitalId) {
  return (leaves || []).some((l) => {
    if (l.status !== 'approved') return false;
    if (!isDateInRange(dateStr, l.startDate, l.endDate)) return false;
    if (l.hospitalId) return hospitalId ? l.hospitalId === hospitalId : false;
    return true;
  });
}

function getRamadanSessions(dateStr, ramadanSchedule) {
  if (!ramadanSchedule) return null;
  if (!isDateInRange(dateStr, ramadanSchedule.startDate, ramadanSchedule.endDate)) return null;
  return ramadanSchedule.adjustedHours;
}

function getRuleForDay(rules, hospitalId, dayOfWeek) {
  return (rules || []).find(
    (r) => r.hospitalId === hospitalId && r.dayOfWeek === dayOfWeek && r.isActive !== false,
  );
}

function getConsultationType(consultationTypes, id) {
  return (consultationTypes || []).find((c) => c.id === id) || { duration: 20, buffer: 5 };
}

function overlaps(start1, end1, start2, end2) {
  const s1 = parseTime(start1);
  const e1 = parseTime(end1);
  const s2 = parseTime(start2);
  const e2 = parseTime(end2);
  return s1 < e2 && s2 < e1;
}

function getBlockedRanges(dateStr, hospitalId, blockedTimes) {
  return (blockedTimes || [])
    .filter((b) => b.date === dateStr && (!b.hospitalId || b.hospitalId === hospitalId))
    .map((b) => ({ start: b.start, end: b.end, reason: b.title }));
}

function getSessionsFromRule(rule, ramadanHours) {
  const sessions = [];
  if (ramadanHours) {
    if (ramadanHours.morningSession) sessions.push(ramadanHours.morningSession);
    if (ramadanHours.eveningSession) sessions.push(ramadanHours.eveningSession);
    return sessions;
  }
  if (rule?.morningSession) sessions.push(rule.morningSession);
  if (rule?.eveningSession) sessions.push(rule.eveningSession);
  return sessions;
}

function getBreaks(rule, ramadanHours) {
  if (ramadanHours?.noLunchBreak) {
    return ramadanHours.prayerBreak ? [ramadanHours.prayerBreak] : [];
  }
  return rule?.breaks || [];
}

function generateSlotsForSession({
  session,
  slotDuration,
  bufferMinutes,
  breaks,
  blockedRanges,
  existingBookings,
  emergencyReserved,
  maxPatients,
  consultationTypeId,
  hospitalId,
  date,
}) {
  const slots = [];
  let current = parseTime(session.start);
  const sessionEnd = parseTime(session.end);
  let patientCount = 0;
  let emergencyCount = 0;

  while (current + slotDuration <= sessionEnd) {
    const start = formatTime(current);
    const end = formatTime(current + slotDuration);

    const inBreak = breaks.some((b) => overlaps(start, end, b.start, b.end));
    const blocked = blockedRanges.find((b) => overlaps(start, end, b.start, b.end));
    const booking = (existingBookings || []).find(
      (a) =>
        a.date === date &&
        a.hospitalId === hospitalId &&
        a.start === start &&
        !['cancelled', 'no-show'].includes(a.status),
    );

    let status = 'available';
    let blockReason = null;

    if (inBreak) {
      status = 'blocked';
      blockReason = 'break';
    } else if (blocked) {
      status = 'blocked';
      blockReason = blocked.reason || 'blocked';
    } else if (booking) {
      status = 'booked';
    } else if (patientCount >= maxPatients) {
      status = 'blocked';
      blockReason = 'capacity';
    } else if (emergencyCount < emergencyReserved && slots.length < emergencyReserved) {
      status = 'available';
      emergencyCount += 1;
    }

    if (status === 'available' && !booking) patientCount += 1;

    slots.push({
      start,
      end,
      status,
      blockReason,
      consultationTypeId,
      hospitalId,
      date,
      isEmergency: emergencyCount <= emergencyReserved && status === 'available',
      bookingId: booking?.id || null,
      patientName: booking?.patientName || null,
    });

    current += slotDuration + bufferMinutes;
  }

  return slots;
}

/**
 * Generate slots for a single date, hospital, and consultation type.
 */
export function generateSlots({
  rules,
  date,
  hospitalId,
  consultationTypeId,
  consultationTypes,
  blockedTimes,
  leaves,
  holidays,
  ramadanSchedule,
  existingBookings,
  capacityRules,
  exceptions,
}) {
  if (isHoliday(date, holidays)) {
    return [{ start: '00:00', end: '00:00', status: 'blocked', blockReason: 'holiday', date, hospitalId }];
  }
  if (isOnLeave(date, leaves, hospitalId)) {
    return [{ start: '00:00', end: '00:00', status: 'blocked', blockReason: 'leave', date, hospitalId }];
  }

  const exception = (exceptions || []).find((e) => e.date === date && (!e.hospitalId || e.hospitalId === hospitalId));
  if (exception?.type === 'closed') {
    return [{ start: '00:00', end: '00:00', status: 'blocked', blockReason: 'exception', date, hospitalId }];
  }

  const dayOfWeek = getDayOfWeek(date);
  const rule = getRuleForDay(rules, hospitalId, dayOfWeek);
  if (!rule && !exception) return [];

  const ct = getConsultationType(consultationTypes, consultationTypeId);
  const slotDuration = rule?.slotDuration || ct.duration || 20;
  const bufferMinutes = rule?.bufferMinutes ?? ct.buffer ?? 5;
  const ramadanHours = getRamadanSessions(date, ramadanSchedule);

  const sessions = exception?.eveningSession
    ? [exception.morningSession, exception.eveningSession].filter(Boolean)
    : getSessionsFromRule(rule, ramadanHours);

  const breaks = getBreaks(rule, ramadanHours);
  const blockedRanges = getBlockedRanges(date, hospitalId, blockedTimes);

  const capRule = (capacityRules || []).find((c) => c.hospitalId === hospitalId)
    || (capacityRules || []).find((c) => !c.hospitalId);
  const maxPatients = capRule?.maxPerSession || rule?.maxPatientsPerSession || 12;
  const emergencyReserved = capRule?.emergencyReserve ?? rule?.emergencySlotsReserved ?? 2;

  const dayBookings = (existingBookings || []).filter(
    (a) => a.date === date && a.hospitalId === hospitalId && !['cancelled', 'no-show'].includes(a.status),
  );

  const allSlots = sessions.flatMap((session) =>
    generateSlotsForSession({
      session,
      slotDuration,
      bufferMinutes,
      breaks,
      blockedRanges,
      existingBookings: dayBookings,
      emergencyReserved,
      maxPatients,
      consultationTypeId,
      hospitalId,
      date,
    }),
  );

  return allSlots.filter((s) => s.start !== '00:00' || s.blockReason);
}

export function getSlotsForDate(params) {
  return generateSlots(params).filter((s) => s.status !== 'blocked' || s.blockReason === 'break');
}

export function isDateAvailable(params) {
  const slots = generateSlots(params);
  return slots.some((s) => s.status === 'available');
}

export function getAvailableDates({
  rules,
  hospitalId,
  consultationTypeId,
  consultationTypes,
  blockedTimes,
  leaves,
  holidays,
  ramadanSchedule,
  existingBookings,
  capacityRules,
  exceptions,
  startDate,
  endDate,
  maxDays = 60,
}) {
  const dates = [];
  const start = new Date(`${startDate}T12:00:00`);
  const end = new Date(`${endDate || startDate}T12:00:00`);
  let count = 0;

  for (let d = new Date(start); d <= end && count < maxDays; d.setDate(d.getDate() + 1)) {
    const dateStr = d.toISOString().slice(0, 10);
    const available = isDateAvailable({
      rules,
      date: dateStr,
      hospitalId,
      consultationTypeId,
      consultationTypes,
      blockedTimes,
      leaves,
      holidays,
      ramadanSchedule,
      existingBookings,
      capacityRules,
      exceptions,
    });
    if (available) {
      dates.push(dateStr);
      count += 1;
    }
  }
  return dates;
}

export function getSlotStatusColor(status, mode) {
  const map = {
    available: '#22c55e',
    booked: '#3b82f6',
    blocked: '#94a3b8',
    holiday: '#f59e0b',
    leave: '#a855f7',
    emergency: '#ef4444',
    online: '#8b5cf6',
    clinic: '#06b6d4',
    full: '#f97316',
    disabled: '#64748b',
    cancelled: '#ef4444',
    archived: '#94a3b8',
  };
  if (mode === 'online' || mode === 'video') return map.online;
  if (mode === 'emergency') return map.emergency;
  return map[status] || map.available;
}

// ─── Hybrid Slot Management (manual + auto + bulk) ───────────────────────────

const CURRENT_USER = 'Dr. Mohsin Masud';

function slotKey(slot) {
  return `${slot.hospitalId}|${slot.clinicId || ''}|${slot.date}|${slot.startTime || slot.start}`;
}

function todayStr() {
  return new Date().toISOString().slice(0, 10);
}

function durationMins(start, end) {
  return parseTime(end) - parseTime(start);
}

function dateRange(from, to) {
  const dates = [];
  const start = new Date(`${from}T12:00:00`);
  const end = new Date(`${to || from}T12:00:00`);
  for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
    dates.push(d.toISOString().slice(0, 10));
  }
  return dates;
}

function normalizeSlot(raw) {
  const startTime = raw.startTime || raw.start;
  const endTime = raw.endTime || raw.end;
  return {
    ...raw,
    startTime,
    endTime,
    duration: raw.duration ?? durationMins(startTime, endTime),
    bookedCount: raw.bookedCount ?? (raw.status === 'booked' ? 1 : 0),
    waitingCount: raw.waitingCount ?? 0,
    maxPatients: raw.maxPatients ?? 1,
    source: raw.source || 'manual',
  };
}

function autoSlotToEntity(generated, { clinicId, consultationTypeId, feePKR, maxPatients }) {
  const startTime = generated.start;
  const endTime = generated.end;
  let status = generated.status;
  if (status === 'blocked') status = generated.blockReason === 'break' ? 'blocked' : 'blocked';
  return normalizeSlot({
    id: `auto-${generated.hospitalId}-${generated.date}-${startTime}`,
    hospitalId: generated.hospitalId,
    clinicId: clinicId || null,
    consultationTypeId,
    date: generated.date,
    startTime,
    endTime,
    feePKR: feePKR || 0,
    maxPatients: maxPatients || 1,
    bookedCount: status === 'booked' ? 1 : 0,
    waitingCount: 0,
    status,
    source: 'auto',
    blockReason: generated.blockReason || null,
    bookingId: generated.bookingId || null,
    patientName: generated.patientName || null,
    notes: generated.blockReason ? `Auto: ${generated.blockReason}` : '',
    createdBy: 'system',
    createdAt: new Date().toISOString(),
  });
}

function resolveSlotStatus(slot) {
  if (slot.deletedAt || slot.archivedAt) return slot.status || 'archived';
  if (slot.status === 'disabled' || slot.status === 'blocked' || slot.status === 'cancelled') return slot.status;
  if (slot.bookedCount >= slot.maxPatients) return 'full';
  if (slot.bookedCount > 0 && slot.bookedCount < slot.maxPatients) return 'booked';
  return slot.status || 'available';
}

function getSlotsStore() {
  if (typeof window === 'undefined') return null;
  let store = getEntityStore('slots');
  if (!store) {
    store = registerEntityStore('slots', getPracticeSlots(), {
      nameField: 'startTime',
      titleField: 'startTime',
    });
  }
  return store;
}

function listStoredSlots(filters = {}) {
  const store = getSlotsStore();
  if (!store) return [];
  return store.list(filters).map((s) => normalizeSlot({ ...s, status: resolveSlotStatus(s) }));
}

function persistSlot(slot) {
  const store = getSlotsStore();
  if (!store) return slot;
  const existing = store.getById(slot.id);
  if (existing) return store.update(slot.id, slot);
  return store.create(slot);
}

/**
 * Create a single manual slot in entityStore.
 */
export function createManualSlot(data) {
  const startTime = data.startTime || data.start;
  const endTime = data.endTime || data.end || addMinutes(startTime, data.duration || 20);
  const slot = normalizeSlot({
    id: data.id || `slot-man-${Date.now()}`,
    hospitalId: data.hospitalId,
    clinicId: data.clinicId,
    consultationTypeId: data.consultationTypeId,
    date: data.date,
    startTime,
    endTime,
    duration: data.duration || durationMins(startTime, endTime),
    feePKR: data.feePKR ?? 0,
    maxPatients: data.maxPatients ?? 1,
    bookedCount: data.bookedCount ?? 0,
    waitingCount: data.waitingCount ?? 0,
    status: data.status || 'available',
    source: 'manual',
    notes: data.notes || '',
    createdBy: data.createdBy || CURRENT_USER,
    createdAt: new Date().toISOString(),
  });
  slot.status = resolveSlotStatus(slot);
  return persistSlot(slot);
}

/**
 * Bulk-create slots from a template across a date range.
 */
export function createBulkSlots({ range = 'day', from, to, template }) {
  let dates = [from];
  if (range === 'week') {
    const end = to || addDaysStr(from, 6);
    dates = dateRange(from, end);
  } else if (range === 'month') {
    const end = to || addDaysStr(from, 29);
    dates = dateRange(from, end);
  } else if (range === 'custom') {
    dates = dateRange(from, to || from);
  }

  const created = [];
  for (const date of dates) {
    const slot = createManualSlot({ ...template, date, source: 'bulk' });
    created.push({ ...slot, source: 'bulk' });
  }
  return created;
}

function addDaysStr(dateStr, days) {
  const d = new Date(`${dateStr}T12:00:00`);
  d.setDate(d.getDate() + days);
  return d.toISOString().slice(0, 10);
}

export function mergeSlots(slotIds) {
  const store = getSlotsStore();
  if (!store || slotIds.length < 2) return null;
  const slots = slotIds.map((id) => store.getById(id)).filter(Boolean).sort(
    (a, b) => parseTime(a.startTime) - parseTime(b.startTime),
  );
  if (slots.length < 2) return null;
  const first = slots[0];
  const last = slots[slots.length - 1];
  const merged = normalizeSlot({
    ...first,
    endTime: last.endTime,
    duration: durationMins(first.startTime, last.endTime),
    maxPatients: slots.reduce((sum, s) => sum + (s.maxPatients || 1), 0),
    bookedCount: slots.reduce((sum, s) => sum + (s.bookedCount || 0), 0),
    waitingCount: slots.reduce((sum, s) => sum + (s.waitingCount || 0), 0),
    notes: [first.notes, `Merged ${slots.length} slots`].filter(Boolean).join(' · '),
    source: 'manual',
  });
  merged.status = resolveSlotStatus(merged);
  persistSlot(merged);
  slots.slice(1).forEach((s) => store.softDelete(s.id));
  return merged;
}

export function splitSlot(slotId, splitTime) {
  const store = getSlotsStore();
  if (!store) return null;
  const slot = store.getById(slotId);
  if (!slot) return null;
  const splitMins = parseTime(splitTime);
  const startMins = parseTime(slot.startTime);
  const endMins = parseTime(slot.endTime);
  if (splitMins <= startMins || splitMins >= endMins) return null;

  const first = normalizeSlot({
    ...slot,
    endTime: splitTime,
    duration: splitMins - startMins,
    source: slot.source || 'manual',
  });
  first.status = resolveSlotStatus(first);
  store.update(slotId, first);

  const second = createManualSlot({
    hospitalId: slot.hospitalId,
    clinicId: slot.clinicId,
    consultationTypeId: slot.consultationTypeId,
    date: slot.date,
    startTime: splitTime,
    endTime: slot.endTime,
    feePKR: slot.feePKR,
    maxPatients: slot.maxPatients,
    notes: `Split from ${slotId}`,
    source: slot.source || 'manual',
  });
  return [first, second];
}

export function moveSlot(slotId, { date, startTime, endTime }) {
  const store = getSlotsStore();
  if (!store) return null;
  const slot = store.getById(slotId);
  if (!slot) return null;
  const updated = normalizeSlot({
    ...slot,
    date: date || slot.date,
    startTime: startTime || slot.startTime,
    endTime: endTime || slot.endTime,
    duration: durationMins(startTime || slot.startTime, endTime || slot.endTime),
  });
  updated.status = resolveSlotStatus(updated);
  return store.update(slotId, updated);
}

function mutateSlotStatus(slotId, status, extra = {}) {
  const store = getSlotsStore();
  if (!store) return null;
  const slot = store.getById(slotId);
  if (!slot) return null;
  return store.update(slotId, { ...slot, status, ...extra });
}

export function blockSlot(slotId, reason = 'blocked') {
  return mutateSlotStatus(slotId, 'blocked', { blockReason: reason });
}

export function unblockSlot(slotId) {
  const store = getSlotsStore();
  if (!store) return null;
  const slot = store.getById(slotId);
  if (!slot) return null;
  const updated = { ...slot, status: 'available', blockReason: null };
  updated.status = resolveSlotStatus(updated);
  return store.update(slotId, updated);
}

export function disableSlot(slotId) {
  return mutateSlotStatus(slotId, 'disabled');
}

export function enableSlot(slotId) {
  return unblockSlot(slotId);
}

/**
 * Generate auto slots for a range and persist with source: 'auto'.
 */
export function generateAndPersistAutoSlots({
  hospitalId,
  clinicId,
  consultationTypeId,
  from,
  to,
  feePKR,
  maxPatients,
  engineParams,
}) {
  const dates = dateRange(from, to || from);
  const created = [];
  for (const date of dates) {
    const generated = generateSlots({
      ...engineParams,
      date,
      hospitalId,
      consultationTypeId,
    });
    for (const g of generated) {
      if (g.start === '00:00' && g.blockReason && g.blockReason !== 'break') continue;
      const entity = autoSlotToEntity(g, { clinicId, consultationTypeId, feePKR, maxPatients });
      const existing = getSlotsStore()?.getById(entity.id);
      if (!existing || existing.source === 'auto') {
        created.push(persistSlot(entity));
      }
    }
  }
  return created;
}

/**
 * Merge auto-generated + stored slots for a context. Manual/bulk overrides auto at same key.
 */
export function getMergedSlots(context = {}, engineParams = {}) {
  const { hospitalId, clinicId, consultationTypeId, date, from, to } = context;
  const dates = date ? [date] : dateRange(from || todayStr(), to || from || todayStr());

  const stored = listStoredSlots({ hospitalId }).filter((s) => {
    if (clinicId && s.clinicId !== clinicId) return false;
    if (consultationTypeId && s.consultationTypeId !== consultationTypeId) return false;
    if (date && s.date !== date) return false;
    if (from && to && (s.date < from || s.date > to)) return false;
    return true;
  });

  const storedKeys = new Set(stored.map(slotKey));
  const autoMerged = [];

  if (hospitalId && consultationTypeId && engineParams.rules) {
    for (const d of dates) {
      const generated = generateSlots({
        ...engineParams,
        date: d,
        hospitalId,
        consultationTypeId,
      });
      for (const g of generated) {
        if (g.start === '00:00' && g.blockReason && g.blockReason !== 'break') continue;
        const entity = autoSlotToEntity(g, {
          clinicId,
          consultationTypeId,
          feePKR: context.feePKR,
          maxPatients: context.maxPatients,
        });
        if (!storedKeys.has(slotKey(entity))) {
          autoMerged.push(entity);
        }
      }
    }
  }

  const combined = [...stored, ...autoMerged].map((s) => ({
    ...s,
    status: resolveSlotStatus(s),
  }));

  combined.sort((a, b) => {
    const dc = a.date.localeCompare(b.date);
    if (dc !== 0) return dc;
    return parseTime(a.startTime) - parseTime(b.startTime);
  });

  return combined;
}

/**
 * Slots for patient booking — hospital+clinic+type+date scoped, bookable only.
 */
export function getSlotsForContext({ hospitalId, clinicId, consultationTypeId, date }, engineParams = {}) {
  return getMergedSlots(
    { hospitalId, clinicId, consultationTypeId, date },
    engineParams,
  ).filter((s) => s.hospitalId === hospitalId);
}

export function isSlotBookable(slot) {
  if (!slot) return false;
  if (slot.deletedAt || slot.archivedAt) return false;
  const nonBookable = ['blocked', 'disabled', 'cancelled', 'archived', 'full'];
  if (nonBookable.includes(slot.status)) return false;
  if (slot.date < todayStr()) return false;
  if (slot.bookedCount >= (slot.maxPatients || 1)) return false;
  return true;
}

export function markPastSlotsUnavailable() {
  const store = getSlotsStore();
  if (!store) return [];
  const today = todayStr();
  const updated = [];
  for (const slot of store.list()) {
    if (slot.date < today && slot.status === 'available') {
      updated.push(store.update(slot.id, { ...slot, status: 'disabled', notes: (slot.notes || '') + ' · Past slot' }));
    }
  }
  return updated;
}

export function getSlotDashboardStats(engineParams = {}) {
  const today = todayStr();
  const merged = getMergedSlots({ from: today, to: today }, engineParams);
  const byStatus = { available: 0, booked: 0, blocked: 0, full: 0, disabled: 0, cancelled: 0 };
  const byHospital = {};

  for (const s of merged) {
    const st = s.status || 'available';
    byStatus[st] = (byStatus[st] || 0) + 1;
    if (!byHospital[s.hospitalId]) {
      byHospital[s.hospitalId] = { available: 0, booked: 0, blocked: 0, total: 0 };
    }
    byHospital[s.hospitalId].total += 1;
    if (st === 'available') byHospital[s.hospitalId].available += 1;
    if (st === 'booked' || st === 'full') byHospital[s.hospitalId].booked += 1;
    if (st === 'blocked') byHospital[s.hospitalId].blocked += 1;
  }

  return { today, total: merged.length, byStatus, byHospital, slots: merged };
}
