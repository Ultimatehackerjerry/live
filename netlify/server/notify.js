import { escape } from './views.js';

// Quote enquiries are always stored in the database first. This then delivers the enquiry by email.
// Primary delivery: Netlify Forms ("case-enquiry", registered by public/__forms.html). Netlify emails each
// submission to the addresses set in the form's submission notifications.
// Optional extra delivery: Resend, when RESEND_API_KEY is set (optional LEAD_NOTIFY_EMAIL, MAIL_FROM).
const recipient = () => process.env.LEAD_NOTIFY_EMAIL || 'ultimateHjerry@hackermail.com';
const clean = (text) => String(text).replace(/[\r\n]+/g, ' ').trim();

export async function notifyLead(lead, serviceLabel, origin) {
  const results = await Promise.all([origin ? forwardToNetlifyForms(lead, serviceLabel, origin) : false, sendWithResend(lead, serviceLabel)]);
  return results.some(Boolean);
}

async function forwardToNetlifyForms(lead, serviceLabel, origin) {
  const body = new URLSearchParams({
    'form-name': 'case-enquiry',
    subject: `New case: ${clean(serviceLabel)} - ${clean(lead.name)}`.slice(0, 150),
    service: clean(serviceLabel), name: clean(lead.name), email: clean(lead.email), phone: clean(lead.phone), company: clean(lead.company),
  });
  try {
    const response = await fetch(`${origin}/__forms.html`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: body.toString(),
      redirect: 'manual',
      signal: AbortSignal.timeout(8000),
    });
    if (response.status >= 400) {
      console.error(`Quote enquiry saved but Netlify Forms delivery failed (${response.status}).`);
      return false;
    }
    return true;
  } catch (error) {
    console.error('Quote enquiry saved but Netlify Forms delivery failed:', error instanceof Error ? error.message : error);
    return false;
  }
}

async function sendWithResend(lead, serviceLabel) {
  const key = process.env.RESEND_API_KEY;
  if (!key) return false;
  const rows = [['Service', serviceLabel], ['Name', lead.name], ['Email', lead.email], ['Phone', lead.phone], ['Company', lead.company]];
  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: process.env.MAIL_FROM || 'Ultimate Hacker Jerry <onboarding@resend.dev>',
        to: [recipient()],
        reply_to: clean(lead.email),
        subject: `New quote enquiry: ${clean(serviceLabel)} - ${clean(lead.name)}`.slice(0, 150),
        text: `${rows.map(([label, value]) => `${label}: ${clean(value)}`).join('\n')}\n\nSent from the Ultimate Hacker Jerry website. Reply to this email to respond to the enquirer.`,
        html: `<h2>New quote enquiry</h2><table cellpadding="6">${rows.map(([label, value]) => `<tr><th align="left">${label}</th><td>${escape(clean(value))}</td></tr>`).join('')}</table><p>Reply to this email to respond to the enquirer.</p>`,
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) {
      console.error(`Quote enquiry saved but email failed (${response.status}): ${(await response.text()).slice(0, 300)}`);
      return false;
    }
    return true;
  } catch (error) {
    console.error('Quote enquiry saved but email failed:', error instanceof Error ? error.message : error);
    return false;
  }
}
