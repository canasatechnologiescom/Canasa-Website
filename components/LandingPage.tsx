/* eslint-disable @next/next/no-img-element */
import Link from 'next/link';
import { WHATSAPP_URL } from '@/lib/site';
import WaIcon from '@/components/WaIcon';
import { PROJECTS } from '@/lib/projects';
import type { Landing } from '@/lib/landing';

const host = (url: string) => url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');

const STEPS = [
  { when: 'Week 0', title: 'Call and proposal', body: 'A short video call in your time zone. Within 2 working days you get a written scope, a timeline and a fixed price.' },
  { when: 'Week 1', title: 'Design', body: 'Page layouts with your real content. Two rounds of changes are included.' },
  { when: 'Build', title: 'Build and test', body: 'A private preview link you can check any time, and a short written update every Friday.' },
  { when: 'Launch', title: 'Launch and aftercare', body: 'We hand over every login, set up Search Console and Analytics, and fix anything that comes up for 30 days.' },
];

export default function LandingPage({ page }: { page: Landing }) {
  const work = page.projects.map((n) => PROJECTS.find((p) => p.name === n)).filter(Boolean) as typeof PROJECTS;
  return (
    <main className="lp">
      <nav aria-label="Breadcrumb" className="lp-crumbs">
        <ol>
          <li><Link href="/">Home</Link>{' /'}</li>
          <li><Link href={page.parent.path}>{page.parent.name}</Link>{' /'}</li>
          <li aria-current="page">{page.crumb}</li>
        </ol>
      </nav>

      <section aria-labelledby="h1" className="lp-hero sec-b">
        <div className="lp-hero__main">
          <p className="lp-kicker">{page.kicker}</p>
          <h1 id="h1">{page.h1}</h1>
          <p className="lp-lede">{page.lede}</p>
          <div className="cta-row lp-ctas">
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="lp-btn lp-btn--primary"><WaIcon />Chat with us on WhatsApp</a>
            <Link href="/contact" className="lp-btn lp-btn--ghost">Send an enquiry</Link>
          </div>
          <p className="lp-proof">Rated 4.3 on Clutch from 32 reviews, with 40+ projects delivered since 2023</p>
        </div>
        <aside aria-label="At a glance" className="lp-glance">
          <h2>At a glance</h2>
          <dl>
            {page.glance.map(([k, v]) => (
              <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
            ))}
          </dl>
        </aside>
      </section>

      <section aria-labelledby="inc-h" className="lp-band">
        <div className="lp-wrap sec-t sec-b">
          <h2 id="inc-h">{page.includesTitle}</h2>
          <ul className="lp-list">
            {page.includes.map(([t, d]) => (
              <li key={t}><span aria-hidden="true" className="lp-tick">✓</span><span><strong>{t}.</strong> {d}</span></li>
            ))}
          </ul>
        </div>
      </section>

      {page.points.length ? (
        <section aria-labelledby="why-h" className="lp-wrap sec-t sec-b">
          <h2 id="why-h">{page.pointsTitle}</h2>
          <div className="lp-points">
            {page.points.map(([t, d]) => (
              <div key={t}><h3>{t}</h3><p>{d}</p></div>
            ))}
          </div>
        </section>
      ) : null}

      {work.length ? (
        <section aria-labelledby="work-h" className="lp-wrap sec-t sec-b lp-work">
          <div className="lp-head-row">
            <h2 id="work-h">{page.workTitle}</h2>
            <Link href="/work">See all our work</Link>
          </div>
          <div className="lp-cards">
            {work.map((p) => (
              <article key={p.name} className="lp-card">
                <img src={p.image} alt={p.alt} width={1440} height={900} loading="lazy" />
                <div>
                  <h3>{p.name}</h3>
                  <p className="lp-card__meta">{p.industry}, {p.built}, {p.stack}</p>
                  <p>{p.summary}</p>
                  <span className="lp-card__links">
                    {p.caseStudy ? <Link href={p.caseStudy}>Read the case study</Link> : null}
                    <a href={p.site}>Visit {host(p.site)}</a>
                  </span>
                </div>
              </article>
            ))}
          </div>
        </section>
      ) : null}

      <section aria-labelledby="how-h" className="lp-dark">
        <div className="lp-wrap sec-t sec-b">
          <h2 id="how-h">How a project runs</h2>
          <ol className="lp-steps">
            {STEPS.map((s) => (
              <li key={s.title}><p className="lp-steps__when">{s.when}</p><h3>{s.title}</h3><p>{s.body}</p></li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="faq-h" className="lp-wrap sec-t sec-b lp-faq">
        <h2 id="faq-h">Questions people ask</h2>
        <div>
          {page.faqs.map((f, i) => (
            <details key={f.q} open={i === 0}>
              <summary>{f.q}<span aria-hidden="true">+</span></summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {page.related.length ? (
        <section aria-labelledby="rel-h" className="lp-wrap sec-b lp-related">
          <h2 id="rel-h">Related</h2>
          <ul>
            {page.related.map(([label, href]) => (
              <li key={href}><Link href={href}>{label}</Link></li>
            ))}
          </ul>
        </section>
      ) : null}

      <section aria-label="Get in touch" className="lp-cta">
        <div className="lp-wrap sec-t sec-b">
          <p className="lp-cta__line">{page.ctaLine}</p>
          <div className="cta-row lp-ctas">
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="lp-btn lp-btn--light"><WaIcon />Chat with us on WhatsApp</a>
            <Link href="/contact" className="lp-btn lp-btn--outline-light">Send an enquiry</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
