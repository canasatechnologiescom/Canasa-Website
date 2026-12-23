import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/site';
import { PROJECTS } from '@/lib/projects';

// Update this date when page content changes meaningfully.
const UPDATED = new Date('2026-12-24');

const routes: { path: string; priority: number; changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency'] }[] = [
  { path: '', priority: 1, changeFrequency: 'weekly' },
  { path: '/services/website-development', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/industries/manufacturing', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/contact', priority: 0.8, changeFrequency: 'yearly' },
  { path: '/about', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/work/wankel-green-genie', priority: 0.7, changeFrequency: 'yearly' },
  { path: '/work/via-indigos', priority: 0.7, changeFrequency: 'yearly' },
  { path: '/services', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/services/ecommerce-development', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/services/website-maintenance', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/services/wordpress-development', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/services/nextjs-development', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/services/custom-software-development', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/services/crm-development', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/services/erp-development', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/industries', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/industries/healthcare', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/industries/retail-and-ecommerce', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/industries/food-and-hospitality', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/industries/fintech', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/web-development-company-usa', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/web-development-company-uk', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/work', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/privacy', priority: 0.2, changeFrequency: 'yearly' },
  { path: '/terms', priority: 0.2, changeFrequency: 'yearly' },
  { path: '/llms.txt', priority: 0.3, changeFrequency: 'monthly' },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((r) => ({
    url: `${SITE_URL}${r.path}`,
    lastModified: UPDATED,
    changeFrequency: r.changeFrequency,
    priority: r.priority,
    ...(r.path === '' ? { images: PROJECTS.map((p) => `${SITE_URL}${p.image}`) } : {}),
  }));
}
