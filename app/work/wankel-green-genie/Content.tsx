import { WHATSAPP_URL } from '@/lib/site';
import WaIcon from '@/components/WaIcon';
import Link from 'next/link';

/* eslint-disable @next/next/no-img-element */
export default function WankelGreenGenie() {
  return (
    <main>
      <article>
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "24px 24px 0" }}>
          <nav aria-label="Breadcrumb" style={{ fontFamily: "var(--sans)", fontSize: "14px", color: "#4C5A5C" }}><Link href="/" style={{ color: "#4C5A5C" }}>Home</Link>{" / "}<Link href="/work/via-indigos" style={{ color: "#4C5A5C" }}>Work</Link>{" / "}<span aria-current="page">Wankel Energy Systems</span></nav>
        </div>
        <header style={{ maxWidth: "1200px", margin: "0 auto", padding: "48px 24px 40px" }}>
          <p style={{ margin: "0 0 16px", fontFamily: "var(--sans)", fontSize: "14px", color: "#035063" }}>Case study</p>
          <h1 style={{ fontStretch: "118%", fontFamily: "var(--sans)", margin: "0", maxWidth: "960px", fontSize: "clamp(36px, 4.6vw, 58px)", lineHeight: "1.06", letterSpacing: "-0.02em", fontWeight: "700" }}>Green Genie: an energy savings calculator that lets factories see what their wasted steam is worth</h1>
          <p style={{ margin: "20px 0 0", fontSize: "15px", color: "#4C5A5C" }}>
            {"By "}
            <Link href="/about">Kanav Bansal</Link>
            {", "}
            Founder & Lead Project Manager
            {" at Canasa, published "}
            <time dateTime="2026-12-23">23 December 2026</time>
          </p>
        </header>
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 24px" }}>
          <dl className="stats" style={{ margin: "0", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", borderTop: "1.5px solid #102A30", borderBottom: "1px solid #BCC7C4" }}>
            <div style={{ padding: "24px 24px 24px 0" }}>
              <dt style={{ fontSize: "14px", color: "#4C5A5C" }}>Calculations run</dt>
              <dd style={{ margin: "6px 0 0", fontSize: "40px", fontWeight: "600", letterSpacing: "-0.02em", color: "#035063" }}>300+</dd>
            </div>
            <div style={{ padding: "24px 24px 24px 0" }}>
              <dt style={{ fontSize: "14px", color: "#4C5A5C" }}>Enquiries from the calculator</dt>
              <dd style={{ margin: "6px 0 0", fontSize: "40px", fontWeight: "600", letterSpacing: "-0.02em" }}>85+</dd>
            </div>
            <div style={{ padding: "24px 24px 24px 0" }}>
              <dt style={{ fontSize: "14px", color: "#4C5A5C" }}>Inputs it takes</dt>
              <dd style={{ margin: "6px 0 0", fontSize: "40px", fontWeight: "600", letterSpacing: "-0.02em" }}>10</dd>
            </div>
            <div style={{ padding: "24px 24px 24px 0" }}>
              <dt style={{ fontSize: "14px", color: "#4C5A5C" }}>Results shown</dt>
              <dd style={{ margin: "6px 0 0", fontSize: "40px", fontWeight: "600", letterSpacing: "-0.02em" }}>4</dd>
            </div>
          </dl>
        </div>
        <figure style={{ maxWidth: "1200px", margin: "48px auto 0", padding: "0 24px" }}>
          <div style={{ aspectRatio: "16 / 8", background: "#E2E7E3", border: "1px solid #BCC7C4", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <img src="/images/wankel-home.webp" alt="Wankel Energy Systems home page: Turn your steam and waste heat into savings, with the Green Genie button in the header" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top", display: "block" }} />
          </div>
          <figcaption style={{ marginTop: "10px", fontSize: "14px", color: "#4C5A5C" }}>Green Genie opens from a button in the site header, so every visitor is one click from an estimate.</figcaption>
        </figure>
        <div className="sec-t sec-b" style={{ maxWidth: "1200px", margin: "0 auto", padding: "64px 24px 88px", display: "flex", flexWrap: "wrap", gap: "56px" }}>
          <aside aria-label="Project facts" style={{ flex: "1 1 260px", alignSelf: "flex-start" }}>
            <dl style={{ margin: "0", display: "grid", gap: "18px", fontSize: "15px" }}>
              <div>
                <dt style={{ fontFamily: "var(--sans)", fontSize: "14px", color: "#4C5A5C" }}>Client</dt>
                <dd style={{ margin: "4px 0 0" }}>Wankel Energy Systems</dd>
              </div>
              <div>
                <dt style={{ fontFamily: "var(--sans)", fontSize: "14px", color: "#4C5A5C" }}>Industry</dt>
                <dd style={{ margin: "4px 0 0" }}>Industrial energy recovery</dd>
              </div>
              <div>
                <dt style={{ fontFamily: "var(--sans)", fontSize: "14px", color: "#4C5A5C" }}>Services</dt>
                <dd style={{ margin: "4px 0 0" }}>Calculator design and development, website integration</dd>
              </div>
              <div>
                <dt style={{ fontFamily: "var(--sans)", fontSize: "14px", color: "#4C5A5C" }}>Built with</dt>
                <dd style={{ margin: "4px 0 0" }}>Next.js (JavaScript)</dd>
              </div>
              <div>
                <dt style={{ fontFamily: "var(--sans)", fontSize: "14px", color: "#4C5A5C" }}>Live site</dt>
                <dd style={{ margin: "4px 0 0" }}><a href="https://wankel.in/">wankel.in</a></dd>
              </div>
            </dl>
          </aside>
          <div style={{ flex: "3 1 600px", minWidth: "0", maxWidth: "720px" }}>
            <h2 style={{ fontStretch: "118%", fontFamily: "var(--sans)", margin: "0 0 12px", fontSize: "28px", letterSpacing: "-0.02em", fontWeight: "700" }}>The problem</h2>
            <p style={{ margin: "0 0 40px", color: "#2F3E40" }}>{"Wankel Energy Systems builds technology that turns factory steam and waste heat into power. Their buyers, plant and energy managers, needed to see the savings for their own site before booking a technical visit. A generic \"contact us for a quote\" didn't give them that."}</p>
            <h2 style={{ fontStretch: "118%", fontFamily: "var(--sans)", margin: "0 0 12px", fontSize: "28px", letterSpacing: "-0.02em", fontWeight: "700" }}>What we built</h2>
            <p style={{ margin: "0 0 16px", color: "#2F3E40" }}>We built Green Genie in Next.js as a tool a plant manager can use on their own, without a sales call. Each input has both a slider and a typed field, so people can estimate roughly or enter exact figures from their plant, and the results are written for the person who has to take them to their finance team.</p>
            <ul style={{ margin: "0 0 24px", paddingLeft: "20px", color: "#2F3E40" }}>
              <li>10 plant inputs, each with a slider and a typed field: inlet and outlet steam pressure, flow rate, fuel type, fuel calorific value, fuel cost, grid power cost, steam dryness, and operating hours and days</li>
              <li>Four results that update on Calculate: energy recovered (kWh), money saved, CO₂ avoided (tonnes) and equivalent trees planted</li>
              <li>An Instant / Annual switch, so a plant manager can show either figure to their finance team</li>
              <li>A "Help me choose" link for users unsure of a value, and a contact link for a site-specific estimate</li>
            </ul>
            <figure style={{ margin: "0 0 40px" }}>
              <img src="/images/green-genie-calculator.webp" alt="Green Genie calculator: steam, fuel and cost inputs on the left, estimated energy output, savings, CO2 and trees on the right" style={{ width: "100%", height: "auto", display: "block", border: "1px solid #BCC7C4" }} />
              <figcaption style={{ marginTop: "10px", fontSize: "14px", color: "#4C5A5C" }}>The Green Genie calculator, before any values are entered.</figcaption>
            </figure>
            <h2 style={{ fontStretch: "118%", fontFamily: "var(--sans)", margin: "0 0 12px", fontSize: "28px", letterSpacing: "-0.02em", fontWeight: "700" }}>The result</h2>
            <p style={{ margin: "0", color: "#2F3E40" }}>Since launch, Green Genie has run more than 300 calculations and brought Wankel more than 85 enquiries from plants that had already seen their own estimated savings before getting in touch.</p>
            <figure style={{ margin: "40px 0 0", padding: "32px 0", borderTop: "1.5px solid #102A30", borderBottom: "1px solid #BCC7C4" }}>
              <blockquote className="quote" style={{ margin: "0", fontSize: "24px", lineHeight: "1.4", fontWeight: "500" }}>{"\u201CWe truly appreciate their commitment, creativity, and seamless collaboration, and would happily recommend them to anyone looking for a reliable website development partner.\u201D"}</blockquote>
              <figcaption style={{ marginTop: "20px", display: "flex", alignItems: "center", gap: "16px", fontSize: "15px", color: "#2F3E40" }}><img src="/team/sumant-wankel.webp" alt="" width={64} height={64} loading="lazy" style={{ width: "64px", height: "64px", objectFit: "cover", display: "block", flex: "0 0 64px" }} /><span><strong style={{ color: "#102A30" }}>Sumant</strong>, Business Development Manager, Wankel Energy Systems</span></figcaption>
            </figure>
          </div>
        </div>
      </article>
      <section aria-labelledby="more-h" style={{ background: "#ECEFEA", borderTop: "1px solid #BCC7C4" }}>
        <div className="sec-t sec-b" style={{ maxWidth: "1200px", margin: "0 auto", padding: "72px 24px" }}>
          <h2 id="more-h" style={{ fontStretch: "118%", fontFamily: "var(--sans)", margin: "0 0 32px", fontSize: "28px", letterSpacing: "-0.02em", fontWeight: "700" }}>More work</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "32px" }}><Link href="/work/via-indigos" style={{ textDecoration: "none", display: "flex", flexDirection: "column", gap: "8px", borderTop: "2px solid #102A30", paddingTop: "16px" }}><span style={{ fontFamily: "var(--sans)", fontSize: "14px", color: "#4C5A5C" }}>Manufacturing, website and RFQ system</span><span style={{ fontSize: "20px", fontWeight: "600", fontStretch: "112%" }}>VIA INDIGOS: a quote desk for US buyers</span></Link><Link href="/#work-h" style={{ textDecoration: "none", display: "flex", flexDirection: "column", gap: "8px", borderTop: "2px solid #102A30", paddingTop: "16px" }}><span style={{ fontFamily: "var(--sans)", fontSize: "14px", color: "#4C5A5C" }}>Nine live sites</span><span style={{ fontSize: "20px", fontWeight: "600", fontStretch: "112%" }}>See everything we have built</span></Link></div>
        </div>
      </section>
      <section aria-label="Get a quote" style={{ background: "#023B49", color: "#F2F5F4" }}>
        <div className="sec-t sec-b" style={{ maxWidth: "1200px", margin: "0 auto", padding: "64px 24px", display: "flex", flexWrap: "wrap", gap: "24px", alignItems: "center", justifyContent: "space-between" }}>
          <p style={{ margin: "0", fontSize: "30px", fontWeight: "600", letterSpacing: "-0.02em", maxWidth: "680px" }}>Want a site that brings in work like this? Get a written proposal in 2 working days.</p>
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" style={{ background: "#FFFFFF", color: "#023B49", textDecoration: "none", fontWeight: "500", padding: "16px 26px", minHeight: "44px", boxSizing: "border-box", display: "inline-flex", alignItems: "center", gap: "10px" }}><WaIcon />Chat with us on WhatsApp</a>
        </div>
      </section>
    </main>
  );
}
