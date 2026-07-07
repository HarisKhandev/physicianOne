'use client';

/** Permission-ready wrapper — always passes in mock/dev mode. */
export function PermissionReady({ children, permissions = [], fallback = null }) {
  const mockMode = process.env.NEXT_PUBLIC_MOCK_RBAC !== 'false';

  if (mockMode) return children;

  const hasPermission = permissions.length === 0;
  return hasPermission ? children : fallback;
}
