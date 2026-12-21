# SITE_SPEC: source of truth for the Kirant clone

**Target:** https://kirant.webxnepal.com/ (measured 2026-12-21)
**Purpose:** technical assessment, recreating the site exactly.

## Rules for anyone (human or AI) editing this project
1. Every value here was read from the live site. **Do not change a value from memory or taste.** If something is missing, measure the live site, then add it here.
2. Do not invent copy, prices, images, routes or sections. Copy lives in `src/data/*.ts` and the section components.
3. Only use files that exist in `public/`. Check with `ls` before referencing one.
4. "Looks odd" is not a bug: see **Intentional quirks** first.
5. GSAP = pinned, scrubbed or sequenced. Motion = enter/exit, hover, drag, spring, parallax. Never animate one property of one element with both.
6. Import Motion from `motion/react`, not `framer-motion`. Import GSAP from `@/lib/gsap`, where plugins are registered.
7. Tailwind is v4: tokens are in `src/app/globals.css` (`@theme`). There is no `tailwind.config`. Important is a suffix (`px-4!`).

## Stack
Next 16.2.1 (App Router), React 19, TypeScript 5, Tailwind 4, GSAP 3.14.2 (ScrollTrigger; Observer via `ScrollTrigger.observe`), Motion, Lenis, Three + React Three Fiber + drei, @iconify/react. TypeScript is pinned to 5 for Next's sake.

**Three.js is pinned to 0.184.0, the version the original uses.** 0.188 renders the History statue visibly brighter with identical lights. Do not upgrade it.

## Tokens
| Token | Value |
|---|---|
| background / foreground | `#fff` / `#000` |
| primary | `#255842` |
| secondary | `#f8d7a2` |
| accent | `#faf8f5` |
| preloader cream | `#F3DFC1` |
| body font | `"Jost", sans-serif` (never loaded, see quirks) |
| h1-h6 font | `Luxia-Display` (`/fonts/Luxia-Display.otf`) |

Type and icon sizes use `vw` with three steps: base, `md`, `xl`.

**Base `section` padding:** x 16 / 32 (md) / 64 (lg) / 96 (xl) px; y 32 / 64 (lg) px. Full-bleed sections cancel it with `p-0`. `.pad-x` applies the same x padding. Scrollbars are hidden. "Smaller device" means max-width 1024px.

## Routes
| Route | Sections, in order | Footer video |
|---|---|---|
| `/` | Hero, intro text, room slider, welcome, stats, meditation image, Exquisite Dining, reels, reviews | golden |
| `/about` | Keyhole reveal, story, 2 splits, mountain video, values, 2 splits, closing | golden |
| `/room` | Hero + info bar, 6 rooms, luxury | golden |
| `/wellness` | Video, 2 parallax rows, The Calm, draggable spaces | water-3 |
| `/dining` | Text-clip reveal, chefs, ambiance, cocktails, dishes, reserve | fire |
| `/history` | 3D canvas behind hero, 5 chapters, legacy | fire |
| `/gallery` | 12-slide wipe | none |
| `/contact` | Image + form | none |

## Shell
- **Lenis:** duration 1.2, easing `1-(1-t)^4`, lerp .07, wheelMultiplier 1.4, touchMultiplier 2. Driven by `gsap.ticker`, `lagSmoothing(0)`. Route change jumps to top, then refreshes ScrollTrigger after 200ms.
- **Preloader** (`/` only, z-250): counter advances at most 1 per 20ms towards real load progress of 15 critical assets. Digits roll .12s easeOut. On enter: keyhole panel rotates 90deg (spring, duration 3.6, bounce .15); after 900ms the cream sheet and keyhole scale to 25 (2.8s, `[.7,0,.3,1]`) and the overlay fades (delay 1.2s, 1s). Skipped for 12h via localStorage `kirant_preloader_last_shown` and cookie `kirant_preloader_shown`.
- **Buttons:** "Discover the Stay" sets `audioPreference=on`; "Silent Entrance" sets `off`. Music volume .4.
- **Navbar** (z-210): hides on scroll down past 20px (.35s easeInOut). After 100px: black, or primary on `/wellness`; always transparent on `/gallery` and `/history`. Black icons only at the top of `/about`.
- **Menu** (z-200): floor-plan SVG, spring damping 25 stiffness 200, from `x:100%`. Rotated 90deg on smaller devices.
- **Scroll cue** (z-100): hidden while scrolling (returns after 1s), near the footer, and on `/contact` and `/gallery`. Beam 2.4s.
- **Footer:** fixed at z-0 behind the z-10 page, revealed by a spacer of equal height. Relative z-20 on `/history`. "KIRANT" 21vw, `mix-blend-multiply` over video. Particle density 1200 under the WebX logo.

## Animations
| Where | Tool | Values |
|---|---|---|
| Home hero | GSAP | pin `+=180%`; image 1 scale 1.6, origin 50% 70%, 1.6s; image 2 yPercent 100 to 0, 1s at .4; `power2.inOut`. Snap: progress .005-.95 going down (.05-.995 going up) plays the timeline and locks a 1.3s cubic in-out Lenis scroll |
| Room slider | GSAP | clip-path inset wipe 1.2s `power3.inOut`; image 1.1 to 1; next comes from the bottom, previous from the top |
| Exquisite Dining | GSAP | pin `+=150%`, scrub 1; image 0 to 1 at .1; words yPercent -120 / 120, .4 |
| Reels | Motion | step 115%, side scale .88, brightness .35 (hover .8), .8s `[.16,1,.3,1]`; drag threshold 60px |
| Reviews | Motion | image inset wipe + y -40, .8s `[.25,1,.5,1]`; quote 4ms per character; ring spring 300/30 |
| About keyhole | GSAP | pin `+=150%`, scrub 1; SVG mask .1 to 25 `power2.inOut`; text y 40 to 0 at .3 |
| Dining reveal | GSAP | pin `+=120%`, scrub 1; white overlay 0 to .7; "DINING" text-clip .7 to 1.1; inner video 1.2 to 1.7 |
| Wellness | Motion | parallax 12% rows, 8% Calm images; 3x list looping drag |
| Gallery | GSAP | pin `+=300%`; Observer tolerance 10; 1.2s `power2.inOut`; out .95 / 10%, in 1.1 / 15%; wraps around |
| History text | GSAP | cards `top 5%` to `top -35%`, scrub .5; hold ratio .5 / 3 / .5 |
| Modals | Motion | y 30, scale .95, .4s `[.25,1,.5,1]` |

### History 3D scene
Camera z 4 (5 on smaller devices), fov 45. Model at `[-.8,0,0]`, scale 1.2, inner rotation x -90deg. ScrollTrigger (scrub 1) moves **targets**; `useFrame` lerps to them at .08. Exact keyframes: `src/data/history.ts`.
Lights: hemisphere `#384353`/`#0a0a0c` 1.2; ambient .5; directional white 1.2 at [0,2,4]; directional `#94a3b8` .8 at [-3,3,-2]; moving spot `#ff6222` 40; side spot `#e0e0e0` 20.

## Room prices (per night)
Single $149, Double $189, Twin $199, King/Queen $229, Double Suite $389, Rooftop Suite $500.

## Forms (simulated, no backend)
- Booking: calendar (week starts Monday, past days disabled), then details, then success. Submit waits 2.5s. Name at least 2 characters; phone exactly 10 digits; email only gmail, yahoo, outlook or hotmail `.com`.
- Contact: submit waits 2s, then a success modal.

## Intentional quirks (copied from the original, do not "fix")
1. Jost is named but never loaded, so body text uses the system sans-serif.
2. `/dining` "Reserve a Table" opens the **room** booking modal.
3. The contact success modal says "Reservation Success".
4. Every page title is `kirant`.
5. Reel files skip number 1 (`reel-0`, then `reel-2` to `reel-6`).
6. The booking calendar shows the room price on every open date.

## Deliberate differences
- The original never removes its Lenis ticker callback (a leak). Ours does.
- Reservation details are not logged to the console.

## Verification
See the "Verification log" at the bottom; only claims listed there have been checked.

### Verification log (2026-12-21, production build vs live site)
- **Layout:** all 8 routes at 1440x900, 1024x768, 768x1024 and 390x844. Page heights identical in all 32 cases. Text, image, video and field positions and type styles match; the only differences are invisible box widths around some headings.
- **Animation states:** 21 scroll positions on `/`, `/about`, `/dining`, `/wellness`, `/history`. Transforms, opacity and clip-paths match, except a reel carousel sampled mid-slide.
- **Pixels:** `/history` chapter 4 and `/about` mid-zoom, 0.004% of colour values differ by more than 16/255.
- **Behaviour (clone only):** intro, hero snap both ways, room slider, reels, reviews, menu, gallery wheel/buttons/wrap, booking and contact forms, returning to Home from other pages.
- **Not checked:** real phones, Safari and Firefox, audible sound, touch swipes, the wellness drag, frame rate, hover states side by side.

### Lesson learned
Pins must be created at mount, in page order. The home hero once waited for Lenis, was registered last, and every later pin started too early. See `src/components/home/Hero.tsx`.
