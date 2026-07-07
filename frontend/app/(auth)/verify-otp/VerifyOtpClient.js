'use client';

import { useEffect, useState, useCallback } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { AuthPageWrapper } from '@/components/auth/AuthPageWrapper';
import { AuthHeader } from '@/components/auth/AuthHeader';
import { AuthFooter, AuthLink } from '@/components/auth/AuthFooter';
import { Button, OtpInput } from '@/components/ui';
import { Form, FormField, FormItem, FormMessage } from '@/components/form';
import { otpSchema } from '@/lib/auth/schemas';
import { verifyOtp, resendOtp } from '@/services/auth/authService';
import { MOCK_OTP_CODE } from '@/lib/auth/constants';

const RESEND_SECONDS = 60;

export default function VerifyOtpClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const phone = searchParams.get('phone') || '';
  const [countdown, setCountdown] = useState(RESEND_SECONDS);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const form = useForm({ resolver: zodResolver(otpSchema), mode: 'onChange', defaultValues: { code: '' } });
  const code = form.watch('code');

  useEffect(() => {
    if (countdown <= 0) return;
    const timer = setInterval(() => setCountdown((c) => c - 1), 1000);
    return () => clearInterval(timer);
  }, [countdown]);

  const onSubmit = useCallback(async (data) => {
    setIsLoading(true);
    setError('');
    try {
      await verifyOtp(data.code);
      router.push('/auth/success?type=verify');
    } catch (err) {
      setError(err.message || 'Verification failed');
    } finally {
      setIsLoading(false);
    }
  }, [router]);

  useEffect(() => {
    if (code?.length === 6) form.handleSubmit(onSubmit)();
  }, [code, form, onSubmit]);

  return (
    <AuthPageWrapper>
      <AuthHeader title="Enter verification code" subtitle={phone ? `We sent a code to ${phone}` : 'Enter the 6-digit code sent to your phone'} />
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <FormField name="code" control={form.control} render={({ field }) => (
            <FormItem>
              <OtpInput value={field.value} onChange={field.onChange} disabled={isLoading} autoFocus />
              <FormMessage />
            </FormItem>
          )} />
          {error && <p role="alert" className="text-center text-sm text-destructive">{error}</p>}
          <p className="text-center text-xs text-muted-foreground">Demo code: <span className="font-mono font-semibold">{MOCK_OTP_CODE}</span></p>
          <Button type="submit" className="w-full" isLoading={isLoading}>Verify</Button>
        </form>
      </Form>
      <div className="mt-4 text-center text-sm text-muted-foreground">
        {countdown > 0 ? <span>Resend code in {countdown}s</span> : (
          <button type="button" onClick={async () => { await resendOtp(phone); setCountdown(RESEND_SECONDS); }} className="font-medium text-primary hover:underline">Resend code</button>
        )}
      </div>
      <AuthFooter><AuthLink href="/login">Back to sign in</AuthLink></AuthFooter>
    </AuthPageWrapper>
  );
}
