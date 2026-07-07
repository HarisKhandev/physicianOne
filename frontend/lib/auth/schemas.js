import { z } from 'zod';
import { ROLES } from './constants';

const passwordSchema = z
  .string()
  .min(8, 'Password must be at least 8 characters')
  .regex(/[A-Z]/, 'Include at least one uppercase letter')
  .regex(/[a-z]/, 'Include at least one lowercase letter')
  .regex(/[0-9]/, 'Include at least one number');

const emailSchema = z.string().email('Enter a valid email address');
const phoneSchema = z
  .string()
  .min(10, 'Enter a valid phone number')
  .regex(/^[\d\s+()-]+$/, 'Enter a valid phone number');

export const loginSchema = z.object({
  email: emailSchema,
  password: z.string().min(1, 'Password is required'),
  role: z.enum([ROLES.DOCTOR, ROLES.PATIENT, ROLES.STUDENT], {
    required_error: 'Select a role',
  }),
  rememberMe: z.boolean().optional(),
});

export const otpLoginSchema = z.object({
  phone: phoneSchema,
});

export const doctorPersonalSchema = z
  .object({
    fullName: z.string().min(2, 'Full name is required'),
    email: emailSchema,
    phone: phoneSchema,
    password: passwordSchema,
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  });

export const doctorProfessionalSchema = z.object({
  medicalCouncilNumber: z.string().min(3, 'Medical council number is required'),
  specialization: z.string().min(2, 'Specialization is required'),
  yearsOfExperience: z.coerce.number().min(0).max(60),
  qualifications: z.string().min(2, 'Qualifications are required'),
});

export const doctorAffiliationSchema = z.object({
  hospitalIds: z.array(z.string()).min(1, 'Select at least one hospital'),
  clinicIds: z.array(z.string()).optional(),
});

export const patientBasicSchema = z
  .object({
    fullName: z.string().min(2, 'Full name is required'),
    email: emailSchema,
    phone: phoneSchema,
    dateOfBirth: z.string().min(1, 'Date of birth is required'),
    gender: z.enum(['male', 'female', 'other', 'prefer_not_to_say'], {
      required_error: 'Select a gender',
    }),
    password: passwordSchema,
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  });

export const patientContactSchema = z.object({
  address: z.string().min(5, 'Address is required'),
  city: z.string().min(2, 'City is required'),
  postalCode: z.string().min(3, 'Postal code is required'),
});

export const patientEmergencySchema = z.object({
  emergencyContactName: z.string().min(2, 'Emergency contact name is required'),
  emergencyRelationship: z.string().min(2, 'Relationship is required'),
  emergencyPhone: phoneSchema,
});

export const patientMedicalSchema = z.object({
  bloodGroup: z.string().optional(),
  allergies: z.string().optional(),
  chronicConditions: z.string().optional(),
});

export const studentPersonalSchema = z
  .object({
    fullName: z.string().min(2, 'Full name is required'),
    email: emailSchema,
    phone: phoneSchema,
    password: passwordSchema,
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  });

export const studentEducationSchema = z.object({
  institution: z.string().min(2, 'Institution is required'),
  year: z.coerce.number().min(1).max(10),
  studentId: z.string().min(2, 'Student ID is required'),
});

export const studentCourseSchema = z.object({
  courseId: z.string().min(1, 'Select a course'),
});

export const forgotPasswordSchema = z.object({
  email: emailSchema,
});

export const resetPasswordSchema = z
  .object({
    password: passwordSchema,
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  });

export const otpSchema = z.object({
  code: z
    .string()
    .length(6, 'Enter the 6-digit code')
    .regex(/^\d{6}$/, 'Code must be 6 digits'),
});

export function getPasswordStrength(password = '') {
  if (!password) return { score: 0, label: 'weak' };
  let score = 0;
  if (password.length >= 8) score++;
  if (password.length >= 12) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[a-z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;
  if (score <= 2) return { score: 1, label: 'weak' };
  if (score <= 3) return { score: 2, label: 'fair' };
  if (score <= 4) return { score: 3, label: 'good' };
  return { score: 4, label: 'strong' };
}
