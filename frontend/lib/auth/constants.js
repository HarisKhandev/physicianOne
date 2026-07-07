export const ROLES = {
  DOCTOR: 'doctor',
  PATIENT: 'patient',
  STUDENT: 'student',
};

export const ROLE_LABELS = {
  [ROLES.DOCTOR]: 'Doctor',
  [ROLES.PATIENT]: 'Patient',
  [ROLES.STUDENT]: 'Student',
};

export const TOKEN_KEYS = {
  ACCESS: 'access_token',
  REFRESH: 'refresh_token',
};

export const SESSION_KEYS = {
  USER: 'hcde_user',
  REMEMBER_ME: 'hcde_remember_me',
};

export const MOCK_OTP_CODE = '123456';

export const GENDER_OPTIONS = [
  { value: 'male', label: 'Male' },
  { value: 'female', label: 'Female' },
  { value: 'other', label: 'Other' },
  { value: 'prefer_not_to_say', label: 'Prefer not to say' },
];

export const BLOOD_GROUP_OPTIONS = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map((bg) => ({
  value: bg,
  label: bg,
}));
