import { WHATSAPP_URL } from '@/lib/site';
import WaIcon from '@/components/WaIcon';
import Link from 'next/link';

/* eslint-disable @next/next/no-img-element */
export default function Manufacturing() {
  return (
    <main>
      <nav aria-label="Breadcrumb" style={{ maxWidth: "1200px", margin: "0 auto", padding: "24px 24px 0", fontFamily: "var(--sans)", fontSize: "14px", color: "#4C5A5C" }}>
        <ol style={{ margin: "0", padding: "0", listStyle: "none", display: "flex", flexWrap: "wrap", gap: "8px" }}>
          <li><Link href="/" style={{ color: "#4C5A5C" }}>Home</Link>{" /"}</li>
          <li><a href="#" style={{ color: "#4C5A5C" }}>Industries</a>{" /"}</li>
          <li aria-current="page">Manufacturing</li>
        </ol>
      </nav>
      <section aria-labelledby="h1" className="sec-b" style={{ maxWidth: "1200px", margin: "0 auto", padding: "48px 24px 56px", display: "flex", flexWrap: "wrap", gap: "48px", alignItems: "flex-start" }}>
        <div style={{ flex: "3 1 600px", minWidth: "0" }}>
          <h1 id="h1" style={{ fontStretch: "118%", fontFamily: "var(--sans)", margin: "0", fontSize: "clamp(36px, 4.6vw, 58px)", lineHeight: "1.06", letterSpacing: "-0.02em", fontWeight: "700" }}>Websites for manufacturers that turn engineering drawings into quote requests.</h1>
          <p style={{ margin: "24px 0 0", fontSize: "20px", color: "#2F3E40", maxWidth: "660px" }}>Procurement teams judge a supplier by its website before they ever call. We build manufacturing sites that answer their questions fast: what you make, to what tolerance, how quality is checked, and how to send an RFQ.</p>
          <div className="cta-row" style={{ display: "flex", flexWrap: "wrap", gap: "12px", marginTop: "32px" }}><a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" style={{ background: "#035063", color: "#FFFFFF", textDecoration: "none", fontWeight: "500", padding: "16px 26px", minHeight: "44px", boxSizing: "border-box", display: "inline-flex", alignItems: "center", gap: "10px" }}><WaIcon />Chat with us on WhatsApp</a><Link href="/work/via-indigos" style={{ border: "1.5px solid #102A30", textDecoration: "none", fontWeight: "500", padding: "16px 26px", minHeight: "44px", boxSizing: "border-box", display: "inline-flex", alignItems: "center" }}>Read the VIA INDIGOS case study</Link></div>
        </div>
        <aside aria-label="Proof" style={{ flex: "2 1 340px", background: "#023B49", color: "#F2F5F4", padding: "28px" }}>
          <p style={{ margin: "0 0 8px", fontFamily: "var(--sans)", fontSize: "14px", color: "#9ED6DD" }}>Recent project</p>
          <p style={{ margin: "0 0 16px", fontSize: "20px", fontWeight: "600" }}>VIA INDIGOS, a contract manufacturer serving US buyers</p>
          <div style={{ aspectRatio: "16 / 10", background: "#034A5B", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "16px" }}>
            <img src="/images/via-indigos.webp" alt="VIA INDIGOS home page: contract manufacturing for US buyers, with Send your RFQ and Book a call buttons" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top", display: "block" }} />
          </div>
          <dl style={{ margin: "0", display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "16px" }}>
            <div>
              <dt style={{ fontSize: "13px", color: "#A9C3C7" }}>RFQs received</dt>
              <dd style={{ margin: "4px 0 0", fontSize: "26px", fontWeight: "700" }}>400+</dd>
            </div>
            <div>
              <dt style={{ fontSize: "13px", color: "#A9C3C7" }}>Process pages</dt>
              <dd style={{ margin: "4px 0 0", fontSize: "26px", fontWeight: "700" }}>38+</dd>
            </div>
          </dl>
        </aside>
      </section>
      <section aria-labelledby="sum-h" className="sec-b" style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 24px 72px" }}>
        <div style={{ borderTop: "1px solid #BCC7C4", paddingTop: "28px" }}>
          <h2 id="sum-h" className="sr-only">About this service</h2>
          <p style={{ margin: "0", maxWidth: "68ch", fontSize: "16px", color: "#4C5A5C" }}>Canasa Technologies designs and builds websites for manufacturers, contract manufacturers and industrial suppliers selling to buyers in the United States and the United Kingdom. Typical builds include capability pages for each process, RFQ forms with CAD and drawing upload, quality and certification pages, and integration with HubSpot or Salesforce. A manufacturing website takes 4 to 6 weeks.</p>
        </div>
      </section>
      <section aria-labelledby="need-h" style={{ background: "#ECEFEA", borderTop: "1px solid #BCC7C4", borderBottom: "1px solid #BCC7C4" }}>
        <div className="sec-t sec-b" style={{ maxWidth: "1200px", margin: "0 auto", padding: "88px 24px" }}>
          <h2 id="need-h" style={{ fontStretch: "118%", fontFamily: "var(--sans)", margin: "0 0 12px", fontSize: "36px", letterSpacing: "-0.02em", fontWeight: "700" }}>What buyers look for, and what we build for it</h2>
          <p style={{ margin: "0 0 40px", color: "#2F3E40", maxWidth: "640px" }}>An engineer or sourcing manager is usually comparing three to five suppliers. Each part of the site answers one of their questions.</p>
          <div style={{ overflowX: "auto" }}>
            <table className="rtable" style={{ width: "100%", minWidth: "720px", borderCollapse: "collapse", fontSize: "16px" }}>
              <thead>
                <tr style={{ borderBottom: "1.5px solid #102A30", textAlign: "left" }}>
                  <th scope="col" style={{ padding: "14px 16px 14px 0", fontWeight: "600", color: "#4C5A5C" }}>The buyer asks</th>
                  <th scope="col" style={{ padding: "14px 16px", fontWeight: "600", color: "#4C5A5C" }}>What we build</th>
                </tr>
              </thead>
              <tbody>
                <tr style={{ borderBottom: "1px solid #BCC7C4" }}>
                  <th data-label="The buyer asks" scope="row" style={{ padding: "18px 16px 18px 0", textAlign: "left", fontWeight: "600" }}>Can you make my part?</th>
                  <td data-label="What we build" style={{ padding: "18px 16px", color: "#2F3E40" }}>One page per process (CNC machining, casting, molding, sheet metal) with materials, tolerances, part sizes and photos of real parts</td>
                </tr>
                <tr style={{ borderBottom: "1px solid #BCC7C4" }}>
                  <th data-label="The buyer asks" scope="row" style={{ padding: "18px 16px 18px 0", textAlign: "left", fontWeight: "600" }}>How do I get a price?</th>
                  <td data-label="What we build" style={{ padding: "18px 16px", color: "#2F3E40" }}>An RFQ form that accepts STEP, DWG and PDF drawings, quantities and target dates, and routes to your CRM</td>
                </tr>
                <tr style={{ borderBottom: "1px solid #BCC7C4" }}>
                  <th data-label="The buyer asks" scope="row" style={{ padding: "18px 16px 18px 0", textAlign: "left", fontWeight: "600" }}>Can I trust your quality?</th>
                  <td data-label="What we build" style={{ padding: "18px 16px", color: "#2F3E40" }}>Certification, inspection and audit pages written in the buyer's terms (PPAP, ISO 9001, first article inspection)</td>
                </tr>
                <tr style={{ borderBottom: "1px solid #BCC7C4" }}>
                  <th data-label="The buyer asks" scope="row" style={{ padding: "18px 16px 18px 0", textAlign: "left", fontWeight: "600" }}>Have you done this before?</th>
                  <td data-label="What we build" style={{ padding: "18px 16px", color: "#2F3E40" }}>Case studies by part type and industry, with photos and outcomes</td>
                </tr>
                <tr style={{ borderBottom: "1px solid #BCC7C4" }}>
                  <th data-label="The buyer asks" scope="row" style={{ padding: "18px 16px 18px 0", textAlign: "left", fontWeight: "600" }}>Will I find you on Google?</th>
                  <td data-label="What we build" style={{ padding: "18px 16px", color: "#2F3E40" }}>Pages targeting the process and material searches your buyers type, with schema markup and fast load times</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
      <section aria-labelledby="faq-h" className="sec-t sec-b" style={{ maxWidth: "1200px", margin: "0 auto", padding: "88px 24px", display: "flex", flexWrap: "wrap", gap: "48px" }}>
        <h2 id="faq-h" style={{ fontStretch: "118%", fontFamily: "var(--sans)", margin: "0", flex: "1 1 280px", fontSize: "32px", letterSpacing: "-0.02em", fontWeight: "700" }}>Manufacturing website FAQs</h2>
        <div style={{ flex: "2 1 600px", borderTop: "1.5px solid #102A30" }}>
          <details open style={{ borderBottom: "1px solid #BCC7C4", padding: "20px 0" }}>
            <summary style={{ fontSize: "18px", fontWeight: "600", minHeight: "44px", display: "flex", alignItems: "center" }}>Can the RFQ form handle large CAD files?</summary>
            <p style={{ margin: "10px 0 0", color: "#2F3E40" }}>Yes. Uploads go to secure cloud storage rather than email, so files of several hundred megabytes work, and your team gets a link in the CRM.</p>
          </details>
          <details style={{ borderBottom: "1px solid #BCC7C4", padding: "20px 0" }}>
            <summary style={{ fontSize: "18px", fontWeight: "600", minHeight: "44px", display: "flex", alignItems: "center" }}>We don't have good photos. Is that a problem?</summary>
            <p style={{ margin: "10px 0 0", color: "#2F3E40" }}>It's common. We give you a shot list for a phone or a local photographer, and use clean diagrams and part renders where photos aren't possible.</p>
          </details>
          <details style={{ borderBottom: "1px solid #BCC7C4", padding: "20px 0" }}>
            <summary style={{ fontSize: "18px", fontWeight: "600", minHeight: "44px", display: "flex", alignItems: "center" }}>Can you write technical content?</summary>
            <p style={{ margin: "10px 0 0", color: "#2F3E40" }}>We interview your engineers and write the process and capability pages from that, then they check every spec before it goes live.</p>
          </details>
          <details style={{ borderBottom: "1px solid #BCC7C4", padding: "20px 0" }}>
            <summary style={{ fontSize: "18px", fontWeight: "600", minHeight: "44px", display: "flex", alignItems: "center" }}>How long does a manufacturing website take?</summary>
            <p style={{ margin: "10px 0 0", color: "#2F3E40" }}>4 to 6 weeks for most sites, depending on how many process pages you need and how quickly specs are confirmed.</p>
          </details>
        </div>
      </section>
      <section aria-labelledby="rel-h" className="sec-b" style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 24px 88px" }}>
        <h2 id="rel-h" style={{ fontStretch: "118%", fontFamily: "var(--sans)", margin: "0 0 24px", fontSize: "24px", letterSpacing: "-0.02em", fontWeight: "700" }}>Related</h2>
        <ul style={{ margin: "0", padding: "0", listStyle: "none", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "24px" }}>
          <li style={{ borderTop: "1.5px solid #102A30", paddingTop: "14px" }}><Link href="/services/website-development" style={{ fontWeight: "600" }}>Website development services</Link></li>
          <li style={{ borderTop: "1.5px solid #102A30", paddingTop: "14px" }}><a href="#" style={{ fontWeight: "600" }}>HubSpot and Salesforce integrations</a></li>
          <li style={{ borderTop: "1.5px solid #102A30", paddingTop: "14px" }}><a href="#" style={{ fontWeight: "600" }}>Guide: what to put on a manufacturing website</a></li>
        </ul>
      </section>
      <section aria-label="Get in touch" style={{ background: "#023B49", color: "#F2F5F4" }}>
        <div className="sec-t sec-b" style={{ maxWidth: "1200px", margin: "0 auto", padding: "64px 24px", display: "flex", flexWrap: "wrap", gap: "24px", alignItems: "center", justifyContent: "space-between" }}>
          <p style={{ margin: "0", fontFamily: "var(--sans)", fontSize: "30px", fontWeight: "700", letterSpacing: "-0.02em", maxWidth: "680px" }}>Tell us what you make. We'll show you what your buyers need to see.</p>
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" style={{ background: "#FFFFFF", color: "#023B49", textDecoration: "none", fontWeight: "500", padding: "16px 26px", minHeight: "44px", boxSizing: "border-box", display: "inline-flex", alignItems: "center", gap: "10px" }}><WaIcon />Chat with us on WhatsApp</a>
        </div>
      </section>
    </main>
  );
}
