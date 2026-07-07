'use client';

import { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { AuthPageWrapper } from '@/components/auth/AuthPageWrapper';
import { AuthHeader } from '@/components/auth/AuthHeader';
import { AuthFooter, AuthLink } from '@/components/auth/AuthFooter';
import { PasswordStrengthMeter } from '@/components/auth/PasswordStrengthMeter';
import { Button, Input } from '@/components/ui';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/form';
import { resetPasswordSchema } from '@/lib/auth/schemas';
import { resetPassword } from '@/services/auth/authService';

export default function ResetPasswordClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const token = searchParams.get('token') || 'mock';
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const form = useForm({ resolver: zodResolver(resetPasswordSchema), mode: 'onChange', defaultValues: { password: '', confirmPassword: '' } });
  const password = form.watch('password');

  const onSubmit = async (data) => {
    setIsLoading(true);
    setError('');
    try {
      await resetPassword(token, data.password);
      router.push('/auth/success?type=reset');
    } catch (err) {
      setError(err.message || 'Reset failed');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthPageWrapper>
      <AuthHeader title="Reset password" subtitle="Choose a strong new password" />
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <FormField name="password" control={form.control} render={({ field }) => (
            <FormItem><FormLabel>New password</FormLabel><FormControl><Input type="password" autoComplete="new-password" {...field} /></FormControl><PasswordStrengthMeter password={password} /><FormMessage /></FormItem>
          )} />
          <FormField name="confirmPassword" control={form.control} render={({ field }) => (
            <FormItem><FormLabel>Confirm password</FormLabel><FormControl><Input type="password" autoComplete="new-password" {...field} /></FormControl><FormMessage /></FormItem>
          )} />
          {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
          <Button type="submit" className="w-full" isLoading={isLoading}>Reset password</Button>
        </form>
      </Form>
      <AuthFooter><AuthLink href="/login">Back to sign in</AuthLink></AuthFooter>
    </AuthPageWrapper>
  );
}
