import { PatientLayout } from '@/components/layout/PatientLayout';
import { ProtectedRoute } from '@/components/guards/ProtectedRoute';

export default function PatientGroupLayout({ children }) {
  return (
    <ProtectedRoute>
      <PatientLayout>{children}</PatientLayout>
    </ProtectedRoute>
  );
}
