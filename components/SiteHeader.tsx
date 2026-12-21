'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { WHATSAPP_URL, EMAIL } from '@/lib/site';

const NAV = [
  { href: '/services/website-development', label: 'Services', match: '/services' },
  { href: '/work/via-indigos', label: 'Work', match: '/work' },
  { href: '/industries/manufacturing', label: 'Industries', match: '/industries' },
  { href: '/about', label: 'About', match: '/about' },
  { href: '/contact', label: 'Contact', match: '/contact' },
];

export default function SiteHeader() {
  const pathname = usePathname() || '/';
  const isHome = pathname === '/';
  const isContact = pathname.startsWith('/contact');

  return (
    <>
      {isHome && (
        <div style={{ borderBottom: '1px solid #D5DEDC', background: '#F3F8F7' }}>
          <div style={{ maxWidth: 1200, margin: '0 auto', padding: '8px 24px', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 8, fontFamily: "'IBM Plex Mono', monospace", fontSize: 13, color: '#5F646B' }}>
            <span>Working hours that overlap with New York and London</span>
            <span style={{ display: 'flex', flexWrap: 'wrap', gap: 20 }}>
              <a href={`mailto:${EMAIL}`} style={{ color: '#1F2328', textDecoration: 'none' }}>{EMAIL}</a>
              <a href={WHATSAPP_URL} style={{ color: '#1F2328' }}>Chat on WhatsApp</a>
            </span>
          </div>
        </div>
      )}
      <header style={{ borderBottom: '1px solid #D5DEDC', background: isHome ? '#FFFFFF' : '#F3F8F7' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '18px 24px', display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 16 }}>
          <Link href="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'baseline', gap: 8 }}>
            <span style={{ fontSize: 24, fontWeight: 600, letterSpacing: '-0.02em' }}>canasa</span>
            <span style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 12, color: '#5F646B', textTransform: 'uppercase', letterSpacing: '0.08em' }}>technologies</span>
          </Link>
          <nav aria-label="Main" style={{ display: 'flex', flexWrap: 'wrap', gap: 28, fontSize: 15, fontWeight: 500 }}>
            {NAV.map((item) => {
              const active = pathname.startsWith(item.match);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? 'page' : undefined}
                  style={active ? { textDecoration: 'underline', textUnderlineOffset: 6 } : { textDecoration: 'none' }}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
          {isContact ? (
            <a href={`mailto:${EMAIL}`} style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 14 }}>{EMAIL}</a>
          ) : (
            <Link href="/contact" style={{ background: '#0F766E', color: '#FFFFFF', textDecoration: 'none', fontWeight: 500, fontSize: 15, padding: '12px 20px', minHeight: 44, boxSizing: 'border-box', display: 'inline-flex', alignItems: 'center' }}>
              Book a call
            </Link>
          )}
        </div>
      </header>
    </>
  );
}
