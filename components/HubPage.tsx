import Link from 'next/link';
import { WHATSAPP_URL } from '@/lib/site';
import WaIcon from '@/components/WaIcon';

export type HubItem = { title: string; href: string; body: string; meta?: string };

export default function HubPage({ crumb, h1, lede, items, ctaLine }: { crumb: string; h1: string; lede: string; items: HubItem[]; ctaLine: string }) {
  return (
    <main className="lp">
      <nav aria-label="Breadcrumb" className="lp-crumbs">
        <ol>
          <li><Link href="/">Home</Link>{' /'}</li>
          <li aria-current="page">{crumb}</li>
        </ol>
      </nav>
      <section aria-labelledby="h1" className="lp-hero sec-b">
        <div className="lp-hero__main">
          <h1 id="h1">{h1}</h1>
          <p className="lp-lede">{lede}</p>
        </div>
      </section>
      <section aria-label={crumb} className="lp-wrap sec-b" style={{ paddingTop: 0 }}>
        <ul className="hub-list">
          {items.map((i) => (
            <li key={i.href}>
              <Link href={i.href}>
                <span className="hub-list__title">{i.title}</span>
                {i.meta ? <span className="hub-list__meta">{i.meta}</span> : null}
                <span className="hub-list__body">{i.body}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <section aria-label="Get in touch" className="lp-cta">
        <div className="lp-wrap sec-t sec-b">
          <p className="lp-cta__line">{ctaLine}</p>
          <div className="cta-row lp-ctas">
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="lp-btn lp-btn--light"><WaIcon />Chat with us on WhatsApp</a>
            <Link href="/contact" className="lp-btn lp-btn--outline-light">Send an enquiry</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
