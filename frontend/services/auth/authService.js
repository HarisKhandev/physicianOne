import { ROLES, MOCK_OTP_CODE } from "@/lib/auth/constants";
import {
  generateMockJWT,
  setTokens,
  clearTokens,
  getRefreshToken,
} from "@/lib/auth/token";
import { setSession, clearSession } from "@/lib/auth/session";

const delay = (ms = 600) => new Promise((resolve) => setTimeout(resolve, ms));

function createMockUser({ email, role, name, extra = {} }) {
  return {
    id: `user-${role}-${Date.now()}`,
    email,
    name: name || email.split("@")[0],
    role,
    ...extra,
  };
}

function createAuthResponse(user, rememberMe = false) {
  const accessToken = generateMockJWT(user.role, rememberMe);
  const refreshToken = generateMockJWT(user.role, true);
  setTokens({ accessToken, refreshToken });
  setSession(user, rememberMe);
  return { user, tokens: { accessToken, refreshToken } };
}

export async function login({ email, password, role, rememberMe = false }) {
  await delay();
  if (!email || !password) {
    throw new Error("Email and password are required");
  }
  const user = createMockUser({ email, role: role || ROLES.PATIENT, name: null });
  return createAuthResponse(user, rememberMe);
}

export async function registerDoctor(data) {
  await delay(800);
  const user = createMockUser({
    email: data.email,
    role: ROLES.DOCTOR,
    name: data.fullName,
    extra: {
      medicalCouncilNumber: data.medicalCouncilNumber,
      specialization: data.specialization,
      hospitalIds: data.hospitalIds,
      clinicIds: data.clinicIds || [],
    },
  });
  return createAuthResponse(user);
}

export async function registerPatient(data) {
  await delay(800);
  const user = createMockUser({
    email: data.email,
    role: ROLES.PATIENT,
    name: data.fullName,
    extra: {
      dateOfBirth: data.dateOfBirth,
      gender: data.gender,
      bloodGroup: data.bloodGroup,
    },
  });
  return createAuthResponse(user);
}

export async function registerStudent(data) {
  await delay(800);
  const user = createMockUser({
    email: data.email,
    role: ROLES.STUDENT,
    name: data.fullName,
    extra: {
      institution: data.institution,
      courseId: data.courseId,
      studentId: data.studentId,
    },
  });
  return createAuthResponse(user);
}

export async function forgotPassword(email) {
  await delay();
  if (!email) throw new Error("Email is required");
  return { success: true, message: "Reset link sent to your email" };
}

export async function resetPassword(token, password) {
  await delay();
  if (!token) throw new Error("Invalid or expired reset token");
  if (!password) throw new Error("Password is required");
  return { success: true, message: "Password reset successfully" };
}

export async function verifyEmail(token) {
  await delay();
  if (!token) throw new Error("Invalid verification token");
  return { success: true, message: "Email verified successfully" };
}

export async function verifyOtp(code) {
  await delay();
  if (code !== MOCK_OTP_CODE) {
    throw new Error("Invalid verification code. Use 123456 for demo.");
  }
  return { success: true, message: "OTP verified successfully" };
}

export async function refreshToken() {
  await delay(300);
  const existing = getRefreshToken();
  if (!existing) throw new Error("No refresh token available");
  const accessToken = generateMockJWT("patient", false);
  setTokens({ accessToken, refreshToken: existing });
  return { accessToken };
}

export async function logout() {
  await delay(200);
  clearTokens();
  clearSession();
  return { success: true };
}

export async function resendVerification(email) {
  await delay(400);
  return { success: true, message: "Verification email resent" };
}

export async function resendOtp(phone) {
  await delay(400);
  return { success: true, message: "OTP resent successfully" };
}
