import type { Metadata } from 'next';
import HomeContent from './HomeContent';
import JsonLd from '@/components/JsonLd';
import { faqSchema, portfolioSchema } from '@/lib/seo';
import { FAQS } from '@/lib/faqs';

export const metadata: Metadata = { alternates: { canonical: '/' } };

export default function Page() {
  return (
    <>
      <JsonLd data={[faqSchema(FAQS.home), portfolioSchema()]} />
      <HomeContent />
    </>
  );
}
