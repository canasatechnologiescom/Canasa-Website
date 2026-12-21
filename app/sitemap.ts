import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/site';

const routes = ['', '/services/website-development', '/industries/manufacturing', '/about', '/contact', '/work/via-indigos', '/work/wankel-green-genie'];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((r) => ({ url: `${SITE_URL}${r}`, lastModified: new Date() }));
}
