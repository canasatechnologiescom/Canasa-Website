import type { Metadata } from 'next';
import Content from './Content';
import JsonLd from '@/components/JsonLd';
import { pageMeta, aboutSchema, breadcrumbSchema } from '@/lib/seo';

export const metadata: Metadata = pageMeta('/about', "About us and our team", "Canasa Technologies is a web development team founded in 2023 in New Delhi. We build and maintain websites for the US, UK and India. Meet the team.");

export default function Page() {
  return (
    <>
      <JsonLd data={[aboutSchema(), breadcrumbSchema([{ name: 'About', path: '/about' }])]} />
      <Content />
    </>
  );
}
