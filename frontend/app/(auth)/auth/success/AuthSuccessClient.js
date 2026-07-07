'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { CheckCircle2 } from 'lucide-react';
import { AuthPageWrapper } from '@/components/auth/AuthPageWrapper';
import { Button } from '@/components/ui';
import { ROLE_LABELS } from '@/lib/auth/constants';

const messages = {
  register: { title: 'Registration complete', description: 'Your account has been created successfully.' },
  login: { title: 'Signed in', description: 'You have been signed in successfully.' },
  reset: { title: 'Password reset', description: 'Your password has been updated. You can now sign in.' },
  verify: { title: 'Verified', description: 'Your verification was successful.' },
};

export default function AuthSuccessClient() {
  const searchParams = useSearchParams();
  const type = searchParams.get('type') || 'register';
  const role = searchParams.get('role');
  const config = messages[type] || messages.register;

  return (
    <AuthPageWrapper requireGuest={false}>
      <div className="flex flex-col items-center text-center">
        <CheckCircle2 className="mb-4 h-14 w-14 text-success" aria-hidden />
        <h1 className="text-2xl font-semibold">{config.title}</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          {config.description}
          {role && ` Welcome, ${ROLE_LABELS[role] || role}.`}
        </p>
        <div className="mt-8 flex w-full flex-col gap-3 sm:flex-row">
          <Link href="/login" className="flex-1"><Button className="w-full">Sign in</Button></Link>
          <Link href="/" className="flex-1"><Button variant="secondary" className="w-full">Go home</Button></Link>
        </div>
      </div>
    </AuthPageWrapper>
  );
}
