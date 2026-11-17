import { NextResponse } from 'next/server';

import { FORM_TYPES, SUBJECTS, formSchemas, type FormType } from '@/lib/forms/schemas';
import { escapeHtml, sendAdminMail } from '@/lib/mail';

export const runtime = 'nodejs';

const ARRAY_FIELDS = new Set(['goals', 'regions', 'trafficSources', 'geo']);

const LABELS: Record<string, string> = {
  name: 'Name',
  email: 'Email',
  phone: 'Phone',
  country: 'Country',
  company: 'Company',
  website: 'Website',
  role: 'Role',
  budget: 'Advertising budget',
  industry: 'Industry',
  goals: 'Primary goals',
  regions: 'Target regions',
  trafficSources: 'Traffic sources',
  preferredIndustries: 'Preferred industries',
  geo: 'GEO',
  monthlyTraffic: 'Monthly traffic',
  monetization: 'Monetization method',
  additionalTools: 'Additional tools',
  message: 'Message',
  consent: 'Accepted terms',
};

export async function POST(request: Request) {
  let data: FormData;
  try {
    data = await request.formData();
  } catch {
    return NextResponse.json({ message: 'Invalid request.' }, { status: 400 });
  }

  // Honeypot filled in -> a bot. Pretend success so it does not retry.
  if (String(data.get('website_url') ?? '').trim()) return NextResponse.json({ message: 'ok' });

  const type = String(data.get('type') ?? '') as FormType;
  if (!FORM_TYPES.includes(type)) return NextResponse.json({ message: 'Unknown form.' }, { status: 400 });

  const raw: Record<string, string | string[]> = {};
  for (const key of Object.keys(LABELS)) {
    if (ARRAY_FIELDS.has(key)) raw[key] = data.getAll(key).map(String);
    else if (data.has(key)) raw[key] = String(data.get(key));
  }

  const parsed = formSchemas[type].safeParse(raw);
  if (!parsed.success) {
    return NextResponse.json({ message: 'Validation failed.', issues: parsed.error.issues }, { status: 400 });
  }
  const values = parsed.data as Record<string, string | string[]>;

  const rows = Object.entries(values)
    .filter(([, v]) => (Array.isArray(v) ? v.length : v))
    .map(([k, v]) => `<p><strong>${escapeHtml(LABELS[k] ?? k)}:</strong> ${escapeHtml(Array.isArray(v) ? v.join(', ') : v)}</p>`)
    .join('\n');

  try {
    await sendAdminMail({
      subject: SUBJECTS[type],
      html: `<h2>${escapeHtml(SUBJECTS[type])}</h2>\n${rows}`,
      replyTo: typeof values.email === 'string' ? values.email : undefined,
    });
    return NextResponse.json({ message: 'ok' });
  } catch (error) {
    console.error('Form mail failed:', error instanceof Error ? error.message : error);
    return NextResponse.json({ message: 'Failed to send.' }, { status: 500 });
  }
}
