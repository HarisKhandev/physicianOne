import { SlotDetailPage } from '@/components/practice/SlotManagementViews';

export default async function Page({ params }) {
  const { id } = await params;
  return <SlotDetailPage id={id} />;
}
