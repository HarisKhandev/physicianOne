'use client';

import { AuthenticationLayout } from '@/components/layout/AuthenticationLayout';
import { AuthCard } from '@/components/auth/AuthCard';
import { GuestRoute } from '@/components/guards/GuestRoute';

export function AuthPageWrapper({
  children,
  requireGuest = true,
  aside,
  contentClassName = 'max-w-xl',
  cardClassName,
  bare = false,
}) {
  const content = (
    <AuthenticationLayout aside={aside} contentClassName={contentClassName}>
      {bare ? (
        children
      ) : (
        <AuthCard className={cardClassName}>{children}</AuthCard>
      )}
    </AuthenticationLayout>
  );

  if (!requireGuest) return content;

  return <GuestRoute>{content}</GuestRoute>;
}
