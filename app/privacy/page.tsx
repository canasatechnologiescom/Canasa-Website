import LegalPage from '@/components/LegalPage';
import { pageMeta } from '@/lib/seo';
import { EMAIL } from '@/lib/site';

export const metadata = pageMeta('/privacy', 'Privacy policy', 'How Canasa Technologies collects, uses and protects the information you send through this website, and how to ask us to see or delete it.');

export default function Page() {
  return (
    <LegalPage title="Privacy policy" updated="24 December 2026">
      <p>This policy explains what information Canasa Technologies collects through canasatechnologies.com, why we collect it, and what you can ask us to do with it. Canasa Technologies is based at 6/29 Subhash Nagar, New Delhi 110027, India. You can reach us about anything in this policy at <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.</p>

      <h2>What we collect</h2>
      <p>We only collect what you choose to send us. When you fill in an enquiry form, that can include:</p>
      <ul>
        <li>your name, company and work email address</li>
        <li>your phone or WhatsApp number, if you give it</li>
        <li>your current website address, if you give it</li>
        <li>what you need, when you want to launch, and anything else you write about your project</li>
        <li>whether you ticked the box to receive occasional emails from us</li>
      </ul>
      <p>When a form is sent, our server also handles your IP address briefly to limit spam and repeated submissions. We do not use it to identify you.</p>

      <h2>How we use it</h2>
      <ul>
        <li>to reply to your enquiry, arrange a call and send you a proposal</li>
        <li>to keep a record of our conversations with prospective and current clients</li>
        <li>to send occasional emails about websites, only if you opted in. You can unsubscribe at any time.</li>
      </ul>
      <p>We do not sell your information, and we do not share it with anyone for their own marketing.</p>

      <h2>Where it is stored</h2>
      <p>Enquiries are stored in a secure database run by MongoDB Atlas, and the website is hosted by Hostinger. These providers process the information on our behalf and only as needed to run the service. Some of these services may store data outside your country.</p>

      <h2>WhatsApp and email</h2>
      <p>If you contact us on WhatsApp or by email, your message is handled by WhatsApp (Meta) or your email provider under their own privacy policies, and we use it only to reply to you and to manage your project.</p>

      <h2>Cookies</h2>
      <p>This website does not set advertising or tracking cookies. It may remember, for the length of your visit, that you closed the WhatsApp message, using your browser&apos;s session storage. If we add analytics in future, we will update this policy and ask for consent where the law requires it.</p>

      <h2>How long we keep it</h2>
      <p>We keep enquiries for as long as we need them to respond and to keep a reasonable record of our client conversations. You can ask us to delete yours at any time.</p>

      <h2>Your choices</h2>
      <p>You can ask us to show you the information we hold about you, correct it, or delete it, by emailing <a href={`mailto:${EMAIL}`}>{EMAIL}</a>. We will reply within 30 days. If you are in the UK or the EU, you also have rights under the UK GDPR or the EU GDPR, including the right to complain to your data protection authority.</p>

      <h2>Changes to this policy</h2>
      <p>If we change how we handle your information, we will update this page and the date at the top.</p>
    </LegalPage>
  );
}
