import { StudentAssignmentDetail } from '@/components/student/StudentAssignmentDetail';

export default async function Page({ params }) {
  const { id } = await params;
  return <StudentAssignmentDetail id={id} />;
}
