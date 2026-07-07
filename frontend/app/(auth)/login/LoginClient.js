'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { AuthPageWrapper } from '@/components/auth/AuthPageWrapper';
import { AuthHeader } from '@/components/auth/AuthHeader';
import { AuthFooter, AuthLink } from '@/components/auth/AuthFooter';
import { AuthDivider } from '@/components/auth/AuthDivider';
import { SocialLoginButtons } from '@/components/auth/SocialLoginButtons';
import { RoleSelector } from '@/components/auth/RoleSelector';
import { Button, Input, Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui';
import { Checkbox } from '@/components/ui/Checkbox';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/form';
import { loginSchema, otpLoginSchema } from '@/lib/auth/schemas';
import { ROLES } from '@/lib/auth/constants';
import { ROLE_HOME_PATHS } from '@/constants/navigation';
import { useAuth } from '@/hooks/useAuth';

export default function LoginClient() {
  const router = useRouter();
  const { login } = useAuth();
  const [tab, setTab] = useState('email');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const emailForm = useForm({
    resolver: zodResolver(loginSchema),
    mode: 'onChange',
    defaultValues: {
      email: '',
      password: '',
      role: ROLES.PATIENT,
      rememberMe: false,
    },
  });

  const otpForm = useForm({
    resolver: zodResolver(otpLoginSchema),
    mode: 'onChange',
    defaultValues: { phone: '' },
  });

  const onEmailSubmit = async (data) => {
    setError('');
    setIsLoading(true);
    try {
      await login(data);
      router.push(ROLE_HOME_PATHS[data.role] || '/auth/success?type=login');
    } catch (err) {
      setError(err.message || 'Login failed');
    } finally {
      setIsLoading(false);
    }
  };

  const onOtpSubmit = (data) => {
    router.push(`/verify-otp?phone=${encodeURIComponent(data.phone)}`);
  };

  return (
    <AuthPageWrapper>
      <AuthHeader
        title="Welcome back"
        subtitle="Sign in to your Healthcare Digital Ecosystem account"
      />

      <Tabs value={tab} onValueChange={setTab}>
        {({ value, setValue }) => (
          <>
            <TabsList value={value} setValue={setValue} className="w-full">
              <TabsTrigger value="email" activeValue={value} onSelect={setValue} className="flex-1">
                Email
              </TabsTrigger>
              <TabsTrigger value="otp" activeValue={value} onSelect={setValue} className="flex-1">
                OTP Login
              </TabsTrigger>
            </TabsList>

            <TabsContent value="email" activeValue={value}>
              <Form {...emailForm}>
                <form onSubmit={emailForm.handleSubmit(onEmailSubmit)} className="space-y-4">
                  <FormField
                    name="role"
                    control={emailForm.control}
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>I am a</FormLabel>
                        <RoleSelector value={field.value} onChange={field.onChange} />
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    name="email"
                    control={emailForm.control}
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Email</FormLabel>
                        <FormControl>
                          <Input type="email" autoComplete="email" placeholder="you@example.com" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    name="password"
                    control={emailForm.control}
                    render={({ field }) => (
                      <FormItem>
                        <div className="flex items-center justify-between">
                          <FormLabel>Password</FormLabel>
                          <AuthLink href="/forgot-password">Forgot password?</AuthLink>
                        </div>
                        <FormControl>
                          <Input type="password" autoComplete="current-password" placeholder="••••••••" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    name="rememberMe"
                    control={emailForm.control}
                    render={({ field }) => (
                      <FormItem>
                        <Checkbox
                          label="Remember me for 30 days"
                          checked={field.value}
                          onCheckedChange={field.onChange}
                        />
                      </FormItem>
                    )}
                  />
                  {error && (
                    <p role="alert" className="text-sm text-destructive">
                      {error}
                    </p>
                  )}
                  <Button type="submit" className="w-full" isLoading={isLoading}>
                    Sign in
                  </Button>
                </form>
              </Form>
            </TabsContent>

            <TabsContent value="otp" activeValue={value}>
              <Form {...otpForm}>
                <form onSubmit={otpForm.handleSubmit(onOtpSubmit)} className="space-y-4">
                  <FormField
                    name="phone"
                    control={otpForm.control}
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Phone number</FormLabel>
                        <FormControl>
                          <Input type="tel" autoComplete="tel" placeholder="+1 234 567 8900" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button type="submit" className="w-full">
                    Send OTP
                  </Button>
                  <p className="text-center text-xs text-muted-foreground">
                    Demo: any phone works. Use code 123456 on the next screen.
                  </p>
                </form>
              </Form>
            </TabsContent>
          </>
        )}
      </Tabs>

      <AuthDivider />
      <SocialLoginButtons />

      <AuthFooter>
        Don&apos;t have an account? <AuthLink href="/register">Create account</AuthLink>
      </AuthFooter>
    </AuthPageWrapper>
  );
}
