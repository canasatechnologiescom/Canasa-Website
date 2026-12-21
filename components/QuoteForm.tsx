'use client';

import { useEnquiry } from './useEnquiry';

export default function QuoteForm() {
  const { status, message, onSubmit } = useEnquiry('home');
  return (
  <form onSubmit={onSubmit} noValidate={false} aria-label="Quote request" style={{ flex: "1 1 480px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "20px" }}>
    <div aria-hidden="true" style={{ position: "absolute", left: "-10000px", width: "1px", height: "1px", overflow: "hidden" }}><label>Leave this empty<input type="text" name="website_hp" tabIndex={-1} autoComplete="off" /></label></div>
    <label style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "14px", color: "#D0D2D5" }}>
      Your name
      <input type="text" name="name" autoComplete="name" required style={{ font: "inherit", fontSize: "16px", padding: "12px", minHeight: "44px", boxSizing: "border-box", background: "#2A2F35", color: "#F3F6F6", border: "1px solid #4A4E55" }} />
    </label>
    <label style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "14px", color: "#D0D2D5" }}>
      Work email
      <input type="email" name="email" autoComplete="email" required style={{ font: "inherit", fontSize: "16px", padding: "12px", minHeight: "44px", boxSizing: "border-box", background: "#2A2F35", color: "#F3F6F6", border: "1px solid #4A4E55" }} />
    </label>
    <label style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "14px", color: "#D0D2D5" }}>
      What do you need?
      <select name="service" style={{ font: "inherit", fontSize: "16px", padding: "12px", minHeight: "44px", background: "#2A2F35", color: "#F3F6F6", border: "1px solid #4A4E55" }}>
        <option>New website</option>
        <option>eCommerce store</option>
        <option>Maintenance for an existing site</option>
        <option>Integration or IT work</option>
      </select>
    </label>
    <label style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "14px", color: "#D0D2D5" }}>
      When do you want to launch?
      <select name="when" style={{ font: "inherit", fontSize: "16px", padding: "12px", minHeight: "44px", background: "#2A2F35", color: "#F3F6F6", border: "1px solid #4A4E55" }}>
        <option>Within a month</option>
        <option>1–3 months</option>
        <option>Just exploring</option>
      </select>
    </label>
    <label style={{ gridColumn: "1 / -1", display: "flex", flexDirection: "column", gap: "6px", fontSize: "14px", color: "#D0D2D5" }}>
      A few lines about the project
      <textarea name="message" rows={4} style={{ font: "inherit", fontSize: "16px", padding: "12px", background: "#2A2F35", color: "#F3F6F6", border: "1px solid #4A4E55" }}></textarea>
    </label>
    <button type="submit" disabled={status === "sending"} style={{ gridColumn: "1 / -1", justifySelf: "start", font: "inherit", fontWeight: "500", background: "#0F766E", color: "#FFFFFF", border: "0", padding: "16px 28px", minHeight: "44px", cursor: "pointer" }}>{status === "sending" ? "Sending…" : "Send and book a call"}</button>
    {message && <p role="status" aria-live="polite" style={{ gridColumn: "1 / -1", margin: "0", fontSize: "15px", color: status === "error" ? "#FF8A80" : "#5EEAD4" }}>{message}</p>}
  </form>
  );
}
