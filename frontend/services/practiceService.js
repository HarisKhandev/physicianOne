/**
 * Practice Management — mock async API layer.
 * CRUD mutations delegate to entity stores (localStorage) on client.
 */
import {
  generateSlots,
  getAvailableDates,
  getSlotsForDate,
  isDateAvailable,
  getMergedSlots,
  getSlotsForContext,
  isSlotBookable,
  createManualSlot,
  createBulkSlots,
  generateAndPersistAutoSlots,
  getSlotDashboardStats,
  markPastSlotsUnavailable,
} from '@/lib/practice/slotEngine';
import {
  getPracticeHospitals,
  getPracticeHospitalById,
  getPracticeClinics,
  getPracticeClinicById,
  getPracticeConsultationTypes,
  getPracticeConsultationTypeById,
  getPracticeAvailabilityRules,
  getPracticeAvailabilityRuleById,
  getPracticeWeeklySchedule,
  getPracticeAppointments,
  getPracticeBlockedTime,
  getPracticeLeaves,
  getPracticeHolidays,
  getPracticeRamadanSchedule,
  getPracticeCapacityRules,
  getPracticeWaitingList,
  getPracticePricing,
  getPracticeWhatsAppTemplates,
  getPracticeNotificationRules,
  getPracticeDepartments,
  getPracticeExceptions,
  getPracticeSettings as getPracticeSettingsContent,
  getPracticeAnalytics,
  getPracticeDashboard,
  getPracticeSlotEngineInput,
  getPracticeBookingDisplay,
} from '@/lib/content/practice';
import {
  loadBookingDisplay,
  saveBookingDisplay,
  getHospitalTiming,
  getPatientAnnouncements,
  getBookingDisplaySeed,
  resolveHospitalBookingInfo,
  getHospitalLeaveEntries,
} from '@/lib/practice/bookingDisplay';
import announcementsSeed from '@/content/doctor/announcements.json';

const delay = (ms = 100) => new Promise((resolve) => setTimeout(resolve, ms));

let waitingListStore = [...getPracticeWaitingList()];

function engineParams(overrides = {}) {
  return { ...getPracticeSlotEngineInput(), ...overrides };
}

async function resolveEngineLeaves() {
  const storeLeaves = await getLeaves();
  const display = typeof window !== 'undefined'
    ? loadBookingDisplay()
    : getBookingDisplaySeed();
  const displayLeaves = getHospitalLeaveEntries(display);
  const byId = new Map();
  for (const leave of [...getPracticeLeaves(), ...storeLeaves, ...displayLeaves]) {
    byId.set(leave.id || `${leave.hospitalId}-${leave.startDate}`, leave);
  }
  return Array.from(byId.values());
}

async function bookingEngineParams(overrides = {}) {
  const leaves = await resolveEngineLeaves();
  return engineParams({ leaves, ...overrides });
}

async function fromStore(entityKey, fallback) {
  if (typeof window === 'undefined') return fallback();
  try {
    const { entityList } = await import('./entityCrudService');
    return entityList(entityKey);
  } catch {
    return fallback();
  }
}

export async function getHospitals() {
  await delay();
  return fromStore('hospitals', getPracticeHospitals);
}

export async function getHospitalById(id) {
  await delay();
  if (typeof window !== 'undefined') {
    try {
      const { entityGetById } = await import('./entityCrudService');
      const item = await entityGetById('hospitals', id);
      if (item) return item;
    } catch { /* fallback */ }
  }
  return getPracticeHospitalById(id);
}

export async function createHospital(data) {
  await delay(200);
  if (typeof window !== 'undefined') {
    const { entityCreate } = await import('./entityCrudService');
    return entityCreate('hospitals', data);
  }
  return { id: `hos-${Date.now()}`, status: 'active', ...data };
}

export async function updateHospital(id, data) {
  await delay(200);
  if (typeof window !== 'undefined') {
    const { entityUpdate } = await import('./entityCrudService');
    return entityUpdate('hospitals', id, data);
  }
  return { id, ...data };
}

export async function deactivateHospital(id) {
  if (typeof window !== 'undefined') {
    const { entityArchive } = await import('./entityCrudService');
    return entityArchive('hospitals', id);
  }
  return updateHospital(id, { status: 'inactive' });
}

export async function getClinics(hospitalId) {
  await delay();
  const items = await fromStore('clinics', getPracticeClinics);
  if (!hospitalId) return items;
  return items.filter((c) => c.hospitalId === hospitalId);
}

export async function getClinicById(id) {
  await delay();
  return getPracticeClinicById(id);
}

export async function getConsultationTypes() {
  await delay();
  return fromStore('consultation-types', getPracticeConsultationTypes);
}

export async function getAvailabilityRules(hospitalId) {
  await delay();
  return getPracticeAvailabilityRules(hospitalId);
}

export async function getAvailabilityRuleById(id) {
  await delay();
  return getPracticeAvailabilityRuleById(id);
}

export async function getGeneratedSlots(hospitalId, consultationTypeId, date) {
  await delay(80);
  const params = await bookingEngineParams();
  return generateSlots({
    ...params,
    date,
    hospitalId,
    consultationTypeId,
  });
}

export async function getAvailableDatesForBooking(hospitalId, consultationTypeId, startDate, endDate) {
  await delay(80);
  const params = await bookingEngineParams();
  return getAvailableDates({
    ...params,
    hospitalId,
    consultationTypeId,
    startDate,
    endDate: endDate || addDays(startDate, 60),
  });
}

export async function getAvailableSlotsForDate(hospitalId, consultationTypeId, date, clinicId) {
  await delay(80);
  if (typeof window !== 'undefined') {
    const params = await bookingEngineParams();
    const slots = getSlotsForContext(
      { hospitalId, clinicId, consultationTypeId, date },
      params,
    );
    return slots.map((s) => ({
      ...s,
      start: s.startTime,
      end: s.endTime,
      bookable: isSlotBookable(s),
    }));
  }
  const slots = await getGeneratedSlots(hospitalId, consultationTypeId, date);
  return slots.filter((s) => s.status === 'available');
}

export async function getMergedSlotsForContext(context) {
  await delay(60);
  if (typeof window === 'undefined') return [];
  markPastSlotsUnavailable();
  const params = engineParams();
  return getMergedSlots(context, params);
}

export async function getBookableSlotsForBooking(hospitalId, clinicId, consultationTypeId, date) {
  await delay(80);
  if (typeof window === 'undefined') {
    const slots = await getGeneratedSlots(hospitalId, consultationTypeId, date);
    return slots.filter((s) => s.status === 'available');
  }
  const params = await bookingEngineParams();
  return getSlotsForContext({ hospitalId, clinicId, consultationTypeId, date }, params)
    .filter((s) => s.hospitalId === hospitalId && (!clinicId || s.clinicId === clinicId))
    .filter((s) => isSlotBookable(s) || s.status === 'full' || (s.bookedCount >= (s.maxPatients || 1)));
}

export async function getSlotLookups() {
  await delay(30);
  const [hospitals, clinics, types] = await Promise.all([
    getHospitals(),
    fromStore('clinics', getPracticeClinics),
    getConsultationTypes(),
  ]);
  return {
    hospitals: Object.fromEntries(hospitals.map((h) => [h.id, h])),
    clinics: Object.fromEntries(clinics.map((c) => [c.id, c])),
    types: Object.fromEntries(types.map((t) => [t.id, t])),
  };
}

export async function getSlotDashboardData() {
  await delay(100);
  if (typeof window === 'undefined') {
    return { stats: { total: 0, byStatus: {} }, byHospital: [], activity: [], today: new Date().toISOString().slice(0, 10) };
  }
  markPastSlotsUnavailable();
  const params = engineParams();
  const stats = getSlotDashboardStats(params);
  const hospitals = await getHospitals();
  const byHospital = hospitals
    .filter((h) => ['hos-001', 'hos-002', 'hos-003'].includes(h.id))
    .map((h) => ({
      id: h.id,
      name: h.name,
      ...(stats.byHospital[h.id] || { available: 0, booked: 0, blocked: 0, total: 0 }),
    }));

  const activity = (stats.slots || []).slice(0, 8).map((s, i) => ({
    id: s.id || `act-${i}`,
    title: `${s.startTime} slot ${s.status} — ${s.source}`,
    time: s.date,
    dateTime: s.updatedAt || s.createdAt,
    type: s.source,
  }));

  return { stats, byHospital, activity, today: stats.today };
}

export async function saveManualSlot(data) {
  await delay(150);
  if (typeof window === 'undefined') return data;
  return createManualSlot(data);
}

export async function saveBulkSlots(opts) {
  await delay(200);
  if (typeof window === 'undefined') return [];
  return createBulkSlots(opts);
}

export async function runAutoSlotGenerator(opts) {
  await delay(300);
  if (typeof window === 'undefined') return [];
  const params = engineParams();
  return generateAndPersistAutoSlots({ ...opts, engineParams: params });
}

export async function checkDateAvailable(hospitalId, consultationTypeId, date) {
  await delay(50);
  const params = await bookingEngineParams();
  return isDateAvailable({ ...params, date, hospitalId, consultationTypeId });
}

export async function getAppointments(filters = {}) {
  await delay();
  let items = getPracticeAppointments();
  if (filters.hospitalId) items = items.filter((a) => a.hospitalId === filters.hospitalId);
  if (filters.date) items = items.filter((a) => a.date === filters.date);
  if (filters.status) items = items.filter((a) => a.status === filters.status);
  return items;
}

export async function getWaitingList(hospitalId) {
  await delay();
  if (!hospitalId) return waitingListStore;
  return waitingListStore.filter((w) => w.hospitalId === hospitalId);
}

export async function promoteWaitingList(entryId) {
  await delay(200);
  const entry = waitingListStore.find((w) => w.id === entryId);
  if (entry) {
    entry.status = 'promoted';
    entry.promotedAt = new Date().toISOString();
  }
  return entry;
}

export async function getBlockedTime() {
  await delay();
  return fromStore('blocked-time', getPracticeBlockedTime);
}

export async function getLeaves() {
  await delay();
  return fromStore('leaves', getPracticeLeaves);
}

export async function getHolidays() {
  await delay();
  return fromStore('holidays', getPracticeHolidays);
}

export async function getRamadanSchedule() {
  await delay();
  return getPracticeRamadanSchedule();
}

export async function getCapacityRules() {
  await delay();
  return fromStore('capacity-rules', getPracticeCapacityRules);
}

export async function getPricing(hospitalId) {
  await delay();
  const items = await fromStore('pricing', () => getPracticePricing());
  if (!hospitalId) return items;
  return items.filter((p) => p.hospitalId === hospitalId);
}

export async function getWhatsAppTemplates() {
  await delay();
  return fromStore('whatsapp-templates', getPracticeWhatsAppTemplates);
}

export async function getNotificationRules() {
  await delay();
  return fromStore('notification-rules', getPracticeNotificationRules);
}

export async function getDepartments() {
  await delay();
  return fromStore('departments', getPracticeDepartments);
}

export async function getWeeklySchedule() {
  await delay();
  return getPracticeWeeklySchedule();
}

export async function getExceptions() {
  await delay();
  return fromStore('exceptions', getPracticeExceptions);
}

export async function getPracticeSettings() {
  await delay();
  return getPracticeSettingsContent();
}

export async function getPracticeDashboardStats() {
  await delay();
  return getPracticeDashboard();
}

export async function getPracticeAnalyticsData() {
  await delay();
  return getPracticeAnalytics();
}

export async function getFollowUpSuggestions(lastVisitDate, hospitalId, consultationTypeId) {
  await delay();
  const settings = getPracticeSettingsContent();
  const intervals = settings.followUpIntervals || [7, 15, 30, 60, 90];
  const params = engineParams();
  const suggestions = [];

  for (const days of intervals) {
    const targetDate = addDays(lastVisitDate, days);
    const available = isDateAvailable({
      ...params,
      date: targetDate,
      hospitalId,
      consultationTypeId,
    });
    const slots = available
      ? getSlotsForDate({ ...params, date: targetDate, hospitalId, consultationTypeId }).filter((s) => s.status === 'available').slice(0, 3)
      : [];
    suggestions.push({ days, targetDate, available, slots });
  }
  return suggestions;
}

function addDays(dateStr, days) {
  const d = new Date(`${dateStr}T12:00:00`);
  d.setDate(d.getDate() + days);
  return d.toISOString().slice(0, 10);
}

export async function getAnnouncements() {
  await delay();
  return fromStore('announcements', () => announcementsSeed.items);
}

export async function getBookingDisplay() {
  await delay();
  if (typeof window === 'undefined') return getBookingDisplaySeed();
  return loadBookingDisplay();
}

export async function updateBookingDisplay(data) {
  await delay(150);
  if (typeof window === 'undefined') return data;
  return saveBookingDisplay(data);
}

export async function getBookingStepContext() {
  await delay();
  const [hospitals, announcements] = await Promise.all([
    getHospitals(),
    getAnnouncements(),
  ]);
  const display = typeof window !== 'undefined'
    ? loadBookingDisplay()
    : getBookingDisplaySeed();
  const news = getPatientAnnouncements(announcements);

  const hospitalsWithInfo = hospitals
    .filter((h) => h.status !== 'inactive' && h.status !== 'archived')
    .map((h) => {
      const timing = getHospitalTiming(display, h.id);
      const info = resolveHospitalBookingInfo(
        timing ? { ...timing, hospitalId: h.id } : { hospitalId: h.id },
        news,
      );
      return { ...h, ...info };
    });

  return { hospitals: hospitalsWithInfo, display };
}
