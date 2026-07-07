import { AppointmentsFilteredList } from '@/components/doctor/AppointmentsFilteredList';

export default function Page() {
  return (
    <AppointmentsFilteredList
      title="Completed Appointments"
      description="Consultations marked complete."
      statusFilter="completed"
    />
  );
}
