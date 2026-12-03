# VijAI Robotics — website redesign

A complete, SEO-first rebuild of [vijai.info](https://vijai.info) for **VijAI Robotics**, the AI & Data Science institute in Haldwani, Uttarakhand.

- **Static & fast**: built with [Astro](https://astro.build); every page is pre-rendered HTML with at most 4.5 KB of JavaScript (about 2 KB gzipped), Lighthouse mobile 96–100 in every category.
- **Editorial institute design**: calm, light and typographic. Pine and marigold on warm paper, a serif voice, hairlines instead of boxes, one primary action ("Book free counselling") and room for real photography.
- **Search-engine ready** — structured data, local SEO, unique metadata, sitemap and redirects that preserve existing Google rankings (details below).

## Quick start

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # outputs static site to dist/
npm run preview    # serve dist/ locally
npm run check:seo  # audit built pages (titles, descriptions, H1s, canonicals, JSON-LD, links)
npm run check:contrast  # WCAG 2.2 AA contrast for every colour-token pair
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
Paste real, verbatim student reviews (with permission) into `testimonials` in `src/data/site.ts` and they replace the "What learners mention most" summary on the home page. The site deliberately ships **no invented reviews**.

### WhatsApp
Set `whatsapp` in `src/data/site.ts` to the number in international format without `+` or spaces (e.g. `919682395400`). A click-to-chat link then appears on the contact page and in the footer. It stays hidden while the field is empty.

## Photos

Real photographs are the biggest trust lever for a physical institute. Drop them into `src/assets/photos/` with these file names (`.jpg`, `.jpeg`, `.png`, `.webp` or `.avif`) and rebuild: they appear automatically, resized to responsive AVIF/WebP by `astro:assets`, with fixed aspect ratios so nothing shifts.

| File name | What to shoot | Where it appears |
| --- | --- | --- |
| `hero-classroom` | A class in session at the Mukhani centre. Shoot wide: cropped 4:5 on desktop, 3:2 on phones | Home hero |
| `mentor-teaching` | A mentor teaching, whiteboard or screen visible | Home, "How VijAI teaches" |
| `centre-exterior` | The building on Canal Road, signage visible | Home, "Visit" |
| `students-laptops` | Students working on laptops (faces optional) | About, story |
| `portrait-parthsathi-joshi` | Head-and-shoulders portrait, plain background, 4:5 | Home + About, people |
| `portrait-babita-lohani` | Same style | Home + About, people |
| `portrait-rajeev-lohani` | Same style | Home + About, people |
| `portrait-aayushi-mathpal` | Same style | Home + About, people |

While a photo is missing, `npm run dev` shows a labelled placeholder in its slot, and production builds leave the slot out and use a text-only layout (for example, the home hero shows the three master's programs and fees instead). Never use stock photos or AI-generated people. Portraits appear only once at least one exists.

## Design system

Tokens live at the top of `src/styles/global.css`; each component adds a small scoped `<style>`.

- **Colour**: `--paper` #FAF8F3 page, `--surface` #FFF raised panels, `--paper-sunken` #F2EFE7 alternate bands; `--ink` / `--ink-2` / `--ink-3` text; `--pine-700` #15493F for buttons, links and active states; `--pine-950` for the footer, the only dark surface; `--marigold-500` / `-700` / `-100` as a small accent (stars, the "Flagship" label). About 85% neutrals, 10% pine, at most 5% marigold. No gradients, glows, blur or dot grids.
- **Type**: Newsreader (display, weight 450–500, never bold or decorative italic), IBM Plex Sans (text and UI), IBM Plex Mono (fees, durations, step numbers). Fluid `clamp()` scale: H1 44→76px, H2 32→48, H3 22→28, lead 19→22, body 17→18, UI 15, label 13. Fonts are self-hosted, Latin-only, with metric-matched fallbacks.
- **Space and layout**: 4px base (4…160), 12-column grid, 1240px content width, text capped near 68ch, sections 80–144px apart.
- **Shape**: 4px inputs, 6px buttons, 8px cards and images. One shadow, for overlays only (courses menu, mobile bar). Hover changes colour or underline, never position.
- **Components**: `Header` (Courses disclosure menu; full-screen drawer on phones), `Footer`, `PageHero`, `Breadcrumbs`, `CourseCard`, `EnquiryForm` (inline validation, Indian mobile numbers), `Faq` (native `<details>`), `MobileCta` (appears after the hero CTA scrolls away, hides while a form is on screen), `People`, `Photo`.

## Swapping in the official logo

1. Replace the `<svg>` and text inside `src/components/Logo.astro` with the official mark (an `<img src="/logo.svg" alt="" height="32">` is fine). The `tone="dark"` variant is used on the pine footer.
2. Replace `public/favicon.svg` with the official icon.
3. If the brand colours differ, map them onto the same roles in `global.css` (brand primary → `--pine-*`, accent → `--marigold-*`) and run `npm run check:contrast`.
4. Run `node scripts/generate-assets.mjs` to regenerate the share images and PNG icons.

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
- **Vercel**: see below.

### Deploying on Vercel

`vercel.json` holds everything Vercel needs: the Astro framework preset, `npm ci` / `npm run build` / `dist`, trailing slashes, the www → apex redirect, the old-WordPress 301 redirects, security headers and long-lived caching for hashed assets.

1. Go to [vercel.com/new](https://vercel.com/new), import the `Shreyvats01/Vijai` GitHub repository and keep the detected settings (Framework: Astro). No environment variables are needed.
2. Click **Deploy**. Every push to the production branch redeploys automatically, and other branches get preview URLs.
3. In **Project → Settings → Domains**, add `vijai.info` and `www.vijai.info`, then update the DNS records at your registrar as Vercel instructs (an `A` record for the apex, a `CNAME` for `www`).
4. Check that the production branch (Project → Settings → Git) is the branch you want live.

### Launch checklist

1. Verify the items in **Content to verify** below.
2. Deploy, then spot-check the old URLs (e.g. `/courses-page/`) redirect correctly.
3. Add the site to **Google Search Console** (put the verification code in `googleSiteVerification`), submit `https://vijai.info/sitemap-index.xml` and request indexing of the home and course pages.
4. Make the **Google Business Profile** name, address, phone, hours and website exactly match `src/data/site.ts`.
5. Optionally add a GA4 measurement ID (`ga4Id`) and Bing verification code.
6. Validate structured data with Google's [Rich Results Test](https://search.google.com/test/rich-results).
7. Add real photos (see **Photos** above), the official logo, the WhatsApp number and real testimonials.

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
- **Logo**: the wordmark is a placeholder; see **Swapping in the official logo** above.

## Project structure

```
src/
  data/         site.ts, courses.ts — all editable content
  lib/schema.ts JSON-LD builders
  layouts/      BaseLayout.astro — <head>, SEO tags, structured data
  lib/          photos.ts (photo registry + shot list), typo.ts
  components/   Header, Footer, PageHero, Breadcrumbs, CourseCard, EnquiryForm, Faq, MobileCta, People, Photo, Fonts, Icon, Logo
  pages/        one file per page; [slug].astro renders all course pages; llms.txt.ts
  styles/       global.css — design tokens & base components
  assets/photos/  real photographs (see Photos)
public/         favicons, share images (og/), robots.txt, redirects, manifest
scripts/        generate-assets.mjs (share images & icons), seo-audit.mjs, contrast-check.mjs
```
