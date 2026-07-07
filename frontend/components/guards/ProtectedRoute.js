'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { LoadingOverlay } from '@/components/global/LoadingOverlay';

export function ProtectedRoute({ children, redirectTo = '/login' }) {
  const { isAuthenticated, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) router.replace(redirectTo);
  }, [isAuthenticated, isLoading, router, redirectTo]);

  if (isLoading) return <LoadingOverlay visible label="Checking authentication..." />;
  if (!isAuthenticated) return null;

  return children;
}
