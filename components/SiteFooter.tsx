import Link from 'next/link';
import { EMAIL, WHATSAPP_URL, SOCIAL } from '@/lib/site';

const label = { margin: '0 0 12px', fontFamily: "var(--sans)", fontSize: 13, color: '#4C5A5C' } as const;
const list = { margin: 0, padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 8 } as const;

export default function SiteFooter() {
  return (
    <footer className="site-footer" style={{ borderTop: '1px solid #BCC7C4' }}>
      <div className="site-footer__grid" style={{ maxWidth: 1200, margin: '0 auto', padding: '56px 24px 32px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 32, fontSize: 15 }}>
        <div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/canasa-logo.svg" alt="Canasa Technologies" width={119} height={32} style={{ display: 'block', height: 32, width: 'auto', marginBottom: 16 }} />
          <p style={{ margin: 0, color: '#2F3E40' }}>
            Web development for US and UK businesses.
            <br />
            <a href={WHATSAPP_URL}>Chat on WhatsApp</a>
            <br />
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          </p>
        </div>
        <nav aria-label="Services">
          <p style={label}>Services</p>
          <ul style={list}>
            <li><Link href="/services/website-development">Website development</Link></li>
            <li><Link href="/services/website-development">eCommerce setup</Link></li>
            <li><Link href="/services/website-development">Website maintenance</Link></li>
            <li><Link href="/services/website-development">IT services</Link></li>
          </ul>
        </nav>
        <nav aria-label="Company">
          <p style={label}>Company</p>
          <ul style={list}>
            <li><Link href="/about">About</Link></li>
            <li><Link href="/work/via-indigos">Case studies</Link></li>
            <li><Link href="/contact">Contact</Link></li>
            <li><a href="#">Privacy policy</a></li>
            <li><a href="#">Terms</a></li>
          </ul>
        </nav>
        <nav aria-label="Social">
          <p style={label}>Elsewhere</p>
          <ul style={list}>
            {SOCIAL.map((s) => (
              <li key={s.label}><a href={s.href}>{s.label}</a></li>
            ))}
          </ul>
        </nav>
      </div>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '20px 24px 40px', borderTop: '1px solid #BCC7C4', fontSize: 13, color: '#4C5A5C', fontFamily: "var(--sans)" }}>
        © {new Date().getFullYear()} Canasa Technologies
      </div>
    </footer>
  );
}
