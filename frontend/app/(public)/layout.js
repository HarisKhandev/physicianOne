import { PublicWebsiteLayout } from '@/components/layout/PublicWebsiteLayout';
import { PhysicianJsonLd } from '@/components/seo/JsonLd';
import { getSite, getDoctor, getContact } from '@/lib/content';

export async function generateMetadata() {
  const site = getSite();
  const doctor = getDoctor();

  return {
    title: {
      default: `${doctor.name} | ${site.brandName}`,
      template: `%s | ${site.brandName}`,
    },
    description: site.description,
    metadataBase: new URL(site.url),
    openGraph: {
      title: `${doctor.name} — ${doctor.title}`,
      description: site.description,
      url: site.url,
      siteName: site.brandName,
      locale: site.locale,
      type: 'website',
      images: [{ url: site.ogImage, width: 1200, height: 630, alt: site.brandName }],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${doctor.name} | ${site.brandName}`,
      description: site.description,
      images: [site.ogImage],
    },
    robots: { index: true, follow: true },
  };
}

export default function PublicLayout({ children }) {
  const site = getSite();
  const doctor = getDoctor();
  const contact = getContact();

  return (
    <>
      <PhysicianJsonLd />
      <PublicWebsiteLayout site={site} doctor={doctor} contact={contact}>
        {children}
      </PublicWebsiteLayout>
    </>
  );
}
