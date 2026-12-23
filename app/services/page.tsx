import HubPage from '@/components/HubPage';
import JsonLd from '@/components/JsonLd';
import { pageMeta, breadcrumbSchema } from '@/lib/seo';

export const metadata = pageMeta('/services', 'Web development services', 'Website development, eCommerce, WordPress, Next.js and monthly maintenance for small and mid-sized businesses in the US and UK. Fixed scope, written proposals.');

const ITEMS = [
  { title: 'Website development', href: '/services/website-development', meta: '2–4 weeks, fixed scope', body: 'Company websites and landing pages, designed for your customers and built to load fast on a phone, with on-page SEO and analytics.' },
  { title: 'eCommerce development', href: '/services/ecommerce-development', meta: '4–6 weeks, fixed scope', body: 'Stores on Shopify, WooCommerce or a custom build, with Stripe or PayPal checkout, tax and shipping set up.' },
  { title: 'WordPress development', href: '/services/wordpress-development', meta: 'New builds and rebuilds', body: 'Fast, secure WordPress sites your team can edit, and rescues for slow or broken ones.' },
  { title: 'Next.js development', href: '/services/nextjs-development', meta: 'Websites and web tools', body: 'Calculators, portals and fast marketing sites built in Next.js and React, with the code handed over to you.' },
  { title: 'Website maintenance', href: '/services/website-maintenance', meta: 'Monthly retainer', body: 'Updates, daily backups, uptime and security monitoring, and small content changes, including for sites we did not build.' },
  { title: 'For US businesses', href: '/web-development-company-usa', meta: 'US Eastern hours', body: 'How we work with companies in the United States: calls in your time zone, fixed prices and weekly written updates.' },
  { title: 'For UK businesses', href: '/web-development-company-uk', meta: 'UK business hours', body: 'How we work with companies in the United Kingdom, during your working day.' },
];

export default function Page() {
  return (
    <>
      <JsonLd data={[breadcrumbSchema([{ name: 'Services', path: '/services' }])]} />
      <HubPage crumb="Services" h1="What we build and look after." lede="Every project starts with a written scope and a fixed price, and is built by the same senior team that maintains it afterwards." items={ITEMS} ctaLine="Not sure which service you need? Tell us what you are trying to do and we will recommend one." />
    </>
  );
}
