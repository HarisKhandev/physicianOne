'use client';

import { useSearchParams } from 'next/navigation';
import { useState } from 'react';
import Link from 'next/link';
import { Mail, CheckCircle2 } from 'lucide-react';
import { AuthPageWrapper } from '@/components/auth/AuthPageWrapper';
import { AuthHeader } from '@/components/auth/AuthHeader';
import { AuthFooter, AuthLink } from '@/components/auth/AuthFooter';
import { Button } from '@/components/ui';
import { useToast } from '@/components/providers';
import { resendVerification } from '@/services/auth/authService';

export default function VerifyEmailClient() {
  const searchParams = useSearchParams();
  const verified = searchParams.get('verified') === 'true';
  const sent = searchParams.get('sent') === 'true';
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleResend = async () => {
    setIsLoading(true);
    try {
      await resendVerification('demo@example.com');
      toast({ title: 'Email sent', message: 'Verification email resent', variant: 'success' });
    } finally {
      setIsLoading(false);
    }
  };

  if (verified) {
    return (
      <AuthPageWrapper>
        <div className="flex flex-col items-center text-center">
          <CheckCircle2 className="mb-4 h-12 w-12 text-success" aria-hidden />
          <AuthHeader title="Email verified" subtitle="Your email has been successfully verified" />
          <Link href="/login" className="mt-6 w-full"><Button className="w-full">Continue to sign in</Button></Link>
        </div>
      </AuthPageWrapper>
    );
  }

  return (
    <AuthPageWrapper>
      <div className="flex flex-col items-center text-center">
        <Mail className="mb-4 h-12 w-12 text-primary" aria-hidden />
        <AuthHeader title="Check your email" subtitle={sent ? "We've sent a password reset link to your email" : "We've sent a verification link to your email address"} />
        <p className="mb-6 text-sm text-muted-foreground">Click the link in the email. Didn&apos;t receive it?</p>
        <Button type="button" variant="secondary" className="w-full" onClick={handleResend} isLoading={isLoading}>Resend email</Button>
      </div>
      <AuthFooter><AuthLink href="/login">Back to sign in</AuthLink></AuthFooter>
    </AuthPageWrapper>
  );
}
