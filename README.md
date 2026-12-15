# Mark Construction and Interiors — website

Next.js 16 (App Router) + GSAP (ScrollTrigger, SplitText) + Lenis smooth scroll. Single-page site.

## Run
```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start   # production
```

## Where things live
- `lib/site.ts` — all business details, services, projects, process steps and gallery. Edit content here.
- `components/` — one file per section (Preloader, Nav, Hero, Marquee, About, Services, Projects, Process, Gallery, Contact, Footer, Extras).
- `app/globals.css` — design tokens (colours, fonts) at the top, then styles per section.
- `public/images/` — the client's own photos from their Google Sites page, plus logo/emblem cut-outs.

## Design
- Colours: brand forest green `#1A553F` (from the logo), deep green `#0E2E23`, cream `#F4EEE3`, brass `#B08D57`.
- Type: Cormorant Garamond (display) + Manrope (body), via `next/font`.
- Motion: preloader → hero clip reveal; word-by-word scroll fill; stacked sticky service cards; pinned horizontal projects
  (desktop); scroll-linked process images; masonry gallery with lightbox; velocity marquee.
  All motion is disabled for users with `prefers-reduced-motion`.

## To confirm with the client
- WhatsApp number (assumed same as phone, +91 89194 48794).
- Instagram handle `@markconstructionandinteriors` (link not on their current site; unverified).
- Domain — update `site.url` in `lib/site.ts` (used for SEO metadata).
- Real project names/locations, years in business, testimonials — none were on their site, so none are shown.
