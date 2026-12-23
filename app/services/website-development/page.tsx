import type { Metadata } from 'next';
import Content from './Content';
import JsonLd from '@/components/JsonLd';
import { pageMeta, serviceSchema, faqSchema, breadcrumbSchema } from '@/lib/seo';
import { FAQS } from '@/lib/faqs';

export const metadata: Metadata = pageMeta('/services/website-development', "Website development services", "Custom business websites built on WordPress or Next.js: mobile-first, SEO-ready, fixed price and live in 2 to 4 weeks. For companies in the US, UK and India.");

export default function Page() {
  return (
    <>
      <JsonLd data={[serviceSchema({ name: 'Website development', serviceType: 'Website development', path: '/services/website-development', description: 'Business websites up to 8 pages, mobile-first, with on-page SEO, analytics, lead forms and CRM hookup, delivered in 2 to 4 weeks against a fixed scope.', audience: 'Small and mid-sized businesses' }), faqSchema(FAQS.webdev), breadcrumbSchema([{ name: 'Services', path: '/services/website-development' }, { name: 'Website development', path: '/services/website-development' }])]} />
      <Content />
    </>
  );
}
