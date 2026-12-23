import { EMAIL, SITE_URL, SOCIAL } from './site';
import { PROJECTS } from './projects';

/** True on staging.canasatechnologies.com (or any non-production URL): keeps search engines out. */
export const IS_STAGING = /staging|localhost|vercel\.app|hostingersite\.com/.test(SITE_URL);

export const abs = (path = '/') => new URL(path, SITE_URL).toString();

export const BRAND = 'Canasa Technologies';
export const PHONE = '+91-96549-07678';
export const ORG_ID = abs('/#organization');
export const SITE_ID = abs('/#website');

export const ADDRESS = {
  '@type': 'PostalAddress',
  streetAddress: '6/29, Subhash Nagar',
  addressLocality: 'New Delhi',
  postalCode: '110027',
  addressRegion: 'Delhi',
  addressCountry: 'IN',
};

export const TEAM = [
  { name: 'Kanav Bansal', jobTitle: 'Founder & Lead Project Manager' },
  { name: 'Sumant Bansal', jobTitle: 'Co-Founder & Business Consultant' },
  { name: 'Naman Chaudhary', jobTitle: 'Lead Technology Consultant' },
  { name: 'Yashika', jobTitle: 'Full-Stack Developer' },
  { name: 'Yeshu Sehgal', jobTitle: 'Technical Executive' },
  { name: 'Raj Kashyap', jobTitle: 'Technical Executive' },
];

const SERVICES = [
  'Website development',
  'eCommerce website development',
  'Website maintenance',
  'Website redesign',
  'Custom software and web application development',
  'Custom CRM development',
  'Custom ERP development',
  'CRM, payment and API integration',
  'Technical SEO',
];

/** The company itself: shown on every page. */
export function organizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': ['Organization', 'ProfessionalService'],
    '@id': ORG_ID,
    name: BRAND,
    alternateName: 'Canasa',
    url: abs('/'),
    logo: abs('/canasa-logo.svg'),
    image: abs('/opengraph-image'),
    description:
      'Canasa Technologies is a web development company that builds business websites, eCommerce stores and custom web apps for small and mid-sized companies in the United States, the United Kingdom and India, then maintains them after launch.',
    foundingDate: '2023-04',
    email: EMAIL,
    telephone: PHONE,
    address: ADDRESS,
    areaServed: [
      { '@type': 'Country', name: 'United States' },
      { '@type': 'Country', name: 'United Kingdom' },
      { '@type': 'Country', name: 'India' },
    ],
    knowsAbout: [
      'Website development', 'eCommerce', 'Next.js', 'React', 'WordPress', 'WooCommerce', 'Shopify',
      'Node.js', 'MongoDB', 'Technical SEO', 'Manufacturing websites', 'RFQ forms', 'Website maintenance',
      'Custom software development', 'CRM development', 'ERP development', 'Web applications',
    ],
    sameAs: SOCIAL.map((s) => s.href),
    contactPoint: [
      {
        '@type': 'ContactPoint',
        contactType: 'sales',
        email: EMAIL,
        telephone: PHONE,
        availableLanguage: ['English', 'Hindi'],
        areaServed: ['US', 'GB', 'IN'],
      },
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Web development services',
      itemListElement: SERVICES.map((name) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name } })),
    },
    employee: TEAM.map((p) => ({ '@type': 'Person', ...p, worksFor: { '@id': ORG_ID } })),
  };
}

export function websiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': SITE_ID,
    url: abs('/'),
    name: BRAND,
    inLanguage: 'en',
    publisher: { '@id': ORG_ID },
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [{ name: 'Home', path: '/' }, ...items].map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: abs(it.path),
    })),
  };
}

export function faqSchema(faqs: readonly { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };
}

export function serviceSchema(o: { name: string; path: string; description: string; serviceType: string; audience?: string }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': abs(o.path + '#service'),
    name: o.name,
    serviceType: o.serviceType,
    description: o.description,
    url: abs(o.path),
    provider: { '@id': ORG_ID },
    areaServed: ['United States', 'United Kingdom', 'India'],
    ...(o.audience ? { audience: { '@type': 'BusinessAudience', audienceType: o.audience } } : {}),
  };
}

export function caseStudySchema(o: { headline: string; path: string; description: string; image: string; client: string }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: o.headline,
    description: o.description,
    url: abs(o.path),
    mainEntityOfPage: abs(o.path),
    image: abs(o.image),
    author: { '@type': 'Person', name: 'Kanav Bansal', jobTitle: 'Founder & Lead Project Manager', url: abs('/about'), worksFor: { '@id': ORG_ID } },
    publisher: { '@id': ORG_ID },
    datePublished: '2026-12-23',
    dateModified: '2026-12-23',
    about: { '@type': 'Organization', name: o.client },
    articleSection: 'Case study',
  };
}

/** The nine live client sites, as a list search engines and AI tools can read. */
export function portfolioSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Websites built by Canasa Technologies',
    itemListElement: PROJECTS.map((p, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      item: {
        '@type': 'CreativeWork',
        name: `${p.name}: ${p.built}`,
        description: p.summary,
        url: p.site,
        image: abs(p.image),
        creator: { '@id': ORG_ID },
        keywords: `${p.industry}, ${p.stack}`,
      },
    })),
  };
}

export function aboutSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    url: abs('/about'),
    name: `About ${BRAND}`,
    mainEntity: { '@id': ORG_ID },
  };
}

export function contactSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    url: abs('/contact'),
    name: `Contact ${BRAND}`,
    mainEntity: { '@id': ORG_ID },
  };
}

/** Per-page metadata: title, description, canonical URL, Open Graph and Twitter. */
export function pageMeta(path: string, title: string, description: string, ogType: 'website' | 'article' = 'website') {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: ogType, url: path, title: `${title} | ${BRAND}`, description, siteName: BRAND, locale: 'en_US', images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: `${BRAND}: website development` }] },
    twitter: { card: 'summary_large_image' as const, site: '@canasatech9', title: `${title} | ${BRAND}`, description, images: ['/opengraph-image'] },
  };
}
