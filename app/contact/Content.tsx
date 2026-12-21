import EnquiryForm from '@/components/ContactForm';

/* eslint-disable @next/next/no-img-element */
export default function Contact() {
  return (
    <main style={{ maxWidth: "1200px", margin: "0 auto", padding: "72px 24px 96px", display: "flex", flexWrap: "wrap", gap: "64px" }}>
      <div style={{ flex: "1 1 380px", minWidth: "0" }}>
        <h1 style={{ fontFamily: "'Archivo', 'Helvetica Neue', Arial, sans-serif", margin: "0", fontSize: "clamp(36px, 4.4vw, 52px)", lineHeight: "1.08", letterSpacing: "-0.02em", fontWeight: "700" }}>Tell us about your project.</h1>
        <p style={{ margin: "20px 0 40px", fontSize: "19px", color: "#3B3F45" }}>Fill in the form and we'll reply within one working day to book a short video call. Your written proposal follows within 2 working days of that call.</p>
        <dl style={{ margin: "0", borderTop: "1.5px solid #1F2328" }}>
          <div style={{ padding: "18px 0", borderBottom: "1px solid #D5DEDC", display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "8px" }}>
            <dt style={{ color: "#5F646B" }}>WhatsApp</dt>
            <dd style={{ margin: "0", fontWeight: "600" }}><a href="https://wa.me/919654907678?text=Hi%20Canasa%2C%20I%27d%20like%20to%20talk%20about%20a%20website%20project">Start a chat</a></dd>
          </div>
          <div style={{ padding: "18px 0", borderBottom: "1px solid #D5DEDC", display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "8px" }}>
            <dt style={{ color: "#5F646B" }}>Email</dt>
            <dd style={{ margin: "0", fontWeight: "600" }}><a href="mailto:hello@canasatechnologies.com">hello@canasatechnologies.com</a></dd>
          </div>
          <div style={{ padding: "18px 0", borderBottom: "1px solid #D5DEDC", display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "8px" }}>
            <dt style={{ color: "#5F646B" }}>Hours</dt>
            <dd style={{ margin: "0", fontWeight: "600", textAlign: "right" }}>Mon–Fri, 9am–5pm ET<br />and 9am–5pm UK</dd>
          </div>
          <div style={{ padding: "18px 0", borderBottom: "1px solid #D5DEDC", display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "8px" }}>
            <dt style={{ color: "#5F646B" }}>Prefer to pick a time?</dt>
            <dd style={{ margin: "0", fontWeight: "600" }}><a href="#">Open our calendar</a></dd>
          </div>
        </dl>
      </div>
      <EnquiryForm />
    </main>
  );
}
