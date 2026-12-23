import HubPage from '@/components/HubPage';
import JsonLd from '@/components/JsonLd';
import { pageMeta, breadcrumbSchema } from '@/lib/seo';

export const metadata = pageMeta('/industries', 'Industries we build websites for', 'Websites for manufacturers, healthcare providers, retail and product brands, food and gifting businesses, and fintech platforms, with live examples of each.');

const ITEMS = [
  { title: 'Manufacturing', href: '/industries/manufacturing', meta: 'VIA INDIGOS, Dalmia Technologies, Wankel', body: 'Websites, RFQ systems and calculators that turn engineering buyers into quote requests.' },
  { title: 'Healthcare', href: '/industries/healthcare', meta: 'MediGuide Worldwide', body: 'Treatment and specialty pages, provider profiles and patient enquiry forms.' },
  { title: 'Retail and eCommerce', href: '/industries/retail-and-ecommerce', meta: 'Zona, Gaira Chemicals, Wrapped Theory', body: 'Stores and catalogues with product ranges, search, checkout and trade quote requests.' },
  { title: 'Food and hospitality', href: '/industries/food-and-hospitality', meta: 'Kulphis, Wrapped Theory', body: 'Menus, pickup and catering enquiries, and WhatsApp ordering for food and gifting businesses.' },
  { title: 'Fintech', href: '/industries/fintech', meta: 'Master Stroke', body: 'Product and market pages, sign-up paths and partner programmes for trading and fintech platforms.' },
];

export default function Page() {
  return (
    <>
      <JsonLd data={[breadcrumbSchema([{ name: 'Industries', path: '/industries' }])]} />
      <HubPage crumb="Industries" h1="Industries we know, with live sites to prove it." lede="Each page shows what websites in that industry usually need, and the real projects we have delivered for it." items={ITEMS} ctaLine="Your industry not listed? Most of what we build carries across. Tell us about your business." />
    </>
  );
}
