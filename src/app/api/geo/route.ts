import { NextResponse } from 'next/server';

// Visitor's country by IP, as Vercel reports it (header x-vercel-ip-country), e.g. { country: "ua" }.
// Used to preselect the country in the registration form, like the old site did. Empty when unknown (local dev).
export const dynamic = 'force-dynamic';

export function GET(request: Request) {
  const country = (request.headers.get('x-vercel-ip-country') ?? '').trim().toLowerCase();
  return NextResponse.json({ country: /^[a-z]{2}$/.test(country) ? country : '' }, { headers: { 'Cache-Control': 'private, no-store' } });
}
