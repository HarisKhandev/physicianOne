'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { ROLE_HOME_PATHS } from '@/constants/navigation';
import { LoadingOverlay } from '@/components/global/LoadingOverlay';

export function GuestRoute({ children, redirectTo }) {
  const { isAuthenticated, isLoading, role } = useAuth();
  const router = useRouter();
  const destination = redirectTo || ROLE_HOME_PATHS[role] || '/dashboard';

  useEffect(() => {
    if (!isLoading && isAuthenticated) router.replace(destination);
  }, [isAuthenticated, isLoading, router, destination]);

  if (isLoading) return <LoadingOverlay visible label="Loading..." />;
  if (isAuthenticated) return null;

  return children;
}
