import LegalPage from '@/components/LegalPage';
import Link from 'next/link';
import { pageMeta } from '@/lib/seo';
import { EMAIL } from '@/lib/site';

export const metadata = pageMeta('/terms', 'Terms of use', 'The terms for using the Canasa Technologies website. Project work is covered by the written proposal and agreement for each project.');

export default function Page() {
  return (
    <LegalPage title="Terms of use" updated="24 December 2026">
      <p>These terms cover your use of canasatechnologies.com, which is run by Canasa Technologies, 6/29 Subhash Nagar, New Delhi 110027, India. By using the website you agree to them. If you do not agree, please do not use the site.</p>

      <h2>Project work</h2>
      <p>These terms are about the website only. Any design, development or maintenance work we do for you is covered by the written proposal and agreement for that project, which sets out the scope, timeline, price, payment terms and ownership. If anything here conflicts with a signed project agreement, the project agreement applies.</p>

      <h2>Information on this site</h2>
      <p>We try to keep everything on this website accurate and up to date, including timelines, figures and descriptions of our work. It is general information about our services, not an offer or a quote. A quote is only binding once it is set out in a written proposal.</p>

      <h2>Client work and trademarks</h2>
      <p>Screenshots, names and logos of client websites are shown to illustrate work we have done and belong to their owners. The Canasa Technologies name and logo belong to us. Please do not copy the site&apos;s design, text or images without our permission.</p>

      <h2>Links to other websites</h2>
      <p>This site links to client websites, WhatsApp and other services. We are not responsible for their content or how they handle your information.</p>

      <h2>Using the forms</h2>
      <p>Please only send information you are happy for us to use to reply to you, as described in our <Link href="/privacy">privacy policy</Link>. Do not use the forms to send spam, malicious files or anything unlawful.</p>

      <h2>Liability</h2>
      <p>The website is provided as it is. As far as the law allows, we are not liable for any loss caused by relying on information on the site or by the site being unavailable. Nothing in these terms limits liability that cannot be limited by law.</p>

      <h2>Governing law</h2>
      <p>These terms are governed by the laws of India, and the courts of New Delhi have jurisdiction, unless the law where you live gives you the right to bring a claim locally.</p>

      <h2>Questions</h2>
      <p>Email <a href={`mailto:${EMAIL}`}>{EMAIL}</a>. If we change these terms, we will update this page and the date at the top.</p>
    </LegalPage>
  );
}
