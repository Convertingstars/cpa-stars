import 'server-only';
import sgMail from '@sendgrid/mail';

import { getMailConfig } from './mail-config';

// Form emails go through SendGrid, like on axelvior, kalipso and helios (SENDGRID_API_KEY, ADMIN_EMAIL, FROM_EMAIL).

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

  sgMail.setApiKey(process.env.SENDGRID_API_KEY!.trim());
  await sgMail.send({
    to: parseEmailList(process.env.ADMIN_EMAIL),
    from: { email: process.env.FROM_EMAIL!.trim(), name: 'CPA Stars' },
    replyTo: opts.replyTo,
    subject: opts.subject,
    html: opts.html,
  });
}
