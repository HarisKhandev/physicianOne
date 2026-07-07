'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { PageHeader } from '@/components/shared/PageHeader';
import { PageSuccess } from '@/components/shared/PageStates';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Textarea } from '@/components/ui/Textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/Tabs';
import { Badge } from '@/components/ui/Badge';
import { getDoctor } from '@/lib/content';

const PROFILE_SECTIONS = {
  basic: {
    title: 'Basic Information',
    fields: [
      { name: 'fullName', label: 'Full Name', defaultValue: 'Dr. Mohsin Masud' },
      { name: 'title', label: 'Professional Title', defaultValue: 'Physician · Internal Medicine · Medical Educator' },
      { name: 'phone', label: 'Phone (+92)', defaultValue: '+92 333 876 4248' },
      { name: 'email', label: 'Email', defaultValue: 'mohsinchaudhry85@gmail.com' },
      { name: 'city', label: 'City', defaultValue: 'Lahore' },
    ],
  },
  professional: {
    title: 'Professional Details',
    fields: [
      { name: 'pmdc', label: 'PMDC Registration', defaultValue: '12345-P' },
      { name: 'experience', label: 'Years of Experience', defaultValue: '17+' },
      { name: 'specializations', label: 'Specializations', defaultValue: 'Internal Medicine, Gastroenterology, ICU Management, Medical Education', type: 'textarea' },
    ],
  },
  qualifications: {
    title: 'Qualifications',
    fields: [
      { name: 'degrees', label: 'Degrees', defaultValue: 'MBBS (KEMU, 2008), FCPS Internal Medicine (CPSP, 2017), MSc Medical Education (UOL, 2026)', type: 'textarea' },
      { name: 'fellowships', label: 'Certifications', defaultValue: 'AHA BLS & ACLS Provider, Certified Supervisor MD Medicine (UHS), AHA BLS Instructor', type: 'textarea' },
    ],
  },
  fees: {
    title: 'Consultation Fees (PKR)',
    fields: [
      { name: 'opdFee', label: 'OPD Fee', defaultValue: '3500' },
      { name: 'followUpFee', label: 'Follow-up Fee', defaultValue: '2500' },
      { name: 'onlineFee', label: 'Online Consultation', defaultValue: '4000' },
    ],
  },
  biography: {
    title: 'Biography',
    fields: [
      { name: 'bio', label: 'Professional Biography', defaultValue: 'Dr. Mohsin Masud is an Internal Medicine physician and Associate Professor at Rashid Latif Medical College, Lahore. He has over 15 years of postgraduate clinical experience including eight years as Senior Registrar at Mayo Hospital, with expertise in gastroenterology, ICU management, and medical education.', type: 'textarea' },
    ],
  },
  social: {
    title: 'Social Links',
    fields: [
      { name: 'linkedin', label: 'LinkedIn', defaultValue: '' },
      { name: 'researchgate', label: 'ResearchGate', defaultValue: '' },
      { name: 'website', label: 'Website', defaultValue: 'https://physicianone.pk' },
    ],
  },
};

export function DoctorProfileManager() {
  const [tab, setTab] = useState('basic');
  const [saved, setSaved] = useState(false);
  const section = PROFILE_SECTIONS[tab];
  const doctor = getDoctor();

  if (saved) return <PageSuccess message="Profile section saved." />;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Profile"
        description="Complete professional profile for Dr. Mohsin Masud — PhysicianOne."
        actions={
          <Button variant="outline" asChild><Link href="/">Preview Public Profile</Link></Button>
        }
      />

      <Card variant="glass">
        <CardContent className="flex flex-col gap-6 pt-6 sm:flex-row">
          <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-full border border-border">
            <Image
              src={doctor.portrait.src}
              alt={doctor.portrait.alt}
              fill
              className="object-cover object-top"
              sizes="96px"
            />
          </div>
          <div className="space-y-1">
            <h2 className="text-xl font-semibold">Dr. Mohsin Masud</h2>
            <p className="text-muted-foreground">Associate Professor of Medicine · Lahore, Pakistan</p>
            <div className="flex flex-wrap gap-2 mt-2">
              <Badge>FCPS Internal Medicine</Badge>
              <Badge variant="outline">Medical Educator</Badge>
              <Badge variant="outline">Gastroenterology</Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      <Tabs value={tab} onValueChange={setTab}>
        <TabsList className="flex-wrap h-auto">
          {Object.entries(PROFILE_SECTIONS).map(([key, s]) => (
            <TabsTrigger key={key} value={key}>{s.title}</TabsTrigger>
          ))}
        </TabsList>

        {Object.entries(PROFILE_SECTIONS).map(([key, s]) => (
          <TabsContent key={key} value={key} className="mt-6">
            <Card>
              <CardHeader><CardTitle className="text-base">{s.title}</CardTitle></CardHeader>
              <CardContent className="space-y-4">
                {s.fields.map((f) => f.type === 'textarea' ? (
                  <Textarea key={f.name} label={f.label} defaultValue={f.defaultValue} />
                ) : (
                  <Input key={f.name} label={f.label} defaultValue={f.defaultValue} />
                ))}
                <Button onClick={() => setSaved(true)}>Save Section</Button>
              </CardContent>
            </Card>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}
