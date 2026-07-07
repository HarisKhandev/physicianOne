import { DoctorLayout } from '@/components/layout/DoctorLayout';
import { ProtectedRoute } from '@/components/guards/ProtectedRoute';

export default function DoctorGroupLayout({ children }) {
  return (
    <ProtectedRoute>
      <DoctorLayout>{children}</DoctorLayout>
    </ProtectedRoute>
  );
}
