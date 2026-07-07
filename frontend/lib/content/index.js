import site from '@/content/public/site.json';
import doctor from '@/content/public/doctor.json';
import hospitals from '@/content/public/hospitals.json';
import affiliations from '@/content/public/affiliations.json';
import clinics from '@/content/public/clinics.json';
import schedule from '@/content/public/schedule.json';
import fees from '@/content/public/fees.json';
import services from '@/content/public/services.json';
import testimonials from '@/content/public/testimonials.json';
import gallery from '@/content/public/gallery.json';
import articles from '@/content/public/articles.json';
import publications from '@/content/public/publications.json';
import videos from '@/content/public/videos.json';
import faq from '@/content/public/faq.json';
import contact from '@/content/public/contact.json';

export function getSite() {
  return site;
}

export function getDoctor() {
  return doctor;
}

export function getHospitals() {
  return hospitals.items;
}

export function getAffiliations() {
  return affiliations.items;
}

export function getClinics() {
  return clinics.items;
}

export function getSchedule() {
  return schedule;
}

export function getFees() {
  return fees;
}

export function getServices() {
  return services.items;
}

export function getTestimonials() {
  return testimonials.items;
}

export function getGallery() {
  return gallery.items;
}

export function getArticles() {
  return articles.items;
}

export function getArticleBySlug(slug) {
  return articles.items.find((item) => item.slug === slug) ?? null;
}

export function getPublications() {
  return publications.items;
}

export function getVideos() {
  return videos.items;
}

export function getFaq() {
  return faq.items;
}

export function getContact() {
  return contact;
}

export function getPublicContent() {
  return {
    site: getSite(),
    doctor: getDoctor(),
    hospitals: getAffiliations(),
    clinics: getClinics(),
    schedule: getSchedule(),
    fees: getFees(),
    services: getServices(),
    testimonials: getTestimonials(),
    gallery: getGallery(),
    articles: getArticles(),
    publications: getPublications(),
    videos: getVideos(),
    faq: getFaq(),
    contact: getContact(),
  };
}
