'use client';

import { DashboardLayout } from './DashboardLayout';
import { DOCTOR_NAV } from '@/constants/navigation';

export function DoctorLayout({ children, breadcrumbs }) {
  return (
    <DashboardLayout
      navSections={DOCTOR_NAV.sections}
      breadcrumbs={breadcrumbs || [{ label: 'Doctor', href: '/doctor' }, { label: 'Overview' }]}
      brand={{ name: 'PhysicianOne', tagline: 'Dr. Mohsin Masud' }}
    >
      {children}
    </DashboardLayout>
  );
}
