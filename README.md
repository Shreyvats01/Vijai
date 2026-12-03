# VijAI Robotics — website redesign

A complete, SEO-first rebuild of [vijai.info](https://vijai.info) for **VijAI Robotics**, the AI & Data Science institute in Haldwani, Uttarakhand.

- **Static & fast** — built with [Astro](https://astro.build); every page is pre-rendered HTML with ~2.5 KB of JavaScript in total.
- **Premium, conversion-focused UI** — dark editorial hero, clear course comparison, sticky enquiry form on course pages, mobile call/enquire bar.
- **Search-engine ready** — structured data, local SEO, unique metadata, sitemap and redirects that preserve existing Google rankings (details below).

## Quick start

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # outputs static site to dist/
npm run preview    # serve dist/ locally
npm run check:seo  # audit built pages (titles, descriptions, H1s, canonicals, JSON-LD, links)
```

Requires Node.js 22.23 or newer.

## Editing content

Almost everything lives in two data files — no HTML knowledge needed:

| What | Where |
| --- | --- |
| Phone, email, address, hours, rating, social links, form endpoint, analytics IDs | `src/data/site.ts` |
| Leadership team, FAQs, testimonials | `src/data/site.ts` |
| Courses: titles, fees, durations, modules, tools, FAQs, SEO titles & descriptions | `src/data/courses.ts` |

After changing course titles or durations, regenerate the social-share images:

```bash
npm i -D playwright && npx playwright install chromium   # one-time
node scripts/generate-assets.mjs
```

### Enquiry form
Set `formEndpoint` in `src/data/site.ts` to a form service URL (Formspree, Getform, Basin, your own API…). Until then the form opens a pre-filled email to `education@vijai.info`.

### Testimonials
Paste real, verbatim student reviews (with permission) into `testimonials` in `src/data/site.ts` and they replace the "student voice" themes on the home page. The site deliberately ships **no invented reviews**.

## Pages

| URL | Page |
| --- | --- |
| `/` | Home |
| `/courses/` | All courses + comparison table |
| `/ai-engineer-masters-program/` | AI Engineering master's program (new page) |
| `/data-scientist-masters-program/` | Data Scientist master's program |
| `/data-analyst-masters-program/` | Data Analyst master's program |
| `/machine-learning-advanced-program/` | Machine Learning Advanced |
| `/python-programming/` | Python Programming |
| `/big-data-hadoop-spark-developer/` | Big Data Hadoop & Spark |
| `/visualization-training/` | Data Visualization |
| `/about-us/` | About, mission, vision, leadership |
| `/contact-us/` | Contact, enquiry form, map |
| `/top-data-science-training-institute-in-haldwani/` | Local-SEO landing page |

## SEO features

- **URL continuity** — all existing course, about and contact URLs are kept *exactly*, so rankings and backlinks carry over. Retired WordPress URLs (`/courses-page/`, `/courses-2/`, `/elementor-5589/`, `/profile/`, old PDF brochures) 301-redirect to their new equivalents via `public/.htaccess` (Apache/cPanel), `public/_redirects` (Netlify/Cloudflare) and `vercel.json` (Vercel).
- **Structured data (JSON-LD)** on every page: `EducationalOrganization` + `LocalBusiness` (address, hours, phone, area served), `WebSite`, `WebPage`, `BreadcrumbList`; plus `Course` (with fee, duration and online/onsite `CourseInstance`s) and `FAQPage` on course pages, and `ItemList` on course listings.
- **Local SEO** — consistent NAP (name, address, phone) in the footer and schema, Haldwani/Uttarakhand keywords in titles, headings and copy, `geo` meta tags, Google Maps embed and directions links, and a dedicated Haldwani landing page.
- **Metadata** — unique title (≤ 60 chars) and meta description for every page, canonical URLs, Open Graph + Twitter cards with per-course share images, `en-IN` language.
- **Technical** — `sitemap-index.xml`, `robots.txt`, `llms.txt` for AI answer engines, semantic HTML (one H1 per page, logical heading order), accessible accordions with `<details>`, self-hosted preloaded fonts, inline SVG icons, lazy-loaded map, `prefers-reduced-motion` support, custom 404.

## Deployment

The `dist/` folder is a plain static website and can be hosted anywhere.

- **cPanel / shared hosting (Apache or LiteSpeed)** — run `npm run build` and upload the *contents* of `dist/` (including the hidden `.htaccess`) to `public_html/`.
- **Netlify / Cloudflare Pages** — build command `npm run build`, publish directory `dist`. `_redirects` and `_headers` are picked up automatically.
- **Vercel** — import the repo; `vercel.json` handles redirects and trailing slashes.

### Launch checklist

1. Verify the items in **Content to verify** below.
2. Deploy, then spot-check the old URLs (e.g. `/courses-page/`) redirect correctly.
3. Add the site to **Google Search Console** (put the verification code in `googleSiteVerification`), submit `https://vijai.info/sitemap-index.xml` and request indexing of the home and course pages.
4. Make the **Google Business Profile** name, address, phone, hours and website exactly match `src/data/site.ts`.
5. Optionally add a GA4 measurement ID (`ga4Id`) and Bing verification code.
6. Validate structured data with Google's [Rich Results Test](https://search.google.com/test/rich-results).
7. Add real photos (centre, classroom, team) — they boost trust and image search. Place them in `src/assets/` and use Astro's `<Image />` component for automatic optimisation.

## Content to verify

The live site could not be opened directly while building this redesign, so its content was compiled from the pages that search engines have indexed for vijai.info (some up to ~2–3 years old). Before launch, confirm these points with the institute:

- **Fees**: AI Engineer ₹1,00,000 · Data Scientist ₹54,000 · Data Analyst ₹52,000 (others shown as "On enquiry").
- **Durations and lecture counts**: Visualization Training was listed as both 3 and 6 months (6 is used). AI Engineer is 85 lectures and Data Scientist 76.
- **Levels** for Data Analyst, Python, Big Data and Visualization were not stated on the old site; they are reasonable defaults.
- **Curricula**: module names come from the old site; the short topic bullets under each module are summaries written for the redesign. The **AI Engineer** program had no published syllabus, so its four "pillars" are a placeholder and the page states that the detailed syllabus is shared during counselling.
- **Founding year** (2023, from the About page; another page claimed "4+ years").
- **Email**: `education@vijai.info` is used; the old About page also listed `education.vijai@gmail.com`.
- **Opening hours** (Mon–Sat 10 AM–6 PM, from VijAI's business listing).
- **Leadership**: the spelling "Parthsathi Joshi" and the exact roles of Mrs. Babita Lohani and Col. Rajeev Lohani (Retd.), which the old page did not make clear.
- **Claims**: "200+ professionals trained" and "5.0 from 73 Google reviews" — update the review count as it grows.
- **Social links**: only the X account was found; add Instagram, LinkedIn, YouTube and Facebook URLs in `site.social`.
- **Logo**: the wordmark is a placeholder in the same spirit; swap in the official logo in `src/components/Logo.astro` and `public/favicon.svg`, then re-run the asset script.

## Project structure

```
src/
  data/         site.ts, courses.ts — all editable content
  lib/schema.ts JSON-LD builders
  layouts/      BaseLayout.astro — <head>, SEO tags, structured data
  components/   Header, Footer, CourseCard, EnquiryForm, Faq, PageHero, Icon, Logo, MobileCta
  pages/        one file per page; [slug].astro renders all course pages; llms.txt.ts
  styles/       global.css — design tokens & base components
public/         favicons, share images (og/), robots.txt, redirects, manifest
scripts/        generate-assets.mjs (share images & icons), seo-audit.mjs
```
