import dynamic from 'next/dynamic';
import { getPublicContent } from '@/lib/content';
import { HeroSection } from '@/components/public/sections/HeroSection';
import { AboutDoctorSection } from '@/components/public/sections/AboutDoctorSection';
import { ProfessionalJourneySection } from '@/components/public/sections/ProfessionalJourneySection';

const HospitalsSection = dynamic(() =>
  import('@/components/public/sections/HospitalsSection').then((m) => m.HospitalsSection),
);
const ServicesSection = dynamic(() =>
  import('@/components/public/sections/ServicesSection').then((m) => m.ServicesSection),
);
const WhyChooseSection = dynamic(() =>
  import('@/components/public/sections/WhyChooseSection').then((m) => m.WhyChooseSection),
);
const TestimonialsSection = dynamic(() =>
  import('@/components/public/sections/TestimonialsSection').then((m) => m.TestimonialsSection),
);
const MedicalEducationSection = dynamic(() =>
  import('@/components/public/sections/MedicalEducationSection').then((m) => m.MedicalEducationSection),
);
const ArticlesSection = dynamic(() =>
  import('@/components/public/sections/ArticlesSection').then((m) => m.ArticlesSection),
);
const FAQSection = dynamic(() =>
  import('@/components/public/sections/FAQSection').then((m) => m.FAQSection),
);
const ContactSection = dynamic(() =>
  import('@/components/public/sections/ContactSection').then((m) => m.ContactSection),
);

export default function HomePage() {
  const content = getPublicContent();
  const { doctor, hospitals, services, testimonials, articles, videos, faq, contact } = content;

  return (
    <>
      <HeroSection doctor={doctor} />
      <AboutDoctorSection doctor={doctor} />
      <ProfessionalJourneySection doctor={doctor} />
      <HospitalsSection hospitals={hospitals} />
      <ServicesSection services={services} />
      <WhyChooseSection />
      <TestimonialsSection testimonials={testimonials} />
      <MedicalEducationSection videos={videos} />
      <ArticlesSection articles={articles} />
      <FAQSection faq={faq} />
      <ContactSection contact={contact} />
    </>
  );
}
