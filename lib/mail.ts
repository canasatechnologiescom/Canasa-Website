import nodemailer from 'nodemailer';
import type { Enquiry } from './enquiry';

/**
 * Sends a notification email for a new enquiry.
 * Skipped (with a console warning) when SMTP settings are missing, so the site
 * still works locally with only MongoDB configured.
 */
export async function sendEnquiryEmail(e: Enquiry) {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, ENQUIRY_TO, ENQUIRY_FROM } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS || !ENQUIRY_TO) {
    console.warn('[mail] SMTP not configured — enquiry saved but no email sent.');
    return false;
  }

  const port = Number(SMTP_PORT || 465);
  const transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port,
    secure: port === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });

  const rows: [string, string][] = [
    ['Name', e.name],
    ['Email', e.email],
    ['Company', e.company],
    ['Phone / WhatsApp', e.phone],
    ['Current website', e.site],
    ['Needs', e.services.join(', ')],
    ['Launch', e.when],
    ['Email updates', e.updates ? 'Yes' : 'No'],
    ['Form', e.source],
  ];
  const text = rows.filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`).join('\n') + `\n\n${e.message}`;
  const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);
  const html =
    '<table cellpadding="6" style="font-family:Arial,sans-serif;font-size:14px">' +
    rows.filter(([, v]) => v).map(([k, v]) => `<tr><td style="color:#5F646B">${k}</td><td><b>${esc(v)}</b></td></tr>`).join('') +
    `</table><p style="font-family:Arial,sans-serif;font-size:14px;white-space:pre-wrap">${esc(e.message)}</p>`;

  await transporter.sendMail({
    from: ENQUIRY_FROM || SMTP_USER,
    to: ENQUIRY_TO,
    replyTo: e.email,
    subject: `New enquiry from ${e.name}${e.company ? ` (${e.company})` : ''}`,
    text,
    html,
  });
  return true;
}
