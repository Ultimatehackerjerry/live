import { escape } from './views.js';

// Quote enquiries are always stored in the database first. This then emails the enquiry to the team.
// Required environment variable: RESEND_API_KEY. Optional: LEAD_NOTIFY_EMAIL, MAIL_FROM.
const recipient = () => process.env.LEAD_NOTIFY_EMAIL || 'ultimateHjerry@hackermail.com';
const clean = (text) => String(text).replace(/[\r\n]+/g, ' ').trim();

export async function notifyLead(lead, serviceLabel) {
  const key = process.env.RESEND_API_KEY;
  if (!key) {
    console.error('Quote enquiry saved but not emailed: RESEND_API_KEY is not set.');
    return false;
  }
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
