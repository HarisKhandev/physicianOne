import { AdminReadyLayout } from '@/components/layout/AdminReadyLayout';
import { ProtectedRoute } from '@/components/guards/ProtectedRoute';

export default function AdminGroupLayout({ children }) {
  return (
    <ProtectedRoute>
      <AdminReadyLayout>{children}</AdminReadyLayout>
    </ProtectedRoute>
  );
}
