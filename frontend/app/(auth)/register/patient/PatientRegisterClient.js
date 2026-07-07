'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { AuthPageWrapper } from '@/components/auth/AuthPageWrapper';
import { AuthBrandPanel } from '@/components/auth/AuthBrandPanel';
import { AuthHeader } from '@/components/auth/AuthHeader';
import { AuthFooter, AuthLink } from '@/components/auth/AuthFooter';
import { MultiStepForm } from '@/components/auth/MultiStepForm';
import { PasswordStrengthMeter } from '@/components/auth/PasswordStrengthMeter';
import { Input, Select, Textarea, Button } from '@/components/ui';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/form';
import { patientBasicSchema, patientContactSchema, patientEmergencySchema } from '@/lib/auth/schemas';
import { BLOOD_GROUP_OPTIONS, GENDER_OPTIONS } from '@/lib/auth/constants';
import { validateStep } from '@/lib/auth/validateStep';
import { useAuth } from '@/hooks/useAuth';

const STEPS = [
  { id: 'basic', label: 'Basic' },
  { id: 'contact', label: 'Contact' },
  { id: 'emergency', label: 'Emergency' },
  { id: 'medical', label: 'Medical' },
];

const STEP_DESCRIPTIONS = [
  'Tell us who you are and set up your login credentials.',
  'Where can we reach you for appointments and updates?',
  'Someone we can contact in case of an emergency.',
  'Optional health details to help your care team prepare.',
];

const stepSchemas = [patientBasicSchema, patientContactSchema, patientEmergencySchema];

export default function PatientRegisterClient() {
  const router = useRouter();
  const { register } = useAuth();
  const [currentStep, setCurrentStep] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const form = useForm({
    mode: 'onChange',
    defaultValues: {
      fullName: '', email: '', phone: '', dateOfBirth: '', gender: '',
      password: '', confirmPassword: '', address: '', city: '', postalCode: '',
      emergencyContactName: '', emergencyRelationship: '', emergencyPhone: '',
      bloodGroup: '', allergies: '', chronicConditions: '',
    },
  });

  const password = form.watch('password');

  const handleStepChange = async (nextStep) => {
    if (nextStep > currentStep && currentStep < 3) {
      const valid = await validateStep(stepSchemas[currentStep], form.getValues(), form.setError);
      if (!valid) return;
    }
    setCurrentStep(nextStep);
  };

  const completeRegistration = async () => {
    setIsSubmitting(true);
    setError('');
    try {
      await register('patient', form.getValues());
      router.push('/auth/success?type=register&role=patient');
    } catch (err) {
      setError(err.message || 'Registration failed');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AuthPageWrapper
      aside={<AuthBrandPanel />}
      contentClassName="max-w-xl"
      cardClassName="rounded-2xl border border-border bg-surface p-6 shadow-sm sm:p-8"
    >
      <div className="mb-5 rounded-xl gradient-hero p-4 text-white lg:hidden">
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/70">PhysicianOne</p>
        <p className="font-display mt-1 text-lg leading-snug">Trusted Care. Advanced Medicine.</p>
      </div>

      <AuthHeader
        align="left"
        badge="Patient"
        className="mb-5"
        title="Create your account"
        subtitle="Complete the steps below to access your patient portal."
      />

      <Form {...form}>
        <MultiStepForm
          variant="registration"
          stepDescriptions={STEP_DESCRIPTIONS}
          steps={STEPS}
          currentStep={currentStep}
          onStepChange={handleStepChange}
          onSubmit={completeRegistration}
          isSubmitting={isSubmitting}
        >
          {currentStep === 0 && (
            <div className="grid gap-3 sm:grid-cols-2">
              <FormField name="fullName" control={form.control} render={({ field }) => (
                <FormItem className="sm:col-span-2">
                  <FormLabel>Full name</FormLabel>
                  <FormControl><Input placeholder="Your full name" {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )} />
              <FormField name="email" control={form.control} render={({ field }) => (
                <FormItem>
                  <FormLabel>Email</FormLabel>
                  <FormControl><Input type="email" placeholder="you@example.com" {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )} />
              <FormField name="phone" control={form.control} render={({ field }) => (
                <FormItem>
                  <FormLabel>Phone</FormLabel>
                  <FormControl><Input type="tel" placeholder="+92 300 000 0000" {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )} />
              <FormField name="dateOfBirth" control={form.control} render={({ field }) => (
                <FormItem>
                  <FormLabel>Date of birth</FormLabel>
                  <FormControl><Input type="date" {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )} />
              <FormField name="gender" control={form.control} render={({ field }) => (
                <FormItem>
                  <FormLabel>Gender</FormLabel>
                  <FormControl>
                    <Select
                      value={field.value || undefined}
                      onValueChange={field.onChange}
                      placeholder="Select gender"
                      options={GENDER_OPTIONS}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )} />
              <FormField name="password" control={form.control} render={({ field }) => (
                <FormItem className="sm:col-span-2">
                  <FormLabel>Password</FormLabel>
                  <FormControl><Input type="password" placeholder="Create a strong password" {...field} /></FormControl>
                  <PasswordStrengthMeter password={password} />
                  <FormMessage />
                </FormItem>
              )} />
              <FormField name="confirmPassword" control={form.control} render={({ field }) => (
                <FormItem className="sm:col-span-2">
                  <FormLabel>Confirm password</FormLabel>
                  <FormControl><Input type="password" placeholder="Re-enter your password" {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )} />
            </div>
          )}

          {currentStep === 1 && (
            <div className="space-y-3">
              <FormField name="address" control={form.control} render={({ field }) => (
                <FormItem>
                  <FormLabel>Address</FormLabel>
                  <FormControl><Input placeholder="Street address" {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )} />
              <div className="grid gap-3 sm:grid-cols-2">
                <FormField name="city" control={form.control} render={({ field }) => (
                  <FormItem>
                    <FormLabel>City</FormLabel>
                    <FormControl><Input placeholder="Lahore" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />
                <FormField name="postalCode" control={form.control} render={({ field }) => (
                  <FormItem>
                    <FormLabel>Postal code</FormLabel>
                    <FormControl><Input placeholder="54000" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />
              </div>
            </div>
          )}

          {currentStep === 2 && (
            <div className="space-y-3">
              <FormField name="emergencyContactName" control={form.control} render={({ field }) => (
                <FormItem>
                  <FormLabel>Emergency contact name</FormLabel>
                  <FormControl><Input placeholder="Full name" {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )} />
              <div className="grid gap-3 sm:grid-cols-2">
                <FormField name="emergencyRelationship" control={form.control} render={({ field }) => (
                  <FormItem>
                    <FormLabel>Relationship</FormLabel>
                    <FormControl><Input placeholder="Spouse, parent, etc." {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />
                <FormField name="emergencyPhone" control={form.control} render={({ field }) => (
                  <FormItem>
                    <FormLabel>Emergency phone</FormLabel>
                    <FormControl><Input type="tel" placeholder="+92 300 000 0000" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />
              </div>
            </div>
          )}

          {currentStep === 3 && (
            <div className="space-y-3">
              <FormField name="bloodGroup" control={form.control} render={({ field }) => (
                <FormItem>
                  <FormLabel>Blood group <span className="font-normal text-muted-foreground">(optional)</span></FormLabel>
                  <FormControl>
                    <Select
                      value={field.value || undefined}
                      onValueChange={field.onChange}
                      placeholder="Select blood group"
                      options={BLOOD_GROUP_OPTIONS}
                    />
                  </FormControl>
                </FormItem>
              )} />
              <FormField name="allergies" control={form.control} render={({ field }) => (
                <FormItem>
                  <FormLabel>Allergies <span className="font-normal text-muted-foreground">(optional)</span></FormLabel>
                  <FormControl><Textarea placeholder="e.g. Penicillin, peanuts" rows={2} {...field} /></FormControl>
                </FormItem>
              )} />
              <FormField name="chronicConditions" control={form.control} render={({ field }) => (
                <FormItem>
                  <FormLabel>Chronic conditions <span className="font-normal text-muted-foreground">(optional)</span></FormLabel>
                  <FormControl><Textarea placeholder="e.g. Diabetes, hypertension" rows={2} {...field} /></FormControl>
                </FormItem>
              )} />
              <Button type="button" variant="outline" className="w-full" onClick={completeRegistration}>
                Skip and complete registration
              </Button>
            </div>
          )}
        </MultiStepForm>
      </Form>

      {error && <p role="alert" className="mt-4 text-sm text-destructive">{error}</p>}

      <AuthFooter className="mt-5 border-t border-border pt-5">
        <AuthLink href="/register">Change role</AuthLink>
        <span className="mx-2 text-border">·</span>
        Already have an account? <AuthLink href="/login">Sign in</AuthLink>
      </AuthFooter>
    </AuthPageWrapper>
  );
}
