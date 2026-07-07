import { EntityDetailRoute } from '@/components/crud';

export default async function Page({ params }) {
  const { id } = await params;
  return <EntityDetailRoute entityKey="education-certificates" id={id} />;
}
