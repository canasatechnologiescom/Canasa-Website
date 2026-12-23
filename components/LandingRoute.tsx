import JsonLd from '@/components/JsonLd';
import LandingPage from '@/components/LandingPage';
import { landingBy } from '@/lib/landing';
import { pageMeta, serviceSchema, faqSchema, breadcrumbSchema } from '@/lib/seo';

export const landingMeta = (path: string) => {
  const p = landingBy(path);
  return pageMeta(path, p.title, p.description);
};

export default function LandingRoute({ path }: { path: string }) {
  const p = landingBy(path);
  return (
    <>
      <JsonLd
        data={[
          serviceSchema({ name: p.title, serviceType: p.serviceType, path: p.path, description: p.schemaDescription, audience: 'Small and mid-sized businesses' }),
          faqSchema(p.faqs),
          breadcrumbSchema([{ name: p.parent.name, path: p.parent.path }, { name: p.crumb, path: p.path }]),
        ]}
      />
      <LandingPage page={p} />
    </>
  );
}
