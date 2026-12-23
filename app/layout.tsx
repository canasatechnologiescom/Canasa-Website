import type { Metadata, Viewport } from 'next';
import '@fontsource-variable/archivo/wdth.css';
import '@fontsource-variable/source-serif-4/opsz.css';
import './globals.css';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import WhatsAppFloat from '@/components/WhatsAppFloat';
import JsonLd from '@/components/JsonLd';
import { SITE_URL } from '@/lib/site';
import { IS_STAGING, organizationSchema, websiteSchema } from '@/lib/seo';

const DESCRIPTION =
  'Canasa Technologies builds business websites, eCommerce stores and web apps for companies in the US, UK and India. Fixed scope, live in 2 to 6 weeks.';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Website development company | Canasa Technologies',
    template: '%s | Canasa Technologies',
  },
  description: DESCRIPTION,
  applicationName: 'Canasa Technologies',
  authors: [{ name: 'Canasa Technologies', url: SITE_URL }],
  creator: 'Canasa Technologies',
  publisher: 'Canasa Technologies',
  category: 'Web development',
  keywords: [
    'website developer', 'website development company', 'web development agency', 'web design company',
    'eCommerce website development', 'Next.js developer', 'WordPress developer', 'website maintenance',
    'manufacturing website design', 'website development for small business', 'web developer India',
    'web development company Delhi', 'offshore web development team',
  ],
  alternates: { canonical: '/' },
  formatDetection: { telephone: true, email: true, address: false },
  openGraph: {
    type: 'website',
    siteName: 'Canasa Technologies',
    locale: 'en_US',
    url: '/',
    title: 'Canasa Technologies | Website development company',
    description: DESCRIPTION,
  },
  twitter: {
    card: 'summary_large_image',
    site: '@canasatech9',
    title: 'Canasa Technologies | Website development company',
    description: DESCRIPTION,
  },
  robots: IS_STAGING
    ? { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } }
    : {
        index: true,
        follow: true,
        googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 },
      },
  other: { 'llms-txt': '/llms.txt' },
};

export const viewport: Viewport = {
  themeColor: '#035063',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="alternate" type="text/markdown" href="/llms.txt" title="Canasa Technologies for AI assistants" />
      </head>
      <body>
        <JsonLd data={[organizationSchema(), websiteSchema()]} />
        <SiteHeader />
        {children}
        <SiteFooter />
        <WhatsAppFloat />
      </body>
    </html>
  );
}
