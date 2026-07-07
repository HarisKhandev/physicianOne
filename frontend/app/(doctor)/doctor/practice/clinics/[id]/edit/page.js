import { EntityFormRoute } from '@/components/crud';

export default async function Page({ params }) {
  const { id } = await params;
  return <EntityFormRoute entityKey="clinics" id={id} />;
}
