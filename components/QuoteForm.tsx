'use client';

import Link from 'next/link';
import { useEnquiry } from './useEnquiry';

export default function QuoteForm() {
  const { status, message, onSubmit } = useEnquiry('home');
  return (
    <form onSubmit={onSubmit} aria-label="Quote request" className="qf">
      <div aria-hidden="true" style={{ position: 'absolute', left: '-10000px', width: '1px', height: '1px', overflow: 'hidden' }}>
        <label>Leave this empty<input type="text" name="website_hp" tabIndex={-1} autoComplete="off" /></label>
      </div>
      <p className="qf__title">Send us the basics</p>
      <label className="qf__field">
        <span>Your name</span>
        <input type="text" name="name" autoComplete="name" required placeholder="Jane Smith" />
      </label>
      <label className="qf__field">
        <span>Work email</span>
        <input type="email" name="email" autoComplete="email" required placeholder="jane@company.com" />
      </label>
      <label className="qf__field">
        <span>What do you need?</span>
        <select name="service" defaultValue="New website">
          <option>New website</option>
          <option>eCommerce store</option>
          <option>Custom software (CRM, ERP, portal)</option>
          <option>Maintenance for an existing site</option>
          <option>Integration or other IT work</option>
        </select>
      </label>
      <label className="qf__field">
        <span>When do you want to launch?</span>
        <select name="when" defaultValue="Within a month">
          <option>Within a month</option>
          <option>1–3 months</option>
          <option>Just exploring</option>
        </select>
      </label>
      <label className="qf__field qf__wide">
        <span>A few lines about the project <em>(optional)</em></span>
        <textarea name="message" rows={4} placeholder="What does your business do, and what should the site or software help with?" />
      </label>
      <div className="qf__foot qf__wide">
        <button type="submit" disabled={status === 'sending'}>{status === 'sending' ? 'Sending…' : 'Send enquiry'}</button>
        <p>We only use your details to reply. <Link href="/privacy">Privacy policy</Link></p>
      </div>
      {message && (
        <p role="status" aria-live="polite" className={`qf__msg qf__wide${status === 'error' ? ' is-error' : ''}`}>{message}</p>
      )}
    </form>
  );
}
