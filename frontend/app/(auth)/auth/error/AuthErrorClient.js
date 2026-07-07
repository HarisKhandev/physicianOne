'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { XCircle } from 'lucide-react';
import { AuthPageWrapper } from '@/components/auth/AuthPageWrapper';
import { Button } from '@/components/ui';

export default function AuthErrorClient() {
  const searchParams = useSearchParams();
  const message = searchParams.get('message') || 'Something went wrong. Please try again.';

  return (
    <AuthPageWrapper requireGuest={false}>
      <div className="flex flex-col items-center text-center">
        <XCircle className="mb-4 h-14 w-14 text-destructive" aria-hidden />
        <h1 className="text-2xl font-semibold">Authentication error</h1>
        <p className="mt-2 text-sm text-muted-foreground">{message}</p>
        <div className="mt-8 flex w-full flex-col gap-3 sm:flex-row">
          <Link href="/login" className="flex-1"><Button className="w-full">Try again</Button></Link>
          <Link href="/" className="flex-1"><Button variant="secondary" className="w-full">Go home</Button></Link>
        </div>
      </div>
    </AuthPageWrapper>
  );
}
