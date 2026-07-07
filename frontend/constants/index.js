/**
 * HC-DE application-wide constants.
 * Phase 1.1 — Foundation only; no feature-specific values.
 */

export const APP_NAME = 'Healthcare Digital Ecosystem';
export const APP_SHORT_NAME = 'HC-DE';
export const APP_DESCRIPTION =
  'Unified digital operating system for physician-led healthcare practice across hospitals, patients, and students.';

export const APP_VERSION = '0.1.0';
export const API_VERSION = 'v1';
export const API_BASE_PATH = `/api/${API_VERSION}`;

/** Default request timeout (ms) for future API client */
export const API_TIMEOUT_MS = 30_000;

/** Breakpoint keys — align with Tailwind config */
export const BREAKPOINTS = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  '2xl': 1536,
};

/** Theme storage key */
export const THEME_STORAGE_KEY = 'hc-de-theme';

/** Supported themes */
export const THEMES = {
  LIGHT: 'light',
  DARK: 'dark',
  SYSTEM: 'system',
};

/** Animation durations (ms) */
export const ANIMATION = {
  fast: 150,
  normal: 250,
  slow: 400,
};

/** Z-index scale for overlays */
export const Z_INDEX = {
  dropdown: 50,
  sticky: 40,
  modal: 100,
  toast: 110,
  loader: 120,
};

/** Toast defaults */
export const TOAST_DURATION = 5000;
export const TOAST_LIMIT = 5;

/** OTP defaults */
export const OTP_LENGTH_DEFAULT = 6;
export const OTP_LENGTH_MIN = 4;
export const OTP_LENGTH_MAX = 6;
