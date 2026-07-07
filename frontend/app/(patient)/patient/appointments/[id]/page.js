import { PatientAppointmentDetail } from '@/components/patient/PatientAppointmentDetail';

export default async function Page({ params }) {
  const { id } = await params;
  return <PatientAppointmentDetail id={id} />;
}
