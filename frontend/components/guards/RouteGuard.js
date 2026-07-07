'use client';

import { useAuth } from '@/contexts/AuthContext';
import { LoadingOverlay } from '@/components/global/LoadingOverlay';

export function RouteGuard({ children, allowedRoles, fallback = null }) {
  const { role, isLoading } = useAuth();

  if (isLoading) return <LoadingOverlay visible label="Checking authentication..." />;
  if (allowedRoles && !allowedRoles.includes(role)) return fallback;

  return children;
}
