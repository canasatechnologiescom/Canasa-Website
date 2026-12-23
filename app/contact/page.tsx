import type { Metadata } from 'next';
import Content from './Content';
import JsonLd from '@/components/JsonLd';
import { pageMeta, contactSchema, breadcrumbSchema } from '@/lib/seo';

export const metadata: Metadata = pageMeta('/contact', "Contact us for a website quote", "Tell us about your website project. We reply within one working day and send a written, fixed-scope proposal within 2 working days. WhatsApp +91 96549 07678.");

export default function Page() {
  return (
    <>
      <JsonLd data={[contactSchema(), breadcrumbSchema([{ name: 'Contact', path: '/contact' }])]} />
      <Content />
    </>
  );
}
