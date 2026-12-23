import type { Metadata } from 'next';
import Content from './Content';
import JsonLd from '@/components/JsonLd';
import { pageMeta, serviceSchema, faqSchema, breadcrumbSchema } from '@/lib/seo';
import { FAQS } from '@/lib/faqs';

export const metadata: Metadata = pageMeta('/industries/manufacturing', "Website design for manufacturers", "Manufacturing websites that turn engineering drawings into quote requests: process pages, RFQ forms with CAD upload, certifications and CRM integration.");

export default function Page() {
  return (
    <>
      <JsonLd data={[serviceSchema({ name: 'Manufacturing website design', serviceType: 'Website design for manufacturers', path: '/industries/manufacturing', description: 'Websites for manufacturers, contract manufacturers and industrial suppliers: capability pages per process, RFQ forms with CAD and drawing upload, quality and certification pages, and HubSpot or Salesforce integration.', audience: 'Manufacturers and industrial suppliers' }), faqSchema(FAQS.mfg), breadcrumbSchema([{ name: 'Industries', path: '/industries/manufacturing' }, { name: 'Manufacturing', path: '/industries/manufacturing' }])]} />
      <Content />
    </>
  );
}
