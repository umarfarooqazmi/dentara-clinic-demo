# DENTARA Dental Studio — rebrandable dental clinic demo

A static, production-ready showcase website for an Indian dental clinic (single clinic or
multi-branch). Built as a **pitch demo**: every piece of clinic content lives in one config
file plus a few data files, so it can be rebranded for a new client in under an hour.

- **Live site:** https://dentara-clinic-demo.vercel.app
- **Repository:** https://github.com/umarfarooqazmi/dentara-clinic-demo (pushes to `main` auto-deploy on Vercel)

> ⚠ **Demo content.** DENTARA, its dentists, registration numbers, statistics, insurance
> partners and testimonials are fictional sample content. Demo phone/WhatsApp numbers use an
> invalid `+91 555…` prefix on purpose, so nobody's real phone is messaged during a pitch.

It is a showcase and appointment-lead site, **not** a booking system: there is no backend,
database, login, payments or patient data storage. The appointment form only builds a
pre-filled WhatsApp (or email) message that the visitor reviews and sends themselves.

---

## Stack

React 19 · Vite · TypeScript · Tailwind CSS v4 · React Router · Framer Motion (lazy-loaded)
· Lenis smooth scroll · Lucide icons · self-hosted fonts (Fontsource). Fully static; the only
external embed is the Google Maps iframe (no API key), which loads only when scrolled near.

## Run, build, deploy

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check + production build into dist/
npm run preview    # serve the production build locally
```

**Deploy on Vercel** — either:

1. CLI: `npx vercel` (preview) then `npx vercel --prod`. Preset *Vite*, build `npm run build`,
   output `dist` (already set in `vercel.json`).
2. Dashboard: [vercel.com/new](https://vercel.com/new) → *Import Git Repository* → pick this
   repo → Deploy. Every push to `main` then redeploys automatically.

`vercel.json` rewrites every route to `/index.html`, so refreshing deep links such as
`/treatments/root-canal-treatment` works.

## Project structure

```
src/
  config/
    site.config.ts   ← brand, theme, toggles, contact, WhatsApp templates, nav, ALL UI copy
    types.ts         ← content types
  data/
    treatments.ts    ← 12 treatments (+ categories, consultation fee)
    doctors.ts       ← 4 dentists
    branches.ts      ← main clinic + optional branch (address, hours, map URLs)
    technology.ts    ← equipment cards
    testimonials.ts  ← sample testimonials (replace with real, consented ones)
    faqs.ts          ← general FAQs
    insurance.ts     ← insurers/TPAs, cashless & reimbursement steps, documents, payments, EMI
    education.ts     ← 4 patient-education articles
    about.ts         ← story, mission, values, sterilisation, comfort, clinic-tour gallery
  components/        ← reusable UI (see below)
  pages/             ← one file per route
  lib/               ← WhatsApp links, toggles, theme, SEO, JSON-LD schema
public/images/{hero,treatments,doctors,clinic,technology,education,gallery}/
scripts/             ← image processing + contact-sheet review helpers
```

**Reusable components:** `WhatsAppButton`, `CallButton`, `BookAppointmentCTA` (`cta.tsx`) ·
`MobileActionBar`, `FloatingWhatsApp`, `EmergencyBanner` (`Layout.tsx`) · `TreatmentCard`,
`DoctorCard`, `ProcedureTimeline`, `PriceCard`, `TestimonialCard`, `TechCard`, `ArticleCard`
(`cards.tsx`) · `FAQAccordion`, `SectionHeading`, `PageHeader`, `Img`, `Disclaimer`
(`ui.tsx`) · `Lightbox` · `MapEmbed`, `BranchCard` (`branch.tsx`) · `Reveal`, `CountUp`
(`motion.tsx`) · `Navbar`, `Footer`, `FinalCTA`.

**Routes:** `/` · `/treatments` (category filter via `?category=`) · `/treatments/:slug` ·
`/doctors` · `/about` · `/technology` · `/pricing`\* · `/insurance`\* · `/testimonials`\* ·
`/education`\* · `/education/:slug`\* · `/branches`\* · `/contact` (\* = toggleable).

## Feature toggles

In `site.config.ts → features`. Turning one **off** removes the page (it 404s), its nav link,
footer link and homepage section.

| Toggle | Effect when off |
| --- | --- |
| `showPrices` | Hides every price, the Pricing page and pricing disclaimers |
| `showBranches` | Single-clinic mode: only the `isMain` branch is used everywhere |
| `showInsurance` | Hides the Insurance page |
| `showTestimonials` | Hides the Testimonials page and home section |
| `showPatientEducation` | Hides Patient Education list and articles |
| `showKidsDentistry` | Removes kids treatments, the Kids filter and their routes |
| `showEmergencyBanner` | Hides the emergency banner, emergency card and emergency numbers |
| `showFloatingWhatsApp` | Hides the desktop floating WhatsApp button |
| `smoothScroll` | Disables Lenis smooth scrolling (always off for reduced-motion users) |

## Common edits

**Add a treatment** — append an object to `src/data/treatments.ts` (copy an existing one).
`slug` becomes `/treatments/<slug>`; add an image at `public/images/treatments/<slug>.webp`.
Omit `startingPrice` to hide its price. It automatically appears in the grid, filters, the
pricing page, the form dropdown and related treatments.

**Add a doctor** — append to `src/data/doctors.ts`. Without `photo` an initials card is
shown; to use a photo add `photo: '/images/doctors/<file>.webp'` (4:5 portrait).

**Add a branch** — append to `src/data/branches.ts`. Get `mapEmbedUrl` as
`https://www.google.com/maps?q=<encoded address>&output=embed` and `directionsUrl` as
`https://www.google.com/maps/dir/?api=1&destination=<encoded address>`. Exactly one branch
should have `isMain: true`.

**Change WhatsApp messages** — `whatsappTemplates` in `site.config.ts`. Placeholders
`{clinic}`, `{treatment}`, `{doctor}`, `{branch}` are filled automatically and the text is
URL-encoded.

**Change colours / fonts** — `theme.colors` (become CSS variables) and `theme.fontPairing`:
`'jakarta-inter'` (default, clean clinical sans), `'instrument-manrope'`, `'fraunces-inter'`
or `'dmserif-dmsans'` (editorial serifs). The default palette is clinical white / navy /
dental teal / blue; a warm alternative is kept in `theme.altPalettes.warm` — copy its
values into `theme.colors` to use it.

**Replace an image** — overwrite the file with the same name in `public/images/...`
(WebP, similar aspect ratio). A missing image shows a labelled neutral placeholder rather
than a broken image.

## Rebrand for a new client — checklist

- [ ] `site.config.ts → brand`: name, full name, descriptor, tagline, founded year, live URL, logo (optional image)
- [ ] Replace `public/favicon.svg` and `public/images/hero/og-image.jpg` (1200×630)
- [ ] `theme.colors` and `theme.fontPairing`
- [ ] `contact`: phone, WhatsApp (digits with country code), emergency number, email, socials
- [ ] `seo`: title, description, keywords
- [ ] `hero`, `stats` (real figures only), `whyChooseUs`, `finalCta`, `pages.*` copy
- [ ] `features` toggles for what the clinic actually offers
- [ ] `data/branches.ts`: addresses, hours, phone/WhatsApp per branch, map + directions URLs, geo
- [ ] `data/doctors.ts`: real names, qualifications, **real State Dental Council registration numbers**, languages, bios, photos
- [ ] `data/treatments.ts`: treatments offered, durations, real starting prices (or remove)
- [ ] `data/testimonials.ts`: **only genuine testimonials shared with written consent**, or set `showTestimonials: false`
- [ ] `data/insurance.ts`: only insurers/TPAs the clinic is actually empanelled with
- [ ] `data/about.ts`: story, sterilisation protocol, comfort features, clinic-tour photos
- [ ] `data/education.ts`: review articles with the clinic's dentists
- [ ] Replace stock photos with the clinic's own (apply the same photography rules) and update `CREDITS.md`
- [ ] Remove the demo disclaimer: `disclaimers.demo` and its uses (footer, doctors, testimonials)
- [ ] `npm run build`, check every page on a phone, test WhatsApp/call links with the real numbers

## Photography rules

All photos are real, free-licensed Unsplash photos downloaded into `public/images` (see
`CREDITS.md`); none are AI-generated or hot-linked. They are people-free or male-only and
were reviewed for backgrounds, wall art and reflections. No placeholders were needed.
To re-process originals: `node scripts/process-images.mjs <folder-of-originals>` (crop +
WebP + regenerates `CREDITS.md` from `scripts/images.manifest.json`).
`node scripts/contact-sheet.mjs <dir> <out-prefix>` builds labelled sheets for visual review.

## Compliance notes (India)

- No "best/No.1", no guaranteed results, no "painless" claims, no before/after or discount gimmicks.
- Qualifications and registration numbers shown on every doctor (demo numbers labelled *sample*).
- Medical, pricing and results disclaimers on treatment pages, pricing and footer.
- No patient data is collected or stored; the form only builds a WhatsApp/mailto message and
  clearly states the appointment is not confirmed until the clinic replies.

## Quality

Semantic HTML, skip link, labelled icon buttons and form fields, visible focus states, 17px
body text, 44px+ touch targets, `prefers-reduced-motion` respected, WebP images with fixed
aspect-ratio frames (no layout shift), lazy images and map, route-level code splitting,
lazy-loaded animation features, per-page title/description/Open Graph, Dentist JSON-LD
injected into `index.html` at build time from config, plus MedicalProcedure/FAQPage/Article
JSON-LD on detail pages.
