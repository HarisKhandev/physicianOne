'use client';

import { DashboardLayout } from './DashboardLayout';
import { PATIENT_NAV } from '@/constants/navigation';
import { FloatingNavigation } from '@/components/navigation/FloatingNavigation';

export function PatientLayout({ children, breadcrumbs }) {
  return (
    <>
      <DashboardLayout
        navSections={PATIENT_NAV.sections}
        breadcrumbs={breadcrumbs || [{ label: 'Patient', href: '/patient' }, { label: 'Home' }]}
        brand={{ name: 'PhysicianOne', tagline: 'Patient portal' }}
      >
        <div className="pb-20 md:pb-0">{children}</div>
      </DashboardLayout>
      <FloatingNavigation />
    </>
  );
}
