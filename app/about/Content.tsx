import Link from 'next/link';

/* eslint-disable @next/next/no-img-element */
export default function About() {
  return (
    <main>
      <section aria-labelledby="h1" style={{ maxWidth: "1200px", margin: "0 auto", padding: "80px 24px 56px", display: "flex", flexWrap: "wrap", gap: "56px" }}>
        <div style={{ flex: "3 1 560px", minWidth: "0" }}>
          <h1 id="h1" style={{ fontStretch: "118%", fontFamily: "var(--sans)", margin: "0", fontSize: "clamp(36px, 4.6vw, 56px)", lineHeight: "1.08", letterSpacing: "-0.02em", fontWeight: "700" }}>A web team that's still answering after launch day.</h1>
          <p style={{ margin: "28px 0 0", fontSize: "19px", color: "#2F3E40", maxWidth: "640px" }}>{"Canasa Technologies started in April 2023 and builds websites for small and mid-sized businesses in the US and UK. "}<span className="ph">[One or two honest sentences on why you started it, in the founder's voice. For example: what you saw going wrong for small businesses and their websites.]</span></p>
        </div>
        <div style={{ flex: "2 1 340px", aspectRatio: "4 / 5", background: "#E2E7E3", border: "1px solid #BCC7C4", display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center", padding: "24px", boxSizing: "border-box" }}><span className="ph">[Real photo of the team or office, not stock]</span></div>
      </section>
      <section aria-label="Company facts" style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 24px 80px" }}>
        <dl style={{ margin: "0", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", borderTop: "1.5px solid #102A30", borderBottom: "1px solid #BCC7C4" }}>
          <div style={{ padding: "24px 24px 24px 0" }}>
            <dt style={{ fontSize: "14px", color: "#4C5A5C" }}>Founded</dt>
            <dd style={{ margin: "6px 0 0", fontSize: "32px", fontWeight: "600" }}>2023</dd>
          </div>
          <div style={{ padding: "24px 24px 24px 0" }}>
            <dt style={{ fontSize: "14px", color: "#4C5A5C" }}>Projects delivered</dt>
            <dd style={{ margin: "6px 0 0", fontSize: "32px", fontWeight: "600" }}><span className="ph">[N]</span></dd>
          </div>
          <div style={{ padding: "24px 24px 24px 0" }}>
            <dt style={{ fontSize: "14px", color: "#4C5A5C" }}>Clients on maintenance</dt>
            <dd style={{ margin: "6px 0 0", fontSize: "32px", fontWeight: "600" }}><span className="ph">[N]</span></dd>
          </div>
          <div style={{ padding: "24px 24px 24px 0" }}>
            <dt style={{ fontSize: "14px", color: "#4C5A5C" }}>Team</dt>
            <dd style={{ margin: "6px 0 0", fontSize: "32px", fontWeight: "600" }}>6 people</dd>
          </div>
        </dl>
      </section>
      <section aria-labelledby="team-h" style={{ background: "#ECEFEA", borderTop: "1px solid #BCC7C4", borderBottom: "1px solid #BCC7C4" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "88px 24px" }}>
          <h2 id="team-h" style={{ fontStretch: "118%", fontFamily: "var(--sans)", margin: "0 0 12px", fontSize: "36px", letterSpacing: "-0.02em", fontWeight: "700" }}>The people you'll work with</h2>
          <p style={{ margin: "0 0 40px", color: "#2F3E40", maxWidth: "620px" }}>Real names, real faces. The same people plan, build and look after your site.</p>
          <h3 style={{ margin: "0 0 20px", fontFamily: "var(--sans)", fontSize: "14px", fontWeight: "500", color: "#035063" }}>Leadership</h3>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "32px", marginBottom: "64px" }}>
            {LEADERSHIP.map((m) => <TeamCard key={m.first} member={m} />)}
          </div>
          <h3 style={{ margin: "0 0 20px", fontFamily: "var(--sans)", fontSize: "14px", fontWeight: "500", color: "#035063" }}>Delivery team</h3>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "32px" }}>
            {DELIVERY.map((m) => <TeamCard key={m.first} member={m} />)}
          </div>
        </div>
      </section>
      <section aria-labelledby="how-h" style={{ maxWidth: "1200px", margin: "0 auto", padding: "88px 24px" }}>
        <h2 id="how-h" style={{ fontStretch: "118%", fontFamily: "var(--sans)", margin: "0 0 40px", fontSize: "36px", letterSpacing: "-0.02em", fontWeight: "700" }}>How we work</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", columnGap: "48px", borderTop: "1.5px solid #102A30" }}>
          <div style={{ padding: "24px 0", borderBottom: "1px solid #BCC7C4" }}>
            <h3 style={{ fontFamily: "var(--sans)", margin: "0 0 8px", fontSize: "20px", fontWeight: "700" }}>Fixed scope, in writing</h3>
            <p style={{ margin: "0", color: "#2F3E40" }}>What we agree in the proposal is what we deliver and what you pay, unless you ask for more.</p>
          </div>
          <div style={{ padding: "24px 0", borderBottom: "1px solid #BCC7C4" }}>
            <h3 style={{ fontFamily: "var(--sans)", margin: "0 0 8px", fontSize: "20px", fontWeight: "700" }}>You own everything</h3>
            <p style={{ margin: "0", color: "#2F3E40" }}>Domain, hosting and code are registered to you. No lock-in.</p>
          </div>
          <div style={{ padding: "24px 0", borderBottom: "1px solid #BCC7C4" }}>
            <h3 style={{ fontFamily: "var(--sans)", margin: "0 0 8px", fontSize: "20px", fontWeight: "700" }}>Same team before and after</h3>
            <p style={{ margin: "0", color: "#2F3E40" }}>The people who build your site are the ones who maintain it.</p>
          </div>
          <div style={{ padding: "24px 0", borderBottom: "1px solid #BCC7C4" }}>
            <h3 style={{ fontFamily: "var(--sans)", margin: "0 0 8px", fontSize: "20px", fontWeight: "700" }}>Plain language</h3>
            <p style={{ margin: "0", color: "#2F3E40" }}>No jargon. A written update every Friday, and calls in your time zone.</p>
          </div>
        </div>
      </section>
      <section aria-labelledby="sister-h" style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 24px 88px" }}>
        <div style={{ borderTop: "1.5px solid #102A30", paddingTop: "40px", display: "flex", flexWrap: "wrap", gap: "40px", alignItems: "center" }}>
          <div style={{ flex: "1 1 420px", minWidth: "0" }}>
            <p style={{ margin: "0 0 8px", fontFamily: "var(--sans)", fontSize: "14px", color: "#035063" }}>Sister company</p>
            <h2 id="sister-h" style={{ fontStretch: "118%", fontFamily: "var(--sans)", margin: "0 0 12px", fontSize: "32px", letterSpacing: "-0.02em", fontWeight: "700" }}>Need the brand and content too? That's Kann Studios.</h2>
            <p style={{ margin: "0 0 20px", color: "#2F3E40" }}>Kann Studios is our sister company for creative and media marketing. They handle branding, video, motion graphics and ad campaigns. Canasa builds the website; Kann Studios makes what goes on it and brings people to it. You can hire either one, or both with one point of contact.</p>
            <a href="https://kannstudios.in" style={{ fontWeight: "500" }}>Visit kannstudios.in</a>
          </div>
          <div style={{ flex: "1 1 420px", minWidth: "0", border: "1px solid #BCC7C4" }}>
            <div style={{ aspectRatio: "16 / 10" }}>
              <img src="/images/kann-studios.webp" alt="Kann Studios home page: We transform ideas into brand growth" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top", display: "block" }} />
            </div>
          </div>
        </div>
      </section>
      <section aria-label="Visit us" style={{ background: "#023B49", color: "#F2F5F4" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "72px 24px", display: "flex", flexWrap: "wrap", gap: "32px", alignItems: "center", justifyContent: "space-between" }}>
          <div>
            <p style={{ margin: "0 0 8px", fontSize: "28px", fontWeight: "600", letterSpacing: "-0.02em" }}>Talk to the people who'd build your site.</p>
            <p style={{ margin: "0", color: "#A9C3C7" }}>Calls available during US Eastern and UK business hours.</p>
          </div>
          <Link href="/contact" style={{ background: "#FFFFFF", color: "#023B49", textDecoration: "none", fontWeight: "500", padding: "16px 26px", minHeight: "44px", boxSizing: "border-box", display: "inline-flex", alignItems: "center" }}>Book a call</Link>
        </div>
      </section>
    </main>
  );
}

type Member = { first: string; last?: string; role: string; line: string; photo?: string; linkedin?: string };

// Ordered by seniority. Photos live in public/team/ (square, 800×800). Add a LinkedIn URL to show the link; leave `last` empty to show a [Surname] placeholder.
const LEADERSHIP: Member[] = [
  { first: 'Kanav', last: 'Bansal', photo: '/team/kanav-bansal.jpg', role: 'Founder & Lead Project Manager', line: 'Sets company direction, owns client relationships and signs off scope, timelines and delivery.' },
  { first: 'Sumant', last: 'Bansal', photo: '/team/sumant-bansal.jpg', role: 'Co-Founder & Project Manager', line: 'Runs day-to-day delivery: plans sprints, tracks progress and sends the Friday update.' },
  { first: 'Naman', last: 'Chaudhary', photo: '/team/naman-chaudhary.jpg', role: 'Lead Technology Consultant', line: 'Leads technical architecture, chooses the stack and reviews every build before launch.' },
];

const DELIVERY: Member[] = [
  { first: 'Preetika', photo: '/team/preetika.jpg', role: 'Senior Technical Executive', line: 'Coordinates technical tasks across projects and handles post-launch support and maintenance.' },
  { first: 'Yashika', photo: '/team/yashika.jpg', role: 'Full-Stack Developer', line: 'Builds front ends and back ends: pages, APIs, databases and integrations.' },
  { first: 'Yeshu', last: 'Sehgal', photo: '/team/yeshu-sehgal.jpg', role: 'Technical Executive', line: 'Handles site updates, content changes, testing and day-to-day technical requests.' },
];

function TeamCard({ member: m }: { member: Member }) {
  return (
    <article>
      {m.photo ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={m.photo} alt={`${m.first}${m.last ? ' ' + m.last : ''}, ${m.role}`} width={800} height={800} loading="lazy" style={{ display: "block", width: "100%", height: "auto", aspectRatio: "1 / 1", objectFit: "cover", background: "#E2E7E3" }} />
      ) : (
        <div style={{ aspectRatio: "1 / 1", background: "#E2E7E3", display: "flex", alignItems: "center", justifyContent: "center" }}><span className="ph">[Photo]</span></div>
      )}
      <h4 style={{ fontFamily: "var(--sans)", margin: "16px 0 2px", fontSize: "20px", letterSpacing: "-0.02em", fontWeight: "700" }}>
        {m.first} {m.last ? m.last : <span className="ph">[Surname]</span>}
      </h4>
      <p style={{ margin: "0", fontSize: "15px", color: "#035063", fontWeight: "600" }}>{m.role}</p>
      <p style={{ margin: "10px 0 0", fontSize: "15px", color: "#2F3E40" }}>{m.line}</p>
      {m.linkedin ? <a href={m.linkedin} style={{ fontSize: "15px" }}>LinkedIn</a> : null}
    </article>
  );
}
