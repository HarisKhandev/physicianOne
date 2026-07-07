import { AppointmentsFilteredList } from '@/components/doctor/AppointmentsFilteredList';

export default function Page() {
  return (
    <AppointmentsFilteredList
      title="Cancelled Appointments"
      description="Cancelled and no-show records."
      statusFilter="cancelled"
    />
  );
}
