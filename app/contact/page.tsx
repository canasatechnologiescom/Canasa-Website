import type { Metadata } from 'next';
import Content from './Content';

export const metadata: Metadata = {
  title: 'Contact and quote request',
  description: 'Tell us about your project. We reply within one working day and send a written proposal within 2 working days of our call.',
};

export default function Page() {
  return <Content />;
}
