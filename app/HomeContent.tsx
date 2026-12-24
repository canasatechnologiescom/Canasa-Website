import { WHATSAPP_URL } from '@/lib/site';
import WaIcon from '@/components/WaIcon';
import Link from 'next/link';
import LaptopMockup from '@/components/LaptopMockup';
import WorkRegister from '@/components/WorkRegister';
import EnquiryForm from '@/components/QuoteForm';

/* eslint-disable @next/next/no-img-element */
export default function HomeContent() {
  return (
    <main>
      <section aria-labelledby="hero-h" className="sec-t sec-b" style={{ maxWidth: "1200px", margin: "0 auto", padding: "80px 24px 64px", display: "flex", flexWrap: "wrap", gap: "56px", alignItems: "flex-start" }}>
        <div style={{ flex: "1 1 560px", minWidth: "0" }}>
          <h1 id="hero-h" style={{ fontStretch: "118%", fontFamily: "var(--sans)", margin: "0", fontSize: "clamp(38px, 4.9vw, 64px)", lineHeight: "1.02", letterSpacing: "-0.02em", fontWeight: "700" }}>We build your website, then stay on to keep it running.</h1>
          <p style={{ margin: "28px 0 0", fontSize: "20px", color: "#2F3E40", maxWidth: "600px" }}>A senior web team for businesses in the US and UK, working on your hours. Most sites go live in 2 to 6 weeks, scoped and agreed in writing before we write a line of code. After launch, the same people handle updates, backups and fixes.</p>
          <div className="cta-row" style={{ display: "flex", flexWrap: "wrap", gap: "12px", marginTop: "36px" }}><a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" style={{ background: "#035063", color: "#FFFFFF", textDecoration: "none", fontWeight: "500", padding: "16px 26px", minHeight: "44px", boxSizing: "border-box", display: "inline-flex", alignItems: "center", gap: "10px" }}><WaIcon />Chat with us on WhatsApp</a><Link href="/#work-h" style={{ border: "1.5px solid #102A30", textDecoration: "none", fontWeight: "500", padding: "16px 26px", minHeight: "44px", boxSizing: "border-box", display: "inline-flex", alignItems: "center" }}>See our work</Link></div>
          <p style={{ margin: "24px 0 0", fontSize: "15px", color: "#4C5A5C" }}>{"Rated 4.3 on Clutch from 32 reviews, with 40+ projects delivered since 2023"}</p>
        </div>
        <aside aria-label="Latest project" style={{ flex: "1 1 400px", minWidth: "0", background: "#ECEFEA", border: "1px solid #BCC7C4" }}>
          <div style={{ borderBottom: "1px solid #BCC7C4" }}>
            <LaptopMockup src="/images/green-genie-calculator.webp" alt="Green Genie energy savings calculator for Wankel Energy Systems: steam and fuel inputs on the left, estimated energy, savings, CO2 and trees on the right" eager />
          </div>
          <div style={{ padding: "24px" }}>
            <p style={{ margin: "0", fontFamily: "var(--sans)", fontSize: "14px", color: "#4C5A5C" }}>Latest launch</p>
            <p style={{ margin: "6px 0 16px", fontFamily: "var(--sans)", fontSize: "20px", fontWeight: "600", fontStretch: "106%" }}>Green Genie, an energy savings calculator for Wankel Energy Systems</p>
            <dl style={{ margin: "0", display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "16px", borderTop: "1px solid #BCC7C4", paddingTop: "16px" }}>
              <div>
                <dt style={{ fontSize: "13px", color: "#4C5A5C" }}>Plant inputs</dt>
                <dd style={{ margin: "4px 0 0", fontWeight: "600" }}>10</dd>
              </div>
              <div>
                <dt style={{ fontSize: "13px", color: "#4C5A5C" }}>Live results</dt>
                <dd style={{ margin: "4px 0 0", fontWeight: "600" }}>kWh, ₹, CO₂</dd>
              </div>
              <div>
                <dt style={{ fontSize: "13px", color: "#4C5A5C" }}>Built with</dt>
                <dd style={{ margin: "4px 0 0", fontWeight: "600" }}>Next.js</dd>
              </div>
            </dl>
            <span style={{ display: "flex", flexWrap: "wrap", gap: "20px", marginTop: "20px" }}><Link href="/work/wankel-green-genie" style={{ fontWeight: "500" }}>Read the case study</Link><a href="https://wankel.in/" style={{ fontWeight: "500" }}>Visit wankel.in</a></span>
          </div>
        </aside>
      </section>
      <section aria-label="Clients" style={{ borderTop: "1px solid #BCC7C4", borderBottom: "1px solid #BCC7C4", background: "#ECEFEA" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "28px 24px", display: "flex", flexWrap: "wrap", alignItems: "center", gap: "20px 48px" }}>
          <p style={{ margin: "0", fontFamily: "var(--sans)", fontSize: "14px", color: "#4C5A5C" }}>{"Reviewed on Clutch, GoodFirms and DesignRush"}</p>
          <p style={{ margin: "0", fontFamily: "var(--sans)", fontSize: "14px", color: "#4C5A5C" }}>Clients we've built for</p>
          <ul style={{ margin: "0", padding: "0", listStyle: "none", display: "flex", flexWrap: "wrap", gap: "16px 44px", fontSize: "20px", fontWeight: "600", color: "#2F3E40", letterSpacing: "-0.01em" }}>
            <li>Wankel Energy Systems</li>
            <li>VIA INDIGOS</li>
            <li>Kulphis</li>
            <li>Zona</li>
            <li>Dalmia Technologies</li>
            <li>MediGuide Worldwide</li>
            <li>Gaira Chemicals</li>
            <li>Wrapped Theory</li>
            <li>Master Stroke</li>
          </ul>
        </div>
      </section>
      <section aria-labelledby="services-h" className="sec-t" style={{ maxWidth: "1200px", margin: "0 auto", padding: "96px 24px 48px" }}>
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: "16px", marginBottom: "40px" }}>
          <h2 id="services-h" style={{ fontStretch: "118%", fontFamily: "var(--sans)", margin: "0", fontSize: "40px", letterSpacing: "-0.02em", fontWeight: "700", maxWidth: "640px" }}>Four things we do, each with a clear scope and timeline.</h2>
          <Link href="/services" style={{ fontWeight: "500" }}>All services</Link>
        </div>
        <div style={{ borderTop: "1.5px solid #102A30" }}>
          <article style={{ display: "flex", flexWrap: "wrap", gap: "12px 32px", padding: "28px 0", borderBottom: "1px solid #BCC7C4", alignItems: "baseline" }}>
            <h3 style={{ fontFamily: "var(--sans)", margin: "0", flex: "1 1 240px", fontSize: "24px", fontWeight: "700" }}><Link href="/services/website-development" style={{ textDecoration: "none" }}>Website development</Link></h3>
            <p style={{ margin: "0", flex: "2 1 380px", color: "#2F3E40" }}>Company sites and landing pages, designed for your customers and built to load fast on a phone. Includes copy help, on-page SEO and Google Analytics setup.</p>
            <p style={{ margin: "0", flex: "0 0 180px", fontFamily: "var(--sans)", fontSize: "14px", color: "#2F3E40" }}>2–4 weeks<br />fixed scope</p>
          </article>
          <article style={{ display: "flex", flexWrap: "wrap", gap: "12px 32px", padding: "28px 0", borderBottom: "1px solid #BCC7C4", alignItems: "baseline" }}>
            <h3 style={{ fontFamily: "var(--sans)", margin: "0", flex: "1 1 240px", fontSize: "24px", fontWeight: "700" }}><Link href="/services/ecommerce-development" style={{ textDecoration: "none" }}>eCommerce setup</Link></h3>
            <p style={{ margin: "0", flex: "2 1 380px", color: "#2F3E40" }}>Shopify and custom stores with Stripe or PayPal checkout, tax and shipping set up, and a product catalogue your team can update without us.</p>
            <p style={{ margin: "0", flex: "0 0 180px", fontFamily: "var(--sans)", fontSize: "14px", color: "#2F3E40" }}>4–6 weeks<br />fixed scope</p>
          </article>
          <article style={{ display: "flex", flexWrap: "wrap", gap: "12px 32px", padding: "28px 0", borderBottom: "1px solid #BCC7C4", alignItems: "baseline" }}>
            <h3 style={{ fontFamily: "var(--sans)", margin: "0", flex: "1 1 240px", fontSize: "24px", fontWeight: "700" }}><Link href="/services/website-maintenance" style={{ textDecoration: "none" }}>Website maintenance</Link></h3>
            <p style={{ margin: "0", flex: "2 1 380px", color: "#2F3E40" }}>A monthly plan covering updates, daily backups, uptime and security monitoring, and small content changes. Works for sites we didn't build too.</p>
            <p style={{ margin: "0", flex: "0 0 180px", fontFamily: "var(--sans)", fontSize: "14px", color: "#2F3E40" }}>Monthly<br />retainer</p>
          </article>
          <article style={{ display: "flex", flexWrap: "wrap", gap: "12px 32px", padding: "28px 0", borderBottom: "1px solid #BCC7C4", alignItems: "baseline" }}>
            <h3 style={{ fontFamily: "var(--sans)", margin: "0", flex: "1 1 240px", fontSize: "24px", fontWeight: "700" }}><Link href="/services/custom-software-development" style={{ textDecoration: "none" }}>Custom software, CRMs and ERPs</Link></h3>
            <p style={{ margin: "0", flex: "2 1 380px", color: "#2F3E40" }}>Business applications built around how your team works: CRMs, ERPs, client portals and internal tools, connected to your website, payments and accounts.</p>
            <p style={{ margin: "0", flex: "0 0 180px", fontFamily: "var(--sans)", fontSize: "14px", color: "#2F3E40" }}>Scoped per job<br />proposal in 2 days</p>
          </article>
        </div>
      </section>
      <section aria-labelledby="work-h" className="sec-t sec-b" style={{ maxWidth: "1200px", margin: "0 auto", padding: "64px 24px 96px" }}>
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: "16px", marginBottom: "40px" }}>
          <div>
            <h2 id="work-h" style={{ fontStretch: "118%", fontFamily: "var(--sans)", margin: "0 0 12px", fontSize: "40px", letterSpacing: "-0.02em", fontWeight: "700" }}>Sites we've built</h2>
            <p style={{ margin: "0", color: "#2F3E40", maxWidth: "620px" }}>Live websites for manufacturers, healthcare, food, retail and fintech companies in the US, UK, Middle East and beyond. Each one is still online, so you can click through and judge the work yourself.</p>
          </div>
          <Link href="/work" style={{ fontWeight: "500" }}>See all our work</Link>
        </div>
        <WorkRegister />
      </section>
      <section aria-labelledby="process-h" style={{ background: "#023B49", color: "#F2F5F4" }}>
        <div className="sec-t sec-b" style={{ maxWidth: "1200px", margin: "0 auto", padding: "96px 24px" }}>
          <h2 id="process-h" style={{ fontStretch: "118%", fontFamily: "var(--sans)", margin: "0 0 12px", fontSize: "40px", letterSpacing: "-0.02em", fontWeight: "700" }}>What working with us looks like</h2>
          <p style={{ margin: "0 0 48px", color: "#A9C3C7", maxWidth: "620px" }}>A typical five-week website project. You'll talk to the same two people from the first call to launch, on calls scheduled in your time zone.</p>
          <ol style={{ margin: "0", padding: "0", listStyle: "none", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "0", borderTop: "1px solid #2E6676" }}>
            <li style={{ padding: "24px 24px 24px 0", borderRight: "1px solid #2E6676" }}>
              <p style={{ margin: "0", fontFamily: "var(--sans)", fontSize: "14px", color: "#9ED6DD" }}>Week 0</p>
              <h3 style={{ fontFamily: "var(--sans)", margin: "8px 0", fontSize: "20px", fontWeight: "700" }}>Call and proposal</h3>
              <p style={{ margin: "0", color: "#A9C3C7", fontSize: "16px" }}>A 30-minute video call. Within 2 working days you get a written scope, a timeline and a launch date.</p>
            </li>
            <li style={{ padding: "24px", borderRight: "1px solid #2E6676" }}>
              <p style={{ margin: "0", fontFamily: "var(--sans)", fontSize: "14px", color: "#9ED6DD" }}>Week 1</p>
              <h3 style={{ fontFamily: "var(--sans)", margin: "8px 0", fontSize: "20px", fontWeight: "700" }}>Design</h3>
              <p style={{ margin: "0", color: "#A9C3C7", fontSize: "16px" }}>Page layouts with your real content. Two rounds of changes are included.</p>
            </li>
            <li style={{ padding: "24px", borderRight: "1px solid #2E6676" }}>
              <p style={{ margin: "0", fontFamily: "var(--sans)", fontSize: "14px", color: "#9ED6DD" }}>Weeks 2–4</p>
              <h3 style={{ fontFamily: "var(--sans)", margin: "8px 0", fontSize: "20px", fontWeight: "700" }}>Build and test</h3>
              <p style={{ margin: "0", color: "#A9C3C7", fontSize: "16px" }}>A private preview link you can check any time, with a short written update every Friday. Tested on iPhone, Android and desktop.</p>
            </li>
            <li style={{ padding: "24px" }}>
              <p style={{ margin: "0", fontFamily: "var(--sans)", fontSize: "14px", color: "#9ED6DD" }}>Week 5</p>
              <h3 style={{ fontFamily: "var(--sans)", margin: "8px 0", fontSize: "20px", fontWeight: "700" }}>Launch and 30 days aftercare</h3>
              <p style={{ margin: "0", color: "#A9C3C7", fontSize: "16px" }}>We set up Search Console and Analytics, hand over logins, and fix anything that comes up for a month.</p>
            </li>
          </ol>
        </div>
      </section>
      <section id="industries" aria-labelledby="ind-h" className="sec-t sec-b" style={{ maxWidth: "1200px", margin: "0 auto", padding: "96px 24px" }}>
        <h2 id="ind-h" style={{ fontStretch: "118%", fontFamily: "var(--sans)", margin: "0 0 40px", fontSize: "40px", letterSpacing: "-0.02em", fontWeight: "700" }}>Industries we know</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "0", borderTop: "1.5px solid #102A30" }}>
          <article style={{ padding: "24px 24px 24px 0", borderBottom: "1px solid #BCC7C4" }}>
            <h3 style={{ fontFamily: "var(--sans)", margin: "0 0 8px", fontSize: "20px", fontWeight: "700" }}><Link href="/industries/healthcare" style={{ textDecoration: "none" }}>Healthcare</Link></h3>
            <p style={{ margin: "0", color: "#2F3E40", fontSize: "16px" }}>Practice and clinic sites with provider profiles, appointment booking and pages patients can actually find on Google.</p>
          </article>
          <article style={{ padding: "24px 24px 24px 0", borderBottom: "1px solid #BCC7C4" }}>
            <h3 style={{ fontFamily: "var(--sans)", margin: "0 0 8px", fontSize: "20px", fontWeight: "700" }}>Automotive</h3>
            <p style={{ margin: "0", color: "#2F3E40", fontSize: "16px" }}>Dealer and service sites with inventory listings, test-drive and service booking forms.</p>
          </article>
          <article style={{ padding: "24px 24px 24px 0", borderBottom: "1px solid #BCC7C4" }}>
            <h3 style={{ fontFamily: "var(--sans)", margin: "0 0 8px", fontSize: "20px", fontWeight: "700" }}><Link href="/industries/retail-and-ecommerce" style={{ textDecoration: "none" }}>Consumer goods</Link></h3>
            <p style={{ margin: "0", color: "#2F3E40", fontSize: "16px" }}>Brand sites and DTC stores, retailer locators and product catalogues.</p>
          </article>
          <article style={{ padding: "24px 24px 24px 0", borderBottom: "1px solid #BCC7C4" }}>
            <h3 style={{ fontFamily: "var(--sans)", margin: "0 0 8px", fontSize: "20px", fontWeight: "700" }}><Link href="/industries/manufacturing" style={{ textDecoration: "none" }}>Manufacturing</Link></h3>
            <p style={{ margin: "0", color: "#2F3E40", fontSize: "16px" }}>Product spec sheets, dealer portals, and RFQ forms that go straight to your sales team.</p>
          </article>
        </div>
      </section>
      <section aria-labelledby="quote-h" style={{ background: "#ECEFEA", borderTop: "1px solid #BCC7C4", borderBottom: "1px solid #BCC7C4" }}>
        <div className="sec-t sec-b" style={{ maxWidth: "1200px", margin: "0 auto", padding: "88px 24px", display: "flex", flexWrap: "wrap", gap: "48px", alignItems: "center" }}>
          <h2 id="quote-h" style={{ fontStretch: "118%", fontFamily: "var(--sans)", position: "absolute", width: "1px", height: "1px", overflow: "hidden", clip: "rect(0 0 0 0)" }}>What clients say</h2>
          <img src="/team/mandeep-singh-via-indigos.webp" alt="Mandeep Singh, Founder and CEO of VIA INDIGOS" width={140} height={140} loading="lazy" style={{ flex: "0 0 140px", width: "140px", height: "140px", objectFit: "cover", display: "block" }} />
          <figure style={{ margin: "0", flex: "1 1 560px" }}>
            <blockquote className="quote" style={{ margin: "0", fontSize: "28px", lineHeight: "1.35", letterSpacing: "-0.01em", fontWeight: "500" }}>“We'd worked with other agencies before. Canasa were the quickest to respond, and they understood our brand straight away. Our WordPress site had a lot of unusual requirements, and they rebuilt the whole thing in about six weeks, from cleaning up the database to every detail on the front end.”</blockquote>
            <figcaption style={{ marginTop: "20px", color: "#2F3E40" }}><strong style={{ color: "#102A30" }}>Mandeep Singh</strong>{", Founder and CEO, VIA INDIGOS. "}<a href="https://www.viaindigos.com">See the site</a></figcaption>
          </figure>
          <div className="quote-2" style={{ margin: "8px 0 0", flex: "1 1 100%", borderTop: "1px solid #BCC7C4", paddingTop: "32px", display: "flex", flexWrap: "wrap", gap: "48px", alignItems: "flex-start" }}>
          <img src="/team/sumant-wankel.webp" alt="Sumant, Business Development Manager at Wankel Energy Systems" width={140} height={140} loading="lazy" style={{ flex: "0 0 140px", width: "140px", height: "140px", objectFit: "cover", display: "block" }} />
          <figure style={{ margin: "0", flex: "1 1 420px", minWidth: "0" }}>
            <blockquote className="quote" style={{ margin: "0", maxWidth: "860px", fontSize: "22px", lineHeight: "1.45", fontWeight: "500" }}>{"\u201CWe truly appreciate their commitment, creativity, and seamless collaboration, and would happily recommend them to anyone looking for a reliable website development partner.\u201D"}</blockquote>
            <figcaption style={{ marginTop: "16px", color: "#2F3E40" }}><strong style={{ color: "#102A30" }}>Sumant</strong>{", Business Development Manager, Wankel Energy Systems. "}<Link href="/work/wankel-green-genie">Read the case study</Link></figcaption>
          </figure>
          </div>
        </div>
      </section>
      <section aria-labelledby="faq-h" className="sec-t sec-b" style={{ maxWidth: "1200px", margin: "0 auto", padding: "96px 24px", display: "flex", flexWrap: "wrap", gap: "48px" }}>
        <div style={{ flex: "1 1 320px" }}>
          <h2 id="faq-h" style={{ fontStretch: "118%", fontFamily: "var(--sans)", margin: "0 0 16px", fontSize: "40px", letterSpacing: "-0.02em", fontWeight: "700" }}>Questions people ask before hiring us</h2>
          <p style={{ margin: "0", color: "#2F3E40" }}>{"Something else? "}<a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">Message us on WhatsApp</a>{" or email "}<a href="mailto:canasatechnologies.com@gmail.com">canasatechnologies.com@gmail.com</a>.</p>
        </div>
        <div style={{ flex: "2 1 600px", borderTop: "1.5px solid #102A30" }}>
          <details open style={{ borderBottom: "1px solid #BCC7C4", padding: "22px 0" }}>
            <summary style={{ display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "19px", fontWeight: "600", minHeight: "44px", alignItems: "center" }}>How is a project priced?<span className="plus" aria-hidden="true" style={{ fontFamily: "var(--sans)", fontWeight: "400", transition: "transform .2s" }}>+</span></summary>
            <p style={{ margin: "12px 0 0", color: "#2F3E40" }}>After a short call we send a written proposal with a fixed scope, timeline and cost. The cost doesn't change unless the scope does. Ongoing work runs on a monthly retainer.</p>
          </details>
          <details style={{ borderBottom: "1px solid #BCC7C4", padding: "22px 0" }}>
            <summary style={{ display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "19px", fontWeight: "600", minHeight: "44px", alignItems: "center" }}>How long does it take to build a website?<span className="plus" aria-hidden="true" style={{ fontFamily: "var(--sans)", fontWeight: "400" }}>+</span></summary>
            <p style={{ margin: "12px 0 0", color: "#2F3E40" }}>2 to 6 weeks. A company site with ready content takes about 3 weeks; an eCommerce store with payments and shipping takes 4 to 6.</p>
          </details>
          <details style={{ borderBottom: "1px solid #BCC7C4", padding: "22px 0" }}>
            <summary style={{ display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "19px", fontWeight: "600", minHeight: "44px", alignItems: "center" }}>Do you look after the site after launch?<span className="plus" aria-hidden="true" style={{ fontFamily: "var(--sans)", fontWeight: "400" }}>+</span></summary>
            <p style={{ margin: "12px 0 0", color: "#2F3E40" }}>Yes. Every site gets 30 days of free fixes. After that, a monthly maintenance plan covers updates, backups, security monitoring and small edits.</p>
          </details>
          <details style={{ borderBottom: "1px solid #BCC7C4", padding: "22px 0" }}>
            <summary style={{ display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "19px", fontWeight: "600", minHeight: "44px", alignItems: "center" }}>Can you connect payment gateways, CRMs and other software?<span className="plus" aria-hidden="true" style={{ fontFamily: "var(--sans)", fontWeight: "400" }}>+</span></summary>
            <p style={{ margin: "12px 0 0", color: "#2F3E40" }}>Yes. We integrate payment providers like Stripe and PayPal, CRMs like HubSpot and Salesforce, and shipping and marketing tools, and build custom integrations where no plugin exists.</p>
          </details>
          <details style={{ borderBottom: "1px solid #BCC7C4", padding: "22px 0" }}>
            <summary style={{ display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "19px", fontWeight: "600", minHeight: "44px", alignItems: "center" }}>Will I own the website and the code?<span className="plus" aria-hidden="true" style={{ fontFamily: "var(--sans)", fontWeight: "400" }}>+</span></summary>
            <p style={{ margin: "12px 0 0", color: "#2F3E40" }}>Yes. The domain, hosting account and code are in your name. We hand over every login at launch.</p>
          </details>
          <details style={{ borderBottom: "1px solid #BCC7C4", padding: "22px 0" }}>
            <summary style={{ display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "19px", fontWeight: "600", minHeight: "44px", alignItems: "center" }}>How do we work together if we're not in the same office?<span className="plus" aria-hidden="true" style={{ fontFamily: "var(--sans)", fontWeight: "400" }}>+</span></summary>
            <p style={{ margin: "12px 0 0", color: "#2F3E40" }}>Video calls scheduled in US Eastern or UK hours, a shared project board, and a written update every Friday. You'll always know what's done and what's next.</p>
          </details>
        </div>
      </section>
      <section aria-labelledby="summary-h" className="sec-b" style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 24px 72px" }}>
        <div style={{ borderTop: "1px solid #BCC7C4", paddingTop: "28px" }}>
          <h2 id="summary-h" className="sr-only">About Canasa Technologies</h2>
          <p style={{ margin: "0", maxWidth: "68ch", fontSize: "16px", color: "#4C5A5C" }}>Canasa Technologies is a web development company, founded in 2023, that builds business websites, eCommerce stores and custom software such as CRMs and ERPs (React, Next.js, Angular, Node.js, MongoDB, SQL) for small and mid-sized companies in the United States and the United Kingdom. It also offers monthly website maintenance and integration work. Typical build time is 2 to 6 weeks. Work is done as fixed-scope projects or monthly retainers, with calls during US Eastern and UK business hours. Clients include healthcare, automotive, consumer goods and manufacturing businesses.</p>
        </div>
      </section>
      <section aria-labelledby="cta-h" className="qx">
        <div className="qx__inner sec-t sec-b">
          <div className="qx__intro">
            <h2 id="cta-h">Tell us what you need. You&apos;ll have a written proposal within 2 working days.</h2>
            <ol className="qx__steps" aria-label="What happens next">
              <li><span className="qx__n">1</span><div><strong>We reply within one working day</strong><p>A real person reads your message and comes back with any questions.</p></div></li>
              <li><span className="qx__n">2</span><div><strong>A short call in your time zone</strong><p>30 minutes on video to understand the project, during US or UK hours.</p></div></li>
              <li><span className="qx__n">3</span><div><strong>Your written proposal</strong><p>Scope, timeline and a fixed price within 2 working days of the call.</p></div></li>
            </ol>
            <div className="qx__alt">
              <p>Prefer to talk now?</p>
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="qx__wa"><WaIcon />Chat with us on WhatsApp</a>
              <p className="qx__mail">Or email <a href="mailto:canasatechnologies.com@gmail.com">canasatechnologies.com@gmail.com</a></p>
            </div>
          </div>
          <div className="qx__panel">
            <EnquiryForm />
          </div>
        </div>
      </section>
    </main>
  );
}
