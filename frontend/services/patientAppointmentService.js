const delay = (ms = 200) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Cancel a patient appointment.
 * @param {string} appointmentId
 * @param {{ reason?: string }} payload
 * @returns {Promise<{ success: boolean, appointmentId: string, status: 'cancelled' }>}
 */
export async function cancelPatientAppointment(appointmentId, payload = {}) {
  await delay();
  // TODO: POST /api/patient/appointments/:id/cancel
  // Body: { reason?: string }
  if (!appointmentId) {
    throw new Error('Appointment ID is required');
  }
  return {
    success: true,
    appointmentId,
    status: 'cancelled',
    cancelledAt: new Date().toISOString(),
    reason: payload.reason ?? null,
  };
}

/**
 * Reschedule a patient appointment.
 * @param {string} appointmentId
 * @param {{ date: string, time: string, reason?: string }} payload
 * @returns {Promise<{ success: boolean, appointmentId: string, date: string, time: string, status: 'confirmed'|'pending' }>}
 */
export async function reschedulePatientAppointment(appointmentId, payload) {
  await delay();
  // TODO: PATCH /api/patient/appointments/:id/reschedule
  // Body: { date, time, reason? }
  if (!appointmentId) throw new Error('Appointment ID is required');
  if (!payload?.date || !payload?.time) {
    throw new Error('New date and time are required');
  }
  return {
    success: true,
    appointmentId,
    date: payload.date,
    time: payload.time,
    status: 'confirmed',
    rescheduledAt: new Date().toISOString(),
    reason: payload.reason ?? null,
  };
}
