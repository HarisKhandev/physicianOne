'use client';

import { DashboardLayout } from './DashboardLayout';
import { STUDENT_NAV } from '@/constants/navigation';

export function StudentLayout({ children, breadcrumbs }) {
  return (
    <DashboardLayout
      navSections={STUDENT_NAV.sections}
      breadcrumbs={breadcrumbs || [{ label: 'Student', href: '/student' }, { label: 'Dashboard' }]}
      brand={{ name: 'PhysicianOne', tagline: 'Medical Academy' }}
    >
      <div className="grid gap-6 lg:grid-cols-[1fr_16rem]">
        <div>{children}</div>
        <aside
          className="hidden rounded-xl border border-border bg-muted/30 p-4 lg:block"
          aria-label="Course navigation placeholder"
        >
          <p className="text-xs font-semibold uppercase text-muted-foreground">Course Nav</p>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            <li>Module 1 — Introduction</li>
            <li>Module 2 — Clinical Skills</li>
            <li>Module 3 — Assessment</li>
          </ul>
        </aside>
      </div>
    </DashboardLayout>
  );
}
