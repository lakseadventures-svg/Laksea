# Lak Sea Adventures

Website for [Lak Sea Adventures](https://lakseadventures.com), a PADI Dive Resort on Agatti Island, Lakshadweep.

Built with Next.js (App Router), React, TypeScript and Tailwind CSS. Every page is prerendered to static HTML, and it deploys on Vercel.

## Run it locally

Requires Node.js 20.9 or newer.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run lint
```

## Where things live

| Path | What it holds |
|---|---|
| `app/` | Routes. Each folder is a URL, e.g. `app/courses/[slug]/page.tsx` renders `/courses/<slug>`. Blog articles use the root route `app/[slug]`. |
| `lib/site.ts` | Business details (phone, WhatsApp, email, address, socials) and navigation. Change contact info here only. |
| `lib/seo.ts` | Page metadata and schema.org helpers. |
| `lib/content/` | Site content as typed data: courses, packages, articles, team, gallery, legal text. |
| `components/ui/` | Shared building blocks: page hero, sections, buttons, FAQ, wave divider. |
| `components/layout/` | Header, footer, floating contact button. |
| `public/` | Images, video, favicons and the web manifest. |

## Common edits

- **Change a price or course detail:** edit `lib/content/courses.ts` (and `course-details.ts`).
- **Add a blog article:** add a file in `lib/content/articles/` and list it in `lib/content/articles/index.ts`. The sitemap and blog index pick it up automatically.
- **Change phone, email or WhatsApp number:** edit `lib/site.ts`.

## How enquiries work

Enquiry forms and "Book" buttons open WhatsApp with the details pre-filled. No server or API key is needed.

## SEO

- The sitemap (`/sitemap.xml`) and `robots.txt` are generated from `app/sitemap.ts` and `app/robots.ts`.
- Old `.html` URLs and the old instructor-story slug redirect permanently (`next.config.ts`).
- Google Tag Manager (`GTM-WJGJ4XM6`) loads on every page from the root layout.
