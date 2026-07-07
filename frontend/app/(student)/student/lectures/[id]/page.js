import { StudentLecturePlayer } from '@/components/student/StudentLecturePlayer';

export default async function Page({ params }) {
  const { id } = await params;
  return <StudentLecturePlayer id={id} />;
}
