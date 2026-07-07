import { SESSION_KEYS } from './constants';

const isBrowser = () => typeof window !== 'undefined';

const DEFAULT_EXPIRY_MS = 24 * 60 * 60 * 1000;
const REMEMBER_EXPIRY_MS = 30 * 24 * 60 * 60 * 1000;

export function getSession() {
  if (!isBrowser()) return null;
  try {
    const raw = localStorage.getItem(SESSION_KEYS.USER);
    if (!raw) return null;
    const session = JSON.parse(raw);
    if (session.expiresAt && Date.now() > session.expiresAt) {
      clearSession();
      return null;
    }
    return session.user ?? null;
  } catch {
    return null;
  }
}

export function setSession(user, rememberMe = false) {
  if (!isBrowser()) return;
  const expiresAt = Date.now() + (rememberMe ? REMEMBER_EXPIRY_MS : DEFAULT_EXPIRY_MS);
  localStorage.setItem(
    SESSION_KEYS.USER,
    JSON.stringify({ user, expiresAt, rememberMe }),
  );
  localStorage.setItem(SESSION_KEYS.REMEMBER_ME, rememberMe ? 'true' : 'false');
}

export function clearSession() {
  if (!isBrowser()) return;
  localStorage.removeItem(SESSION_KEYS.USER);
  localStorage.removeItem(SESSION_KEYS.REMEMBER_ME);
}

export function isRememberMe() {
  if (!isBrowser()) return false;
  return localStorage.getItem(SESSION_KEYS.REMEMBER_ME) === 'true';
}
