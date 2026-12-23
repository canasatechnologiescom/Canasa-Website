import type { Metadata } from 'next';
import Content from './Content';
import JsonLd from '@/components/JsonLd';
import { pageMeta, caseStudySchema, breadcrumbSchema } from '@/lib/seo';

export const metadata: Metadata = pageMeta('/work/via-indigos', "VIA INDIGOS case study: RFQ website", "How Canasa Technologies rebuilt the VIA INDIGOS website with an RFQ form, drawing upload and process pages for US procurement teams.", 'article');

export default function Page() {
  return (
    <>
      <JsonLd data={[caseStudySchema({ headline: 'How VIA INDIGOS turned its website into a quote desk for US manufacturing buyers', path: '/work/via-indigos', description: 'A WordPress rebuild with an RFQ form, drawing upload, process pages and technical SEO for a contract manufacturer serving US buyers.', image: '/images/via-indigos.webp', client: 'VIA INDIGOS' }), breadcrumbSchema([{ name: 'Work', path: '/#work-h' }, { name: 'VIA INDIGOS', path: '/work/via-indigos' }])]} />
      <Content />
    </>
  );
}
