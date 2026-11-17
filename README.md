# cpa-stars.com — Next.js

The CPA Stars website, rebuilt from WordPress (Litho theme + Elementor Pro) as a clean Next.js 16 app. The design follows the old site; nothing from Elementor is used. URLs and SEO tags are kept. Hosted on Vercel.

## Run locally

```bash
pnpm install
cp .env.example .env.local   # fill in the mail settings to test the forms
pnpm dev                     # http://localhost:3000
```

`pnpm build && pnpm start` runs the production build. `pnpm check` = lint + type check + build (the same as CI).

## Structure

| Path | What |
|---|---|
| `src/app/` | Pages (`page.tsx` per URL), `api/forms` (form handler), sitemap, robots |
| `src/components/layout/` | Header (menu, "Join" popup) and footer |
| `src/components/sections/` | Page sections: hero, orbit images, steps, portfolio… |
| `src/components/ui/` | Small building blocks: section heading, arrow list, flip card, rotating word, bubbles |
| `src/components/forms/` | Forms: shared `Form` + fields, contact / registration forms |
| `src/components/popup/` | Request popups ("Join", "Start now") |
| `src/content/` | SEO data per URL (`seo.json`), blog posts and legal texts (Markdown) |
| `src/styles/_tokens.scss` | Colors, container, breakpoints (`@use 'tokens' as *;` in any module) |
| `public/images/` | Images (only the ones the site uses) |

## Forms

All forms post to `/api/forms/` and send an email to `ADMIN_EMAIL` (info@cpa-stars.com, as on WordPress), via SMTP or Gmail OAuth — see `.env.example`.
The build does not need these variables; without them the site works, the forms answer with an error and the server logs a `[forms] … will NOT be sent` warning at start.

Before switching the domain: add `include:_spf.google.com` to the SPF record of cpa-stars.com if the mail is sent through Google (today SPF only lists Hostinger).

## Deploy (Vercel)

1. Import the GitHub repository in Vercel (framework: Next.js, package manager pnpm is detected from `pnpm-lock.yaml`).
2. Add the environment variables from `.env.example`.
3. Check the `*.vercel.app` preview, then point the domain to Vercel (only the website records; keep the Google MX/TXT records).
