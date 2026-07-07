import hospitals from '@/content/public/hospitals.json';
import practiceSettings from '@/content/practice/settings.json';

const TIMEZONE = practiceSettings.timezone || 'Asia/Karachi';

/** Statuses where patients may cancel or reschedule. */
export const PATIENT_ACTIONABLE_STATUSES = new Set(['confirmed', 'pending']);

const STATUS_MESSAGES = {
  completed: 'This visit is already completed.',
  cancelled: 'This appointment was cancelled.',
  'no-show': 'This appointment was marked as a no-show.',
  'checked-in': 'You are checked in — please contact hospital reception for changes.',
};

/**
 * Parse appointment start as a Date (hospital local / PKT).
 * Expects API shape: { date: 'YYYY-MM-DD', time?: 'HH:mm', start?: 'HH:mm' }
 */
export function getAppointmentStartAt(appointment) {
  const time = appointment.time || appointment.start;
  if (!appointment.date || !time) return null;
  return new Date(`${appointment.date}T${time}:00+05:00`);
}

export function resolveHospitalForAppointment(appointment) {
  if (appointment.hospitalId) {
    return hospitals.items.find((h) => h.id === appointment.hospitalId) ?? null;
  }
  const name = appointment.hospital || appointment.hospitalName;
  if (!name) return null;
  return hospitals.items.find((h) => h.name === name) ?? null;
}

/**
 * Hospital-specific notice windows (hours before visit start).
 * API should return these on the appointment or nested hospital object.
 */
export function getPatientActionPolicy(appointment) {
  const hospital = resolveHospitalForAppointment(appointment);
  const override = hospital?.patientActionPolicy;

  const defaultCancel = practiceSettings.cancellationPolicyHours ?? 24;
  const defaultReschedule = practiceSettings.reschedulePolicyHours ?? defaultCancel;

  return {
    hospitalId: hospital?.id ?? appointment.hospitalId ?? null,
    hospitalName: hospital?.name ?? appointment.hospital ?? appointment.hospitalName ?? null,
    cancelNoticeHours: override?.cancelNoticeHours ?? defaultCancel,
    rescheduleNoticeHours: override?.rescheduleNoticeHours ?? defaultReschedule,
    timezone: TIMEZONE,
  };
}

function formatDeadline(deadline, timezone) {
  return deadline.toLocaleString('en-PK', {
    timeZone: timezone,
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });
}

function hoursLabel(hours) {
  if (hours === 1) return '1 hour';
  if (hours < 24) return `${hours} hours`;
  const days = hours / 24;
  return days === 1 ? '1 day' : `${days} days`;
}

/**
 * @param {'cancel'|'reschedule'} action
 * @returns {{ allowed: boolean, reason: string|null, code: string, deadline: Date|null, policyHours: number, appointmentStart: Date|null }}
 */
export function getPatientActionEligibility(appointment, action, now = new Date()) {
  const policy = getPatientActionPolicy(appointment);
  const noticeHours = action === 'cancel' ? policy.cancelNoticeHours : policy.rescheduleNoticeHours;
  const startAt = getAppointmentStartAt(appointment);

  if (!startAt) {
    return {
      allowed: false,
      reason: 'Appointment date and time are missing.',
      code: 'invalid_schedule',
      deadline: null,
      policyHours: noticeHours,
      appointmentStart: null,
    };
  }

  const status = appointment.status?.toLowerCase();
  if (STATUS_MESSAGES[status]) {
    return {
      allowed: false,
      reason: STATUS_MESSAGES[status],
      code: `status_${status.replace('-', '_')}`,
      deadline: null,
      policyHours: noticeHours,
      appointmentStart: startAt,
    };
  }

  if (!PATIENT_ACTIONABLE_STATUSES.has(status)) {
    return {
      allowed: false,
      reason: 'Changes are not available for this appointment status.',
      code: 'status_not_actionable',
      deadline: null,
      policyHours: noticeHours,
      appointmentStart: startAt,
    };
  }

  if (now >= startAt) {
    return {
      allowed: false,
      reason: 'Your appointment time has already started or passed.',
      code: 'appointment_started',
      deadline: null,
      policyHours: noticeHours,
      appointmentStart: startAt,
    };
  }

  const deadline = new Date(startAt.getTime() - noticeHours * 60 * 60 * 1000);

  if (now >= deadline) {
    const actionLabel = action === 'cancel' ? 'cancel' : 'reschedule';
    return {
      allowed: false,
      reason: `${actionLabel.charAt(0).toUpperCase() + actionLabel.slice(1)} must be at least ${hoursLabel(noticeHours)} before your visit. The deadline was ${formatDeadline(deadline, policy.timezone)}.`,
      code: 'policy_deadline_passed',
      deadline,
      policyHours: noticeHours,
      appointmentStart: startAt,
    };
  }

  return {
    allowed: true,
    reason: null,
    code: 'allowed',
    deadline,
    policyHours: noticeHours,
    appointmentStart: startAt,
  };
}

export function getPatientAppointmentActions(appointment, now = new Date()) {
  const cancel = getPatientActionEligibility(appointment, 'cancel', now);
  const reschedule = getPatientActionEligibility(appointment, 'reschedule', now);
  return { cancel, reschedule, policy: getPatientActionPolicy(appointment) };
}
