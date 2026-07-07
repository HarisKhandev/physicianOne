import { getSite, getDoctor, getContact } from '@/lib/content';

export function PhysicianJsonLd() {
  const site = getSite();
  const doctor = getDoctor();
  const contact = getContact();

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Physician',
    name: doctor.name,
    description: doctor.bio.short,
    image: doctor.portrait.src.startsWith('http')
      ? doctor.portrait.src
      : `${site.url}${doctor.portrait.src}`,
    url: site.url,
    medicalSpecialty: doctor.medicalSpecialty,
    telephone: contact.phone,
    email: contact.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: contact.address,
      addressLocality: 'Lahore',
      addressRegion: 'Punjab',
      addressCountry: 'PK',
    },
    worksFor: {
      '@type': 'MedicalOrganization',
      name: site.brandName,
      url: site.url,
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
