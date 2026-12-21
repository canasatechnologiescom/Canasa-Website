import type { Metadata } from 'next';
import Content from './Content';

export const metadata: Metadata = {
  title: 'About us',
  description: 'Canasa Technologies started in April 2023 and builds websites for small and mid-sized businesses in the US and UK. Meet the team.',
};

export default function Page() {
  return <Content />;
}
