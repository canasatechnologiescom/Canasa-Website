/* eslint-disable @next/next/no-img-element */
import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import { WHATSAPP_URL } from '@/lib/site';
import WaIcon from '@/components/WaIcon';
import { PROJECTS } from '@/lib/projects';
import { pageMeta, breadcrumbSchema, portfolioSchema } from '@/lib/seo';

export const metadata = pageMeta('/work', 'Our work: websites we have built', 'Nine live websites we have built for manufacturers, healthcare, food, retail and fintech companies, with case studies for VIA INDIGOS and Wankel Energy Systems.');

const host = (url: string) => url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');

export default function Page() {
  const studies = PROJECTS.filter((p) => p.caseStudy);
  return (
    <>
      <JsonLd data={[portfolioSchema(), breadcrumbSchema([{ name: 'Work', path: '/work' }])]} />
      <main className="lp">
        <nav aria-label="Breadcrumb" className="lp-crumbs">
          <ol>
            <li><Link href="/">Home</Link>{' /'}</li>
            <li aria-current="page">Work</li>
          </ol>
        </nav>
        <section aria-labelledby="h1" className="lp-hero sec-b">
          <div className="lp-hero__main">
            <h1 id="h1">Sites we have built, all still live.</h1>
            <p className="lp-lede">Websites, stores and web tools for manufacturers, healthcare, food, retail and fintech companies in the US, the Middle East and India. Click through and judge the work yourself.</p>
          </div>
          <aside aria-label="At a glance" className="lp-glance">
            <h2>At a glance</h2>
            <dl>
              <div><dt>Projects delivered</dt><dd>40+</dd></div>
              <div><dt>Shown here</dt><dd>{PROJECTS.length} live sites</dd></div>
              <div><dt>Case studies</dt><dd>{studies.length}</dd></div>
              <div><dt>Clutch rating</dt><dd>4.3 from 32 reviews</dd></div>
            </dl>
          </aside>
        </section>
        <section aria-labelledby="cs-h" className="lp-band">
          <div className="lp-wrap sec-t sec-b">
            <h2 id="cs-h">Case studies</h2>
            <div className="lp-cards">
              {studies.map((p) => (
                <article key={p.name} className="lp-card">
                  <img src={p.image} alt={p.alt} width={1440} height={900} loading="lazy" />
                  <div>
                    <h3><Link href={p.caseStudy!} style={{ textDecoration: 'none', color: 'inherit' }}>{p.name}</Link></h3>
                    <p className="lp-card__meta">{p.industry}, {p.built}, {p.stack}</p>
                    <p>{p.summary}</p>
                    <span className="lp-card__links"><Link href={p.caseStudy!}>Read the case study</Link><a href={p.site}>Visit {host(p.site)}</a></span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section aria-labelledby="all-h" className="lp-wrap sec-t sec-b">
          <h2 id="all-h">All projects</h2>
          <div className="lp-cards">
            {PROJECTS.map((p) => (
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
        <section aria-label="Get in touch" className="lp-cta">
          <div className="lp-wrap sec-t sec-b">
            <p className="lp-cta__line">Want a site that brings in work like these? You will get a written proposal within 2 working days.</p>
            <div className="cta-row lp-ctas">
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="lp-btn lp-btn--light"><WaIcon />Chat with us on WhatsApp</a>
              <Link href="/contact" className="lp-btn lp-btn--outline-light">Send an enquiry</Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
