const delay = (ms = 120) => new Promise((resolve) => setTimeout(resolve, ms));

const UPCOMING_STATUSES = new Set(['confirmed', 'pending', 'checked-in']);

function sortByDateTime(a, b) {
  const da = `${a.date}T${a.time ?? '00:00'}`;
  const db = `${b.date}T${b.time ?? '00:00'}`;
  return da.localeCompare(db);
}

export async function fetchPatientDashboard() {
  await delay();
  const {
    getPatientAppointments,
    getPatientPrescriptions,
    getPatientReports,
    getPatientMessages,
    getPatientMedicalHistory,
    getPatientInvoices,
    PATIENT_PROFILE,
  } = await import('@/lib/content/patient');
  const { getNotifications } = await import('@/lib/content/shared');

  const upcomingAppointments = getPatientAppointments()
    .filter((a) => a.doctorName && UPCOMING_STATUSES.has(a.status))
    .sort(sortByDateTime);

  const prescriptions = getPatientPrescriptions();
  const activePrescriptions = prescriptions.slice(0, 3);
  const activeMedicationCount = activePrescriptions.reduce(
    (sum, rx) => sum + (rx.medicines?.length ?? 0),
    0,
  );

  const messages = getPatientMessages();
  const unreadMessages = messages.filter((m) => !m.read);

  const reports = getPatientReports().sort((a, b) => b.date.localeCompare(a.date));
  const recentReports = reports.slice(0, 4);

  const medicalHistory = getPatientMedicalHistory()
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 5);

  const pendingInvoices = getPatientInvoices().filter((inv) => inv.status === 'pending');
  const notifications = getNotifications().filter((n) => !n.read && n.portal === 'patient');

  const lastVisit = getPatientAppointments()
    .filter((a) => a.doctorName && a.status === 'completed')
    .sort((a, b) => sortByDateTime(b, a))[0];

  const latestLab = reports.find((r) => r.type === 'Lab');

  return {
    profile: PATIENT_PROFILE,
    upcomingAppointments,
    activePrescriptions,
    activeMedicationCount,
    prescriptionsCount: prescriptions.length,
    messages,
    unreadMessages,
    recentReports,
    medicalHistory,
    pendingInvoices,
    notifications,
    healthSummary: {
      lastVisit: lastVisit
        ? { date: lastVisit.date, reason: lastVisit.reason, doctor: lastVisit.doctorName }
        : null,
      nextLabReview: latestLab?.date ?? null,
      latestHbA1c: reports.find((r) => r.title === 'HbA1c')?.results ?? null,
      bloodPressureTrend: 'Stable',
      conditions: ['Type 2 Diabetes', 'Hypertension', 'GERD'],
    },
  };
}

export async function fetchPatientAppointments() {
  await delay();
  const { getPatientAppointments } = await import('@/lib/content/patient');
  return getPatientAppointments();
}
