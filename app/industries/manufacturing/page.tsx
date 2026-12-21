import type { Metadata } from 'next';
import Content from './Content';

export const metadata: Metadata = {
  title: 'Manufacturing website design',
  description: 'Websites for manufacturers that turn engineering drawings into quote requests: process pages, RFQ forms with CAD upload, and CRM integration.',
};

export default function Page() {
  return <Content />;
}
