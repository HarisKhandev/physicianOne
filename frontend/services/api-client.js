import { API_BASE_PATH, API_TIMEOUT_MS } from '@/constants';

/**
 * API client skeleton — no endpoints implemented.
 * Phase 1.1 foundation only.
 */

class ApiError extends Error {
  constructor(message, status, data) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.data = data;
  }
}

function getBaseUrl() {
  const url = process.env.NEXT_PUBLIC_API_URL;
  if (!url) return '';
  return url.replace(/\/$/, '');
}

/**
 * Base fetch wrapper with timeout and error normalization.
 */
export async function apiClient(endpoint, options = {}) {
  const { timeout = API_TIMEOUT_MS, headers = {}, ...fetchOptions } = options;

  const baseUrl = getBaseUrl();
  const path = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;
  const url = `${baseUrl}${API_BASE_PATH}${path}`;

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeout);

  try {
    const response = await fetch(url, {
      ...fetchOptions,
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        ...headers,
      },
      signal: controller.signal,
    });

    const data = await response.json().catch(() => null);

    if (!response.ok) {
      throw new ApiError(
        data?.message || `Request failed with status ${response.status}`,
        response.status,
        data,
      );
    }

    return data;
  } catch (error) {
    if (error.name === 'AbortError') {
      throw new ApiError('Request timed out', 408);
    }
    throw error;
  } finally {
    clearTimeout(timeoutId);
  }
}

export { ApiError };
