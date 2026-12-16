# Asif Ali — Portfolio

Personal portfolio for Asif Ali, a full-stack software engineer in Dhaka. It
presents eight deployed projects, the engineering decisions behind the flagship
ones, a résumé, and a way to get in touch.

Live: set `NEXT_PUBLIC_SITE_URL` to your domain, or open the Vercel deployment.

## Stack

- **Framework** — Next.js 16 App Router, React 19, TypeScript
- **Styling** — Tailwind CSS v4 through `@tailwindcss/turbopack` (no PostCSS or
  Tailwind config file)
- **Motion** — CSS keyframes plus a single `IntersectionObserver` wrapper;
  fully neutralised under `prefers-reduced-motion`
- **Icons** — `lucide-react` and `react-icons`
- **Content** — typed data in `src/app/data/`, no CMS or database

## Routes

| Route | Purpose |
| --- | --- |
| `/` | Hero, flagship projects, experience timeline, capabilities, learning, CTA |
| `/about` | Positioning, quick facts, education |
| `/projects` | Full-stack and other projects, grouped |
| `/projects/[slug]` | Case study: overview, problem, features, implementation, impact, decisions |
| `/skills` | Primary stack plus grouped skills |
| `/resume` | On-page résumé and PDF download |
| `/contact` | Contact details, WhatsApp, and a server-validated form |
| `/sitemap.xml`, `/robots.txt`, `/opengraph-image` | SEO and social previews |

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000
```

Useful scripts:

```bash
npm run build      # production build
npm run start      # serve the production build
npm run lint       # eslint
npm run typecheck  # next typegen && tsc --noEmit
npm run resume     # regenerate public/resume.pdf from scripts/generate-resume.mjs
```

Route types are generated; run `npm run typecheck` (which runs `next typegen`
first) or `tsc` will fail on a clean checkout.

## Environment variables

Copy `.env.example` to `.env.local`:

| Variable | Required | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Production | Canonical URL for metadata, sitemap, and robots |
| `RESEND_API_KEY` | For email | Sends contact-form submissions through Resend |
| `CONTACT_TO_EMAIL` | No | Inbox that receives submissions (defaults to the site email) |
| `CONTACT_FROM_EMAIL` | No | Verified Resend sender (defaults to `onboarding@resend.dev`) |

On Vercel, `VERCEL_PROJECT_PRODUCTION_URL` is used automatically when
`NEXT_PUBLIC_SITE_URL` is not set. Without a Resend key, the contact form falls
back to opening the visitor's email client with the message pre-filled.

## Project structure

```text
src/app/
  components/      one server component per section, plus shared UI
  data/            projects.ts (projects) and site.ts (identity, contact, URL)
  lib/             metadata helper, motion helper, shared style tokens
  projects/[slug]/ case-study route
  api/contact/     contact form handler (validation, honeypot, rate limit)
```

Content lives in data files:

- `src/app/data/projects.ts` — the eight projects, their tech, metrics, and
  case-study copy. Case studies read from here.
- `src/app/data/site.ts` — name, role, contact details, social URLs, and the
  canonical site URL.

## Editing content

- **Projects:** add or edit an entry in `src/app/data/projects.ts`, then set
  `fullStackProjectSlugs` / `latestProjectSlugs` for grouping.
- **Screenshots:** place a real screenshot in `public/` and set `image`,
  `imageWidth`, and `imageHeight` on the project.
- **Résumé PDF:** edit `src/app/data/resume.ts` and the matching content in
  `scripts/generate-resume.mjs`, then run `npm run resume`. It writes
  `public/resume.pdf`.

## Deployment

Deploy on Vercel. Set `NEXT_PUBLIC_SITE_URL` to the custom domain and add the
Resend variables to enable email delivery. CI runs lint, typecheck, and build on
every push and pull request.
