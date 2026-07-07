import { AppointmentsFilteredList } from '@/components/doctor/AppointmentsFilteredList';

export default function Page() {
  return (
    <AppointmentsFilteredList
      title="Booked Appointments"
      description="Confirmed and checked-in appointments across all hospitals."
      excludeStatuses={['completed', 'cancelled', 'no-show']}
    />
  );
}
