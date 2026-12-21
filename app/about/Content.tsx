import Link from 'next/link';

/* eslint-disable @next/next/no-img-element */
export default function About() {
  return (
    <main>
      <section aria-labelledby="h1" style={{ maxWidth: "1200px", margin: "0 auto", padding: "80px 24px 56px", display: "flex", flexWrap: "wrap", gap: "56px" }}>
        <div style={{ flex: "3 1 560px", minWidth: "0" }}>
          <p style={{ margin: "0 0 16px", fontFamily: "'IBM Plex Mono', monospace", fontSize: "13px", textTransform: "uppercase", letterSpacing: "0.08em", color: "#0F766E" }}>About us</p>
          <h1 id="h1" style={{ fontFamily: "'Archivo', 'Helvetica Neue', Arial, sans-serif", margin: "0", fontSize: "clamp(36px, 4.6vw, 56px)", lineHeight: "1.08", letterSpacing: "-0.02em", fontWeight: "700" }}>A web team that's still answering after launch day.</h1>
          <p style={{ margin: "28px 0 0", fontSize: "19px", color: "#3B3F45", maxWidth: "640px" }}>{"Canasa Technologies started in April 2023 and builds websites for small and mid-sized businesses in the US and UK. "}<span className="ph">[One or two honest sentences on why you started it, in the founder's voice. For example: what you saw going wrong for small businesses and their websites.]</span></p>
        </div>
        <div style={{ flex: "2 1 340px", aspectRatio: "4 / 5", background: "#E3EEEC", border: "1px solid #D5DEDC", display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center", padding: "24px", boxSizing: "border-box" }}><span className="ph">[Real photo of the team or office, not stock]</span></div>
      </section>
      <section aria-label="Company facts" style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 24px 80px" }}>
        <dl style={{ margin: "0", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", borderTop: "1.5px solid #1F2328", borderBottom: "1px solid #D5DEDC" }}>
          <div style={{ padding: "24px 24px 24px 0" }}>
            <dt style={{ fontSize: "14px", color: "#5F646B" }}>Founded</dt>
            <dd style={{ margin: "6px 0 0", fontSize: "32px", fontWeight: "600" }}>2023</dd>
          </div>
          <div style={{ padding: "24px 24px 24px 0" }}>
            <dt style={{ fontSize: "14px", color: "#5F646B" }}>Projects delivered</dt>
            <dd style={{ margin: "6px 0 0", fontSize: "32px", fontWeight: "600" }}><span className="ph">[N]</span></dd>
          </div>
          <div style={{ padding: "24px 24px 24px 0" }}>
            <dt style={{ fontSize: "14px", color: "#5F646B" }}>Clients on maintenance</dt>
            <dd style={{ margin: "6px 0 0", fontSize: "32px", fontWeight: "600" }}><span className="ph">[N]</span></dd>
          </div>
          <div style={{ padding: "24px 24px 24px 0" }}>
            <dt style={{ fontSize: "14px", color: "#5F646B" }}>Team</dt>
            <dd style={{ margin: "6px 0 0", fontSize: "32px", fontWeight: "600" }}>5 people</dd>
          </div>
        </dl>
      </section>
      <section aria-labelledby="team-h" style={{ background: "#F3F8F7", borderTop: "1px solid #D5DEDC", borderBottom: "1px solid #D5DEDC" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "88px 24px" }}>
          <h2 id="team-h" style={{ fontFamily: "'Archivo', 'Helvetica Neue', Arial, sans-serif", margin: "0 0 12px", fontSize: "36px", letterSpacing: "-0.02em", fontWeight: "700" }}>The people you'll work with</h2>
          <p style={{ margin: "0 0 40px", color: "#3B3F45", maxWidth: "620px" }}>Real names, real faces. Each profile links to LinkedIn so you can check who we are.</p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "32px" }}>
            <article>
              <div style={{ aspectRatio: "1 / 1", background: "#E3EEEC", display: "flex", alignItems: "center", justifyContent: "center" }}><span className="ph">[Photo]</span></div>
              <h3 style={{ fontFamily: "'Archivo', 'Helvetica Neue', Arial, sans-serif", margin: "16px 0 2px", fontSize: "20px", letterSpacing: "-0.02em", fontWeight: "700" }}>{"Naman "}<span className="ph">[Surname]</span></h3>
              <p style={{ margin: "0", fontSize: "15px", color: "#5F646B" }}><span className="ph">[Role]</span></p>
              <p style={{ margin: "10px 0 0", fontSize: "15px", color: "#3B3F45" }}><span className="ph">[One line: what they handle on a project]</span></p>
              <a href="#" style={{ fontSize: "15px" }}>LinkedIn</a>
            </article>
            <article>
              <div style={{ aspectRatio: "1 / 1", background: "#E3EEEC", display: "flex", alignItems: "center", justifyContent: "center" }}><span className="ph">[Photo]</span></div>
              <h3 style={{ fontFamily: "'Archivo', 'Helvetica Neue', Arial, sans-serif", margin: "16px 0 2px", fontSize: "20px", letterSpacing: "-0.02em", fontWeight: "700" }}>{"Kanav "}<span className="ph">[Surname]</span></h3>
              <p style={{ margin: "0", fontSize: "15px", color: "#5F646B" }}><span className="ph">[Role]</span></p>
              <p style={{ margin: "10px 0 0", fontSize: "15px", color: "#3B3F45" }}><span className="ph">[One line: what they handle on a project]</span></p>
              <a href="#" style={{ fontSize: "15px" }}>LinkedIn</a>
            </article>
            <article>
              <div style={{ aspectRatio: "1 / 1", background: "#E3EEEC", display: "flex", alignItems: "center", justifyContent: "center" }}><span className="ph">[Photo]</span></div>
              <h3 style={{ fontFamily: "'Archivo', 'Helvetica Neue', Arial, sans-serif", margin: "16px 0 2px", fontSize: "20px", letterSpacing: "-0.02em", fontWeight: "700" }}>{"Preetika "}<span className="ph">[Surname]</span></h3>
              <p style={{ margin: "0", fontSize: "15px", color: "#5F646B" }}><span className="ph">[Role]</span></p>
              <p style={{ margin: "10px 0 0", fontSize: "15px", color: "#3B3F45" }}><span className="ph">[One line: what they handle on a project]</span></p>
              <a href="#" style={{ fontSize: "15px" }}>LinkedIn</a>
            </article>
            <article>
              <div style={{ aspectRatio: "1 / 1", background: "#E3EEEC", display: "flex", alignItems: "center", justifyContent: "center" }}><span className="ph">[Photo]</span></div>
              <h3 style={{ fontFamily: "'Archivo', 'Helvetica Neue', Arial, sans-serif", margin: "16px 0 2px", fontSize: "20px", letterSpacing: "-0.02em", fontWeight: "700" }}>{"Yashika "}<span className="ph">[Surname]</span></h3>
              <p style={{ margin: "0", fontSize: "15px", color: "#5F646B" }}><span className="ph">[Role]</span></p>
              <p style={{ margin: "10px 0 0", fontSize: "15px", color: "#3B3F45" }}><span className="ph">[One line: what they handle on a project]</span></p>
              <a href="#" style={{ fontSize: "15px" }}>LinkedIn</a>
            </article>
            <article>
              <div style={{ aspectRatio: "1 / 1", background: "#E3EEEC", display: "flex", alignItems: "center", justifyContent: "center" }}><span className="ph">[Photo]</span></div>
              <h3 style={{ fontFamily: "'Archivo', 'Helvetica Neue', Arial, sans-serif", margin: "16px 0 2px", fontSize: "20px", letterSpacing: "-0.02em", fontWeight: "700" }}>{"Sumant "}<span className="ph">[Surname]</span></h3>
              <p style={{ margin: "0", fontSize: "15px", color: "#5F646B" }}><span className="ph">[Role]</span></p>
              <p style={{ margin: "10px 0 0", fontSize: "15px", color: "#3B3F45" }}><span className="ph">[One line: what they handle on a project]</span></p>
              <a href="#" style={{ fontSize: "15px" }}>LinkedIn</a>
            </article>
          </div>
        </div>
      </section>
      <section aria-labelledby="how-h" style={{ maxWidth: "1200px", margin: "0 auto", padding: "88px 24px" }}>
        <h2 id="how-h" style={{ fontFamily: "'Archivo', 'Helvetica Neue', Arial, sans-serif", margin: "0 0 40px", fontSize: "36px", letterSpacing: "-0.02em", fontWeight: "700" }}>How we work</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", columnGap: "48px", borderTop: "1.5px solid #1F2328" }}>
          <div style={{ padding: "24px 0", borderBottom: "1px solid #D5DEDC" }}>
            <h3 style={{ fontFamily: "'Archivo', 'Helvetica Neue', Arial, sans-serif", margin: "0 0 8px", fontSize: "20px", fontWeight: "700" }}>Fixed scope, in writing</h3>
            <p style={{ margin: "0", color: "#3B3F45" }}>What we agree in the proposal is what we deliver and what you pay, unless you ask for more.</p>
          </div>
          <div style={{ padding: "24px 0", borderBottom: "1px solid #D5DEDC" }}>
            <h3 style={{ fontFamily: "'Archivo', 'Helvetica Neue', Arial, sans-serif", margin: "0 0 8px", fontSize: "20px", fontWeight: "700" }}>You own everything</h3>
            <p style={{ margin: "0", color: "#3B3F45" }}>Domain, hosting and code are registered to you. No lock-in.</p>
          </div>
          <div style={{ padding: "24px 0", borderBottom: "1px solid #D5DEDC" }}>
            <h3 style={{ fontFamily: "'Archivo', 'Helvetica Neue', Arial, sans-serif", margin: "0 0 8px", fontSize: "20px", fontWeight: "700" }}>Same team before and after</h3>
            <p style={{ margin: "0", color: "#3B3F45" }}>The people who build your site are the ones who maintain it.</p>
          </div>
          <div style={{ padding: "24px 0", borderBottom: "1px solid #D5DEDC" }}>
            <h3 style={{ fontFamily: "'Archivo', 'Helvetica Neue', Arial, sans-serif", margin: "0 0 8px", fontSize: "20px", fontWeight: "700" }}>Plain language</h3>
            <p style={{ margin: "0", color: "#3B3F45" }}>No jargon. A written update every Friday, and calls in your time zone.</p>
          </div>
        </div>
      </section>
      <section aria-labelledby="sister-h" style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 24px 88px" }}>
        <div style={{ borderTop: "1.5px solid #1F2328", paddingTop: "40px", display: "flex", flexWrap: "wrap", gap: "40px", alignItems: "center" }}>
          <div style={{ flex: "1 1 420px", minWidth: "0" }}>
            <p style={{ margin: "0 0 8px", fontFamily: "'IBM Plex Mono', monospace", fontSize: "13px", textTransform: "uppercase", letterSpacing: "0.08em", color: "#0F766E" }}>Sister company</p>
            <h2 id="sister-h" style={{ fontFamily: "'Archivo', 'Helvetica Neue', Arial, sans-serif", margin: "0 0 12px", fontSize: "32px", letterSpacing: "-0.02em", fontWeight: "700" }}>Need the brand and content too? That's Kann Studios.</h2>
            <p style={{ margin: "0 0 20px", color: "#3B3F45" }}>Kann Studios is our sister company for creative and media marketing. They handle branding, video, motion graphics and ad campaigns. Canasa builds the website; Kann Studios makes what goes on it and brings people to it. You can hire either one, or both with one point of contact.</p>
            <a href="https://kannstudios.in" style={{ fontWeight: "500" }}>Visit kannstudios.in</a>
          </div>
          <div style={{ flex: "1 1 420px", minWidth: "0", border: "1px solid #D5DEDC" }}>
            <div style={{ aspectRatio: "16 / 10" }}>
              <img src="/images/kann-studios.png" alt="Kann Studios home page: We transform ideas into brand growth" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top", display: "block" }} />
            </div>
          </div>
        </div>
      </section>
      <section aria-label="Visit us" style={{ background: "#1F2328", color: "#F3F6F6" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "72px 24px", display: "flex", flexWrap: "wrap", gap: "32px", alignItems: "center", justifyContent: "space-between" }}>
          <div>
            <p style={{ margin: "0 0 8px", fontSize: "28px", fontWeight: "600", letterSpacing: "-0.02em" }}>Talk to the people who'd build your site.</p>
            <p style={{ margin: "0", color: "#A6A9AE" }}>Calls available during US Eastern and UK business hours.</p>
          </div>
          <Link href="/contact" style={{ background: "#0F766E", color: "#FFFFFF", textDecoration: "none", fontWeight: "500", padding: "16px 26px", minHeight: "44px", boxSizing: "border-box", display: "inline-flex", alignItems: "center" }}>Book a call</Link>
        </div>
      </section>
    </main>
  );
}
