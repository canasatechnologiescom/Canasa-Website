import type { Metadata } from 'next';
import Content from './Content';

export const metadata: Metadata = {
  title: 'Case study: Wankel Green Genie',
  description: 'Green Genie: an energy savings calculator that lets factories see what their wasted steam is worth.',
};

export default function Page() {
  return <Content />;
}
