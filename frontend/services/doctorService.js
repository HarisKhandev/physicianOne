const delay = (ms = 120) => new Promise((resolve) => setTimeout(resolve, ms));

export async function fetchDoctorAppointments() {
  await delay();
  const { getDoctorAppointments } = await import('@/lib/content/doctor');
  return getDoctorAppointments();
}

export async function fetchDoctorAppointmentById(id) {
  await delay();
  const { getDoctorAppointmentById } = await import('@/lib/content/doctor');
  return getDoctorAppointmentById(id);
}

export async function fetchDoctorPatients() {
  await delay();
  const { getDoctorPatients } = await import('@/lib/content/doctor');
  return getDoctorPatients();
}

export async function fetchDoctorPatientById(id) {
  await delay();
  const { getDoctorPatientById } = await import('@/lib/content/doctor');
  return getDoctorPatientById(id);
}

export async function fetchDoctorOverview() {
  await delay();
  const { getDoctorOverviewStats, getDoctorAppointments, getDoctorActivity } = await import('@/lib/content/doctor');
  return {
    stats: getDoctorOverviewStats(),
    todayAppointments: getDoctorAppointments().filter((a) => a.date === '2026-06-29'),
    activity: getDoctorActivity(),
  };
}
