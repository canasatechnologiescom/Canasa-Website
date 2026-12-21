'use client';

import { useEnquiry } from './useEnquiry';

export default function ContactForm() {
  const { status, message, onSubmit } = useEnquiry('contact');
  return (
  <form onSubmit={onSubmit} noValidate={false} aria-labelledby="form-h" style={{ flex: "1 1 480px", minWidth: "0", background: "#F3F8F7", border: "1px solid #D5DEDC", padding: "36px", boxSizing: "border-box", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "22px", alignSelf: "flex-start" }}>
    <div aria-hidden="true" style={{ position: "absolute", left: "-10000px", width: "1px", height: "1px", overflow: "hidden" }}><label>Leave this empty<input type="text" name="website_hp" tabIndex={-1} autoComplete="off" /></label></div>
    <h2 id="form-h" style={{ fontFamily: "'Archivo', 'Helvetica Neue', Arial, sans-serif", gridColumn: "1 / -1", margin: "0", fontSize: "24px", fontWeight: "700" }}>Tell us about your project</h2>
    <label style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "14px", fontWeight: "500" }}>
      Your name
      <input type="text" name="name" autoComplete="name" required style={{ font: "inherit", fontWeight: "400", fontSize: "16px", padding: "12px", minHeight: "44px", boxSizing: "border-box", border: "1px solid #8A8E94", background: "#FFFFFF" }} />
    </label>
    <label style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "14px", fontWeight: "500" }}>
      Company
      <input type="text" name="company" autoComplete="organization" style={{ font: "inherit", fontWeight: "400", fontSize: "16px", padding: "12px", minHeight: "44px", boxSizing: "border-box", border: "1px solid #8A8E94", background: "#FFFFFF" }} />
    </label>
    <label style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "14px", fontWeight: "500" }}>
      Phone or WhatsApp (optional)
      <input type="tel" name="phone" autoComplete="tel" style={{ font: "inherit", fontWeight: "400", fontSize: "16px", padding: "12px", minHeight: "44px", boxSizing: "border-box", border: "1px solid #8A8E94", background: "#FFFFFF" }} />
    </label>
    <label style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "14px", fontWeight: "500" }}>
      Work email
      <input type="email" name="email" autoComplete="email" required style={{ font: "inherit", fontWeight: "400", fontSize: "16px", padding: "12px", minHeight: "44px", boxSizing: "border-box", border: "1px solid #8A8E94", background: "#FFFFFF" }} />
    </label>
    <fieldset style={{ gridColumn: "1 / -1", margin: "0", padding: "0", border: "0" }}>
      <legend style={{ fontSize: "14px", fontWeight: "500", marginBottom: "10px" }}>What do you need?</legend>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
        <label style={{ display: "inline-flex", alignItems: "center", gap: "8px", border: "1px solid #8A8E94", padding: "10px 14px", minHeight: "44px", boxSizing: "border-box", fontSize: "15px" }}>
          <input type="checkbox" name="need" value="website" />
          New website
        </label>
        <label style={{ display: "inline-flex", alignItems: "center", gap: "8px", border: "1px solid #8A8E94", padding: "10px 14px", minHeight: "44px", boxSizing: "border-box", fontSize: "15px" }}>
          <input type="checkbox" name="need" value="ecommerce" />
          eCommerce store
        </label>
        <label style={{ display: "inline-flex", alignItems: "center", gap: "8px", border: "1px solid #8A8E94", padding: "10px 14px", minHeight: "44px", boxSizing: "border-box", fontSize: "15px" }}>
          <input type="checkbox" name="need" value="redesign" />
          Redesign
        </label>
        <label style={{ display: "inline-flex", alignItems: "center", gap: "8px", border: "1px solid #8A8E94", padding: "10px 14px", minHeight: "44px", boxSizing: "border-box", fontSize: "15px" }}>
          <input type="checkbox" name="need" value="maintenance" />
          Maintenance
        </label>
        <label style={{ display: "inline-flex", alignItems: "center", gap: "8px", border: "1px solid #8A8E94", padding: "10px 14px", minHeight: "44px", boxSizing: "border-box", fontSize: "15px" }}>
          <input type="checkbox" name="need" value="integration" />
          Integration / IT
        </label>
      </div>
    </fieldset>
    <label style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "14px", fontWeight: "500" }}>
      Your website now (if any)
      <input type="url" name="site" placeholder="https://" style={{ font: "inherit", fontWeight: "400", fontSize: "16px", padding: "12px", minHeight: "44px", boxSizing: "border-box", border: "1px solid #8A8E94", background: "#FFFFFF" }} />
    </label>
    <label style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "14px", fontWeight: "500" }}>
      When do you want to launch?
      <select name="when" style={{ font: "inherit", fontWeight: "400", fontSize: "16px", padding: "12px", minHeight: "44px", border: "1px solid #8A8E94", background: "#FFFFFF" }}>
        <option>Within a month</option>
        <option>1–3 months</option>
        <option>Just exploring</option>
      </select>
    </label>
    <label style={{ gridColumn: "1 / -1", display: "flex", flexDirection: "column", gap: "6px", fontSize: "14px", fontWeight: "500" }}>
      Anything else we should know?
      <textarea name="message" rows={5} style={{ font: "inherit", fontWeight: "400", fontSize: "16px", padding: "12px", border: "1px solid #8A8E94" }}></textarea>
    </label>
    <label style={{ gridColumn: "1 / -1", display: "flex", gap: "10px", alignItems: "flex-start", fontSize: "14px", color: "#3B3F45" }}>
      <input type="checkbox" name="updates" style={{ marginTop: "4px" }} />
      Send me occasional emails from Canasa Technologies about website tips. No spam, unsubscribe any time.
    </label>
    <button type="submit" disabled={status === "sending"} style={{ gridColumn: "1 / -1", font: "inherit", fontWeight: "500", background: "#0F766E", color: "#FFFFFF", border: "0", padding: "16px 28px", minHeight: "48px", cursor: "pointer" }}>{status === "sending" ? "Sending…" : "Send and book a call"}</button>
    <p style={{ gridColumn: "1 / -1", margin: "0", fontSize: "13px", color: "#5F646B" }}>{"We only use your details to reply to this enquiry. "}<a href="#">Privacy policy</a></p>
    {message && <p role="status" aria-live="polite" style={{ gridColumn: "1 / -1", margin: "0", fontSize: "15px", color: status === "error" ? "#B42318" : "#0F766E" }}>{message}</p>}
  </form>
  );
}
