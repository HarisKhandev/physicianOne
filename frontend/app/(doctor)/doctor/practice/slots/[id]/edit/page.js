import { SlotEditPage } from '@/components/practice/SlotManagementViews';

export default async function Page({ params }) {
  const { id } = await params;
  return <SlotEditPage id={id} />;
}
