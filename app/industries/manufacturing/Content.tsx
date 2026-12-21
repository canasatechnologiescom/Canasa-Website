import Link from 'next/link';

/* eslint-disable @next/next/no-img-element */
export default function Manufacturing() {
  return (
    <main>
      <nav aria-label="Breadcrumb" style={{ maxWidth: "1200px", margin: "0 auto", padding: "24px 24px 0", fontFamily: "'IBM Plex Mono', monospace", fontSize: "13px", color: "#5F646B" }}>
        <ol style={{ margin: "0", padding: "0", listStyle: "none", display: "flex", flexWrap: "wrap", gap: "8px" }}>
          <li><Link href="/" style={{ color: "#5F646B" }}>Home</Link>{" /"}</li>
          <li><a href="#" style={{ color: "#5F646B" }}>Industries</a>{" /"}</li>
          <li aria-current="page">Manufacturing</li>
        </ol>
      </nav>
      <section aria-labelledby="h1" style={{ maxWidth: "1200px", margin: "0 auto", padding: "48px 24px 56px", display: "flex", flexWrap: "wrap", gap: "48px", alignItems: "flex-start" }}>
        <div style={{ flex: "3 1 600px", minWidth: "0" }}>
          <p style={{ margin: "0 0 16px", fontFamily: "'IBM Plex Mono', monospace", fontSize: "13px", textTransform: "uppercase", letterSpacing: "0.08em", color: "#0F766E" }}>Manufacturing website design</p>
          <h1 id="h1" style={{ fontFamily: "'Archivo', 'Helvetica Neue', Arial, sans-serif", margin: "0", fontSize: "clamp(36px, 4.6vw, 58px)", lineHeight: "1.06", letterSpacing: "-0.02em", fontWeight: "700" }}>Websites for manufacturers that turn engineering drawings into quote requests.</h1>
          <p style={{ margin: "24px 0 0", fontSize: "20px", color: "#3B3F45", maxWidth: "660px" }}>Procurement teams judge a supplier by its website before they ever call. We build manufacturing sites that answer their questions fast: what you make, to what tolerance, how quality is checked, and how to send an RFQ.</p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", marginTop: "32px" }}><Link href="/contact" style={{ background: "#0F766E", color: "#FFFFFF", textDecoration: "none", fontWeight: "500", padding: "16px 26px", minHeight: "44px", boxSizing: "border-box", display: "inline-flex", alignItems: "center" }}>Book a 30-minute call</Link><Link href="/work/via-indigos" style={{ border: "1.5px solid #1F2328", textDecoration: "none", fontWeight: "500", padding: "16px 26px", minHeight: "44px", boxSizing: "border-box", display: "inline-flex", alignItems: "center" }}>Read the VIA INDIGOS case study</Link></div>
        </div>
        <aside aria-label="Proof" style={{ flex: "2 1 340px", background: "#1F2328", color: "#F3F6F6", padding: "28px" }}>
          <p style={{ margin: "0 0 8px", fontFamily: "'IBM Plex Mono', monospace", fontSize: "12px", textTransform: "uppercase", letterSpacing: "0.08em", color: "#5EEAD4" }}>Recent project</p>
          <p style={{ margin: "0 0 16px", fontSize: "20px", fontWeight: "600" }}>VIA INDIGOS, a contract manufacturer serving US buyers</p>
          <div style={{ aspectRatio: "16 / 10", background: "#2A2F35", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "16px" }}>
            <img src="/images/via-indigos.jpg" alt="VIA INDIGOS home page: contract manufacturing for US buyers, with Send your RFQ and Book a call buttons" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top", display: "block" }} />
          </div>
          <dl style={{ margin: "0", display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "16px" }}>
            <div>
              <dt style={{ fontSize: "13px", color: "#A6A9AE" }}>RFQs received</dt>
              <dd style={{ margin: "4px 0 0", fontSize: "26px", fontWeight: "700" }}><span className="ph">[N]</span></dd>
            </div>
            <div>
              <dt style={{ fontSize: "13px", color: "#A6A9AE" }}>Process pages</dt>
              <dd style={{ margin: "4px 0 0", fontSize: "26px", fontWeight: "700" }}><span className="ph">[N]</span></dd>
            </div>
          </dl>
        </aside>
      </section>
      <section aria-labelledby="sum-h" style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 24px 72px" }}>
        <div style={{ borderTop: "1.5px solid #1F2328", paddingTop: "24px", display: "flex", flexWrap: "wrap", gap: "24px" }}>
          <h2 id="sum-h" style={{ margin: "0", flex: "0 0 160px", fontFamily: "'IBM Plex Mono', monospace", fontSize: "13px", fontWeight: "500", textTransform: "uppercase", letterSpacing: "0.08em" }}>In short</h2>
          <p style={{ margin: "0", flex: "1 1 600px", color: "#3B3F45" }}>Canasa Technologies designs and builds websites for manufacturers, contract manufacturers and industrial suppliers selling to buyers in the United States and the United Kingdom. Typical builds include capability pages for each process, RFQ forms with CAD and drawing upload, quality and certification pages, and integration with HubSpot or Salesforce. A manufacturing website takes 4 to 6 weeks.</p>
        </div>
      </section>
      <section aria-labelledby="need-h" style={{ background: "#F3F8F7", borderTop: "1px solid #D5DEDC", borderBottom: "1px solid #D5DEDC" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "88px 24px" }}>
          <h2 id="need-h" style={{ fontFamily: "'Archivo', 'Helvetica Neue', Arial, sans-serif", margin: "0 0 12px", fontSize: "36px", letterSpacing: "-0.02em", fontWeight: "700" }}>What buyers look for, and what we build for it</h2>
          <p style={{ margin: "0 0 40px", color: "#3B3F45", maxWidth: "640px" }}>An engineer or sourcing manager is usually comparing three to five suppliers. Each part of the site answers one of their questions.</p>
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", minWidth: "720px", borderCollapse: "collapse", fontSize: "16px" }}>
              <thead>
                <tr style={{ borderBottom: "1.5px solid #1F2328", textAlign: "left" }}>
                  <th scope="col" style={{ padding: "14px 16px 14px 0", fontWeight: "600", color: "#5F646B" }}>The buyer asks</th>
                  <th scope="col" style={{ padding: "14px 16px", fontWeight: "600", color: "#5F646B" }}>What we build</th>
                </tr>
              </thead>
              <tbody>
                <tr style={{ borderBottom: "1px solid #D5DEDC" }}>
                  <th scope="row" style={{ padding: "18px 16px 18px 0", textAlign: "left", fontWeight: "600" }}>Can you make my part?</th>
                  <td style={{ padding: "18px 16px", color: "#3B3F45" }}>One page per process (CNC machining, casting, molding, sheet metal) with materials, tolerances, part sizes and photos of real parts</td>
                </tr>
                <tr style={{ borderBottom: "1px solid #D5DEDC" }}>
                  <th scope="row" style={{ padding: "18px 16px 18px 0", textAlign: "left", fontWeight: "600" }}>How do I get a price?</th>
                  <td style={{ padding: "18px 16px", color: "#3B3F45" }}>An RFQ form that accepts STEP, DWG and PDF drawings, quantities and target dates, and routes to your CRM</td>
                </tr>
                <tr style={{ borderBottom: "1px solid #D5DEDC" }}>
                  <th scope="row" style={{ padding: "18px 16px 18px 0", textAlign: "left", fontWeight: "600" }}>Can I trust your quality?</th>
                  <td style={{ padding: "18px 16px", color: "#3B3F45" }}>Certification, inspection and audit pages written in the buyer's terms (PPAP, ISO 9001, first article inspection)</td>
                </tr>
                <tr style={{ borderBottom: "1px solid #D5DEDC" }}>
                  <th scope="row" style={{ padding: "18px 16px 18px 0", textAlign: "left", fontWeight: "600" }}>Have you done this before?</th>
                  <td style={{ padding: "18px 16px", color: "#3B3F45" }}>Case studies by part type and industry, with photos and outcomes</td>
                </tr>
                <tr style={{ borderBottom: "1px solid #D5DEDC" }}>
                  <th scope="row" style={{ padding: "18px 16px 18px 0", textAlign: "left", fontWeight: "600" }}>Will I find you on Google?</th>
                  <td style={{ padding: "18px 16px", color: "#3B3F45" }}>Pages targeting the process and material searches your buyers type, with schema markup and fast load times</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
      <section aria-labelledby="faq-h" style={{ maxWidth: "1200px", margin: "0 auto", padding: "88px 24px", display: "flex", flexWrap: "wrap", gap: "48px" }}>
        <h2 id="faq-h" style={{ fontFamily: "'Archivo', 'Helvetica Neue', Arial, sans-serif", margin: "0", flex: "1 1 280px", fontSize: "32px", letterSpacing: "-0.02em", fontWeight: "700" }}>Manufacturing website FAQs</h2>
        <div style={{ flex: "2 1 600px", borderTop: "1.5px solid #1F2328" }}>
          <details open style={{ borderBottom: "1px solid #D5DEDC", padding: "20px 0" }}>
            <summary style={{ fontSize: "18px", fontWeight: "600", minHeight: "44px", display: "flex", alignItems: "center" }}>Can the RFQ form handle large CAD files?</summary>
            <p style={{ margin: "10px 0 0", color: "#3B3F45" }}>Yes. Uploads go to secure cloud storage rather than email, so files of several hundred megabytes work, and your team gets a link in the CRM.</p>
          </details>
          <details style={{ borderBottom: "1px solid #D5DEDC", padding: "20px 0" }}>
            <summary style={{ fontSize: "18px", fontWeight: "600", minHeight: "44px", display: "flex", alignItems: "center" }}>We don't have good photos. Is that a problem?</summary>
            <p style={{ margin: "10px 0 0", color: "#3B3F45" }}>It's common. We give you a shot list for a phone or a local photographer, and use clean diagrams and part renders where photos aren't possible.</p>
          </details>
          <details style={{ borderBottom: "1px solid #D5DEDC", padding: "20px 0" }}>
            <summary style={{ fontSize: "18px", fontWeight: "600", minHeight: "44px", display: "flex", alignItems: "center" }}>Can you write technical content?</summary>
            <p style={{ margin: "10px 0 0", color: "#3B3F45" }}>We interview your engineers and write the process and capability pages from that, then they check every spec before it goes live.</p>
          </details>
          <details style={{ borderBottom: "1px solid #D5DEDC", padding: "20px 0" }}>
            <summary style={{ fontSize: "18px", fontWeight: "600", minHeight: "44px", display: "flex", alignItems: "center" }}>How long does a manufacturing website take?</summary>
            <p style={{ margin: "10px 0 0", color: "#3B3F45" }}>4 to 6 weeks for most sites, depending on how many process pages you need and how quickly specs are confirmed.</p>
          </details>
        </div>
      </section>
      <section aria-labelledby="rel-h" style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 24px 88px" }}>
        <h2 id="rel-h" style={{ fontFamily: "'Archivo', 'Helvetica Neue', Arial, sans-serif", margin: "0 0 24px", fontSize: "24px", letterSpacing: "-0.02em", fontWeight: "700" }}>Related</h2>
        <ul style={{ margin: "0", padding: "0", listStyle: "none", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "24px" }}>
          <li style={{ borderTop: "1.5px solid #1F2328", paddingTop: "14px" }}><Link href="/services/website-development" style={{ fontWeight: "600" }}>Website development services</Link></li>
          <li style={{ borderTop: "1.5px solid #1F2328", paddingTop: "14px" }}><a href="#" style={{ fontWeight: "600" }}>HubSpot and Salesforce integrations</a></li>
          <li style={{ borderTop: "1.5px solid #1F2328", paddingTop: "14px" }}><a href="#" style={{ fontWeight: "600" }}>Guide: what to put on a manufacturing website</a></li>
        </ul>
      </section>
      <section aria-label="Book a call" style={{ background: "#1F2328", color: "#F3F6F6" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "64px 24px", display: "flex", flexWrap: "wrap", gap: "24px", alignItems: "center", justifyContent: "space-between" }}>
          <p style={{ margin: "0", fontFamily: "'Archivo', 'Helvetica Neue', Arial, sans-serif", fontSize: "30px", fontWeight: "700", letterSpacing: "-0.02em", maxWidth: "680px" }}>Tell us what you make. We'll show you what your buyers need to see.</p>
          <Link href="/contact" style={{ background: "#0F766E", color: "#FFFFFF", textDecoration: "none", fontWeight: "500", padding: "16px 26px", minHeight: "44px", boxSizing: "border-box", display: "inline-flex", alignItems: "center" }}>Book a call</Link>
        </div>
      </section>
    </main>
  );
}
