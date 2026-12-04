import type { MetadataRoute } from 'next';
import { site } from '@/lib/content';

// Search engines and AI crawlers are welcome: being found is the point.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: '*', allow: '/', disallow: '/api/' }],
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url
  };
}
