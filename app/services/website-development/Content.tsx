import Link from 'next/link';

/* eslint-disable @next/next/no-img-element */
export default function WebsiteDevelopment() {
  return (
    <main>
      <nav aria-label="Breadcrumb" style={{ maxWidth: "1200px", margin: "0 auto", padding: "24px 24px 0", fontFamily: "'IBM Plex Mono', monospace", fontSize: "13px", color: "#5F646B" }}>
        <ol style={{ margin: "0", padding: "0", listStyle: "none", display: "flex", flexWrap: "wrap", gap: "8px" }}>
          <li><Link href="/" style={{ color: "#5F646B" }}>Home</Link>{" /"}</li>
          <li><Link href="/services/website-development" style={{ color: "#5F646B" }}>Services</Link>{" /"}</li>
          <li aria-current="page">Website development</li>
        </ol>
      </nav>
      <section aria-labelledby="h1" style={{ maxWidth: "1200px", margin: "0 auto", padding: "48px 24px 56px", display: "flex", flexWrap: "wrap", gap: "48px" }}>
        <div style={{ flex: "2 1 600px", minWidth: "0" }}>
          <h1 id="h1" style={{ fontFamily: "'Archivo', 'Helvetica Neue', Arial, sans-serif", margin: "0", fontSize: "clamp(38px, 4.8vw, 60px)", lineHeight: "1.05", letterSpacing: "-0.02em", fontWeight: "700" }}>Website development for growing businesses, scoped up front and live in 2 to 4 weeks.</h1>
          <p style={{ margin: "24px 0 0", fontSize: "20px", color: "#3B3F45", maxWidth: "640px" }}>We design and build business websites that load quickly on a phone, show up on Google for what you sell, and turn visitors into calls and enquiries. You own the site and every login.</p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", marginTop: "32px" }}><Link href="/contact" style={{ background: "#0F766E", color: "#FFFFFF", textDecoration: "none", fontWeight: "500", padding: "16px 26px", minHeight: "44px", boxSizing: "border-box", display: "inline-flex", alignItems: "center" }}>Book a 30-minute call</Link><Link href="/work/via-indigos" style={{ border: "1.5px solid #1F2328", textDecoration: "none", fontWeight: "500", padding: "16px 26px", minHeight: "44px", boxSizing: "border-box", display: "inline-flex", alignItems: "center" }}>See a recent project</Link></div>
        </div>
        <aside aria-label="At a glance" style={{ flex: "1 1 320px", background: "#F3F8F7", border: "1px solid #1F2328", padding: "28px" }}>
          <h2 style={{ margin: "0 0 16px", fontFamily: "'IBM Plex Mono', monospace", fontSize: "13px", fontWeight: "500", textTransform: "uppercase", letterSpacing: "0.08em" }}>At a glance</h2>
          <dl style={{ margin: "0", display: "grid", gap: "14px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", gap: "12px", borderBottom: "1px solid #D5DEDC", paddingBottom: "12px" }}>
              <dt style={{ color: "#5F646B" }}>Engagement</dt>
              <dd style={{ margin: "0", fontWeight: "600" }}>Fixed scope</dd>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", gap: "12px", borderBottom: "1px solid #D5DEDC", paddingBottom: "12px" }}>
              <dt style={{ color: "#5F646B" }}>Timeline</dt>
              <dd style={{ margin: "0", fontWeight: "600" }}>2–4 weeks</dd>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", gap: "12px", borderBottom: "1px solid #D5DEDC", paddingBottom: "12px" }}>
              <dt style={{ color: "#5F646B" }}>Pages</dt>
              <dd style={{ margin: "0", fontWeight: "600" }}>Up to 8 included</dd>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", gap: "12px", borderBottom: "1px solid #D5DEDC", paddingBottom: "12px" }}>
              <dt style={{ color: "#5F646B" }}>Aftercare</dt>
              <dd style={{ margin: "0", fontWeight: "600" }}>30 days free</dd>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", gap: "12px" }}>
              <dt style={{ color: "#5F646B" }}>Sites delivered</dt>
              <dd style={{ margin: "0", fontWeight: "600" }}><span className="ph">[N]</span></dd>
            </div>
          </dl>
        </aside>
      </section>
      <section aria-labelledby="sum-h" style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 24px 72px" }}>
        <div style={{ borderLeft: "0", borderTop: "1.5px solid #1F2328", paddingTop: "24px", display: "flex", flexWrap: "wrap", gap: "24px" }}>
          <h2 id="sum-h" style={{ margin: "0", flex: "0 0 160px", fontFamily: "'IBM Plex Mono', monospace", fontSize: "13px", fontWeight: "500", textTransform: "uppercase", letterSpacing: "0.08em" }}>In short</h2>
          <p style={{ margin: "0", flex: "1 1 600px", color: "#3B3F45" }}>Canasa Technologies builds business websites for small and mid-sized companies in the United States and the United Kingdom. A standard website (up to 8 pages, mobile-first, on-page SEO, analytics, lead forms and CRM hookup) takes 2 to 4 weeks and is delivered against a fixed scope agreed in writing. Sites are built on WordPress or as custom React/Next.js sites depending on how often you'll edit content. The client owns the domain, hosting and code.</p>
        </div>
      </section>
      <section aria-labelledby="inc-h" style={{ background: "#F3F8F7", borderTop: "1px solid #D5DEDC", borderBottom: "1px solid #D5DEDC" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "88px 24px" }}>
          <h2 id="inc-h" style={{ fontFamily: "'Archivo', 'Helvetica Neue', Arial, sans-serif", margin: "0 0 40px", fontSize: "36px", letterSpacing: "-0.02em", fontWeight: "700" }}>What's included in every website</h2>
          <ul style={{ margin: "0", padding: "0", listStyle: "none", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", columnGap: "48px", borderTop: "1.5px solid #1F2328" }}>
            <li style={{ display: "flex", gap: "16px", padding: "18px 0", borderBottom: "1px solid #D5DEDC" }}><span style={{ fontFamily: "'IBM Plex Mono', monospace", color: "#0F766E" }}>✓</span><span><strong>Design for your customers.</strong>{" Layouts made around your real content, not a template. Two rounds of changes."}</span></li>
            <li style={{ display: "flex", gap: "16px", padding: "18px 0", borderBottom: "1px solid #D5DEDC" }}><span style={{ fontFamily: "'IBM Plex Mono', monospace", color: "#0F766E" }}>✓</span><span><strong>Mobile-first build.</strong>{" Tested on Android, iPhone and desktop. Target: under 2.5s to load on 4G."}</span></li>
            <li style={{ display: "flex", gap: "16px", padding: "18px 0", borderBottom: "1px solid #D5DEDC" }}><span style={{ fontFamily: "'IBM Plex Mono', monospace", color: "#0F766E" }}>✓</span><span><strong>On-page SEO.</strong>{" Titles, meta descriptions, alt text, schema markup and a sitemap submitted to Google."}</span></li>
            <li style={{ display: "flex", gap: "16px", padding: "18px 0", borderBottom: "1px solid #D5DEDC" }}><span style={{ fontFamily: "'IBM Plex Mono', monospace", color: "#0F766E" }}>✓</span><span><strong>Leads that reach you.</strong>{" Forms routed to your inbox or CRM, call tracking, and calendar booking."}</span></li>
            <li style={{ display: "flex", gap: "16px", padding: "18px 0", borderBottom: "1px solid #D5DEDC" }}><span style={{ fontFamily: "'IBM Plex Mono', monospace", color: "#0F766E" }}>✓</span><span><strong>Analytics from day one.</strong>{" Google Analytics 4 and Search Console set up in your name."}</span></li>
            <li style={{ display: "flex", gap: "16px", padding: "18px 0", borderBottom: "1px solid #D5DEDC" }}><span style={{ fontFamily: "'IBM Plex Mono', monospace", color: "#0F766E" }}>✓</span><span><strong>Handover.</strong>{" Every login, a short video on editing your pages, and 30 days of free fixes."}</span></li>
          </ul>
        </div>
      </section>
      <section aria-labelledby="price-h" style={{ maxWidth: "1200px", margin: "0 auto", padding: "88px 24px" }}>
        <h2 id="price-h" style={{ fontFamily: "'Archivo', 'Helvetica Neue', Arial, sans-serif", margin: "0 0 12px", fontSize: "36px", letterSpacing: "-0.02em", fontWeight: "700" }}>Ways to work with us</h2>
        <p style={{ margin: "0 0 40px", color: "#3B3F45", maxWidth: "620px" }}>Every engagement starts with a short call and a written proposal. The scope is fixed before work begins.</p>
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", minWidth: "720px", borderCollapse: "collapse", fontSize: "16px" }}>
            <thead>
              <tr style={{ borderBottom: "1.5px solid #1F2328", textAlign: "left" }}>
                <th scope="col" style={{ padding: "14px 16px 14px 0", fontWeight: "500", color: "#5F646B" }}>Package</th>
                <th scope="col" style={{ padding: "14px 16px", fontWeight: "500", color: "#5F646B" }}>Good for</th>
                <th scope="col" style={{ padding: "14px 16px", fontWeight: "500", color: "#5F646B" }}>Pages</th>
                <th scope="col" style={{ padding: "14px 16px", fontWeight: "500", color: "#5F646B" }}>Timeline</th>
                <th scope="col" style={{ padding: "14px 0 14px 16px", fontWeight: "500", color: "#5F646B" }}>Billing</th>
              </tr>
            </thead>
            <tbody>
              <tr style={{ borderBottom: "1px solid #D5DEDC" }}>
                <th scope="row" style={{ padding: "20px 16px 20px 0", textAlign: "left", fontSize: "19px" }}>Starter</th>
                <td style={{ padding: "20px 16px", color: "#3B3F45" }}>A practice, store or consultancy that needs a credible presence</td>
                <td style={{ padding: "20px 16px" }}>Up to 5</td>
                <td style={{ padding: "20px 16px" }}>2 weeks</td>
                <td style={{ padding: "20px 0 20px 16px", fontWeight: "600" }}>Fixed project</td>
              </tr>
              <tr style={{ borderBottom: "1px solid #D5DEDC", background: "#F3F8F7" }}>
                <th scope="row" style={{ padding: "20px 16px 20px 0", textAlign: "left", fontSize: "19px" }}>{"Business "}<span style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: "12px", fontWeight: "500", color: "#0F766E", marginLeft: "8px" }}>MOST CHOSEN</span></th>
                <td style={{ padding: "20px 16px", color: "#3B3F45" }}>A company with several services, locations or a sales team</td>
                <td style={{ padding: "20px 16px" }}>Up to 12</td>
                <td style={{ padding: "20px 16px" }}>3–4 weeks</td>
                <td style={{ padding: "20px 0 20px 16px", fontWeight: "600" }}>Fixed project</td>
              </tr>
              <tr style={{ borderBottom: "1px solid #D5DEDC" }}>
                <th scope="row" style={{ padding: "20px 16px 20px 0", textAlign: "left", fontSize: "19px" }}>Custom</th>
                <td style={{ padding: "20px 16px", color: "#3B3F45" }}>Portals, bookings, dealer logins, integrations</td>
                <td style={{ padding: "20px 16px" }}>Scoped</td>
                <td style={{ padding: "20px 16px" }}>4–6 weeks</td>
                <td style={{ padding: "20px 0 20px 16px", fontWeight: "600" }}>Fixed or monthly</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
      <section aria-labelledby="proof-h" style={{ background: "#1F2328", color: "#F3F6F6" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "88px 24px", display: "flex", flexWrap: "wrap", gap: "48px", alignItems: "center" }}>
          <div style={{ flex: "1 1 440px", aspectRatio: "16 / 10", background: "#2A2D32", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <img src="/images/via-indigos.jpg" alt="VIA INDIGOS home page: contract manufacturing for US buyers, with Send your RFQ and Book a call buttons" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top", display: "block" }} />
          </div>
          <div style={{ flex: "1 1 440px" }}>
            <p style={{ margin: "0 0 8px", fontFamily: "'IBM Plex Mono', monospace", fontSize: "13px", color: "#5EEAD4" }}>Case study · Manufacturing</p>
            <h2 id="proof-h" style={{ fontFamily: "'Archivo', 'Helvetica Neue', Arial, sans-serif", margin: "0 0 16px", fontSize: "32px", lineHeight: "1.2", letterSpacing: "-0.02em", fontWeight: "700" }}>VIA INDIGOS: a site that turns US buyers' drawings into quote requests.</h2>
            <dl style={{ margin: "0 0 24px", display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "16px" }}>
              <div>
                <dt style={{ fontSize: "13px", color: "#A6A9AE" }}>RFQs received</dt>
                <dd style={{ margin: "4px 0 0", fontSize: "26px", fontWeight: "600" }}><span className="ph">[+X%]</span></dd>
              </div>
              <div>
                <dt style={{ fontSize: "13px", color: "#A6A9AE" }}>Load time</dt>
                <dd style={{ margin: "4px 0 0", fontSize: "26px", fontWeight: "600" }}><span className="ph">[1.4s]</span></dd>
              </div>
              <div>
                <dt style={{ fontSize: "13px", color: "#A6A9AE" }}>Built in</dt>
                <dd style={{ margin: "4px 0 0", fontSize: "26px", fontWeight: "600" }}><span className="ph">[3 wks]</span></dd>
              </div>
            </dl>
            <Link href="/work/via-indigos" style={{ color: "#F3F6F6", fontWeight: "500" }}>Read the full case study</Link>
          </div>
        </div>
      </section>
      <section aria-labelledby="stack-h" style={{ maxWidth: "1200px", margin: "0 auto", padding: "88px 24px 40px", display: "flex", flexWrap: "wrap", gap: "32px" }}>
        <h2 id="stack-h" style={{ fontFamily: "'Archivo', 'Helvetica Neue', Arial, sans-serif", margin: "0", flex: "1 1 280px", fontSize: "28px", letterSpacing: "-0.02em", fontWeight: "700" }}>What we build with</h2>
        <p style={{ margin: "0", flex: "2 1 600px", color: "#3B3F45" }}>WordPress (with Elementor, and WooCommerce for stores) for most business sites, since your team can edit it without us. Shopify for stores that want a hosted platform. Wix when you want the simplest possible editor. Custom JavaScript (React, Next.js, Node.js) for tools like calculators, portals and quote systems. We'll tell you which fits and why in your proposal.</p>
      </section>
      <section aria-labelledby="faq-h" style={{ maxWidth: "1200px", margin: "0 auto", padding: "48px 24px 96px", display: "flex", flexWrap: "wrap", gap: "48px" }}>
        <h2 id="faq-h" style={{ fontFamily: "'Archivo', 'Helvetica Neue', Arial, sans-serif", margin: "0", flex: "1 1 280px", fontSize: "28px", letterSpacing: "-0.02em", fontWeight: "700" }}>Website development FAQs</h2>
        <div style={{ flex: "2 1 600px", borderTop: "1.5px solid #1F2328" }}>
          <details open style={{ borderBottom: "1px solid #D5DEDC", padding: "20px 0" }}>
            <summary style={{ fontSize: "18px", fontWeight: "600", minHeight: "44px", display: "flex", alignItems: "center" }}>WordPress or a custom-coded site: which should I choose?</summary>
            <p style={{ margin: "10px 0 0", color: "#3B3F45" }}>If you'll add pages or blog posts every week, WordPress. If the site is mostly fixed and speed or custom features matter, a coded site. Both are SEO-ready.</p>
          </details>
          <details style={{ borderBottom: "1px solid #D5DEDC", padding: "20px 0" }}>
            <summary style={{ fontSize: "18px", fontWeight: "600", minHeight: "44px", display: "flex", alignItems: "center" }}>Do you write the content?</summary>
            <p style={{ margin: "10px 0 0", color: "#3B3F45" }}>We edit and structure what you give us, and can write the service page copy for you as part of the scope.</p>
          </details>
          <details style={{ borderBottom: "1px solid #D5DEDC", padding: "20px 0" }}>
            <summary style={{ fontSize: "18px", fontWeight: "600", minHeight: "44px", display: "flex", alignItems: "center" }}>Is hosting included?</summary>
            <p style={{ margin: "10px 0 0", color: "#3B3F45" }}>We set hosting up in your name on a provider that suits your traffic, billed to you directly by the host. No markup from us.</p>
          </details>
          <details style={{ borderBottom: "1px solid #D5DEDC", padding: "20px 0" }}>
            <summary style={{ fontSize: "18px", fontWeight: "600", minHeight: "44px", display: "flex", alignItems: "center" }}>Can you redesign my existing website?</summary>
            <p style={{ margin: "10px 0 0", color: "#3B3F45" }}>Yes. We keep your URLs or set up redirects so you don't lose Google rankings during the move.</p>
          </details>
        </div>
      </section>
      <section aria-label="Get a quote" style={{ borderTop: "1px solid #D5DEDC", background: "#F3F8F7" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "56px 24px", display: "flex", flexWrap: "wrap", gap: "24px", alignItems: "center", justifyContent: "space-between" }}>
          <p style={{ margin: "0", fontSize: "28px", fontWeight: "600", letterSpacing: "-0.02em", maxWidth: "640px" }}>Get a written proposal for your website within 2 working days.</p>
          <Link href="/contact" style={{ background: "#0F766E", color: "#FFFFFF", textDecoration: "none", fontWeight: "500", padding: "16px 26px", minHeight: "44px", boxSizing: "border-box", display: "inline-flex", alignItems: "center" }}>Book a call</Link>
        </div>
      </section>
    </main>
  );
}
