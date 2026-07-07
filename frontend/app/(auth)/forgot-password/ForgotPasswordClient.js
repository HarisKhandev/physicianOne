'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { AuthPageWrapper } from '@/components/auth/AuthPageWrapper';
import { AuthHeader } from '@/components/auth/AuthHeader';
import { AuthFooter, AuthLink } from '@/components/auth/AuthFooter';
import { Button, Input } from '@/components/ui';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/form';
import { forgotPasswordSchema } from '@/lib/auth/schemas';
import { forgotPassword } from '@/services/auth/authService';

export default function ForgotPasswordClient() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const form = useForm({ resolver: zodResolver(forgotPasswordSchema), mode: 'onChange', defaultValues: { email: '' } });

  const onSubmit = async (data) => {
    setIsLoading(true);
    try {
      await forgotPassword(data.email);
      router.push('/verify-email?sent=true');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthPageWrapper>
      <AuthHeader title="Forgot password?" subtitle="Enter your email and we'll send you a reset link" />
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <FormField name="email" control={form.control} render={({ field }) => (
            <FormItem><FormLabel> Email</FormLabel><FormControl><Input type="email" autoComplete="email" {...field} /></FormControl><FormMessage /></FormItem>
          )} />
          <Button type="submit" className="w-full" isLoading={isLoading}>Send reset link</Button>
        </form>
      </Form>
      <AuthFooter><AuthLink href="/login">Back to sign in</AuthLink></AuthFooter>
    </AuthPageWrapper>
  );
}
