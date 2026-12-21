import Link from 'next/link';

/* eslint-disable @next/next/no-img-element */
export default function WankelGreenGenie() {
  return (
    <main>
      <article>
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "24px 24px 0" }}>
          <nav aria-label="Breadcrumb" style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: "13px", color: "#5F646B" }}><Link href="/" style={{ color: "#5F646B" }}>Home</Link>{" / "}<Link href="/work/via-indigos" style={{ color: "#5F646B" }}>Work</Link>{" / "}<span aria-current="page">Wankel Energy Systems</span></nav>
        </div>
        <header style={{ maxWidth: "1200px", margin: "0 auto", padding: "48px 24px 40px" }}>
          <p style={{ margin: "0 0 16px", fontFamily: "'IBM Plex Mono', monospace", fontSize: "13px", textTransform: "uppercase", letterSpacing: "0.08em", color: "#0F766E" }}>Case study · Industrial energy · Calculator tool</p>
          <h1 style={{ fontFamily: "'Archivo', 'Helvetica Neue', Arial, sans-serif", margin: "0", maxWidth: "960px", fontSize: "clamp(36px, 4.6vw, 58px)", lineHeight: "1.06", letterSpacing: "-0.02em", fontWeight: "700" }}>Green Genie: an energy savings calculator that lets factories see what their wasted steam is worth</h1>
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
              <dt style={{ fontSize: "14px", color: "#5F646B" }}>Calculations run</dt>
              <dd style={{ margin: "6px 0 0", fontSize: "40px", fontWeight: "600", letterSpacing: "-0.02em", color: "#0F766E" }}><span className="ph">[N]</span></dd>
            </div>
            <div style={{ padding: "24px 24px 24px 0" }}>
              <dt style={{ fontSize: "14px", color: "#5F646B" }}>Enquiries from the calculator</dt>
              <dd style={{ margin: "6px 0 0", fontSize: "40px", fontWeight: "600", letterSpacing: "-0.02em" }}><span className="ph">[N]</span></dd>
            </div>
            <div style={{ padding: "24px 24px 24px 0" }}>
              <dt style={{ fontSize: "14px", color: "#5F646B" }}>Inputs it takes</dt>
              <dd style={{ margin: "6px 0 0", fontSize: "40px", fontWeight: "600", letterSpacing: "-0.02em" }}>10</dd>
            </div>
            <div style={{ padding: "24px 24px 24px 0" }}>
              <dt style={{ fontSize: "14px", color: "#5F646B" }}>Results shown</dt>
              <dd style={{ margin: "6px 0 0", fontSize: "40px", fontWeight: "600", letterSpacing: "-0.02em" }}>4</dd>
            </div>
          </dl>
        </div>
        <figure style={{ maxWidth: "1200px", margin: "48px auto 0", padding: "0 24px" }}>
          <div style={{ aspectRatio: "16 / 8", background: "#E3EEEC", border: "1px solid #D5DEDC", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <img src="/images/wankel-home.png" alt="Wankel Energy Systems home page: Turn your steam and waste heat into savings, with the Green Genie button in the header" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top", display: "block" }} />
          </div>
          <figcaption style={{ marginTop: "10px", fontSize: "14px", color: "#5F646B" }}>Green Genie opens from a button in the site header, so every visitor is one click from an estimate.</figcaption>
        </figure>
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "64px 24px 88px", display: "flex", flexWrap: "wrap", gap: "56px" }}>
          <aside aria-label="Project facts" style={{ flex: "1 1 260px", alignSelf: "flex-start" }}>
            <dl style={{ margin: "0", display: "grid", gap: "18px", fontSize: "15px" }}>
              <div>
                <dt style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: "12px", textTransform: "uppercase", letterSpacing: "0.08em", color: "#5F646B" }}>Client</dt>
                <dd style={{ margin: "4px 0 0" }}>Wankel Energy Systems</dd>
              </div>
              <div>
                <dt style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: "12px", textTransform: "uppercase", letterSpacing: "0.08em", color: "#5F646B" }}>Industry</dt>
                <dd style={{ margin: "4px 0 0" }}>Industrial energy recovery</dd>
              </div>
              <div>
                <dt style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: "12px", textTransform: "uppercase", letterSpacing: "0.08em", color: "#5F646B" }}>Services</dt>
                <dd style={{ margin: "4px 0 0" }}>Calculator design and development, website integration</dd>
              </div>
              <div>
                <dt style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: "12px", textTransform: "uppercase", letterSpacing: "0.08em", color: "#5F646B" }}>Built with</dt>
                <dd style={{ margin: "4px 0 0" }}>Next.js (JavaScript)</dd>
              </div>
              <div>
                <dt style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: "12px", textTransform: "uppercase", letterSpacing: "0.08em", color: "#5F646B" }}>Live site</dt>
                <dd style={{ margin: "4px 0 0" }}><a href="https://wankel.in/">wankel.in</a></dd>
              </div>
            </dl>
          </aside>
          <div style={{ flex: "3 1 600px", minWidth: "0", maxWidth: "720px" }}>
            <h2 style={{ fontFamily: "'Archivo', 'Helvetica Neue', Arial, sans-serif", margin: "0 0 12px", fontSize: "28px", letterSpacing: "-0.02em", fontWeight: "700" }}>The problem</h2>
            <p style={{ margin: "0 0 40px", color: "#3B3F45" }}>{"Wankel Energy Systems builds technology that turns factory steam and waste heat into power. Their buyers, plant and energy managers, needed to see the savings for their own site before booking a technical visit. A generic \"contact us for a quote\" didn't give them that. "}<span className="ph">[Add one line on what they were doing before: manual estimates by email, spreadsheets, sales calls?]</span></p>
            <h2 style={{ fontFamily: "'Archivo', 'Helvetica Neue', Arial, sans-serif", margin: "0 0 12px", fontSize: "28px", letterSpacing: "-0.02em", fontWeight: "700" }}>What we built</h2>
            <p style={{ margin: "0 0 16px", color: "#3B3F45" }}><span className="ph">[What you did and why those choices. Keep it concrete.]</span></p>
            <ul style={{ margin: "0 0 24px", paddingLeft: "20px", color: "#3B3F45" }}>
              <li>10 plant inputs, each with a slider and a typed field: inlet and outlet steam pressure, flow rate, fuel type, fuel calorific value, fuel cost, grid power cost, steam dryness, and operating hours and days</li>
              <li>Four results that update on Calculate: energy recovered (kWh), money saved, CO₂ avoided (tonnes) and equivalent trees planted</li>
              <li>An Instant / Annual switch, so a plant manager can show either figure to their finance team</li>
              <li>A "Help me choose" link for users unsure of a value, and a contact link for a site-specific estimate</li>
            </ul>
            <figure style={{ margin: "0 0 40px" }}>
              <img src="/images/green-genie-calculator.png" alt="Green Genie calculator: steam, fuel and cost inputs on the left, estimated energy output, savings, CO2 and trees on the right" style={{ width: "100%", height: "auto", display: "block", border: "1px solid #D5DEDC" }} />
              <figcaption style={{ marginTop: "10px", fontSize: "14px", color: "#5F646B" }}>The Green Genie calculator, before any values are entered.</figcaption>
            </figure>
            <h2 style={{ fontFamily: "'Archivo', 'Helvetica Neue', Arial, sans-serif", margin: "0 0 12px", fontSize: "28px", letterSpacing: "-0.02em", fontWeight: "700" }}>The result</h2>
            <p style={{ margin: "0 0 40px", color: "#3B3F45" }}><span className="ph">[Numbers with a time frame and source, e.g. "Since launch, Green Genie has been used N times and led to N site-visit enquiries (Wankel enquiry log)."]</span></p>
            <figure style={{ margin: "0", padding: "32px 0", borderTop: "1.5px solid #1F2328", borderBottom: "1px solid #D5DEDC" }}>
              <blockquote style={{ margin: "0", fontSize: "24px", lineHeight: "1.4", fontWeight: "500" }}>“<span className="ph">[Quote from the client in their own words]</span>”</blockquote>
              <figcaption style={{ marginTop: "16px", fontSize: "15px", color: "#3B3F45" }}><strong style={{ color: "#1F2328" }}><span className="ph">[Full name]</span></strong>{", "}<span className="ph">[Role]</span>, Wankel Energy Systems</figcaption>
            </figure>
          </div>
        </div>
      </article>
      <section aria-labelledby="more-h" style={{ background: "#F3F8F7", borderTop: "1px solid #D5DEDC" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "72px 24px" }}>
          <h2 id="more-h" style={{ fontFamily: "'Archivo', 'Helvetica Neue', Arial, sans-serif", margin: "0 0 32px", fontSize: "28px", letterSpacing: "-0.02em", fontWeight: "700" }}>More work</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "32px" }}><Link href="/work/via-indigos" style={{ textDecoration: "none", display: "flex", flexDirection: "column", gap: "8px", borderTop: "1.5px solid #1F2328", paddingTop: "16px" }}><span style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: "13px", color: "#5F646B" }}>Consumer goods · eCommerce</span><span style={{ fontSize: "20px", fontWeight: "600" }}><span className="ph">[Brand]</span>: a direct-to-consumer Shopify store</span></Link><Link href="/work/via-indigos" style={{ textDecoration: "none", display: "flex", flexDirection: "column", gap: "8px", borderTop: "1.5px solid #1F2328", paddingTop: "16px" }}><span style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: "13px", color: "#5F646B" }}>Manufacturing · Website + RFQ system</span><span style={{ fontSize: "20px", fontWeight: "600" }}>VIA INDIGOS: a quote desk for US manufacturing buyers</span></Link></div>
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
