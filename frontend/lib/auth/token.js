import { TOKEN_KEYS } from './constants';

const isBrowser = () => typeof window !== 'undefined';

function encodePayload(payload) {
  return btoa(JSON.stringify(payload));
}

function decodePayload(token) {
  try {
    const parts = token.split('.');
    if (parts.length !== 3) return null;
    return JSON.parse(atob(parts[1]));
  } catch {
    return null;
  }
}

export function generateMockJWT(role, rememberMe = false) {
  const now = Math.floor(Date.now() / 1000);
  const expiryHours = rememberMe ? 24 * 30 : 24;
  const payload = {
    sub: `mock-user-${role}`,
    role,
    exp: now + expiryHours * 3600,
    iat: now,
  };
  const header = encodePayload({ alg: 'none', typ: 'JWT' });
  const body = encodePayload(payload);
  return `${header}.${body}.mock-signature`;
}

export function setTokens({ accessToken, refreshToken }) {
  if (!isBrowser()) return;
  localStorage.setItem(TOKEN_KEYS.ACCESS, accessToken);
  if (refreshToken) localStorage.setItem(TOKEN_KEYS.REFRESH, refreshToken);
}

export function getAccessToken() {
  if (!isBrowser()) return null;
  return localStorage.getItem(TOKEN_KEYS.ACCESS);
}

export function getRefreshToken() {
  if (!isBrowser()) return null;
  return localStorage.getItem(TOKEN_KEYS.REFRESH);
}

export function clearTokens() {
  if (!isBrowser()) return;
  localStorage.removeItem(TOKEN_KEYS.ACCESS);
  localStorage.removeItem(TOKEN_KEYS.REFRESH);
}

export function isTokenExpired(token) {
  const payload = decodePayload(token);
  if (!payload?.exp) return true;
  return payload.exp * 1000 < Date.now();
}

export function getTokenRole(token) {
  return decodePayload(token)?.role ?? null;
}
