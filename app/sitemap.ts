import type { MetadataRoute } from 'next';
import { isPublished, projects, site } from '@/lib/content';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: site.url, lastModified: now, priority: 1 },
    { url: `${site.url}/contact`, lastModified: now, priority: 0.6 },
    { url: `${site.url}/work/clients`, lastModified: now, priority: 0.7 },
    ...projects.filter(isPublished).map((p) => ({ url: `${site.url}/work/${p.slug}`, lastModified: now, priority: 0.8 }))
  ];
}
