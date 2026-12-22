import type { Metadata } from 'next';
import '@fontsource/archivo/600.css';
import '@fontsource/archivo/700.css';
import '@fontsource/raleway/400.css';
import '@fontsource/raleway/500.css';
import '@fontsource/raleway/600.css';
import '@fontsource/ibm-plex-mono/400.css';
import '@fontsource/ibm-plex-mono/500.css';
import './globals.css';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import WhatsAppFloat from '@/components/WhatsAppFloat';
import { SITE_URL } from '@/lib/site';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Canasa Technologies — Web development for US and UK businesses',
    template: '%s · Canasa Technologies',
  },
  description:
    'Canasa Technologies builds business websites, eCommerce stores and custom web apps for small and mid-sized companies in the US and UK, then stays on to maintain them.',
  openGraph: { siteName: 'Canasa Technologies', type: 'website' },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <SiteHeader />
        {children}
        <SiteFooter />
        <WhatsAppFloat />
      </body>
    </html>
  );
}
