'use client';

import { useAuth } from '@/contexts/AuthContext';
import {
  DoctorLayout,
  PatientLayout,
  StudentLayout,
  AdminReadyLayout,
  DashboardLayout,
} from '@/components/layout';

const LAYOUT_MAP = {
  doctor: DoctorLayout,
  patient: PatientLayout,
  student: StudentLayout,
  admin: AdminReadyLayout,
  guest: DashboardLayout,
};

export function RoleBasedLayout({ children, role: forcedRole }) {
  const { role: authRole } = useAuth();
  const Layout = LAYOUT_MAP[forcedRole || authRole] || DashboardLayout;
  return <Layout>{children}</Layout>;
}
