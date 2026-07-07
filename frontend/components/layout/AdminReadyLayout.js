'use client';

import { DashboardLayout } from './DashboardLayout';
import { ADMIN_NAV } from '@/constants/navigation';

export function AdminReadyLayout({ children, breadcrumbs }) {
  return (
    <DashboardLayout
      navSections={ADMIN_NAV.sections}
      breadcrumbs={breadcrumbs || [{ label: 'Admin', href: '/admin' }, { label: 'Overview' }]}
      brand={{ name: 'Admin Console', tagline: 'Permission-ready structure' }}
    >
      {children}
    </DashboardLayout>
  );
}
