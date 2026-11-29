# MKM Strategies — website

Next.js 16 (App Router, TypeScript, Tailwind CSS 4). Every page is prerendered as static HTML. The only server code is the contact form endpoint, which sends enquiries over SMTP.

## Quick start

```bash
nvm use            # Node 24 (see .nvmrc; Next 16 needs >= 20.9)
npm install
cp .env.example .env.local   # fill in SMTP credentials
npm run dev        # http://localhost:3000
```

| Script | What it does |
| --- | --- |
| `npm run dev` | Dev server |
| `npm run preview:mobile` | Cloudflare tunnel to the dev server for mobile testing |
| `npm run build` | Production build (prints which routes are static) |
| `npm start` | Serve the production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript, no emit |

### Mobile preview

With `cloudflared` installed (`brew install cloudflared`), keep `npm run dev` running on port 3000 and run `npm run preview:mobile` in another terminal. Open the printed `https://….trycloudflare.com` URL on your phone; it works over Wi-Fi or mobile data. Keep the computer awake and both processes running. Each new tunnel gets a temporary public URL; stop it with Ctrl+C.

## Architecture

- **Static pages.** No data fetching, no CMS. Content lives in TypeScript files and is rendered at build time.
- **One dynamic endpoint:** `POST /api/contact` → validates with zod → sends mail with nodemailer.
  - Hosting must run Node.js for this route (Vercel, Netlify, a Node server, Docker). A pure static host (S3, plain cPanel) can't run it.
  - Spam protection: hidden honeypot field. Add rate limiting or Cloudflare Turnstile if spam appears.
- **Cache Components** is enabled (Next 16 default). Keep pages free of `new Date()`, `Math.random()`, `cookies()`, `headers()` — or isolate them in a `"use cache"` function — so they stay static.

### Pinned sections on iPhone

The hero stage and the Global Partnerships photo stay pinned while the page scrolls. Three iPhone Safari (iOS 26+) quirks shape how:

- **Sticky on desktop, scroll-driven on touch.** With a fine pointer both pins are `position: sticky`, which every engine moves on the compositor. On touch screens (`pointer: coarse`) iPhone Safari doesn't paint sticky or fixed layers under the status bar or the floating toolbar, which left navy or white bands there. So on touch both pins are normal-flow layers moved by a scroll-driven `translate` (`animation-timeline: scroll(root)`). Browsers without scroll timelines get sticky (Global Partnerships) or a static hero.
- **Bleeds on touch screens** (`pointer: coarse`), so the photos reach under the bars:
  - hero: `min(4rem, 9lvh)` above the stage and `8rem` below;
  - Global Partnerships: `min(4rem, 9lvh)` above and `min(5rem, 11lvh)` below.
  - The hero map mask is shifted down by the top bleed, so the UAE silhouette doesn't move.
- **`ScrollSync`** (`scroll-sync.tsx`, on the home page) keeps the scroll-driven animations on the compositor, in step with the scroll, in Chrome and Safari:
  - **Chrome:** it decides at load whether each scroll-driven animation can run on the compositor. The intro loader locks scrolling (`overflow: hidden` on `<html>`) for its first 3.5 s, so every check fails. The pins would then trail the scroll by a frame for the whole visit: about 15 px on a trackpad, 100 px per mouse-wheel notch.
  - **Safari 26.3+:** also runs them off the main thread. But when the page's scroll length changes (the toolbar shrinking or growing, an FAQ answer opening), it keeps each animation's old timing, so pinned layers drift: about 17 px at Global Partnerships on an iPhone.
  - **The fix for both:** change the animations' range very slightly, which makes the browser rebuild them. `ScrollSync` steps `--scroll-sync` through 0–0.09px on every `[data-scroll-sync]` section in four cases:
    - when the loader's lock ends;
    - whenever `innerHeight` or the page height changes;
    - again on the next frame;
    - again 150 ms and 500 ms later.
  - Calling `updateTiming()` instead does not work: Chrome doesn't check compositing again for it.
  - Every scroll-driven `animation-range` end adds `var(--scroll-sync, 0px)`. **Add it to any new scroll-driven animation, and `data-scroll-sync` to its section.**
- **`PinRange`** (`pin-range.tsx`) sets `--pin-start` and `--pin-length` on Global Partnerships from the section's position on the page, because its start isn't known in CSS.

- **Hero copy height:** the portrait and phone hero layout depends on the copy's height. `HomeHeroFrame` measures it after hydration. Until then `home-hero.css` uses defaults (`--copy-h`: 20.5rem, 16rem from 768px), so a late hydration doesn't make the map jump. Re-measure them when the real hero copy replaces the placeholder.

### Colour beyond the page edges

When the page bounces, or under Safari's toolbar at the very bottom, browsers show the page background. Safari paints `body`'s colour over `html`'s.

- `html` is paper.
- `body` is transparent, then turns navy once the page is scrolled past halfway (a scroll-driven animation in `globals.css`). So the area above the header stays paper and the area below the navy footer is navy.
- `body`'s own colour never shows on the page: the header and `<main>` carry the paper background, and the footer is navy. Keep new page-level wrappers inside `<main>`, or give them a background.
- The switch is on `body`, not `html`, because the page loader animates `html`.

### Where things live

| Path | Contents |
| --- | --- |
| `src/config/site.ts` | Company name, contacts, offices |
| `src/config/navigation.ts` | Sitemap / menus from the navigation wireframes |
| `src/content/company.ts` | Brochure content: stats, sectors, track record, methodology, regions, founder |
| `src/app/globals.css` | Brand colour tokens (`bg-navy`, `text-ember`, …) |
| `src/app/fonts.ts` | Fonts via `next/font` |
| `src/components/brand/` | `<Logo />` (vector, inherits `currentColor`) |
| `src/components/page-loader.*` | First-load intro (CSS only) |
| `src/components/page-transition.tsx` | Menu-click curtain transition. Use `TransitionLink` for internal links |
| `src/components/home-hero.*` | Home hero: UAE-map mask over the DIFC photo, pinned scroll-driven zoom (CSS only, static fallback; see "Pinned sections on iPhone") |
| `src/components/scroll-sync.tsx`, `src/components/pin-range.tsx` | Keep the scroll-driven pins correct in Safari (see "Pinned sections on iPhone") |
| `src/components/who-we-are.tsx`, `src/components/why-mkm.*` | Home sections: Who We Are (navy, title left / text right), From Advice to Execution (4×2 ruled grid around the UAE-map video) |
| `src/components/page-banner.*`, `src/components/section-intro.tsx` | Inner-page banner in the style of ario.law's Press Center, in light colours: page-white block with a giant centred navy Butler title (bold, −0.05em, line-height 1). Used by every inner page (via `SectionIntro`, which adds the nav intro line below) and by Contact. Sizes copied from ario: from 1101px everything scales with the viewport (title 16.67vw, 11.94vw above, 5.56vw below, 1.39vw sides); 741–1100px a 120px title with 172px above and 80px below; below 741px a 54px title (shrinks under 390px so "Opportunities" fits) with 40px below. Phones get 116px above instead of ario's 88px, because our header is 80px tall, not 52px. The banner slides under the header (`-5rem`), so its boxes match ario's from the top of the page; `site-header.css` drops the header's bottom border and keeps it above the banner whenever a `.page-banner` is on the page. The letters are nudged down 0.1em inside the title box so Butler sits where ario's font does |
| `src/components/site-header.*`, `src/components/site-footer.*` | Header and footer. Menu effects copied from aachen.qodeinteractive.com (desktop): header items get a 1×15px vertical line 10px left of the text, drawn downward on hover (0.32s, `cubic-bezier(.31,.29,.05,.96)`) and wiped away downward; it stays on for the current section. Footer links get a 1px underline drawn left to right on hover (0.5s, same curve) and retracted to the right; it stays on for the current page (the reference footer has no current state, so this mirrors the header). No colour change on hover, as in the reference. Keyboard focus shows the same line. The current state comes from `aria-current`, which `TransitionLink` sets: `page` on the page itself, `true` anywhere inside its section |
| `src/components/section-heading.*` | Shared section title: eyebrow + h2 + optional intro (`center` option). Colours follow the section's text colour; title sizes live in `globals.css` (`h2`) |
| `src/components/home-services.*`, `src/components/home-services-row.tsx`, `src/assets/services/` | Home "What We Do" section after the sector cards, modelled on the customer-stories row of ballance.framer.website. A centred house heading, then one 371×464 photo card per What We Do service in `navigation.ts`: title, nav description, group + category chips, linking to `/what-we-do/<slug>`. The reference's breakpoints are kept: from 1400px a ticker moving left at 50 px/s (the cards plus one hidden copy, a 53.34 s loop) that eases to half speed while hovered, with a navy glass "Explore service" label following the pointer (+10/+10). From 810 to 1399px a snap carousel with round arrows, cards clipped 10px in from the screen edges. Below 810px one card per slide, filling the width (the reference keeps 371px, so it clips on small phones and leaves a gap on large ones). With reduced motion every width gets the carousel. Spacing from the reference: 100/100/60 above the heading, 50/60/40 between the heading and the cards. The section ends with the cards and has no bottom padding, like the other paper sections: the space below is Our Approach's top padding. The carousel's 10px bottom padding is cancelled by a −10px bottom margin, so the gap below the cards is the same as between other sections. Card text is pure white (the reference uses 70%), over navy scrims at the top and bottom so it reads on pale skies |
| `src/components/home-capabilities.*`, `src/components/home-capabilities-rail.tsx` | Home "Our Capabilities" section after What We Do, on navy, modelled on the "System Capabilities" section of daqconsulting.com.<br>**Content:** the shared `SectionHeading` (eyebrow "Our Capabilities", h2 "Different Capabilities. / A Unified Outcome." from the home UX wireframe v3). Then one bordered card per What We Do service. Each card has:<br>• a number;<br>• three keywords from the service wireframes' "What We Do" lists;<br>• the title in Butler, at the What We Do card sizes (22 / 27 / 34px). It starts at 30% white and fills to solid white, left to right, as its card arrives;<br>• the nav description, and "Explore ↗";<br>• a giant numeral in Hanken Grotesk Light (300). It also starts dim (10% white) and fills to 30% the same way.<br>A tab bar of short labels follows.<br>**From 768px wide and 640px tall, with motion allowed, the section pins** (a sticky 100svh panel) and scrolling moves the cards sideways 1:1. This is a scroll-driven translate over the pin, set up with `PinRange` and ScrollSync like the other pins. As you scroll:<br>• each card's title and numeral fill in over 16% of the pin;<br>• a progress line runs under the tabs;<br>• the active card (border white/30, brighter text) and tab follow round(progress × 6).<br>`home-capabilities-rail.tsx` sets the active card and tab. It also scrolls an off-screen card into view when it gets keyboard focus.<br>Card sizes come from the reference: min(58% of the width, 860px) × max(46svh, 340px), 40px apart (33px on tablets).<br>**Below that** (phones, short windows, reduced motion) it is a stacked list, in 2 columns from 768px. The titles and numerals wipe in once via `Reveal`.<br>**Fonts and spacing:** only the site's own type styles are used. Labels (keywords, Explore, tabs) use the `eyebrow` style, the card number is Hanken Grotesk at 12px (like the big numerals), and descriptions are 16px body text. When the section follows What We Do, its own top margin creates the paper gap above the navy (100/60px; margins collapse with What We Do's −10px) |
| `src/components/home-sectors.*` | Home section after Global Partnerships, after the "why me" block on sandeep.design: the founder's statement (`founder.quote`), then a ruled grid of the sector cards listed under Sectors in `navigation.ts` (A–D badges, brochure name and summary from `sectors`), each card linking to `/sectors/<slug>`. Hovering a card (or focusing it) fills its badge with navy from the bottom and turns the letter white, with the same motion as `ArrowLink` (0.4s, `cubic-bezier(.165,.84,.44,1)`). Desktop values from the reference (statement 42px, 40px to the rule, 32px column padding, 32px badges; titles 20/22/24px at 1.2 and text 16px at 1.5, the same as Our Approach), tablet ×5/6, phone ×2/3. Four in a row from 1280px, 2×2 from 768px, stacked below. Reveal copied too: the statement rises line by line (0.4s, lines 75ms apart) and the row fades up 20px, once, at 50% visible (`reveal.tsx`, shared with Our Approach: it arms `[data-reveal]` blocks and marks them `is-in` at 50% visible, numbers `[data-word]` spans by line; skipped for reduced motion or when the section is already on screen) |
| `src/components/approach.*` | Home "Our Approach" section after What We Do, after sandeep.design's "How I work": the standard `SectionHeading` (eyebrow, the brochure's 5-Stage Orchestration Model heading, intro) on the left 40%; the five stages on the right 60% as rows (navy "01"–"05" number in a 60px cell, title, placeholder text) split by faint rules. Row titles and text use the same sizes as the From Advice to Execution items (titles 20/22/24px at line-height 1.2, text 16px at 1.5, 8/10/12px apart); spacing from the reference (30px number gap on desktop, 20px below, 16px above and below each rule; on desktop 20px above and below, measured box to box, so 19px padding under the 1px rule). The numbers have no top padding so they sit level with the titles' capitals. Text is capped at 80% of the row plus 30px (the reference caps it at 80%). Two columns from 1024px, 40:60 with a 50px gap (the left column is 330px at 1024, enough for "Orchestration" at 48px); stacked below 1024px. The left block and the list fade up 20px once at 50% visible, the list 150ms later |
| `src/components/faq.*`, `src/content/faq.ts` | Home FAQ: two columns of `<details name="faq">` (one open at a time), square chevron toggles |
| `src/components/global-reach.*`, `src/assets/global-reach.*` | Home "Global Partnerships" section (flyward-style): pinned fort photo, content scrolling over it, and the same photo pinned again in front, masked to the hill/fort/flag silhouette so content passes behind it. One statically imported photo serves both layers. Layout is anchored to the photo (see "Fort photo" below). Demo partner logos in `public/logos/demo/` |
| `src/components/arrow-link.*` | CTA button (archidomo-style inset arrow square): `outline`, `solid`, and `light` for dark backgrounds |
| `src/components/loop-video.tsx` | Muted looping video: loads and plays only near the viewport, pauses off-screen, stays on the poster for reduced motion |
| `src/components/hero-map-overlay.*` | Parked hero overlay (office callouts, emirate borders, drafting grid). Not rendered; to restore, render `<HeroMapOverlay />` right after the media in `home-hero.tsx` |
| `src/content/uae-map.ts`, `public/brand/uae-silhouette.svg` | UAE emirate borders, office points and mask (Natural Earth, public domain) |
| `src/lib/enquiry-*.ts`, `src/lib/mailer.ts` | Form options (zod-free, safe for client code), validation, SMTP |
| `public/brand/` | Logo SVGs (navy/white), app icons, "K" watermark images |

## Environment variables

See `.env.example`. Server-only except `NEXT_PUBLIC_SITE_URL`.

| Key | Example |
| --- | --- |
| `SMTP_HOST` / `SMTP_PORT` / `SMTP_SECURE` | `smtp.office365.com` / `587` / `false` |
| `SMTP_USER` / `SMTP_PASS` | SMTP account credentials |
| `CONTACT_FROM` | `MKM Strategies Website <no-reply@mkmstrategies.ae>` |
| `CONTACT_TO` | `contact@mkmstrategies.ae` |

Test the endpoint:

```bash
curl -X POST http://localhost:3000/api/contact -H 'Content-Type: application/json' \
  -d '{"intent":"Sell a business","name":"Test User","email":"test@example.com","message":"Testing the contact form."}'
```

## Brand assets

- **Logo:** vector paths extracted from the brochure cover (the live site only has a raster WebP). Navy `#0B1B3D`.
- **Favicon / app icons / OG image:** taken from the current mkmstrategies.ae site.
- **Hero photo:** DIFC Gate image from the company profile (page 2), navy duotone baked into `public/images/hero-difc.webp`. Confirm the stock licence covers web use.
- **UAE-map video:** two copies of the same 1920×1080, 15 s loop, with its first frame as `public/images/mkm-uae-flag-poster.webp`. The map outline is a CSS mask (`why-mkm.css`); the video itself is a plain rectangle.
  - `public/videos/mkm-uae-flag.mp4`: HEVC (`hvc1`), 5.4 MB, for Safari and iPhones. iOS before 17.4 can't play WebM at all. Listed first with `codecs="hvc1"`, so browsers without an HEVC decoder skip it.
  - `public/videos/mkm-uae-flag.webm`: the client's VP9 file, 5.5 MB, for Chrome and Firefox.
  - The MP4 was made from the WebM's frames with Apple's HEVC encoder (AVFoundation, constant quality 0.7, keyframe every 5 s). Re-make it whenever the WebM changes.
  - iOS Low Power Mode blocks all autoplaying video; the poster shows instead.
- **Fort photo (Global Partnerships):**
  - Source: the client's 16K file `mkm-uae-fort-refined-16k.jpg` (16384×11712, 20 MB; kept outside the repo).
  - `src/assets/global-reach.jpg` is its 3840×2745 web master (JPEG q94). Next serves it as AVIF/WebP at the width each screen needs (`sizes` in `global-reach.tsx`, `images` in `next.config.ts`), with a blur placeholder and immutable caching.
  - `src/assets/global-reach-mask.svg` is the sky/ground silhouette traced at 8192px wide (hill, walls, tower, pole, flag). Its viewBox has the photo's aspect ratio, so it stretches 1:1 over the photo.
  - `global-reach.css` positions everything in photo fractions (`--gr-*`): fort axis 0.524, text zones end/start at 0.468 / 0.58, lead sits above 0.355 (flag top), row two above 0.52 (terrace), logos start hidden at 0.72 (0.64 on portrait). A different photo needs a new mask and new fractions.
  - Top edge: the hero outro's navy gradient, mirrored (`.global-reach::after`). It scrolls with the section and fades out at 0.33, above the flagpole.
  - Copy budget: the paragraph is sized for about 200 characters. Longer text still clears the fort, but pushes the title up.
- **Service card photos** (`src/assets/services/`): 4:5 crops, at most 1080×1350, top-anchored.
  - Frames from the client's "MKM Website Images" videos, which are probably Pexels stock (13442737, 15899527, 20760797, 13679081, 5769419), plus two brochure images (p.12 Dubai map, p.13 back-cover facade). Confirm the licences.
  - The Buy-Side photo shows EMAAR and DAMAC marks.
  - Strategic Connections uses the same aerial footage as the From Advice to Execution video.
  - The map crop is only 662px wide, so it is slightly soft on retina screens. Ask for the original export.
- **UAE map:** Natural Earth 1:10m admin-1 (public domain), simplified. Small islands dropped; Abu Musa and the Tunbs are not drawn.
- **Colours:** sampled from the brochure — confirm with the designer.
- **Fonts:** three, self-hosted via `next/font` (`src/app/fonts.ts`):
  - **Butler Free** — headings (`font-display`, default on h1–h6). SemiBold 600 is the default; Bold 700 via `font-bold`. Files and licence in `src/fonts/butler/` (by Fabian De Smet, free for commercial use; redistributed unmodified under its EULA — official site: [www.fabiandesmet.com](https://www.fabiandesmet.com)).
  - **Hanken Grotesk** — body (`font-sans`, the page default).
  - **Inter** — labels, nav, buttons (`font-ui`; `eyebrow` for small uppercase labels).
