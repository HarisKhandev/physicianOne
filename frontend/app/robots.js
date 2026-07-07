import { getSite } from '@/lib/content';

export default function robots() {
  const site = getSite();

  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/api/', '/doctor/', '/patient/', '/student/', '/admin/', '/login'],
    },
    sitemap: `${site.url}/sitemap.xml`,
  };
}
