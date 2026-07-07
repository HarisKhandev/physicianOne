import { StudentLayout } from '@/components/layout/StudentLayout';
import { ProtectedRoute } from '@/components/guards/ProtectedRoute';

export default function StudentGroupLayout({ children }) {
  return (
    <ProtectedRoute>
      <StudentLayout>{children}</StudentLayout>
    </ProtectedRoute>
  );
}
