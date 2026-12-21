import type { Metadata } from 'next';
import Content from './Content';

export const metadata: Metadata = {
  title: 'Website development',
  description: 'Business websites for small and mid-sized companies in the US and UK: mobile-first, SEO-ready, fixed scope, live in 2 to 4 weeks.',
};

export default function Page() {
  return <Content />;
}
