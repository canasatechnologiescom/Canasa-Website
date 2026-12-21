import type { Metadata } from 'next';
import Content from './Content';

export const metadata: Metadata = {
  title: 'Case study: VIA INDIGOS',
  description: 'How VIA INDIGOS turned its website into a quote desk for US manufacturing buyers.',
};

export default function Page() {
  return <Content />;
}
