import 'server-only';

import { getMailConfig } from './mail-config';

// Form emails go through the Brevo transactional email API (BREVO_API_KEY, ADMIN_EMAIL, FROM_EMAIL).
// The sender address must belong to a domain authenticated in Brevo (cpa-stars.com is).

export function escapeHtml(text: unknown): string {
  return String(text ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

/** "a@x.com, b@y.com" -> ["a@x.com", "b@y.com"] */
export function parseEmailList(value: string | undefined): string[] {
  return (value ?? '')
    .split(/[,\n;]/)
    .map((v) => v.trim())
    .filter(Boolean);
}

export async function sendAdminMail(opts: { subject: string; html: string; replyTo?: string }) {
  const { problems } = getMailConfig();
  if (problems.length) throw new Error(`Email is not configured: ${problems.join('; ')}`);

  const res = await fetch('https://api.brevo.com/v3/smtp/email', {
    method: 'POST',
    headers: { 'api-key': process.env.BREVO_API_KEY!.trim(), 'content-type': 'application/json', accept: 'application/json' },
    body: JSON.stringify({
      sender: { email: process.env.FROM_EMAIL!.trim(), name: 'CPA Stars' },
      to: parseEmailList(process.env.ADMIN_EMAIL).map((email) => ({ email })),
      ...(opts.replyTo ? { replyTo: { email: opts.replyTo } } : {}),
      subject: opts.subject,
      htmlContent: opts.html,
    }),
    signal: AbortSignal.timeout(15000),
  });
  if (!res.ok) throw new Error(`Brevo responded ${res.status}: ${(await res.text()).slice(0, 300)}`);
}
