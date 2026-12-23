import Link from 'next/link';

/* eslint-disable @next/next/no-img-element */
export default function ViaIndigos() {
  return (
    <main>
      <article>
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "24px 24px 0" }}>
          <nav aria-label="Breadcrumb" style={{ fontFamily: "var(--sans)", fontSize: "14px", color: "#4C5A5C" }}><Link href="/" style={{ color: "#4C5A5C" }}>Home</Link>{" / "}<Link href="/work/via-indigos" style={{ color: "#4C5A5C" }}>Work</Link>{" / "}<span aria-current="page">VIA INDIGOS</span></nav>
        </div>
        <header style={{ maxWidth: "1200px", margin: "0 auto", padding: "48px 24px 40px" }}>
          <p style={{ margin: "0 0 16px", fontFamily: "var(--sans)", fontSize: "14px", color: "#035063" }}>Case study</p>
          <h1 style={{ fontStretch: "118%", fontFamily: "var(--sans)", margin: "0", maxWidth: "960px", fontSize: "clamp(36px, 4.6vw, 58px)", lineHeight: "1.06", letterSpacing: "-0.02em", fontWeight: "700" }}>How VIA INDIGOS turned its website into a quote desk for US manufacturing buyers</h1>
          <p style={{ margin: "20px 0 0", fontSize: "15px", color: "#4C5A5C" }}>
            {"By "}
            <span className="ph">[Author name]</span>
            {", "}
            <span className="ph">[role]</span>
            {" at Canasa, published "}
            <time dateTime="2026-11-11"><span className="ph">[date]</span></time>
          </p>
        </header>
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 24px" }}>
          <dl style={{ margin: "0", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", borderTop: "1.5px solid #102A30", borderBottom: "1px solid #BCC7C4" }}>
            <div style={{ padding: "24px 24px 24px 0" }}>
              <dt style={{ fontSize: "14px", color: "#4C5A5C" }}>RFQs received</dt>
              <dd style={{ margin: "6px 0 0", fontSize: "40px", fontWeight: "600", letterSpacing: "-0.02em", color: "#035063" }}><span className="ph">[N]</span></dd>
            </div>
            <div style={{ padding: "24px 24px 24px 0" }}>
              <dt style={{ fontSize: "14px", color: "#4C5A5C" }}>Discovery calls booked</dt>
              <dd style={{ margin: "6px 0 0", fontSize: "40px", fontWeight: "600", letterSpacing: "-0.02em" }}><span className="ph">[N]</span></dd>
            </div>
            <div style={{ padding: "24px 24px 24px 0" }}>
              <dt style={{ fontSize: "14px", color: "#4C5A5C" }}>Mobile load time</dt>
              <dd style={{ margin: "6px 0 0", fontSize: "40px", fontWeight: "600", letterSpacing: "-0.02em" }}><span className="ph">[1.4s]</span></dd>
            </div>
            <div style={{ padding: "24px 24px 24px 0" }}>
              <dt style={{ fontSize: "14px", color: "#4C5A5C" }}>Full rebuild</dt>
              <dd style={{ margin: "6px 0 0", fontSize: "40px", fontWeight: "600", letterSpacing: "-0.02em" }}>5–6 weeks</dd>
            </div>
          </dl>
        </div>
        <figure style={{ maxWidth: "1200px", margin: "48px auto 0", padding: "0 24px" }}>
          <div style={{ aspectRatio: "16 / 8", background: "#E2E7E3", border: "1px solid #BCC7C4", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <img src="/images/via-indigos.webp" alt="VIA INDIGOS home page: contract manufacturing for US buyers, with Send your RFQ and Book a call buttons" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top", display: "block" }} />
          </div>
          <figcaption style={{ marginTop: "10px", fontSize: "14px", color: "#4C5A5C" }}>The RFQ form lets buyers upload drawings and book a call in one step.</figcaption>
        </figure>
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "64px 24px 88px", display: "flex", flexWrap: "wrap", gap: "56px" }}>
          <aside aria-label="Project facts" style={{ flex: "1 1 260px", alignSelf: "flex-start" }}>
            <dl style={{ margin: "0", display: "grid", gap: "18px", fontSize: "15px" }}>
              <div>
                <dt style={{ fontFamily: "var(--sans)", fontSize: "14px", color: "#4C5A5C" }}>Client</dt>
                <dd style={{ margin: "4px 0 0" }}>VIA INDIGOS, Cincinnati, Ohio</dd>
              </div>
              <div>
                <dt style={{ fontFamily: "var(--sans)", fontSize: "14px", color: "#4C5A5C" }}>Industry</dt>
                <dd style={{ margin: "4px 0 0" }}>Contract manufacturing</dd>
              </div>
              <div>
                <dt style={{ fontFamily: "var(--sans)", fontSize: "14px", color: "#4C5A5C" }}>Services</dt>
                <dd style={{ margin: "4px 0 0" }}>Website development, RFQ workflow, technical SEO</dd>
              </div>
              <div>
                <dt style={{ fontFamily: "var(--sans)", fontSize: "14px", color: "#4C5A5C" }}>Built with</dt>
                <dd style={{ margin: "4px 0 0" }}>WordPress, Elementor</dd>
              </div>
              <div>
                <dt style={{ fontFamily: "var(--sans)", fontSize: "14px", color: "#4C5A5C" }}>Live site</dt>
                <dd style={{ margin: "4px 0 0" }}><a href="https://www.viaindigos.com">viaindigos.com</a></dd>
              </div>
            </dl>
          </aside>
          <div style={{ flex: "3 1 600px", minWidth: "0", maxWidth: "720px" }}>
            <h2 style={{ fontStretch: "118%", fontFamily: "var(--sans)", margin: "0 0 12px", fontSize: "28px", letterSpacing: "-0.02em", fontWeight: "700" }}>The problem</h2>
            <p style={{ margin: "0 0 40px", color: "#2F3E40" }}><span className="ph">[2–3 sentences in plain words: what VIA INDIGOS needed. For example, US procurement teams had to trust an overseas supplier they'd never met, and needed a fast way to send drawings and get a quote.]</span></p>
            <h2 style={{ fontStretch: "118%", fontFamily: "var(--sans)", margin: "0 0 12px", fontSize: "28px", letterSpacing: "-0.02em", fontWeight: "700" }}>What we built</h2>
            <p style={{ margin: "0 0 16px", color: "#2F3E40" }}><span className="ph">[What you did and why those choices. Keep it concrete.]</span></p>
            <ul style={{ margin: "0 0 40px", paddingLeft: "20px", color: "#2F3E40" }}>
              <li>A request-for-quote form with drawing upload and a downloadable RFQ checklist</li>
              <li>One page per process (casting, forging, CNC machining, molding and more) and per industry</li>
              <li>Buyer FAQs on landed cost, tooling, quality and MOQs, written to rank in search</li>
              <li>Case studies, a supplier audit page and 1:1 call booking</li>
            </ul>
            <h2 style={{ fontStretch: "118%", fontFamily: "var(--sans)", margin: "0 0 12px", fontSize: "28px", letterSpacing: "-0.02em", fontWeight: "700" }}>The result</h2>
            <p style={{ margin: "0 0 40px", color: "#2F3E40" }}><span className="ph">[Numbers with a time frame and source, e.g. "In the first 3 months, the site brought in N RFQs from US buyers (form submissions)."]</span></p>
            <figure style={{ margin: "0", padding: "32px 0", borderTop: "1.5px solid #102A30", borderBottom: "1px solid #BCC7C4" }}>
              <blockquote style={{ margin: "0", fontSize: "24px", lineHeight: "1.4", fontWeight: "500" }}>“We'd worked with other agencies before, and getting them to understand our brand always took a long time. Canasa got it almost immediately, and they were the quickest to respond of anyone we've used. Our requirements were not typical for a WordPress site, but they revamped the whole thing in five to six weeks. They cleaned up the database and handled everything on the back end and front end, so we didn't have to chase anything.”</blockquote>
              <figcaption style={{ marginTop: "16px", fontSize: "15px", color: "#2F3E40" }}><strong style={{ color: "#102A30" }}>Mandeep Singh</strong>, Founder and CEO, VIA INDIGOS</figcaption>
            </figure>
          </div>
        </div>
      </article>
      <section aria-labelledby="more-h" style={{ background: "#ECEFEA", borderTop: "1px solid #BCC7C4" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "72px 24px" }}>
          <h2 id="more-h" style={{ fontStretch: "118%", fontFamily: "var(--sans)", margin: "0 0 32px", fontSize: "28px", letterSpacing: "-0.02em", fontWeight: "700" }}>More work</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "32px" }}><Link href="/work/wankel-green-genie" style={{ textDecoration: "none", display: "flex", flexDirection: "column", gap: "8px", borderTop: "2px solid #102A30", paddingTop: "16px" }}><span style={{ fontFamily: "var(--sans)", fontSize: "14px", color: "#4C5A5C" }}>Industrial energy, calculator tool</span><span style={{ fontSize: "20px", fontWeight: "600", fontStretch: "112%" }}>Wankel Energy Systems: the Green Genie savings calculator</span></Link><Link href="/#work-h" style={{ textDecoration: "none", display: "flex", flexDirection: "column", gap: "8px", borderTop: "2px solid #102A30", paddingTop: "16px" }}><span style={{ fontFamily: "var(--sans)", fontSize: "14px", color: "#4C5A5C" }}>Nine live sites</span><span style={{ fontSize: "20px", fontWeight: "600", fontStretch: "112%" }}>See everything we have built</span></Link></div>
        </div>
      </section>
      <section aria-label="Get a quote" style={{ background: "#023B49", color: "#F2F5F4" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "64px 24px", display: "flex", flexWrap: "wrap", gap: "24px", alignItems: "center", justifyContent: "space-between" }}>
          <p style={{ margin: "0", fontSize: "30px", fontWeight: "600", letterSpacing: "-0.02em", maxWidth: "680px" }}>Want a site that brings in work like this? Get a written proposal in 2 working days.</p>
          <Link href="/contact" style={{ background: "#FFFFFF", color: "#023B49", textDecoration: "none", fontWeight: "500", padding: "16px 26px", minHeight: "44px", boxSizing: "border-box", display: "inline-flex", alignItems: "center" }}>Book a call</Link>
        </div>
      </section>
    </main>
  );
}
