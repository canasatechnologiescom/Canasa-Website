import type { Metadata } from 'next';
import Content from './Content';
import JsonLd from '@/components/JsonLd';
import { pageMeta, caseStudySchema, breadcrumbSchema } from '@/lib/seo';

export const metadata: Metadata = pageMeta('/work/wankel-green-genie', "Green Genie energy calculator case study", "How Canasa Technologies built Green Genie, a Next.js calculator that shows factories the energy, money and CO2 they can recover from wasted steam.", 'article');

export default function Page() {
  return (
    <>
      <JsonLd data={[caseStudySchema({ headline: 'Green Genie: an energy savings calculator for Wankel Energy Systems', path: '/work/wankel-green-genie', description: 'A Next.js calculator that turns 10 plant inputs into estimated energy recovered, savings and CO2 avoided.', image: '/images/green-genie-calculator.webp', client: 'Wankel Energy Systems' }), breadcrumbSchema([{ name: 'Work', path: '/#work-h' }, { name: 'Green Genie', path: '/work/wankel-green-genie' }])]} />
      <Content />
    </>
  );
}
