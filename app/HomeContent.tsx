import Link from 'next/link';
import EnquiryForm from '@/components/QuoteForm';

/* eslint-disable @next/next/no-img-element */
export default function HomeContent() {
  return (
    <main>
      <section aria-labelledby="hero-h" style={{ maxWidth: "1200px", margin: "0 auto", padding: "80px 24px 64px", display: "flex", flexWrap: "wrap", gap: "56px", alignItems: "flex-start" }}>
        <div style={{ flex: "1 1 560px", minWidth: "0" }}>
          <p style={{ margin: "0 0 20px", fontFamily: "'IBM Plex Mono', monospace", fontSize: "13px", textTransform: "uppercase", letterSpacing: "0.08em", color: "#0F766E" }}>Web development for US and UK businesses</p>
          <h1 id="hero-h" style={{ fontFamily: "'Archivo', 'Helvetica Neue', Arial, sans-serif", margin: "0", fontSize: "clamp(40px, 5.4vw, 68px)", lineHeight: "1.04", letterSpacing: "-0.02em", fontWeight: "700" }}>We build your website, then stay on to keep it running.</h1>
          <p style={{ margin: "28px 0 0", fontSize: "20px", color: "#3B3F45", maxWidth: "600px" }}>A senior web team that works on your hours. Most sites go live in 2 to 6 weeks, scoped and agreed in writing before we write a line of code. After launch, the same people handle updates, backups and fixes.</p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", marginTop: "36px" }}><Link href="/contact" style={{ background: "#0F766E", color: "#FFFFFF", textDecoration: "none", fontWeight: "500", padding: "16px 26px", minHeight: "44px", boxSizing: "border-box", display: "inline-flex", alignItems: "center" }}>Book a 30-minute call</Link><Link href="/work/via-indigos" style={{ border: "1.5px solid #1F2328", textDecoration: "none", fontWeight: "500", padding: "16px 26px", minHeight: "44px", boxSizing: "border-box", display: "inline-flex", alignItems: "center" }}>See our work</Link></div>
          <p style={{ margin: "24px 0 0", fontSize: "15px", color: "#5F646B" }}><span className="ph">[4.9]</span>{" on Clutch from "}<span className="ph">[N]</span>{" reviews · "}<span className="ph">[N]</span>{" projects delivered since 2023"}</p>
        </div>
        <aside aria-label="Latest project" style={{ flex: "1 1 400px", minWidth: "0", background: "#F3F8F7", border: "1px solid #D5DEDC" }}>
          <div style={{ aspectRatio: "4 / 3", background: "#E3EEEC", display: "flex", alignItems: "center", justifyContent: "center", borderBottom: "1px solid #D5DEDC" }}>
            <img src="/images/via-indigos.jpg" alt="VIA INDIGOS home page: contract manufacturing for US buyers, with Send your RFQ and Book a call buttons" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top", display: "block" }} />
          </div>
          <div style={{ padding: "24px" }}>
            <p style={{ margin: "0", fontFamily: "'IBM Plex Mono', monospace", fontSize: "12px", textTransform: "uppercase", letterSpacing: "0.08em", color: "#5F646B" }}>Latest launch</p>
            <p style={{ margin: "6px 0 16px", fontSize: "20px", fontWeight: "600" }}>VIA INDIGOS, contract manufacturing for US buyers</p>
            <dl style={{ margin: "0", display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "16px", borderTop: "1px solid #D5DEDC", paddingTop: "16px" }}>
              <div>
                <dt style={{ fontSize: "13px", color: "#5F646B" }}>Rebuilt in</dt>
                <dd style={{ margin: "4px 0 0", fontWeight: "600" }}>5–6 weeks</dd>
              </div>
              <div>
                <dt style={{ fontSize: "13px", color: "#5F646B" }}>Enquiries</dt>
                <dd style={{ margin: "4px 0 0", fontWeight: "600" }}><span className="ph">[+X%]</span></dd>
              </div>
              <div>
                <dt style={{ fontSize: "13px", color: "#5F646B" }}>Load time</dt>
                <dd style={{ margin: "4px 0 0", fontWeight: "600" }}><span className="ph">[1.2s]</span></dd>
              </div>
            </dl>
            <span style={{ display: "flex", flexWrap: "wrap", gap: "20px", marginTop: "20px" }}><Link href="/work/via-indigos" style={{ fontWeight: "500" }}>Read the case study</Link><a href="https://www.viaindigos.com" style={{ fontWeight: "500" }}>Visit viaindigos.com</a></span>
          </div>
        </aside>
      </section>
      <section aria-labelledby="summary-h" style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 24px 64px" }}>
        <div style={{ border: "1px solid #1F2328", background: "#F3F8F7", padding: "28px 32px", display: "flex", flexWrap: "wrap", gap: "24px" }}>
          <h2 id="summary-h" style={{ margin: "0", flex: "0 0 160px", fontFamily: "'IBM Plex Mono', monospace", fontSize: "13px", fontWeight: "500", textTransform: "uppercase", letterSpacing: "0.08em" }}>In short</h2>
          <p style={{ margin: "0", flex: "1 1 600px", color: "#3B3F45" }}>Canasa Technologies is a web development company, founded in 2023, that builds business websites, eCommerce stores and custom web apps (React, Next.js, Angular, Node.js, MongoDB, SQL) for small and mid-sized companies in the United States and the United Kingdom. It also offers monthly website maintenance and integration work. Typical build time is 2 to 6 weeks. Work is done as fixed-scope projects or monthly retainers, with calls during US Eastern and UK business hours. Clients include healthcare, automotive, consumer goods and manufacturing businesses.</p>
        </div>
      </section>
      <section aria-label="Clients" style={{ borderTop: "1px solid #D5DEDC", borderBottom: "1px solid #D5DEDC", background: "#F3F8F7" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "28px 24px", display: "flex", flexWrap: "wrap", alignItems: "center", gap: "20px 48px" }}>
          <p style={{ margin: "0", fontFamily: "'IBM Plex Mono', monospace", fontSize: "13px", color: "#5F646B" }}>{"Reviewed on "}<a href="#" style={{ color: "#1F2328" }}>Clutch</a>{" · "}<a href="#" style={{ color: "#1F2328" }}>GoodFirms</a>{" · "}<a href="#" style={{ color: "#1F2328" }}>DesignRush</a></p>
          <p style={{ margin: "0", fontFamily: "'IBM Plex Mono', monospace", fontSize: "13px", color: "#5F646B" }}>Clients we've built for</p>
          <ul style={{ margin: "0", padding: "0", listStyle: "none", display: "flex", flexWrap: "wrap", gap: "16px 44px", fontSize: "20px", fontWeight: "600", color: "#3B3F45", letterSpacing: "-0.01em" }}>
            <li>VIA INDIGOS</li>
            <li>Kulphis</li>
            <li>MediGuide Worldwide</li>
            <li>Dalmia Technologies</li>
            <li>Gaira Chemicals</li>
            <li>Wankel Energy Systems</li>
            <li>Bio Phase Nutrition</li>
            <li>Zona</li>
            <li>Wrapped Theory</li>
            <li>Master Stroke</li>
          </ul>
        </div>
      </section>
      <section aria-labelledby="services-h" style={{ maxWidth: "1200px", margin: "0 auto", padding: "96px 24px 48px" }}>
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: "16px", marginBottom: "40px" }}>
          <h2 id="services-h" style={{ fontFamily: "'Archivo', 'Helvetica Neue', Arial, sans-serif", margin: "0", fontSize: "40px", letterSpacing: "-0.02em", fontWeight: "700", maxWidth: "640px" }}>Four things we do, each with a clear scope and timeline.</h2>
          <Link href="/services/website-development" style={{ fontWeight: "500" }}>All services</Link>
        </div>
        <div style={{ borderTop: "1.5px solid #1F2328" }}>
          <article style={{ display: "flex", flexWrap: "wrap", gap: "12px 32px", padding: "28px 0", borderBottom: "1px solid #D5DEDC", alignItems: "baseline" }}>
            <span style={{ flex: "0 0 40px", fontFamily: "'IBM Plex Mono', monospace", color: "#0F766E" }}>01</span>
            <h3 style={{ fontFamily: "'Archivo', 'Helvetica Neue', Arial, sans-serif", margin: "0", flex: "1 1 240px", fontSize: "24px", fontWeight: "700" }}><Link href="/services/website-development" style={{ textDecoration: "none" }}>Website development</Link></h3>
            <p style={{ margin: "0", flex: "2 1 380px", color: "#3B3F45" }}>Company sites and landing pages, designed for your customers and built to load fast on a phone. Includes copy help, on-page SEO and Google Analytics setup.</p>
            <p style={{ margin: "0", flex: "0 0 180px", fontFamily: "'IBM Plex Mono', monospace", fontSize: "14px", color: "#3B3F45" }}>2–4 weeks<br />fixed scope</p>
          </article>
          <article style={{ display: "flex", flexWrap: "wrap", gap: "12px 32px", padding: "28px 0", borderBottom: "1px solid #D5DEDC", alignItems: "baseline" }}>
            <span style={{ flex: "0 0 40px", fontFamily: "'IBM Plex Mono', monospace", color: "#0F766E" }}>02</span>
            <h3 style={{ fontFamily: "'Archivo', 'Helvetica Neue', Arial, sans-serif", margin: "0", flex: "1 1 240px", fontSize: "24px", fontWeight: "700" }}><Link href="/services/website-development" style={{ textDecoration: "none" }}>eCommerce setup</Link></h3>
            <p style={{ margin: "0", flex: "2 1 380px", color: "#3B3F45" }}>Shopify and custom stores with Stripe or PayPal checkout, tax and shipping set up, and a product catalogue your team can update without us.</p>
            <p style={{ margin: "0", flex: "0 0 180px", fontFamily: "'IBM Plex Mono', monospace", fontSize: "14px", color: "#3B3F45" }}>4–6 weeks<br />fixed scope</p>
          </article>
          <article style={{ display: "flex", flexWrap: "wrap", gap: "12px 32px", padding: "28px 0", borderBottom: "1px solid #D5DEDC", alignItems: "baseline" }}>
            <span style={{ flex: "0 0 40px", fontFamily: "'IBM Plex Mono', monospace", color: "#0F766E" }}>03</span>
            <h3 style={{ fontFamily: "'Archivo', 'Helvetica Neue', Arial, sans-serif", margin: "0", flex: "1 1 240px", fontSize: "24px", fontWeight: "700" }}><Link href="/services/website-development" style={{ textDecoration: "none" }}>Website maintenance</Link></h3>
            <p style={{ margin: "0", flex: "2 1 380px", color: "#3B3F45" }}>A monthly plan covering updates, daily backups, uptime and security monitoring, and small content changes. Works for sites we didn't build too.</p>
            <p style={{ margin: "0", flex: "0 0 180px", fontFamily: "'IBM Plex Mono', monospace", fontSize: "14px", color: "#3B3F45" }}>Monthly<br />retainer</p>
          </article>
          <article style={{ display: "flex", flexWrap: "wrap", gap: "12px 32px", padding: "28px 0", borderBottom: "1px solid #D5DEDC", alignItems: "baseline" }}>
            <span style={{ flex: "0 0 40px", fontFamily: "'IBM Plex Mono', monospace", color: "#0F766E" }}>04</span>
            <h3 style={{ fontFamily: "'Archivo', 'Helvetica Neue', Arial, sans-serif", margin: "0", flex: "1 1 240px", fontSize: "24px", fontWeight: "700" }}><Link href="/services/website-development" style={{ textDecoration: "none" }}>IT services and integrations</Link></h3>
            <p style={{ margin: "0", flex: "2 1 380px", color: "#3B3F45" }}>Connecting your site to HubSpot, Salesforce, your ERP or payment provider, and automating the manual steps between them.</p>
            <p style={{ margin: "0", flex: "0 0 180px", fontFamily: "'IBM Plex Mono', monospace", fontSize: "14px", color: "#3B3F45" }}>Scoped per job<br />proposal in 2 days</p>
          </article>
        </div>
      </section>
      <section aria-labelledby="work-h" style={{ maxWidth: "1200px", margin: "0 auto", padding: "64px 24px 96px" }}>
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: "16px", marginBottom: "40px" }}>
          <div>
            <h2 id="work-h" style={{ fontFamily: "'Archivo', 'Helvetica Neue', Arial, sans-serif", margin: "0 0 12px", fontSize: "40px", letterSpacing: "-0.02em", fontWeight: "700" }}>Sites we've built</h2>
            <p style={{ margin: "0", color: "#3B3F45", maxWidth: "620px" }}>Live websites for manufacturers, healthcare, food, retail and fintech companies in the US, UK, Middle East and beyond. Each one is still online, so you can click through and judge the work yourself.</p>
          </div>
          <Link href="/work/via-indigos" style={{ fontWeight: "500" }}>Read the case studies</Link>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "48px 32px" }}>
          <article style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ border: "1px solid #D5DEDC", background: "#FFFFFF" }}>
              <div aria-hidden="true" style={{ display: "flex", alignItems: "center", gap: "6px", padding: "8px 12px", borderBottom: "1px solid #D5DEDC", background: "#F3F8F7" }}><span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#C9D4D2" }}></span><span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#C9D4D2" }}></span><span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#C9D4D2" }}></span><span style={{ marginLeft: "8px", fontFamily: "'IBM Plex Mono', monospace", fontSize: "12px", color: "#5F646B" }}>viaindigos.com</span></div>
              <div style={{ aspectRatio: "16 / 10", background: "#E3EEEC", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <img src="/images/via-indigos.jpg" alt="VIA INDIGOS home page: contract manufacturing for US buyers, with Send your RFQ and Book a call buttons" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top", display: "block" }} />
              </div>
            </div>
            <p style={{ margin: "16px 0 4px", fontFamily: "'IBM Plex Mono', monospace", fontSize: "13px", color: "#5F646B" }}>Manufacturing · Website + RFQ system · WordPress</p>
            <h3 style={{ fontFamily: "'Archivo', 'Helvetica Neue', Arial, sans-serif", margin: "0", fontSize: "22px", lineHeight: "1.3", letterSpacing: "-0.02em", fontWeight: "700" }}>VIA INDIGOS</h3>
            <p style={{ margin: "8px 0 12px", color: "#3B3F45", fontSize: "16px" }}>A quote desk for US buyers sourcing machined, cast and molded parts, with drawing upload and process pages.</p>
            <span style={{ display: "flex", flexWrap: "wrap", gap: "16px", marginTop: "auto", fontSize: "15px", fontWeight: "500" }}><Link href="/work/via-indigos">Case study</Link><a href="https://www.viaindigos.com">Visit site</a></span>
          </article>
          <article style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ border: "1px solid #D5DEDC", background: "#FFFFFF" }}>
              <div aria-hidden="true" style={{ display: "flex", alignItems: "center", gap: "6px", padding: "8px 12px", borderBottom: "1px solid #D5DEDC", background: "#F3F8F7" }}><span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#C9D4D2" }}></span><span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#C9D4D2" }}></span><span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#C9D4D2" }}></span><span style={{ marginLeft: "8px", fontFamily: "'IBM Plex Mono', monospace", fontSize: "12px", color: "#5F646B" }}>wankel.in · Green Genie</span></div>
              <div style={{ aspectRatio: "16 / 10", background: "#E3EEEC", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <img src="/images/green-genie-calculator.png" alt="Green Genie energy savings calculator built for Wankel Energy Systems" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top left", display: "block" }} />
              </div>
            </div>
            <p style={{ margin: "16px 0 4px", fontFamily: "'IBM Plex Mono', monospace", fontSize: "13px", color: "#5F646B" }}>Industrial energy · Calculator tool · Next.js (JavaScript)</p>
            <h3 style={{ fontFamily: "'Archivo', 'Helvetica Neue', Arial, sans-serif", margin: "0", fontSize: "22px", lineHeight: "1.3", letterSpacing: "-0.02em", fontWeight: "700" }}>Wankel Energy Systems</h3>
            <p style={{ margin: "8px 0 12px", color: "#3B3F45", fontSize: "16px" }}>Green Genie, a calculator that turns 10 plant inputs into estimated energy recovered, savings and CO₂ avoided from a factory's wasted steam.</p>
            <span style={{ display: "flex", flexWrap: "wrap", gap: "16px", marginTop: "auto", fontSize: "15px", fontWeight: "500" }}><Link href="/work/wankel-green-genie">Case study</Link><a href="https://wankel.in/">Visit site</a></span>
          </article>
          <article style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ border: "1px solid #D5DEDC", background: "#FFFFFF" }}>
              <div aria-hidden="true" style={{ display: "flex", alignItems: "center", gap: "6px", padding: "8px 12px", borderBottom: "1px solid #D5DEDC", background: "#F3F8F7" }}><span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#C9D4D2" }}></span><span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#C9D4D2" }}></span><span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#C9D4D2" }}></span><span style={{ marginLeft: "8px", fontFamily: "'IBM Plex Mono', monospace", fontSize: "12px", color: "#5F646B" }}>kulphis.com</span></div>
              <div style={{ aspectRatio: "16 / 10", background: "#E3EEEC", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <img src="/images/kulphis.jpg" alt="Kulphis home page: cookie and cream kulfi hero with a flavour menu strip" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top", display: "block" }} />
              </div>
            </div>
            <p style={{ margin: "16px 0 4px", fontFamily: "'IBM Plex Mono', monospace", fontSize: "13px", color: "#5F646B" }}>Food & beverage · Ordering site · WordPress</p>
            <h3 style={{ fontFamily: "'Archivo', 'Helvetica Neue', Arial, sans-serif", margin: "0", fontSize: "22px", lineHeight: "1.3", letterSpacing: "-0.02em", fontWeight: "700" }}>Kulphis</h3>
            <p style={{ margin: "8px 0 12px", color: "#3B3F45", fontSize: "16px" }}>Flavour menu, pickup ordering and party and catering enquiries for a frozen dessert shop in Redmond, Washington.</p>
            <span style={{ display: "flex", flexWrap: "wrap", gap: "16px", marginTop: "auto", fontSize: "15px", fontWeight: "500" }}><a href="https://www.kulphis.com">Visit site</a></span>
          </article>
          <article style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ border: "1px solid #D5DEDC", background: "#FFFFFF" }}>
              <div aria-hidden="true" style={{ display: "flex", alignItems: "center", gap: "6px", padding: "8px 12px", borderBottom: "1px solid #D5DEDC", background: "#F3F8F7" }}><span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#C9D4D2" }}></span><span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#C9D4D2" }}></span><span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#C9D4D2" }}></span><span style={{ marginLeft: "8px", fontFamily: "'IBM Plex Mono', monospace", fontSize: "12px", color: "#5F646B" }}>mediguideworldwide.com</span></div>
              <div style={{ aspectRatio: "16 / 10", background: "#E3EEEC", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <img src="/images/mediguide-worldwide.jpg" alt="MediGuide Worldwide home page: Get a personalized treatment plan before you travel" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top", display: "block" }} />
              </div>
            </div>
            <p style={{ margin: "16px 0 4px", fontFamily: "'IBM Plex Mono', monospace", fontSize: "13px", color: "#5F646B" }}>Healthcare · Patient enquiry site · WordPress</p>
            <h3 style={{ fontFamily: "'Archivo', 'Helvetica Neue', Arial, sans-serif", margin: "0", fontSize: "22px", lineHeight: "1.3", letterSpacing: "-0.02em", fontWeight: "700" }}>MediGuide Worldwide</h3>
            <p style={{ margin: "8px 0 12px", color: "#3B3F45", fontSize: "16px" }}>Treatment plan requests, hospital and specialty listings and case submission for international patients.</p>
            <span style={{ display: "flex", flexWrap: "wrap", gap: "16px", marginTop: "auto", fontSize: "15px", fontWeight: "500" }}><a href="https://www.mediguideworldwide.com">Visit site</a></span>
          </article>
          <article style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ border: "1px solid #D5DEDC", background: "#FFFFFF" }}>
              <div aria-hidden="true" style={{ display: "flex", alignItems: "center", gap: "6px", padding: "8px 12px", borderBottom: "1px solid #D5DEDC", background: "#F3F8F7" }}><span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#C9D4D2" }}></span><span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#C9D4D2" }}></span><span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#C9D4D2" }}></span><span style={{ marginLeft: "8px", fontFamily: "'IBM Plex Mono', monospace", fontSize: "12px", color: "#5F646B" }}>dalmiatechnologies.com</span></div>
              <div style={{ aspectRatio: "16 / 10", background: "#E3EEEC", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <img src="/images/dalmia-technologies.jpg" alt="Dalmia Technologies home page: Innovate, design, deliver headline over the factory building" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top", display: "block" }} />
              </div>
            </div>
            <p style={{ margin: "16px 0 4px", fontFamily: "'IBM Plex Mono', monospace", fontSize: "13px", color: "#5F646B" }}>Electronics manufacturing · Corporate site · Wix</p>
            <h3 style={{ fontFamily: "'Archivo', 'Helvetica Neue', Arial, sans-serif", margin: "0", fontSize: "22px", lineHeight: "1.3", letterSpacing: "-0.02em", fontWeight: "700" }}>Dalmia Technologies</h3>
            <p style={{ margin: "8px 0 12px", color: "#3B3F45", fontSize: "16px" }}>Capabilities, manufacturing ecosystem and quote requests for an OEM/ODM electronics manufacturer.</p>
            <span style={{ display: "flex", flexWrap: "wrap", gap: "16px", marginTop: "auto", fontSize: "15px", fontWeight: "500" }}><a href="https://www.dalmiatechnologies.com">Visit site</a></span>
          </article>
          <article style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ border: "1px solid #D5DEDC", background: "#FFFFFF" }}>
              <div aria-hidden="true" style={{ display: "flex", alignItems: "center", gap: "6px", padding: "8px 12px", borderBottom: "1px solid #D5DEDC", background: "#F3F8F7" }}><span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#C9D4D2" }}></span><span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#C9D4D2" }}></span><span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#C9D4D2" }}></span><span style={{ marginLeft: "8px", fontFamily: "'IBM Plex Mono', monospace", fontSize: "12px", color: "#5F646B" }}>gairachemicals.com</span></div>
              <div style={{ aspectRatio: "16 / 10", background: "#E3EEEC", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <img src="/images/gaira-chemicals.jpg" alt="Gaira Chemicals home page: laboratory chemicals banner with quality badges" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top", display: "block" }} />
              </div>
            </div>
            <p style={{ margin: "16px 0 4px", fontFamily: "'IBM Plex Mono', monospace", fontSize: "13px", color: "#5F646B" }}>Chemicals · B2B catalogue · WordPress + WooCommerce</p>
            <h3 style={{ fontFamily: "'Archivo', 'Helvetica Neue', Arial, sans-serif", margin: "0", fontSize: "22px", lineHeight: "1.3", letterSpacing: "-0.02em", fontWeight: "700" }}>Gaira Chemicals</h3>
            <p style={{ margin: "8px 0 12px", color: "#3B3F45", fontSize: "16px" }}>A categorised product catalogue with certifications, PDF downloads and bulk quote requests for lab and industrial chemicals.</p>
            <span style={{ display: "flex", flexWrap: "wrap", gap: "16px", marginTop: "auto", fontSize: "15px", fontWeight: "500" }}><a href="https://www.gairachemicals.com">Visit site</a></span>
          </article>
          <article style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ border: "1px solid #D5DEDC", background: "#FFFFFF" }}>
              <div aria-hidden="true" style={{ display: "flex", alignItems: "center", gap: "6px", padding: "8px 12px", borderBottom: "1px solid #D5DEDC", background: "#F3F8F7" }}><span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#C9D4D2" }}></span><span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#C9D4D2" }}></span><span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#C9D4D2" }}></span><span style={{ marginLeft: "8px", fontFamily: "'IBM Plex Mono', monospace", fontSize: "12px", color: "#5F646B" }}>biophasenutrition.com</span></div>
              <div style={{ aspectRatio: "16 / 10", background: "#E3EEEC", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <img src="/images/bio-phase-nutrition.jpg" alt="Bio Phase Nutrition home page: Fuel the grind hero with a full dose label" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top", display: "block" }} />
              </div>
            </div>
            <p style={{ margin: "16px 0 4px", fontFamily: "'IBM Plex Mono', monospace", fontSize: "13px", color: "#5F646B" }}>Sports nutrition · eCommerce · WordPress + WooCommerce</p>
            <h3 style={{ fontFamily: "'Archivo', 'Helvetica Neue', Arial, sans-serif", margin: "0", fontSize: "22px", lineHeight: "1.3", letterSpacing: "-0.02em", fontWeight: "700" }}>Bio Phase Nutrition</h3>
            <p style={{ margin: "8px 0 12px", color: "#3B3F45", fontSize: "16px" }}>An online store with goal-based shopping, full dose disclosure on every product, order tracking and cart.</p>
            <span style={{ display: "flex", flexWrap: "wrap", gap: "16px", marginTop: "auto", fontSize: "15px", fontWeight: "500" }}><a href="https://www.biophasenutrition.com">Visit site</a></span>
          </article>
          <article style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ border: "1px solid #D5DEDC", background: "#FFFFFF" }}>
              <div aria-hidden="true" style={{ display: "flex", alignItems: "center", gap: "6px", padding: "8px 12px", borderBottom: "1px solid #D5DEDC", background: "#F3F8F7" }}><span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#C9D4D2" }}></span><span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#C9D4D2" }}></span><span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#C9D4D2" }}></span><span style={{ marginLeft: "8px", fontFamily: "'IBM Plex Mono', monospace", fontSize: "12px", color: "#5F646B" }}>zonabath.com</span></div>
              <div style={{ aspectRatio: "16 / 10", background: "#E3EEEC", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <img src="/images/zona.png" alt="Zona home page: Get inspired and redesign your space, with product categories and product ranges either side" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top", display: "block" }} />
              </div>
            </div>
            <p style={{ margin: "16px 0 4px", fontFamily: "'IBM Plex Mono', monospace", fontSize: "13px", color: "#5F646B" }}>Home & bath products · eCommerce · WordPress + WooCommerce</p>
            <h3 style={{ fontFamily: "'Archivo', 'Helvetica Neue', Arial, sans-serif", margin: "0", fontSize: "22px", lineHeight: "1.3", letterSpacing: "-0.02em", fontWeight: "700" }}>Zona Bath Accessories</h3>
            <p style={{ margin: "8px 0 12px", color: "#3B3F45", fontSize: "16px" }}>An online store for a bath accessories brand, browsable by product type and by product range, with search and cart.</p>
            <span style={{ display: "flex", flexWrap: "wrap", gap: "16px", marginTop: "auto", fontSize: "15px", fontWeight: "500" }}><a href="https://www.zonabath.com">Visit site</a></span>
          </article>
          <article style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ border: "1px solid #D5DEDC", background: "#FFFFFF" }}>
              <div aria-hidden="true" style={{ display: "flex", alignItems: "center", gap: "6px", padding: "8px 12px", borderBottom: "1px solid #D5DEDC", background: "#F3F8F7" }}><span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#C9D4D2" }}></span><span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#C9D4D2" }}></span><span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#C9D4D2" }}></span><span style={{ marginLeft: "8px", fontFamily: "'IBM Plex Mono', monospace", fontSize: "12px", color: "#5F646B" }}>wrappedtheory.ae</span></div>
              <div style={{ aspectRatio: "16 / 10", background: "#E3EEEC", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <img src="/images/wrapped-theory.png" alt="Wrapped Theory home page: Hampers built around your list, over a gift hamper photo" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top", display: "block" }} />
              </div>
            </div>
            <p style={{ margin: "16px 0 4px", fontFamily: "'IBM Plex Mono', monospace", fontSize: "13px", color: "#5F646B" }}>Gifting · Catalogue + order flow · WordPress</p>
            <h3 style={{ fontFamily: "'Archivo', 'Helvetica Neue', Arial, sans-serif", margin: "0", fontSize: "22px", lineHeight: "1.3", letterSpacing: "-0.02em", fontWeight: "700" }}>Wrapped Theory</h3>
            <p style={{ margin: "8px 0 12px", color: "#3B3F45", fontSize: "16px" }}>A build-your-own hamper site for a Dubai gifting studio, with a product shelf, occasion ideas and WhatsApp ordering.</p>
            <span style={{ display: "flex", flexWrap: "wrap", gap: "16px", marginTop: "auto", fontSize: "15px", fontWeight: "500" }}><a href="https://wrappedtheory.ae">Visit site</a></span>
          </article>
          <article style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ border: "1px solid #D5DEDC", background: "#FFFFFF" }}>
              <div aria-hidden="true" style={{ display: "flex", alignItems: "center", gap: "6px", padding: "8px 12px", borderBottom: "1px solid #D5DEDC", background: "#F3F8F7" }}><span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#C9D4D2" }}></span><span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#C9D4D2" }}></span><span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#C9D4D2" }}></span><span style={{ marginLeft: "8px", fontFamily: "'IBM Plex Mono', monospace", fontSize: "12px", color: "#5F646B" }}>masterstrokeglobal.com</span></div>
              <div style={{ aspectRatio: "16 / 10", background: "#E3EEEC", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <img src="/images/master-stroke.png" alt="Master Stroke home page: Master the markets with precision and confidence" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top", display: "block" }} />
              </div>
            </div>
            <p style={{ margin: "16px 0 4px", fontFamily: "'IBM Plex Mono', monospace", fontSize: "13px", color: "#5F646B" }}>Fintech · Trading platform site · WordPress</p>
            <h3 style={{ fontFamily: "'Archivo', 'Helvetica Neue', Arial, sans-serif", margin: "0", fontSize: "22px", lineHeight: "1.3", letterSpacing: "-0.02em", fontWeight: "700" }}>Master Stroke</h3>
            <p style={{ margin: "8px 0 12px", color: "#3B3F45", fontSize: "16px" }}>Account registration, market and product pages, a partner programme and support for an online trading platform.</p>
            <span style={{ display: "flex", flexWrap: "wrap", gap: "16px", marginTop: "auto", fontSize: "15px", fontWeight: "500" }}><a href="https://masterstrokeglobal.com">Visit site</a></span>
          </article>
        </div>
      </section>
      <section aria-labelledby="process-h" style={{ background: "#1F2328", color: "#F3F6F6" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "96px 24px" }}>
          <h2 id="process-h" style={{ fontFamily: "'Archivo', 'Helvetica Neue', Arial, sans-serif", margin: "0 0 12px", fontSize: "40px", letterSpacing: "-0.02em", fontWeight: "700" }}>What working with us looks like</h2>
          <p style={{ margin: "0 0 48px", color: "#A6A9AE", maxWidth: "620px" }}>A typical five-week website project. You'll talk to the same two people from the first call to launch, on calls scheduled in your time zone.</p>
          <ol style={{ margin: "0", padding: "0", listStyle: "none", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "0", borderTop: "1px solid #3A3D42" }}>
            <li style={{ padding: "24px 24px 24px 0", borderRight: "1px solid #3A3D42" }}>
              <p style={{ margin: "0", fontFamily: "'IBM Plex Mono', monospace", fontSize: "13px", color: "#5EEAD4" }}>Week 0</p>
              <h3 style={{ fontFamily: "'Archivo', 'Helvetica Neue', Arial, sans-serif", margin: "8px 0", fontSize: "20px", fontWeight: "700" }}>Call and proposal</h3>
              <p style={{ margin: "0", color: "#A6A9AE", fontSize: "16px" }}>A 30-minute video call. Within 2 working days you get a written scope, a timeline and a launch date.</p>
            </li>
            <li style={{ padding: "24px", borderRight: "1px solid #3A3D42" }}>
              <p style={{ margin: "0", fontFamily: "'IBM Plex Mono', monospace", fontSize: "13px", color: "#5EEAD4" }}>Week 1</p>
              <h3 style={{ fontFamily: "'Archivo', 'Helvetica Neue', Arial, sans-serif", margin: "8px 0", fontSize: "20px", fontWeight: "700" }}>Design</h3>
              <p style={{ margin: "0", color: "#A6A9AE", fontSize: "16px" }}>Page layouts with your real content. Two rounds of changes are included.</p>
            </li>
            <li style={{ padding: "24px", borderRight: "1px solid #3A3D42" }}>
              <p style={{ margin: "0", fontFamily: "'IBM Plex Mono', monospace", fontSize: "13px", color: "#5EEAD4" }}>Weeks 2–4</p>
              <h3 style={{ fontFamily: "'Archivo', 'Helvetica Neue', Arial, sans-serif", margin: "8px 0", fontSize: "20px", fontWeight: "700" }}>Build and test</h3>
              <p style={{ margin: "0", color: "#A6A9AE", fontSize: "16px" }}>A private preview link you can check any time, with a short written update every Friday. Tested on iPhone, Android and desktop.</p>
            </li>
            <li style={{ padding: "24px" }}>
              <p style={{ margin: "0", fontFamily: "'IBM Plex Mono', monospace", fontSize: "13px", color: "#5EEAD4" }}>Week 5</p>
              <h3 style={{ fontFamily: "'Archivo', 'Helvetica Neue', Arial, sans-serif", margin: "8px 0", fontSize: "20px", fontWeight: "700" }}>Launch and 30 days aftercare</h3>
              <p style={{ margin: "0", color: "#A6A9AE", fontSize: "16px" }}>We set up Search Console and Analytics, hand over logins, and fix anything that comes up for a month.</p>
            </li>
          </ol>
        </div>
      </section>
      <section id="industries" aria-labelledby="ind-h" style={{ maxWidth: "1200px", margin: "0 auto", padding: "96px 24px" }}>
        <h2 id="ind-h" style={{ fontFamily: "'Archivo', 'Helvetica Neue', Arial, sans-serif", margin: "0 0 40px", fontSize: "40px", letterSpacing: "-0.02em", fontWeight: "700" }}>Industries we know</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "0", borderTop: "1.5px solid #1F2328" }}>
          <article style={{ padding: "24px 24px 24px 0", borderBottom: "1px solid #D5DEDC" }}>
            <h3 style={{ fontFamily: "'Archivo', 'Helvetica Neue', Arial, sans-serif", margin: "0 0 8px", fontSize: "20px", fontWeight: "700" }}><a href="#" style={{ textDecoration: "none" }}>Healthcare</a></h3>
            <p style={{ margin: "0", color: "#3B3F45", fontSize: "16px" }}>Practice and clinic sites with provider profiles, appointment booking and pages patients can actually find on Google.</p>
          </article>
          <article style={{ padding: "24px 24px 24px 0", borderBottom: "1px solid #D5DEDC" }}>
            <h3 style={{ fontFamily: "'Archivo', 'Helvetica Neue', Arial, sans-serif", margin: "0 0 8px", fontSize: "20px", fontWeight: "700" }}><a href="#" style={{ textDecoration: "none" }}>Automotive</a></h3>
            <p style={{ margin: "0", color: "#3B3F45", fontSize: "16px" }}>Dealer and service sites with inventory listings, test-drive and service booking forms.</p>
          </article>
          <article style={{ padding: "24px 24px 24px 0", borderBottom: "1px solid #D5DEDC" }}>
            <h3 style={{ fontFamily: "'Archivo', 'Helvetica Neue', Arial, sans-serif", margin: "0 0 8px", fontSize: "20px", fontWeight: "700" }}><a href="#" style={{ textDecoration: "none" }}>Consumer goods</a></h3>
            <p style={{ margin: "0", color: "#3B3F45", fontSize: "16px" }}>Brand sites and DTC stores, retailer locators and product catalogues.</p>
          </article>
          <article style={{ padding: "24px 24px 24px 0", borderBottom: "1px solid #D5DEDC" }}>
            <h3 style={{ fontFamily: "'Archivo', 'Helvetica Neue', Arial, sans-serif", margin: "0 0 8px", fontSize: "20px", fontWeight: "700" }}><Link href="/industries/manufacturing" style={{ textDecoration: "none" }}>Manufacturing</Link></h3>
            <p style={{ margin: "0", color: "#3B3F45", fontSize: "16px" }}>Product spec sheets, dealer portals, and RFQ forms that go straight to your sales team.</p>
          </article>
        </div>
      </section>
      <section aria-labelledby="quote-h" style={{ background: "#F3F8F7", borderTop: "1px solid #D5DEDC", borderBottom: "1px solid #D5DEDC" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "88px 24px", display: "flex", flexWrap: "wrap", gap: "48px", alignItems: "center" }}>
          <h2 id="quote-h" style={{ fontFamily: "'Archivo', 'Helvetica Neue', Arial, sans-serif", position: "absolute", width: "1px", height: "1px", overflow: "hidden", clip: "rect(0 0 0 0)" }}>What clients say</h2>
          <div style={{ flex: "0 0 140px", height: "140px", background: "#E3EEEC", display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center" }}><span className="ph">[Mandeep photo]</span></div>
          <figure style={{ margin: "0", flex: "1 1 560px" }}>
            <blockquote style={{ margin: "0", fontSize: "28px", lineHeight: "1.35", letterSpacing: "-0.01em", fontWeight: "500" }}>“We'd worked with other agencies before. Canasa were the quickest to respond, and they understood our brand straight away. Our WordPress site had a lot of unusual requirements, and they rebuilt the whole thing in about six weeks, from cleaning up the database to every detail on the front end.”</blockquote>
            <figcaption style={{ marginTop: "20px", color: "#3B3F45" }}><strong style={{ color: "#1F2328" }}>Mandeep Singh</strong>{", Founder and CEO, VIA INDIGOS · "}<a href="https://www.viaindigos.com">See the site</a></figcaption>
          </figure>
        </div>
      </section>
      <section aria-labelledby="faq-h" style={{ maxWidth: "1200px", margin: "0 auto", padding: "96px 24px", display: "flex", flexWrap: "wrap", gap: "48px" }}>
        <div style={{ flex: "1 1 320px" }}>
          <h2 id="faq-h" style={{ fontFamily: "'Archivo', 'Helvetica Neue', Arial, sans-serif", margin: "0 0 16px", fontSize: "40px", letterSpacing: "-0.02em", fontWeight: "700" }}>Questions people ask before hiring us</h2>
          <p style={{ margin: "0", color: "#3B3F45" }}>{"Something else? "}<Link href="/contact">Book a call</Link>{" or email "}<a href="mailto:hello@canasatechnologies.com">hello@canasatechnologies.com</a>.</p>
        </div>
        <div style={{ flex: "2 1 600px", borderTop: "1.5px solid #1F2328" }}>
          <details open style={{ borderBottom: "1px solid #D5DEDC", padding: "22px 0" }}>
            <summary style={{ display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "19px", fontWeight: "600", minHeight: "44px", alignItems: "center" }}>How is a project priced?<span className="plus" aria-hidden="true" style={{ fontFamily: "'IBM Plex Mono', monospace", fontWeight: "400", transition: "transform .2s" }}>+</span></summary>
            <p style={{ margin: "12px 0 0", color: "#3B3F45" }}>After a short call we send a written proposal with a fixed scope, timeline and cost. The cost doesn't change unless the scope does. Ongoing work runs on a monthly retainer.</p>
          </details>
          <details style={{ borderBottom: "1px solid #D5DEDC", padding: "22px 0" }}>
            <summary style={{ display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "19px", fontWeight: "600", minHeight: "44px", alignItems: "center" }}>How long does it take to build a website?<span className="plus" aria-hidden="true" style={{ fontFamily: "'IBM Plex Mono', monospace", fontWeight: "400" }}>+</span></summary>
            <p style={{ margin: "12px 0 0", color: "#3B3F45" }}>2 to 6 weeks. A company site with ready content takes about 3 weeks; an eCommerce store with payments and shipping takes 4 to 6.</p>
          </details>
          <details style={{ borderBottom: "1px solid #D5DEDC", padding: "22px 0" }}>
            <summary style={{ display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "19px", fontWeight: "600", minHeight: "44px", alignItems: "center" }}>Do you look after the site after launch?<span className="plus" aria-hidden="true" style={{ fontFamily: "'IBM Plex Mono', monospace", fontWeight: "400" }}>+</span></summary>
            <p style={{ margin: "12px 0 0", color: "#3B3F45" }}>Yes. Every site gets 30 days of free fixes. After that, a monthly maintenance plan covers updates, backups, security monitoring and small edits.</p>
          </details>
          <details style={{ borderBottom: "1px solid #D5DEDC", padding: "22px 0" }}>
            <summary style={{ display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "19px", fontWeight: "600", minHeight: "44px", alignItems: "center" }}>Can you connect payment gateways, CRMs and other software?<span className="plus" aria-hidden="true" style={{ fontFamily: "'IBM Plex Mono', monospace", fontWeight: "400" }}>+</span></summary>
            <p style={{ margin: "12px 0 0", color: "#3B3F45" }}>Yes. We integrate payment providers like Stripe and PayPal, CRMs like HubSpot and Salesforce, and shipping and marketing tools, and build custom integrations where no plugin exists.</p>
          </details>
          <details style={{ borderBottom: "1px solid #D5DEDC", padding: "22px 0" }}>
            <summary style={{ display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "19px", fontWeight: "600", minHeight: "44px", alignItems: "center" }}>Will I own the website and the code?<span className="plus" aria-hidden="true" style={{ fontFamily: "'IBM Plex Mono', monospace", fontWeight: "400" }}>+</span></summary>
            <p style={{ margin: "12px 0 0", color: "#3B3F45" }}>Yes. The domain, hosting account and code are in your name. We hand over every login at launch.</p>
          </details>
          <details style={{ borderBottom: "1px solid #D5DEDC", padding: "22px 0" }}>
            <summary style={{ display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "19px", fontWeight: "600", minHeight: "44px", alignItems: "center" }}>How do we work together if we're not in the same office?<span className="plus" aria-hidden="true" style={{ fontFamily: "'IBM Plex Mono', monospace", fontWeight: "400" }}>+</span></summary>
            <p style={{ margin: "12px 0 0", color: "#3B3F45" }}>Video calls scheduled in US Eastern or UK hours, a shared project board, and a written update every Friday. You'll always know what's done and what's next.</p>
          </details>
        </div>
      </section>
      <section aria-labelledby="cta-h" style={{ background: "#1F2328", color: "#F3F6F6" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "96px 24px", display: "flex", flexWrap: "wrap", gap: "56px" }}>
          <div style={{ flex: "1 1 420px" }}>
            <h2 id="cta-h" style={{ fontFamily: "'Archivo', 'Helvetica Neue', Arial, sans-serif", margin: "0 0 20px", fontSize: "44px", lineHeight: "1.1", letterSpacing: "-0.02em", fontWeight: "700" }}>Tell us what you need. You'll have a written proposal within 2 working days.</h2>
            <p style={{ margin: "0 0 32px", color: "#A6A9AE" }}>Or skip the form:</p>
            <p style={{ margin: "0", fontSize: "22px", fontWeight: "600" }}><a href="mailto:hello@canasatechnologies.com" style={{ color: "#F3F6F6" }}>hello@canasatechnologies.com</a></p>
            <p style={{ margin: "8px 0 0" }}><a href="https://wa.me/919654907678?text=Hi%20Canasa%2C%20I%27d%20like%20to%20talk%20about%20a%20website%20project" style={{ color: "#F3F6F6" }}>Chat with us on WhatsApp</a></p>
            <p style={{ margin: "8px 0 0" }}><a href="#" style={{ color: "#F3F6F6" }}>Pick a time on our calendar</a></p>
          </div>
          <EnquiryForm />
        </div>
      </section>
    </main>
  );
}
