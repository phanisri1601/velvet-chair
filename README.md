# The Velvet Chair Salon — website

Next.js (App Router, TypeScript, Tailwind CSS v4) implementation of the Velvet Chair Salon website
strategy. The strategy document remains the source of truth for content and requirements; this
README tracks what's built and what's still a placeholder.

## Getting started

```bash
npm run dev     # start the dev server at http://localhost:3000
npm run build   # production build + type check
npm run lint    # eslint
```

## Design system

- **Palette** — black / white / grayscale, matched to SCENT Lifestyle's (scentlifestyle.com)
  black-and-white editorial look. Tokens live in `src/app/globals.css` (`@theme`) under their
  original names (`aubergine-*`, `gold-*`, `ivory-*`, `charcoal-*`) — only the hex values changed
  to grayscale, so every component repaints from one file. `aubergine` = near-black ink used for
  dark CTA sections; `gold` = a restrained mid-grey accent (no literal colour).
- **Type** — Playfair Display (display serif, H1–H4) + Poppins (sans, nav/UI/body) — the exact
  pairing SCENT uses in production (confirmed via computed styles), loaded through
  `next/font/google` in `src/app/layout.tsx`.
- **Layout primitives** — `Container`, `Button` (variants: primary/secondary/ghost/invert/
  whatsapp — WhatsApp keeps its brand green as a utility colour, not a theme accent), `SectionHeading`,
  `Breadcrumbs`, `Artwork` in `src/components/ui/`.
- **Real photography** — the salon's own logo (`public/logo.png`, used in the header/footer/
  favicon), a wide hero banner (`public/banner-image.jpg`) and per-service photos are wired in
  wherever supplied (see `heroImage` on records in `src/data/services/*.ts`, plus the homepage
  Experience/Bridal sections, the service-browser cards and the Love Wall gallery). Services
  without a supplied photo still fall back to the abstract `Artwork` placeholder plate rather than
  an unrelated stock image. Oversized source photos (some over 10MB / 5000px) were resized and
  recompressed down to ~250–500KB each before use — see "Verify before launch" for the one photo
  deliberately left unused.
- **Motion** — `Reveal` (`src/components/ui/Reveal.tsx`) is a small IntersectionObserver-based
  fade-up wrapper used across every homepage section and card grid for a considered, premium
  scroll feel, with no animation-library dependency. It respects `prefers-reduced-motion` and
  carries a 1.2s fallback timer so content never gets stuck invisible for tools that render the
  full page without a live scrolling viewport (screenshot/PDF/some crawlers). `.img-zoom` (in
  `globals.css`) adds a matching subtle hover-zoom to card imagery.
- **Location** — `MapEmbed` (`src/components/ui/MapEmbed.tsx`) is a real, no-API-key Google Maps
  iframe for the salon's address, used on the homepage local section, `/contact` and
  `/salon-hsr-layout-bangalore` (replacing the earlier static placeholder grid).
- **Shell** — `Header` mirrors Bodycraft's black nav: logo, a "Services" mega-menu (Hair/Skin &
  Beauty/Nails/Men columns), Bridal/Packages dropdowns, Journal, then About/Contact plus a single
  Book Appointment CTA; sticky mobile bottom bar (Call / WhatsApp / Directions / Book); `Footer`
  with full NAP, sitemap and policy links.
- **Bodycraft-style browsing** — `ServiceCategoryBrowser` (homepage) is a tabbed, horizontally
  scrolling service browser (Hair / Skin & Beauty / Nails / Men / Bridal), directly modelled on
  Bodycraft's "Browse our full suite of services" pattern. `ServiceSearch` in the hero live-filters
  the service catalogue as you type, echoing Bodycraft's hero search bar.
- **Love Wall** — homepage "Notes of appreciation" section (testimonials + a real photo gallery +
  a video placeholder tile), named and structured after Bodycraft's own Love Wall section.

## What's built

- **Homepage** (`src/app/page.tsx`) — the doc's §5 sequence in full: full-width hero banner +
  search, category browser, trust strip, four primary journeys, six signature treatments, the
  Velvet Chair Experience, bridal tiers, offers/memberships, Love Wall, the HSR local section,
  journal preview, final booking panel.
- **Category hubs** — `/hair`, `/skin-beauty`, `/nails`, `/men`, each grouping every service in
  that category (see `src/data/category-groups.ts`) with its own targeted title (per the doc's
  cannibalisation-avoidance keyword assignment in §7).
- **45 individual service pages** at `/services/[slug]` — every service listed in the doc's §3
  tables, each following the full §4 template (direct-answer hero, quick facts, what-it-is,
  treatment options table, what to expect, suitability, why Velvet Chair, portfolio placeholder,
  FAQs, related services, local proof, conversion close). Content lives in
  `src/data/services/{hair,skin-beauty,nails,men}.ts`.
- **Bridal** — `/bridal-salon-packages-bangalore` (real inclusions + consultation CTA, the doc's
  exact suggested URL), three tier pages under `/bridal/[tier]`, and
  `/bridal/groom-grooming-packages`.
- **Packages & Offers** — `/offers`, `/offers/salon-combo-packages-hsr` (13 real combos),
  `/memberships/monthly-salon-packages-hsr` (real prepaid tiers), and
  `/packages/mens-grooming-packages-hsr`.
- **About** — `/about` (brand story, pillars, voice) and `/about/velvet-chair-facts` (the doc's
  §9 AI-readable canonical facts page).
- **The Velvet Journal** — `/journal` index + 6 fully written launch articles at `/journal/[slug]`
  (`src/data/journal.ts`), spanning Hair/Skin/Nails/Men/Bridal clusters, each with FAQs, dated
  byline, and related-service links, matching the doc's Phase 5 "publish six launch articles."
- **`/salon-hsr-layout-bangalore`** — the primary local-search landing page (address, hours,
  parking, transit, FAQs, HSR-specific reviews).
- **`/contact`**, **`/book`** (shared `BookingPanel` — a real client-side form; no backend wired
  yet, see below), and **`/policies/{booking-cancellation,privacy,terms}`**.
- **SEO/AEO infrastructure** — `src/lib/schema.ts` + `JsonLd` component (Organization, WebSite,
  LocalBusiness/HairSalon, BreadcrumbList, Service, FAQPage, BlogPosting — only ever rendering
  what's actually visible on the page, per the doc's §10 rule against fabricated schema);
  `src/app/sitemap.ts` splits sitemaps by page type (`generateSitemaps`) into
  `/sitemap/0.xml` (pages), `/1.xml` (services), `/2.xml` (journal + bridal), referenced from
  `src/app/robots.ts`; custom `not-found.tsx` with service and booking links.

## Data model & sources

Content is centralised rather than hard-coded per component, mirroring the doc's "one central
database" guidance — correcting a fact means editing one file, not hunting through pages.

**Real business data has been pulled directly from the salon's own printed materials**, dropped
into `public/` as source PDFs (kept there for reference — not linked from any page):
`Bridal_package.pdf`, `Combo_offer_Final copy.pdf`, `Monthly_packages.pdf`,
`Velvet_Chair_Men_Menu_Final.pdf`, `V_chair_FM_Menu.pdf` (women's menu). Every price, bridal
package inclusion, combo package and membership tier in the data files below was transcribed from
these documents, not invented.

- `src/data/site.ts` — business facts (name, address, phone, hours, maps links, WhatsApp helper).
  Phone, address, PIN and Instagram handle come from the source PDFs; opening hours are still
  marked `// VERIFY` (not printed anywhere).
- `src/data/navigation.ts` — mega-menu, dropdowns, secondary nav.
- `src/data/category-groups.ts` — category-hub groupings.
- `src/data/services/*.ts` — the full service catalogue (45 records), prices sourced from the two
  menu PDFs above.
- `src/data/bridal.ts` — real tier inclusions from `Bridal_package.pdf`.
- `src/data/packages.ts` — real combo/membership data from the combo and monthly PDFs.
- `src/data/journal.ts`, `brand.ts`, `home-content.ts` — journal articles, brand pillars, homepage
  content blocks (editorial content, not sourced from a PDF).

## ⚠️ Verify before launch

- **Canonical domain** — the four source PDFs disagree: three print `thevelvetchair.in`, one (the
  women's menu) prints `velvetchair.in`. `thevelvetchair.in` is used as the majority pick in
  `src/data/site.ts` — confirm with the salon and set up a redirect from the other before launch.
- **Opening hours** — not printed on any source material; still a placeholder.
- **`hair-colour.jpeg`** in `public/` was **not** used anywhere on the site — it's a stock photo
  showing a stylist in a visible **Toni&Guy**-branded apron, a different, unrelated salon chain.
  Publishing it on Velvet Chair's own pages would misrepresent whose salon/staff it shows. Replace
  it with real Velvet Chair photography before using it, or delete it.
- No image-generation tool is available in this environment — "photos" throughout the site are
  either the real assets supplied in `public/` or the abstract `Artwork` placeholder plate, never
  an AI-generated or stock substitute passed off as the salon's own photography.
- Homepage/Love Wall testimonials are illustrative placeholders, not real reviews — no star rating
  or review count is rendered anywhere on the site, matching the doc's instruction not to
  fabricate ratings.
- Photography — most service pages still use the abstract `Artwork` placeholder plate; only the
  services listed with `heroImage` in `src/data/services/*.ts` have real photos. Swap the rest in
  as they become available (see doc §13 shot list).
- The booking form (`BookingPanel`) captures input client-side only — it needs a real submission
  endpoint (email/CRM/booking system) before launch.
- The Love Wall's fourth tile is a labelled "coming soon" video placeholder — swap in a real
  client-story video file when available.

## Roadmap (not yet built)

Second-phase locality pages (`/salon-near-haralur-road/` etc. — the doc explicitly says not to
build these until each can carry unique content), Google Business Profile setup, real analytics/
event tracking (GA4 + Tag Manager, call/WhatsApp click tracking), and the content-population QA
pass (real photography for remaining services, real reviews) that the doc itself schedules as a
later phase (§16, Phase 4).
