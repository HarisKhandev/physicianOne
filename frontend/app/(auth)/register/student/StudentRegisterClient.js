'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { AuthPageWrapper } from '@/components/auth/AuthPageWrapper';
import { AuthHeader } from '@/components/auth/AuthHeader';
import { AuthFooter, AuthLink } from '@/components/auth/AuthFooter';
import { MultiStepForm } from '@/components/auth/MultiStepForm';
import { PasswordStrengthMeter } from '@/components/auth/PasswordStrengthMeter';
import { Input, Select } from '@/components/ui';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/form';
import { studentPersonalSchema, studentEducationSchema, studentCourseSchema } from '@/lib/auth/schemas';
import { validateStep } from '@/lib/auth/validateStep';
import { useAuth } from '@/hooks/useAuth';
import courses from '@/content/auth/courses.json';

const STEPS = [
  { id: 'personal', label: 'Personal' },
  { id: 'education', label: 'Education' },
  { id: 'course', label: 'Course' },
];
const stepSchemas = [studentPersonalSchema, studentEducationSchema, studentCourseSchema];

export default function StudentRegisterClient() {
  const router = useRouter();
  const { register } = useAuth();
  const [currentStep, setCurrentStep] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const form = useForm({
    mode: 'onChange',
    defaultValues: {
      fullName: '', email: '', phone: '', password: '', confirmPassword: '',
      institution: '', year: 1, studentId: '', courseId: '',
    },
  });

  const password = form.watch('password');
  const courseId = form.watch('courseId');

  const handleStepChange = async (nextStep) => {
    if (nextStep > currentStep) {
      const valid = await validateStep(stepSchemas[currentStep], form.getValues(), form.setError);
      if (!valid) return;
    }
    setCurrentStep(nextStep);
  };

  const onSubmit = async () => {
    const valid = await validateStep(stepSchemas[currentStep], form.getValues(), form.setError);
    if (!valid) return;
    setIsSubmitting(true);
    setError('');
    try {
      await register('student', form.getValues());
      router.push('/auth/success?type=register&role=student');
    } catch (err) {
      setError(err.message || 'Registration failed');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AuthPageWrapper>
      <AuthHeader title="Student registration" subtitle="Join the medical education platform" />
      <Form {...form}>
        <MultiStepForm steps={STEPS} currentStep={currentStep} onStepChange={handleStepChange} onSubmit={onSubmit} isSubmitting={isSubmitting}>
          {currentStep === 0 && (
            <div className="space-y-4">
              <FormField name="fullName" control={form.control} render={({ field }) => (<FormItem><FormLabel>Full name</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>)} />
              <FormField name="email" control={form.control} render={({ field }) => (<FormItem><FormLabel>Email</FormLabel><FormControl><Input type="email" {...field} /></FormControl><FormMessage /></FormItem>)} />
              <FormField name="phone" control={form.control} render={({ field }) => (<FormItem><FormLabel>Phone</FormLabel><FormControl><Input type="tel" {...field} /></FormControl><FormMessage /></FormItem>)} />
              <FormField name="password" control={form.control} render={({ field }) => (<FormItem><FormLabel>Password</FormLabel><FormControl><Input type="password" {...field} /></FormControl><PasswordStrengthMeter password={password} /><FormMessage /></FormItem>)} />
              <FormField name="confirmPassword" control={form.control} render={({ field }) => (<FormItem><FormLabel>Confirm password</FormLabel><FormControl><Input type="password" {...field} /></FormControl><FormMessage /></FormItem>)} />
            </div>
          )}
          {currentStep === 1 && (
            <div className="space-y-4">
              <FormField name="institution" control={form.control} render={({ field }) => (<FormItem><FormLabel>Institution</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>)} />
              <FormField name="year" control={form.control} render={({ field }) => (<FormItem><FormLabel>Year of study</FormLabel><FormControl><Input type="number" min="1" max="10" {...field} /></FormControl><FormMessage /></FormItem>)} />
              <FormField name="studentId" control={form.control} render={({ field }) => (<FormItem><FormLabel>Student ID</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>)} />
            </div>
          )}
          {currentStep === 2 && (
            <div className="space-y-4">
              <FormField name="courseId" control={form.control} render={({ field }) => (
                <FormItem><FormLabel>Course</FormLabel><FormControl>
                  <Select
                    value={field.value || undefined}
                    onValueChange={field.onChange}
                    placeholder="Select a course"
                    options={courses.map((c) => ({ value: c.id, label: c.name }))}
                  />
                </FormControl><FormMessage /></FormItem>
              )} />
              {courseId && <p className="text-sm text-muted-foreground">{courses.find((c) => c.id === courseId)?.description}</p>}
            </div>
          )}
        </MultiStepForm>
      </Form>
      {error && <p role="alert" className="mt-4 text-sm text-destructive">{error}</p>}
      <AuthFooter><AuthLink href="/register">Change role</AuthLink> · <AuthLink href="/login">Sign in</AuthLink></AuthFooter>
    </AuthPageWrapper>
  );
}
