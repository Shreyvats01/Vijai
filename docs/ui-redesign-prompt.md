# Prompt: Redesign the VijAI Robotics website (UI + UX)

> **How to use:** open Claude Code in this repository and paste everything below the line.
> It is written for this exact codebase (Astro, `src/styles/global.css`, `src/components/*`, `src/data/*`).

---

## Your role

You are a senior product designer and design engineer. You will both design and build. The standard: the site must look like a top studio designed it for a serious educational institution. It should be calm, confident and specific to VijAI. It must not look like a template or an AI-generated SaaS landing page. Every visual decision must have a reason you can state.

## The project

- **VijAI Robotics** (VijAI Robotics Pvt. Ltd.) is a career-focused AI & Data Science institute at Chaudhary Complex, Canal Road, Mukhani, Haldwani, Uttarakhand, founded in 2023. Tagline: "Empowering the World with AI". It offers 7 programs: three 12-month master's programs (AI Engineer ₹1,00,000 · Data Scientist ₹54,000 · Data Analyst ₹52,000) and four specialisations (Machine Learning Advanced, Python, Big Data Hadoop & Spark, Data Visualization). Classes are live, either offline at the centre or online. It has a 5.0 Google rating from 73 reviews and has trained 200+ learners.
- **Who visits:**
  1. Students and fresh graduates from Haldwani, Nainital, Kathgodam, Bhimtal and Rudrapur. Many come from non-tech backgrounds and most browse on phones. They compare local institutes with big online edtech brands.
  2. Parents. They often pay the fee and judge credibility: is this a real place, who teaches, what does it cost, will it lead to a job?
  3. Working professionals switching careers. They want the syllabus, schedule and fee quickly.
- **The site's one job** is to turn a visit into a counselling conversation, by enquiry form or phone. Everything else exists to build trust in that decision.
- **Stack:** Astro 7, fully static, plain CSS. Design tokens live in `src/styles/global.css`, plus a scoped `<style>` in each component. Fonts are self-hosted with Fontsource. Icons come from `lucide-static` via `src/components/Icon.astro`. Total JS is about 2.5 KB. All content lives in `src/data/site.ts` and `src/data/courses.ts`.

## Why the current UI fails (confirm this in your audit)

The site reads as "AI-generated" because it is built from the most over-used landing-page clichés of 2024–26. None of them say anything about VijAI:

1. **Default AI-startup palette.** Near-black navy (`--ink-950: #060a18`), Tailwind-style indigo (`#4f46e5`) and neon orange. Blurred radial glow blobs and a masked dot grid sit behind every hero, the footer and the OG images.
2. **Gradient text** (indigo → white → amber) in the H1.
3. **An italic serif "flourish" phrase** ends nearly every heading: "…built around *your career.*", "*built for real jobs.*", "*career-first.*", "*first offer.*", "*employers ask for*", "*Haldwani.*", "*one conversation.*".
4. A small **uppercase eyebrow with a gradient dash** above every section heading.
5. A glowing green **"live" dot pill** in the hero.
6. **Decorative fake UI:** a code-editor window with traffic-light dots, a fake "learning curve" chart, floating glass badges that bob up and down, and a fake map drawn from grid lines with a pin.
7. A **bento grid** of identical cards, each with an icon in a rounded square. The same icon tile appears on cards across the whole site.
8. An infinite **marquee** of tool-name pills.
9. **Everything is a pill** (buttons, chips, nav links, tags), everything sits in a 24px-rounded card with a beige border, every card lifts on hover, and primary buttons glow.
10. **Plus Jakarta Sans + Instrument Serif italic**, a pairing seen on countless generated sites.
11. **No real imagery:** no centre, classroom, mentors or students. The leadership team exists in `site.ts` but has no faces. For a physical institute, this is the biggest trust gap.

**UX problems:**
- "Book free counselling" appears about 8 times on the homepage (header, hero, bento CTA, footer, mobile bar…), so no single CTA feels important.
- The 5.0 rating is shown three times (hero trust row, stats card, "student voice").
- The homepage is about 8,000px tall with nine sections, and several say the same thing (Why VijAI, How it works, student-voice themes).
- Course cards are crowded with low-value metadata: icon tile, chip, meta row, five tool chips, dashed divider, fee and a rotating arrow button. The three master's programs are hard to compare at a glance.
- On a 390px phone, the fixed bottom CTA bar covers the hero trust row. The hero shows two stacked full-width buttons, and no course is visible on the first screen.
- The nav lists "Courses", "Data Science" and "Data Analytics" side by side instead of offering a proper course menu.

## Design direction: "Editorial institute"

**In one sentence:** a calm, light, typographic, photo-led site that feels like a respected academic institution with a modern technical edge, rooted in Haldwani rather than in Silicon Valley templates.

**Three words:** Credible. Precise. Warm.

Think of a good university press, a premium business-school site or a well-made printed prospectus. That means generous white space, a strong serif voice, honest photography, hairline rules instead of boxes, and numbers set with care. Take the spirit only; do not copy any specific site.

**The palette's story:** deep **pine** from the Kumaon forests above Haldwani, and **marigold** (saffron). Marigold is already the dot in VijAI's mark and nods to *Vijay* (victory) in the name. Pine and marigold on warm paper stand out in a market of blue and red edtech brands, and they are far from the violet "AI" look.

> If VijAI has an official logo or brand colours, ask me for them first and map them onto the same roles below.
> If, after your audit, you believe another direction would serve VijAI better, argue for it at the checkpoint. Otherwise, use this one.

### Colour tokens (replace the current palette in `global.css`)

Every text pair below has been checked against WCAG 2.2 AA. Use each token in its stated role, and re-verify with a small script.

| Token | Hex | Role |
|---|---|---|
| `--paper` | `#FAF8F3` | Page background (warm white) |
| `--surface` | `#FFFFFF` | Raised surfaces: form panel, menus, table |
| `--paper-sunken` | `#F2EFE7` | Alternate section band, table header |
| `--ink` | `#16181B` | Headings and body text (16.8:1 on paper) |
| `--ink-2` | `#4B4F55` | Secondary text, ledes (7.8:1) |
| `--ink-3` | `#63676E` | Meta text and captions (≥ 4.9:1 on paper and paper-sunken) |
| `--line` | `#E6E2D9` | Decorative hairline dividers |
| `--line-input` | `#857F73` | Form field borders (≥ 3:1 non-text contrast) |
| `--pine-950` | `#0A2621` | The only dark surface: the footer |
| `--pine-800` | `#103A33` | Primary hover / pressed |
| `--pine-700` | `#15493F` | Primary brand colour: buttons, links, active states (white text 10.2:1) |
| `--pine-50` | `#EEF4F1` | Subtle brand tint (selected rows, note boxes) |
| `--marigold-500` | `#E0952B` | Accent fill in tiny doses: rating stars, one key number, focus underline on dark (ink text on it 7.2:1) |
| `--marigold-700` | `#9A5A0E` | Accent used as text on light backgrounds (5.2:1) |
| `--marigold-100` | `#FBF0DC` | Rare highlight background |
| `--on-dark` | `#F4F2EC` | Text on pine-950 (14.3:1) |
| `--on-dark-2` | `#A9B8B3` | Secondary text on pine-950 (7.8:1) |
| `--success` | `#1E6E47` | Form success |
| `--danger` | `#B42318` | Form errors |

- **Proportions:** about 85% neutrals (paper, surface, ink), about 10% pine, at most 5% marigold.
- **Forbidden effects:** gradients, glow shadows, blur blobs, dot grids and glassmorphism.
- **Asset sync:** apply the new palette to `theme-color` in `BaseLayout.astro`, `public/site.webmanifest`, `public/favicon.svg` and `scripts/generate-assets.mjs`, then regenerate the OG images and icons.

### Typography

Replace Plus Jakarta Sans and Instrument Serif:

- **Display (H1–H3, large numbers): Newsreader** (`@fontsource-variable/newsreader`, with optical sizing). Use it upright at weight 400–500. Never bold it, and never use italic as decoration. Letter-spacing −0.01 to −0.02em at large sizes. Set whole headings in the serif, with no single-word font switches.
- **Text & UI (body, nav, buttons, labels, forms): IBM Plex Sans** (`@fontsource-variable/ibm-plex-sans`) at 400 / 500 / 600. Its engineering heritage suits an AI & robotics institute, and a matching IBM Plex Sans Devanagari exists if Hindi pages are added later.
- **Data accents (fees, durations, lecture counts, step numbers, small labels): IBM Plex Mono** (`@fontsource/ibm-plex-mono`, 400/500). Small sizes only, with `font-variant-numeric: tabular-nums`.
- **Loading:** load only the Latin subset and the weights you use. Preload only the body font and use `font-display: swap`. Give each family metric-adjusted fallbacks (`size-adjust` / `ascent-override`) so swapping fonts causes no layout shift.

**Type scale:** fluid with `clamp()`, ratio about 1.25 on mobile and 1.333 on desktop. Use only these steps:

| Step | Size | Line-height | Notes |
|---|---|---|---|
| Display / H1 | 44 → 76px | 1.05 | Serif, max 18ch |
| H2 | 32 → 48px | 1.1 | Serif |
| H3 | 22 → 28px | 1.2 | Serif |
| Lead | 19 → 22px | 1.5 | Sans, `--ink-2`, max 60ch |
| Body | 17 → 18px | 1.65 | Sans, max 68ch |
| Small / UI | 15px | 1.5 | Sans 500 |
| Label / meta | 13px | 1.4 | Mono or Sans 500, +0.04em tracking |

**Rules:**
- Use sentence case everywhere.
- Drop the uppercase eyebrow above every heading. Use a label only when it carries information (e.g. "12 months · 76 lectures").
- Use at most two type sizes inside one component.
- Format fees the Indian way (₹1,00,000), as `formatFee` already does.

### Space, layout, white space

- **Spacing:** 4px base unit, with the scale 4, 8, 12, 16, 24, 32, 48, 64, 96, 128, 160.
- **Section padding:** 128–160px on desktop, 72–96px on mobile. Use fewer, larger sections with real breathing room rather than many cramped ones.
- **Grid:** 12 columns, 1240px max content width, 24–32px gutters, text columns capped at about 68ch.
- **Composition:** use asymmetric splits (5/7, 4/8) and left-aligned headings; don't centre everything. Keep consistent heading → text → action spacing (e.g. 24 / 32) and align everything to a strong left edge.
- **Boxes:** separate content with white space and 1px hairlines (`--line`) before reaching for a box. A card is justified only for a clickable object (a course) or a form.

### Shape, elevation, buttons, icons, motion

- **Radius:** 4px for inputs and small elements, 8px for cards, images and the form panel. Buttons are rectangles with a 6px radius. No pill shapes.
- **Elevation:** flat by default. Keep one soft shadow token, used only for overlays (dropdown menu, sticky course-page form, mobile bar): `0 1px 2px rgb(22 24 27 / .06), 0 8px 24px -12px rgb(22 24 27 / .18)`.
- **Buttons:**
  - Primary: pine-700 fill, white text, weight 600, 48px tall (52px for large).
  - Secondary: 1px ink border, transparent fill.
  - Tertiary: a text link with an offset underline.
  - Hover: darker fill or underline only. No lift, glow or sliding arrows.
- **Icons:** keep lucide, but use far fewer. Use them only where they speed up scanning (phone, mail, map-pin, clock, check). 1.5px stroke, 18–20px, inline with text, coloured ink-3 or pine. Never place them inside coloured rounded squares, and never add one per card as decoration.
- **Motion:** only 150–200ms ease-out transitions of colour and opacity. Remove the marquee, the bobbing animations, the card lifts and the reveal-on-scroll script. At most, keep one subtle fade on the hero photo. Respect `prefers-reduced-motion`.

### Imagery: the biggest premium lever

- **Plan for real photographs on every page:** the centre's exterior on Canal Road, a classroom in session, a mentor teaching, students working on laptops, and portraits of the leadership team.
- **Create `src/components/Photo.astro`** wrapping `astro:assets` `<Image>`:
  - fixed aspect ratios (3:2, 4:5, 1:1), correct `sizes`, lazy loading below the fold, and a caption slot;
  - when a photo is missing in `astro dev`, show a quiet labelled placeholder (paper-sunken fill, 1px line, caption in ink-3 such as "Photo: classroom, Mukhani centre");
  - in production builds, omit the missing photo and fall back to a text-only composition that still looks intentional. Never ship grey boxes.
- **Shot list:** add a list of the required photos to the README.
- **Never use stock photos, AI-generated people, fake UI screenshots, fake code windows or fake charts as decoration.** If a section needs a visual and no photo exists, use typography and real data (for example, the course's actual module list).
- **Maps:** keep the real lazy-loaded Google Maps embed on the contact page. On the homepage, use a building photo plus the address instead of the fake map.

## UX plan, page by page

**Global**
- One primary action site-wide: **"Book free counselling"** (primary button). The secondary action is calling (a text link showing the number). On desktop, show at most one primary button per viewport.
- Add `whatsapp: ''` to `site.ts`. When it is filled in, show a WhatsApp click-to-chat link next to the call link; people in India commonly expect one. Never invent a number.

**Header**
- Solid paper background with a hairline bottom border and no transparent-over-dark state. 72px tall.
- Left: the logo.
- Nav: **Courses**, About, Contact. Courses is an accessible disclosure menu listing master's programs and specialisations in two groups, each with duration and fee. Without JS it simply links to `/courses/`.
- Right: the phone number (from about 1100px wide) and "Book free counselling".
- Mobile: logo plus menu button. The full-screen drawer has the same structure, traps focus, closes on Esc and locks page scroll.

**Home (`src/pages/index.astro`)**: reduce to these sections, in order:
1. **Hero (light).**
   - H1: keep the keywords "AI & Data Science" and "Haldwani" and say it plainly (e.g. "Haldwani's institute for careers in AI & Data Science").
   - A one-sentence lede, the primary CTA, and "or call +91 96823 95400".
   - One quiet proof line: ★ 5.0 · 73 Google reviews · 200+ learners trained · Online and at our Mukhani centre.
   - A large photo, to the right on desktop and below on mobile.
   - On a 390px phone, the H1, lede and CTA must all fit on the first screen.
2. **Programs.**
   - Show the three master's programs side by side with aligned rows: duration, lectures, level, fee, key tools, "View program".
   - Mark AI Engineer "Flagship" with a small label, not a dark card.
   - List the specialisations as clean rows (title, duration, level, arrow link), then link to `/courses/`.
3. **How VijAI teaches.** At most three principles: live mentor-led classes in small batches; learning by building real projects; career support (resume reviews, interview preparation, placement assistance). Write them as short editorial paragraphs beside a classroom photo. Online/offline belongs here, not in its own card.
4. **Your path.** The four steps (Free counselling → Pick your path → Learn by building → Launch your career) as one horizontal sequence with mono numbers and a hairline connector. No cards.
5. **People.** The `leadership` entries from `site.ts`, with portrait slots, name, role, and bio where present.
6. **Reviews.**
   - State the rating once, large, with a "Read our reviews on Google" link.
   - Show `testimonials` when that list has entries (real quotes only).
   - While it is empty, show `reviewThemes` as an understated list titled "What learners mention most". Present it clearly as a summary, with no quote marks or quote icons.
7. **Visit.** A photo slot, the address, hours, phone and "Get directions".
8. **FAQ.** The existing `Faq.astro`, restyled.

**Remove from home:** the stats overlap card, the bento grid, the tools marquee (tools are already on every course page and in the comparison table), the staggered theme cards, the fake map, the hero visual and the duplicate CTAs.

**Courses (`/courses/`)**
- Make the comparison table the centrepiece: hairline rows, a paper-sunken header, a sticky first column and a visible scroll cue on mobile.
- Set fees in mono. Show "On enquiry" as neutral text, not a badge.

**Course detail (`src/pages/[slug].astro`)**: the key conversion page:
- **Hero (light):** breadcrumb, category label, H1 (course title), tagline, primary CTA and a call link.
- **Key-facts strip** directly under the hero (duration · level · lectures · mode · fee), as a definition list with mono values and hairline separators.
- **Sticky in-page nav** (Overview, Curriculum, Tools, Careers, FAQ), with an active-section indicator driven by a small IntersectionObserver.
- **Body layout:** on desktop, an 8/4 split with content on the left and the enquiry panel sticky on the right. On mobile, the form follows the overview and the bottom bar offers "Enquire" + "Call".
- **Curriculum:** a numbered vertical timeline (mono numbers on a hairline rail) built on native `<details>`, with the first module open.
- **Tools:** a plain inline or two-column list, not chips.
- **"Who it's for" and "Career paths":** two plain columns.
- **Certificate:** one line with a hairline above. No gradient box.
- **Related courses:** at the end, using the new course card.

**About, Contact, Haldwani landing page, 404:** apply the same system.
- About leads with the mission and the people (portraits).
- Contact places the form beside the direct options (call, email, WhatsApp if set, directions, hours), with the real map below.
- The Haldwani landing page keeps all of its local-SEO copy and headings.

**Components to rebuild**
- **`CourseCard.astro`:**
  - Contents: a small mono category label, a serif title, a one-line summary, one meta line (duration · lectures · level), the fee, and "View program →".
  - Keep the whole card clickable through the single-link pattern.
  - Remove the icon tile, the tool chips and the rotating arrow.
  - Hover changes only the border or underline.
- **`EnquiryForm.astro`:**
  - Layout: labels above the fields, 48px inputs, 4px radius, `--line-input` borders, and a 2px pine focus ring with offset.
  - Validation: inline messages under each field, including Indian mobile-number validation.
  - Fields: required are name, phone, course and mode. Email is optional. The message field appears only on the contact page.
  - On success, replace the form with a confirmation and a short "what happens next", written only from existing copy. Don't promise a callback time that isn't in `site.ts`.
  - Keep the honeypot and the mailto fallback.
- **`MobileCta.astro`:**
  - Appear only after the hero CTA has scrolled out of view, and hide while an enquiry form is visible.
  - Add bottom padding so it never covers content, and respect safe-area insets.
  - Use a solid surface, not a blur.
- **`Header.astro`, `PageHero.astro` (light), `Faq.astro`.**
- **`Footer.astro`:** pine-950 background, kept calm: brand and address, course links, institute links, contact details, and a single closing CTA line. No gradient box.
- **`Logo.astro` + `public/favicon.svg`:**
  - Keep the placeholder wordmark, but make it single-colour (pine mark with a marigold dot), set in the new type.
  - Remove the gradient and drop shadow.
  - Keep it trivially swappable for the official logo.

## Hard constraints: do not break

- **SEO:** keep every URL, slug, page title, meta description, canonical, JSON-LD block (`src/lib/schema.ts`), the sitemap config, the redirects (`public/.htaccess`, `public/_redirects`, `vercel.json`), `llms.txt`, breadcrumbs and Open Graph tags exactly as they are.
- **Headings:** one H1 per page and a logical heading order. Keep the keywords (Haldwani, Uttarakhand, Data Science, AI, course names) in the H1s and H2s. You may rewrite decorative heading wording, but never facts.
- **Data:** don't change any facts in `src/data/*.ts` (fees, durations, lecture counts, ratings, names, address). The only allowed change is adding the empty `whatsapp` field.
- **Honesty:** never invent testimonials, statistics, placement rates, hiring-partner logos, awards or photos of people.
- **Stack:** stay with static Astro and plain CSS with tokens. No Tailwind, no UI kits, no React/Vue islands, no animation libraries. Total client JS stays at or under 5 KB.
- **Accessibility (WCAG 2.2 AA):**
  - contrast as specified above;
  - a visible focus state on every interactive element;
  - touch targets at least 44×44px;
  - a keyboard-operable menu and accordions;
  - `prefers-reduced-motion` respected;
  - everything works without JS.
- **Performance:** Lighthouse mobile ≥ 95 in Performance, Accessibility, Best Practices and SEO. CLS below 0.05, with no layout shift from fonts.
- **Checks:** `npm run build` and `npm run check:seo` must pass with no new warnings.

## Banned: if any of these appear, the redesign has failed

- **Visual effects:** gradient text, glow or blurred colour blobs, dot or grid backgrounds, glassmorphism and backdrop blur, coloured button shadows.
- **Typography:** italic serif "flourish" words in headings, an uppercase eyebrow above every section, giant italic "01 / 02 / 03" numerals.
- **Decoration:** pulsing "live" dots, fake code editors, fake dashboards, fake charts, fake maps, emoji in the UI, stock or AI-generated people.
- **Layout and motion:** bento grids, icon-in-rounded-square tiles, marquees and tickers, floating or bobbing elements, hover lift on cards, pill-shaped everything, a row of three identical cards as the default layout.
- **Copy:** clichés such as "unlock", "elevate", "supercharge", "journey", "cutting-edge", "world-class", "seamless", and "…built for X." taglines.

## How to work

1. **Audit.** Read the README, `global.css`, every component and every page. Build and preview the site, then use the preinstalled Playwright to take full-page screenshots of every page at 1440, 1024 and 390px into a scratch folder. In about ten bullets, list what you will keep (the SEO architecture, the data files, the accessible patterns) and what you will replace.
2. **Design system first.**
   - Put the tokens in `global.css` (colour, type, space, radius, shadow, motion).
   - Swap the fonts in `package.json` and `BaseLayout.astro`.
   - Style the base elements, buttons, links and form fields.
   - Build a temporary, unlinked style-tile page (excluded from the sitemap and deleted before you finish) showing the palette, type scale, buttons, form, a course card and one sample section.
   - Screenshot it at 1440 and 390px.
   - **Stop and show me those screenshots with a short rationale before you roll the system out to the pages.**
3. **Components, then pages, in this order:** Header, Footer, PageHero, CourseCard, EnquiryForm, Faq, MobileCta, Logo → Home → Course detail → Courses → Contact → About → Haldwani landing → 404.
4. **Assets.** Update the favicon, manifest and theme-color. Restyle the OG template in `scripts/generate-assets.mjs` (paper background, serif title, pine and marigold, no glow), then regenerate the OG images and icons.
5. **QA and self-critique** against the definition of done below. Fix what fails and repeat until everything passes. Finally, update the README: design system notes, the photo shot list, and how to swap in the official logo and photos.

## Definition of done

- Before/after screenshots of every page at 1440 and 390px, shown side by side.
- Each item in the banned list and in "Why the current UI fails" checked against the new screenshots and confirmed gone.
- An honest five-second test, answered in writing:
  - Would a parent in Haldwani see a real, established institute with real people?
  - Could a student understand the three master's programs and their fees without scrolling the whole page?
  - Is there exactly one obvious next step on every screen?
- Contrast-check script output for every token pair.
- A keyboard-only run through the header menu, the accordions and the form.
- No console errors.
- `npm run build` and `npm run check:seo` passing, and Lighthouse scores reported.
- A short summary of:
  - what changed;
  - what real content VijAI still needs to supply (photos, official logo, testimonials, WhatsApp number);
  - any trade-offs you made.
