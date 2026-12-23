'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { WHATSAPP_URL, EMAIL } from '@/lib/site';
import WaIcon from './WaIcon';

const NAV = [
  { href: '/services/website-development', label: 'Services', match: '/services' },
  { href: '/#work-h', label: 'Work', match: '/work' },
  { href: '/industries/manufacturing', label: 'Industries', match: '/industries' },
  { href: '/about', label: 'About', match: '/about' },
  { href: '/contact', label: 'Contact', match: '/contact' },
];

export default function SiteHeader() {
  const pathname = usePathname() || '/';
  const isHome = pathname === '/';
  const isContact = pathname.startsWith('/contact');
  const [open, setOpen] = useState(false);

  // Close the phone menu on navigation, and with Escape.
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    document.documentElement.classList.add('menu-open');
    return () => {
      document.removeEventListener('keydown', onKey);
      document.documentElement.classList.remove('menu-open');
    };
  }, [open]);

  return (
    <>
      {isHome && (
        <div className="util-bar" style={{ borderBottom: '1px solid #BCC7C4', background: '#ECEFEA' }}>
          <div style={{ maxWidth: 1200, margin: '0 auto', padding: '8px 24px', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 8, fontFamily: "var(--sans)", fontSize: 13, color: '#4C5A5C' }}>
            <span>Working hours that overlap with New York and London</span>
            <span style={{ display: 'flex', flexWrap: 'wrap', gap: 20 }}>
              <a href={`mailto:${EMAIL}`} style={{ color: '#102A30', textDecoration: 'none' }}>{EMAIL}</a>
              <a href={WHATSAPP_URL} style={{ color: '#102A30' }}>Chat on WhatsApp</a>
            </span>
          </div>
        </div>
      )}
      <header className={`site-header${open ? ' is-open' : ''}`} style={{ background: isHome ? '#FFFFFF' : '#ECEFEA' }}>
        <div className="site-header__bar">
          <Link href="/" aria-label="Canasa Technologies home" className="site-header__logo">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/canasa-logo.svg" alt="Canasa Technologies" width={134} height={36} />
          </Link>
          <nav aria-label="Main" className="main-nav">
            {NAV.map((item) => {
              const active = pathname.startsWith(item.match);
              return (
                <Link key={item.href} href={item.href} aria-current={active ? 'page' : undefined} className={active ? 'is-active' : undefined}>
                  {item.label}
                </Link>
              );
            })}
          </nav>
          {isContact ? (
            <a href={`mailto:${EMAIL}`} className="site-header__cta-text">{EMAIL}</a>
          ) : (
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="site-header__cta"><WaIcon size={17} />Chat on WhatsApp</a>
          )}
          <button
            type="button"
            className="menu-btn"
            aria-expanded={open}
            aria-controls="phone-menu"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="menu-btn__icon" aria-hidden="true"><i /><i /></span>
            {open ? 'Close' : 'Menu'}
          </button>
        </div>
        <div id="phone-menu" className="phone-menu" hidden={!open}>
          <nav aria-label="Main (phone)">
            {NAV.map((item) => {
              const active = pathname.startsWith(item.match);
              return (
                <Link key={item.href} href={item.href} aria-current={active ? 'page' : undefined} onClick={() => setOpen(false)}>
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <div className="phone-menu__actions">
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="phone-menu__primary"><WaIcon />Chat on WhatsApp</a>
            <Link href="/contact" className="phone-menu__secondary" onClick={() => setOpen(false)}>Send an enquiry</Link>
            <a href={`mailto:${EMAIL}`} className="phone-menu__email">{EMAIL}</a>
          </div>
          <p className="phone-menu__note">Working hours that overlap with New York and London.</p>
        </div>
      </header>
    </>
  );
}
