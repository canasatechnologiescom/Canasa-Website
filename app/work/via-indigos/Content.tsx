import Link from 'next/link';

/* eslint-disable @next/next/no-img-element */
export default function ViaIndigos() {
  return (
    <main>
      <article>
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "24px 24px 0" }}>
          <nav aria-label="Breadcrumb" style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: "13px", color: "#5F646B" }}><Link href="/" style={{ color: "#5F646B" }}>Home</Link>{" / "}<Link href="/work/via-indigos" style={{ color: "#5F646B" }}>Work</Link>{" / "}<span aria-current="page">VIA INDIGOS</span></nav>
        </div>
        <header style={{ maxWidth: "1200px", margin: "0 auto", padding: "48px 24px 40px" }}>
          <p style={{ margin: "0 0 16px", fontFamily: "'IBM Plex Mono', monospace", fontSize: "13px", textTransform: "uppercase", letterSpacing: "0.08em", color: "#0F766E" }}>Case study · Manufacturing · Website + RFQ system</p>
          <h1 style={{ fontFamily: "'Archivo', 'Helvetica Neue', Arial, sans-serif", margin: "0", maxWidth: "960px", fontSize: "clamp(36px, 4.6vw, 58px)", lineHeight: "1.06", letterSpacing: "-0.02em", fontWeight: "700" }}>How VIA INDIGOS turned its website into a quote desk for US manufacturing buyers</h1>
          <p style={{ margin: "20px 0 0", fontSize: "15px", color: "#5F646B" }}>
            {"By "}
            <span className="ph">[Author name]</span>
            {", "}
            <span className="ph">[role]</span>
            {" at Canasa · Published "}
            <time dateTime="2026-11-11"><span className="ph">[date]</span></time>
          </p>
        </header>
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 24px" }}>
          <dl style={{ margin: "0", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", borderTop: "1.5px solid #1F2328", borderBottom: "1px solid #D5DEDC" }}>
            <div style={{ padding: "24px 24px 24px 0" }}>
              <dt style={{ fontSize: "14px", color: "#5F646B" }}>RFQs received</dt>
              <dd style={{ margin: "6px 0 0", fontSize: "40px", fontWeight: "600", letterSpacing: "-0.02em", color: "#0F766E" }}><span className="ph">[N]</span></dd>
            </div>
            <div style={{ padding: "24px 24px 24px 0" }}>
              <dt style={{ fontSize: "14px", color: "#5F646B" }}>Discovery calls booked</dt>
              <dd style={{ margin: "6px 0 0", fontSize: "40px", fontWeight: "600", letterSpacing: "-0.02em" }}><span className="ph">[N]</span></dd>
            </div>
            <div style={{ padding: "24px 24px 24px 0" }}>
              <dt style={{ fontSize: "14px", color: "#5F646B" }}>Mobile load time</dt>
              <dd style={{ margin: "6px 0 0", fontSize: "40px", fontWeight: "600", letterSpacing: "-0.02em" }}><span className="ph">[1.4s]</span></dd>
            </div>
            <div style={{ padding: "24px 24px 24px 0" }}>
              <dt style={{ fontSize: "14px", color: "#5F646B" }}>Full rebuild</dt>
              <dd style={{ margin: "6px 0 0", fontSize: "40px", fontWeight: "600", letterSpacing: "-0.02em" }}>5–6 weeks</dd>
            </div>
          </dl>
        </div>
        <figure style={{ maxWidth: "1200px", margin: "48px auto 0", padding: "0 24px" }}>
          <div style={{ aspectRatio: "16 / 8", background: "#E3EEEC", border: "1px solid #D5DEDC", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <img src="/images/via-indigos.jpg" alt="VIA INDIGOS home page: contract manufacturing for US buyers, with Send your RFQ and Book a call buttons" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top", display: "block" }} />
          </div>
          <figcaption style={{ marginTop: "10px", fontSize: "14px", color: "#5F646B" }}>The RFQ form lets buyers upload drawings and book a call in one step.</figcaption>
        </figure>
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "64px 24px 88px", display: "flex", flexWrap: "wrap", gap: "56px" }}>
          <aside aria-label="Project facts" style={{ flex: "1 1 260px", alignSelf: "flex-start" }}>
            <dl style={{ margin: "0", display: "grid", gap: "18px", fontSize: "15px" }}>
              <div>
                <dt style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: "12px", textTransform: "uppercase", letterSpacing: "0.08em", color: "#5F646B" }}>Client</dt>
                <dd style={{ margin: "4px 0 0" }}>VIA INDIGOS, Cincinnati, Ohio</dd>
              </div>
              <div>
                <dt style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: "12px", textTransform: "uppercase", letterSpacing: "0.08em", color: "#5F646B" }}>Industry</dt>
                <dd style={{ margin: "4px 0 0" }}>Contract manufacturing</dd>
              </div>
              <div>
                <dt style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: "12px", textTransform: "uppercase", letterSpacing: "0.08em", color: "#5F646B" }}>Services</dt>
                <dd style={{ margin: "4px 0 0" }}>Website development, RFQ workflow, technical SEO</dd>
              </div>
              <div>
                <dt style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: "12px", textTransform: "uppercase", letterSpacing: "0.08em", color: "#5F646B" }}>Built with</dt>
                <dd style={{ margin: "4px 0 0" }}>WordPress, Elementor</dd>
              </div>
              <div>
                <dt style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: "12px", textTransform: "uppercase", letterSpacing: "0.08em", color: "#5F646B" }}>Live site</dt>
                <dd style={{ margin: "4px 0 0" }}><a href="https://www.viaindigos.com">viaindigos.com</a></dd>
              </div>
            </dl>
          </aside>
          <div style={{ flex: "3 1 600px", minWidth: "0", maxWidth: "720px" }}>
            <h2 style={{ fontFamily: "'Archivo', 'Helvetica Neue', Arial, sans-serif", margin: "0 0 12px", fontSize: "28px", letterSpacing: "-0.02em", fontWeight: "700" }}>The problem</h2>
            <p style={{ margin: "0 0 40px", color: "#3B3F45" }}><span className="ph">[2–3 sentences in plain words: what VIA INDIGOS needed. For example, US procurement teams had to trust an overseas supplier they'd never met, and needed a fast way to send drawings and get a quote.]</span></p>
            <h2 style={{ fontFamily: "'Archivo', 'Helvetica Neue', Arial, sans-serif", margin: "0 0 12px", fontSize: "28px", letterSpacing: "-0.02em", fontWeight: "700" }}>What we built</h2>
            <p style={{ margin: "0 0 16px", color: "#3B3F45" }}><span className="ph">[What you did and why those choices. Keep it concrete.]</span></p>
            <ul style={{ margin: "0 0 40px", paddingLeft: "20px", color: "#3B3F45" }}>
              <li>A request-for-quote form with drawing upload and a downloadable RFQ checklist</li>
              <li>One page per process (casting, forging, CNC machining, molding and more) and per industry</li>
              <li>Buyer FAQs on landed cost, tooling, quality and MOQs, written to rank in search</li>
              <li>Case studies, a supplier audit page and 1:1 call booking</li>
            </ul>
            <h2 style={{ fontFamily: "'Archivo', 'Helvetica Neue', Arial, sans-serif", margin: "0 0 12px", fontSize: "28px", letterSpacing: "-0.02em", fontWeight: "700" }}>The result</h2>
            <p style={{ margin: "0 0 40px", color: "#3B3F45" }}><span className="ph">[Numbers with a time frame and source, e.g. "In the first 3 months, the site brought in N RFQs from US buyers (form submissions)."]</span></p>
            <figure style={{ margin: "0", padding: "32px 0", borderTop: "1.5px solid #1F2328", borderBottom: "1px solid #D5DEDC" }}>
              <blockquote style={{ margin: "0", fontSize: "24px", lineHeight: "1.4", fontWeight: "500" }}>“We'd worked with other agencies before, and getting them to understand our brand always took a long time. Canasa got it almost immediately, and they were the quickest to respond of anyone we've used. Our requirements were not typical for a WordPress site, but they revamped the whole thing in five to six weeks. They cleaned up the database and handled everything on the back end and front end, so we didn't have to chase anything.”</blockquote>
              <figcaption style={{ marginTop: "16px", fontSize: "15px", color: "#3B3F45" }}><strong style={{ color: "#1F2328" }}>Mandeep Singh</strong>, Founder and CEO, VIA INDIGOS</figcaption>
            </figure>
          </div>
        </div>
      </article>
      <section aria-labelledby="more-h" style={{ background: "#F3F8F7", borderTop: "1px solid #D5DEDC" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "72px 24px" }}>
          <h2 id="more-h" style={{ fontFamily: "'Archivo', 'Helvetica Neue', Arial, sans-serif", margin: "0 0 32px", fontSize: "28px", letterSpacing: "-0.02em", fontWeight: "700" }}>More work</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "32px" }}><Link href="/work/via-indigos" style={{ textDecoration: "none", display: "flex", flexDirection: "column", gap: "8px", borderTop: "1.5px solid #1F2328", paddingTop: "16px" }}><span style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: "13px", color: "#5F646B" }}>Consumer goods · eCommerce</span><span style={{ fontSize: "20px", fontWeight: "600" }}><span className="ph">[Brand]</span>: a direct-to-consumer Shopify store</span></Link><Link href="/work/wankel-green-genie" style={{ textDecoration: "none", display: "flex", flexDirection: "column", gap: "8px", borderTop: "1.5px solid #1F2328", paddingTop: "16px" }}><span style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: "13px", color: "#5F646B" }}>Industrial energy · Calculator tool</span><span style={{ fontSize: "20px", fontWeight: "600" }}>Wankel Energy Systems: the Green Genie savings calculator</span></Link></div>
        </div>
      </section>
      <section aria-label="Get a quote" style={{ background: "#1F2328", color: "#F3F6F6" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "64px 24px", display: "flex", flexWrap: "wrap", gap: "24px", alignItems: "center", justifyContent: "space-between" }}>
          <p style={{ margin: "0", fontSize: "30px", fontWeight: "600", letterSpacing: "-0.02em", maxWidth: "680px" }}>Want a site that brings in work like this? Get a written proposal in 2 working days.</p>
          <Link href="/contact" style={{ background: "#0F766E", color: "#FFFFFF", textDecoration: "none", fontWeight: "500", padding: "16px 26px", minHeight: "44px", boxSizing: "border-box", display: "inline-flex", alignItems: "center" }}>Book a call</Link>
        </div>
      </section>
    </main>
  );
}
