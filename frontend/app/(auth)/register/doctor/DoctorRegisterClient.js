'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { AuthPageWrapper } from '@/components/auth/AuthPageWrapper';
import { AuthHeader } from '@/components/auth/AuthHeader';
import { AuthFooter, AuthLink } from '@/components/auth/AuthFooter';
import { MultiStepForm } from '@/components/auth/MultiStepForm';
import { PasswordStrengthMeter } from '@/components/auth/PasswordStrengthMeter';
import { Input, Select, Button } from '@/components/ui';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/form';
import {
  doctorPersonalSchema,
  doctorProfessionalSchema,
  doctorAffiliationSchema,
} from '@/lib/auth/schemas';
import { validateStep } from '@/lib/auth/validateStep';
import { useAuth } from '@/hooks/useAuth';
import hospitals from '@/content/auth/hospitals.json';
import specializations from '@/content/auth/specializations.json';

const STEPS = [
  { id: 'personal', label: 'Personal' },
  { id: 'professional', label: 'Professional' },
  { id: 'affiliation', label: 'Affiliation' },
];
const stepSchemas = [doctorPersonalSchema, doctorProfessionalSchema, doctorAffiliationSchema];

export default function DoctorRegisterClient() {
  const router = useRouter();
  const { register } = useAuth();
  const [currentStep, setCurrentStep] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const form = useForm({
    mode: 'onChange',
    defaultValues: {
      fullName: '',
      email: '',
      phone: '',
      password: '',
      confirmPassword: '',
      medicalCouncilNumber: '',
      specialization: '',
      yearsOfExperience: 0,
      qualifications: '',
      hospitalIds: [],
      clinicIds: [],
    },
  });

  const password = form.watch('password');
  const selectedHospitals = form.watch('hospitalIds') || [];
  const availableClinics = hospitals
    .filter((h) => selectedHospitals.includes(h.id))
    .flatMap((h) => h.clinics.map((c) => ({ ...c, hospitalName: h.name })));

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
      await register('doctor', form.getValues());
      router.push('/auth/success?type=register&role=doctor');
    } catch (err) {
      setError(err.message || 'Registration failed');
    } finally {
      setIsSubmitting(false);
    }
  };

  const toggleHospital = (hospitalId) => {
    const current = form.getValues('hospitalIds') || [];
    const next = current.includes(hospitalId)
      ? current.filter((id) => id !== hospitalId)
      : [...current, hospitalId];
    form.setValue('hospitalIds', next, { shouldValidate: true });
    const validClinicIds = hospitals
      .filter((h) => next.includes(h.id))
      .flatMap((h) => h.clinics.map((c) => c.id));
    form.setValue(
      'clinicIds',
      (form.getValues('clinicIds') || []).filter((id) => validClinicIds.includes(id)),
    );
  };

  return (
    <AuthPageWrapper>
      <AuthHeader title="Doctor registration" subtitle="Join as a healthcare professional" />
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
              <FormField name="medicalCouncilNumber" control={form.control} render={({ field }) => (<FormItem><FormLabel>Medical council number</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>)} />
              <FormField name="specialization" control={form.control} render={({ field }) => (
                <FormItem><FormLabel>Specialization</FormLabel><FormControl>
                  <Select
                    value={field.value || undefined}
                    onValueChange={field.onChange}
                    placeholder="Select specialization"
                    options={specializations.map((s) => ({ value: s, label: s }))}
                  />
                </FormControl><FormMessage /></FormItem>
              )} />
              <FormField name="yearsOfExperience" control={form.control} render={({ field }) => (<FormItem><FormLabel>Years of experience</FormLabel><FormControl><Input type="number" min="0" {...field} /></FormControl><FormMessage /></FormItem>)} />
              <FormField name="qualifications" control={form.control} render={({ field }) => (<FormItem><FormLabel>Qualifications</FormLabel><FormControl><Input placeholder="MBBS, MD, etc." {...field} /></FormControl><FormMessage /></FormItem>)} />
            </div>
          )}
          {currentStep === 2 && (
            <div className="space-y-4">
              <FormItem>
                <FormLabel>Hospitals</FormLabel>
                <div className="space-y-2">
                  {hospitals.map((hospital) => (
                    <label key={hospital.id} className="flex cursor-pointer items-center gap-2 rounded-lg border border-border p-3 hover:bg-muted/30">
                      <input type="checkbox" checked={selectedHospitals.includes(hospital.id)} onChange={() => toggleHospital(hospital.id)} className="h-4 w-4 accent-primary" />
                      <span className="text-sm">{hospital.name}</span>
                    </label>
                  ))}
                </div>
                {form.formState.errors.hospitalIds && <p className="text-xs text-destructive">{form.formState.errors.hospitalIds.message}</p>}
              </FormItem>
              {availableClinics.length > 0 && (
                <FormItem>
                  <FormLabel>Clinics (optional)</FormLabel>
                  <div className="space-y-2">
                    {availableClinics.map((clinic) => (
                      <label key={clinic.id} className="flex cursor-pointer items-center gap-2 rounded-lg border border-border p-3 hover:bg-muted/30">
                        <input type="checkbox" checked={(form.watch('clinicIds') || []).includes(clinic.id)} onChange={() => {
                          const current = form.getValues('clinicIds') || [];
                          form.setValue('clinicIds', current.includes(clinic.id) ? current.filter((id) => id !== clinic.id) : [...current, clinic.id]);
                        }} className="h-4 w-4 accent-primary" />
                        <span className="text-sm">{clinic.name} — {clinic.hospitalName}</span>
                      </label>
                    ))}
                  </div>
                </FormItem>
              )}
            </div>
          )}
        </MultiStepForm>
      </Form>
      {error && <p role="alert" className="mt-4 text-sm text-destructive">{error}</p>}
      <AuthFooter><AuthLink href="/register">Change role</AuthLink> · <AuthLink href="/login">Sign in</AuthLink></AuthFooter>
    </AuthPageWrapper>
  );
}
