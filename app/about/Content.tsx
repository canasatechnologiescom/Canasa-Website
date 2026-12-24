import { WHATSAPP_URL } from '@/lib/site';
import WaIcon from '@/components/WaIcon';
import Link from 'next/link';
import LiveSitePreview from '@/components/LiveSitePreview';

/* eslint-disable @next/next/no-img-element */
export default function About() {
  return (
    <main>
      <section aria-labelledby="h1" className="sec-t sec-b" style={{ maxWidth: "1200px", margin: "0 auto", padding: "80px 24px 56px", display: "flex", flexWrap: "wrap", gap: "56px" }}>
        <div style={{ flex: "3 1 560px", minWidth: "0" }}>
          <h1 id="h1" style={{ fontStretch: "118%", fontFamily: "var(--sans)", margin: "0", fontSize: "clamp(36px, 4.6vw, 56px)", lineHeight: "1.08", letterSpacing: "-0.02em", fontWeight: "700" }}>A web team that's still answering after launch day.</h1>
          <p style={{ margin: "28px 0 0", fontSize: "19px", color: "#2F3E40", maxWidth: "640px" }}>{"Canasa Technologies started in April 2023 and builds websites for small and mid-sized businesses in the US and UK."}</p>
          <p style={{ margin: "16px 0 0", fontSize: "19px", color: "#2F3E40", maxWidth: "640px" }}>{"We started it after seeing how many small businesses were stuck with outdated websites, poor user experiences, and options that were either too expensive or too complicated. We wanted to close that gap: professional, modern websites that any business can afford, so they can build a stronger online presence and grow."}</p>
        </div>
        <figure style={{ flex: "2 1 380px", margin: "0", minWidth: "0" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/team/team-at-work.webp" alt="Canasa Technologies developers working on laptops at our office in New Delhi" width={1280} height={854} loading="eager" fetchPriority="high" style={{ display: "block", width: "100%", height: "auto", background: "#E2E7E3" }} />
          <figcaption style={{ marginTop: "10px", fontSize: "14px", color: "#4C5A5C" }}>The delivery team at work in our New Delhi office.</figcaption>
        </figure>
      </section>
      <section aria-label="Company facts" className="sec-b" style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 24px 80px" }}>
        <dl className="stats" style={{ margin: "0", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", borderTop: "1.5px solid #102A30", borderBottom: "1px solid #BCC7C4" }}>
          <div style={{ padding: "24px 24px 24px 0" }}>
            <dt style={{ fontSize: "14px", color: "#4C5A5C" }}>Founded</dt>
            <dd style={{ margin: "6px 0 0", fontSize: "32px", fontWeight: "600" }}>2023</dd>
          </div>
          <div style={{ padding: "24px 24px 24px 0" }}>
            <dt style={{ fontSize: "14px", color: "#4C5A5C" }}>Projects delivered</dt>
            <dd style={{ margin: "6px 0 0", fontSize: "32px", fontWeight: "600" }}>40+</dd>
          </div>
          <div style={{ padding: "24px 24px 24px 0" }}>
            <dt style={{ fontSize: "14px", color: "#4C5A5C" }}>Clients on maintenance</dt>
            <dd style={{ margin: "6px 0 0", fontSize: "32px", fontWeight: "600" }}>8+</dd>
          </div>
          <div style={{ padding: "24px 24px 24px 0" }}>
            <dt style={{ fontSize: "14px", color: "#4C5A5C" }}>Team</dt>
            <dd style={{ margin: "6px 0 0", fontSize: "32px", fontWeight: "600" }}>6 people</dd>
          </div>
        </dl>
      </section>
      <section aria-labelledby="team-h" style={{ background: "#ECEFEA", borderTop: "1px solid #BCC7C4", borderBottom: "1px solid #BCC7C4" }}>
        <div className="sec-t sec-b" style={{ maxWidth: "1200px", margin: "0 auto", padding: "88px 24px" }}>
          <h2 id="team-h" style={{ fontStretch: "118%", fontFamily: "var(--sans)", margin: "0 0 12px", fontSize: "36px", letterSpacing: "-0.02em", fontWeight: "700" }}>The people you'll work with</h2>
          <p style={{ margin: "0 0 40px", color: "#2F3E40", maxWidth: "620px" }}>Real names, real faces. The same people plan, build and look after your site.</p>
          <h3 style={{ margin: "0 0 12px", fontFamily: "var(--sans)", fontSize: "15px", fontWeight: "600", color: "#035063" }}>Leadership</h3>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 320px), 1fr))", columnGap: "40px", borderTop: "1.5px solid #102A30", marginBottom: "56px" }}>
            {LEADERSHIP.map((m) => <TeamCard key={m.first} member={m} />)}
          </div>
          <h3 style={{ margin: "0 0 12px", fontFamily: "var(--sans)", fontSize: "15px", fontWeight: "600", color: "#035063" }}>Delivery team</h3>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 320px), 1fr))", columnGap: "40px", borderTop: "1.5px solid #102A30" }}>
            {DELIVERY.map((m) => <TeamCard key={m.first} member={m} />)}
          </div>
        </div>
      </section>
      <section aria-labelledby="how-h" className="sec-t sec-b" style={{ maxWidth: "1200px", margin: "0 auto", padding: "88px 24px" }}>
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
      <section aria-labelledby="sister-h" className="sec-b" style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 24px 88px" }}>
        <div style={{ borderTop: "1.5px solid #102A30", paddingTop: "40px", display: "flex", flexWrap: "wrap", gap: "40px", alignItems: "center" }}>
          <div style={{ flex: "1 1 420px", minWidth: "0" }}>
            <p style={{ margin: "0 0 8px", fontFamily: "var(--sans)", fontSize: "14px", color: "#035063" }}>Sister company</p>
            <h2 id="sister-h" style={{ fontStretch: "118%", fontFamily: "var(--sans)", margin: "0 0 12px", fontSize: "32px", letterSpacing: "-0.02em", fontWeight: "700" }}>Need the brand and content too? That's Kann Studios.</h2>
            <p style={{ margin: "0 0 20px", color: "#2F3E40" }}>Kann Studios is our sister company for creative and media marketing. They handle branding, video, motion graphics and ad campaigns. Canasa builds the website; Kann Studios makes what goes on it and brings people to it. You can hire either one, or both with one point of contact.</p>
            <a href="https://kannstudios.in" style={{ fontWeight: "500" }}>Visit kannstudios.in</a>
          </div>
          <div style={{ flex: "1 1 420px", minWidth: "0" }}>
            <LiveSitePreview url="https://kannstudios.in/" title="Live preview of the Kann Studios website" />
          </div>
        </div>
      </section>
      <section aria-label="Visit us" style={{ background: "#023B49", color: "#F2F5F4" }}>
        <div className="sec-t sec-b" style={{ maxWidth: "1200px", margin: "0 auto", padding: "72px 24px", display: "flex", flexWrap: "wrap", gap: "32px", alignItems: "center", justifyContent: "space-between" }}>
          <div>
            <p style={{ margin: "0 0 8px", fontSize: "28px", fontWeight: "600", letterSpacing: "-0.02em" }}>Talk to the people who'd build your site.</p>
            <p style={{ margin: "0", color: "#A9C3C7" }}>Calls available during US Eastern and UK business hours.</p>
          </div>
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" style={{ background: "#FFFFFF", color: "#023B49", textDecoration: "none", fontWeight: "500", padding: "16px 26px", minHeight: "44px", boxSizing: "border-box", display: "inline-flex", alignItems: "center", gap: "10px" }}><WaIcon />Chat with us on WhatsApp</a>
        </div>
      </section>
    </main>
  );
}

type Member = { first: string; last?: string; role: string; line: string; photo?: string; linkedin?: string };

// Ordered by seniority. Photos live in public/team/ (square, 800×800). Add a LinkedIn URL to show the link; leave `last` empty to show a [Surname] placeholder.
const LEADERSHIP: Member[] = [
  { first: 'Kanav', last: 'Bansal', photo: '/team/kanav-bansal.jpg', role: 'Founder & Lead Project Manager', line: 'Sets company direction, owns client relationships and signs off scope, timelines and delivery.' },
  { first: 'Sumant', last: 'Bansal', photo: '/team/sumant-bansal.jpg?v=2', role: 'Co-Founder & Business Consultant', line: 'Leads new business: talks to prospective clients, scopes their projects and writes the proposals.' },
  { first: 'Naman', last: 'Chaudhary', photo: '/team/naman-chaudhary.jpg', role: 'Lead Technology Consultant', line: 'Leads technical architecture, chooses the stack and reviews every build before launch.' },
];

const DELIVERY: Member[] = [
  { first: 'Yashika', photo: '/team/yashika.jpg', role: 'Full-Stack Developer', line: 'Builds front ends and back ends: pages, APIs, databases and integrations.' },
  { first: 'Yeshu', last: 'Sehgal', photo: '/team/yeshu-sehgal.jpg', role: 'Technical Executive', line: 'Handles site updates, content changes, testing and day-to-day technical requests.' },
  { first: 'Raj', last: 'Kashyap', photo: '/team/raj-kashyap.jpg', role: 'Technical Executive', line: 'Looks after sites after launch: support requests, fixes, updates and routine maintenance.' },
];

function TeamCard({ member: m }: { member: Member }) {
  const name = `${m.first}${m.last ? ' ' + m.last : ''}`;
  return (
    <article style={{ display: "grid", gridTemplateColumns: "104px 1fr", gap: "20px", alignItems: "start", padding: "24px 0", borderBottom: "1px solid #BCC7C4" }}>
      {m.photo ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={m.photo} alt={`${name}, ${m.role}`} width={208} height={208} loading="lazy" style={{ display: "block", width: "104px", height: "104px", objectFit: "cover", objectPosition: "center 30%", background: "#E2E7E3" }} />
      ) : (
        <div aria-hidden="true" style={{ width: "104px", height: "104px", background: "#E2E7E3", color: "#035063", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--sans)", fontSize: "30px", fontWeight: "700", fontStretch: "118%" }}>{m.first[0]}{m.last ? m.last[0] : ""}</div>
      )}
      <div style={{ minWidth: 0 }}>
        <h4 style={{ fontFamily: "var(--sans)", margin: "0 0 2px", fontSize: "18px", letterSpacing: "-0.01em", fontWeight: "700", fontStretch: "110%" }}>
          {name}
        </h4>
        <p style={{ margin: "0", fontFamily: "var(--sans)", fontSize: "14px", color: "#035063", fontWeight: "600" }}>{m.role}</p>
        <p style={{ margin: "8px 0 0", fontSize: "15px", lineHeight: "1.5", color: "#4C5A5C" }}>{m.line}</p>
        {m.linkedin ? <a href={m.linkedin} style={{ display: "inline-block", marginTop: "6px", fontSize: "14px" }}>LinkedIn</a> : null}
      </div>
    </article>
  );
}
