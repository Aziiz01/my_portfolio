# Mohamed Aziz Nacib — Portfolio

Personal portfolio site for Mohamed Aziz Nacib, a Computer Science Engineering graduate from ESPRIT, Tunisia, with international experience across Tunisia and the Netherlands.

---

## Sections

| Section | Description |
|---|---|
| **Hero** | Intro with a fixed terminal-style tagline, portrait, availability badge, and CTAs (resume download, GitHub, contact) |
| **About** | Personal background and summary, including education (ESPRIT, 2020–2025, graduated with honors) |
| **Skills** | Rotating 3D skill cloud with 40+ technologies |
| **Work** | Three featured case studies (01 real-time AI interview assistant with a product loop, 02 ALO ALOO, 03 GS Dépôt, text only), then a compact "earlier work" list |
| **Internship Globe** | Interactive 3D globe with pinned internship locations — Tunisia (IPACT Consult, 2024) and Netherlands (RV Websolutions, 2025), plus the IPACT Consult LinkedIn recommendation |
| **Contact** | EmailJS-powered contact form |

---

## Featured Projects

- **Real-Time AI Interview Assistant** (featured 01) — Windows desktop app that transcribes live call audio and streams context-aware answers grounded in the user's own CV and documents. Built, launched and sold solo. Private source; has its own case study page at `/projects/realtime-assistant`. *(Electron, Next.js, Supabase, Deepgram, Claude API, Vercel)*
- **ALO ALOO** (featured 02) — Hyperlocal multi-category delivery platform, live in production on iOS and Android. *(React Native / Expo, NestJS, Next.js, Prisma, PostgreSQL, Redis, Mapbox, Firebase, Docker)*
- **GS Dépôt** (featured 03) — Warehouse picking dashboard for a client's depot: reads the invoice PDFs from the client's invoicing software (no API), matches product references against its own catalogue, and gives the team pick lists sorted by floor and shelf on their phones. Client's internal tool, shown text only. *(Next.js, Prisma, PostgreSQL, Docker)*
- **disclosure-engine** — Multi-tenant SaaS API for structured financial disclosures. .NET 8, Clean Architecture, EF Core, XBRL parser. *(.NET 8, EF Core, PostgreSQL, MinIO, Docker)*
- **Flous** — 3D Tunisian dinar visualization. Enter an amount and denomination and watch stacks of bills build in a Three.js scene with GSAP-driven animation. *(React, Three.js, GSAP, Tailwind CSS)*
- **ResuMatch** — AI-powered résumé vs. job description matcher. Surfaces skill overlap, suggests CV improvements via Hugging Face inference, and includes a LaTeX CV builder with live HTML preview. *(Next.js, TypeScript, Hugging Face)*
- **Elite** — Production-oriented women's fashion & makeup storefront with product discovery and checkout. *(React, Node.js, MongoDB)*
- **FreeAI** — Showcase app bundling 8 prompt-driven AI tools: image generation, YouTube script & title generators, caption generator, text humanizer, domain name generator, and more. *(Next.js, TypeScript, OpenAI API)*
- **AI PDF Reader** — Web app to upload PDFs and explore AI-assisted reading and extraction.

---

## Tech Stack

### Core

| Layer | Technology |
|---|---|
| Framework | React 18 |
| Build tool | Vite 5 |
| Language | JavaScript (ES modules) |
| Styling | Tailwind CSS v3 + custom CSS design tokens |
| Fonts | Syne (display/headings), JetBrains Mono (body/mono) |

### Animation

| Library | Usage |
|---|---|
| GSAP + ScrollTrigger | Global scroll-reveal animations — `.reveal-up`, `.reveal-left`, `.reveal-right`, `.parallax-soft` |
| Framer Motion | Component-level micro-animations and entrance transitions |
| Lenis (`lenis/react`) | Smooth scrolling wrapper around the whole page |

### 3D

| Library | Usage |
|---|---|
| Three.js | Internship globe |
| `@react-three/fiber` | React renderer for Three.js |
| `@react-three/drei` | Camera controls, helpers, and abstractions |

`InternshipGlobe` is lazy-loaded via `React.lazy` / `Suspense` to keep the initial bundle size down.

### Communication

- **EmailJS** (`@emailjs/browser`) — powers both the contact form and the site feedback form with no backend required.

### Dev Tooling

- ESLint with `eslint-plugin-react`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`
- PostCSS + Autoprefixer
- `prop-types` for runtime prop validation

---

## Project Structure

```
src/
├── App.jsx                    # Root — composes all sections, registers GSAP plugins
├── main.jsx                   # Entry point
├── index.css                  # Global CSS design tokens (:root), base styles
│
├── components/
│   ├── Hero.jsx               # Landing section — typewriter, portrait, CTAs
│   ├── About.jsx
│   ├── Skill.jsx              # Skills section shell
│   ├── Work.jsx               # Featured case studies 01–03 + earlier-work list
│   ├── InternshipGlobe.jsx    # Lazy-loaded globe section + recommendation
│   ├── Contact.jsx            # EmailJS contact form
│   ├── Header.jsx
│   ├── Navbar.jsx
│   ├── Footer.jsx
│   ├── skill-cloud/           # Rotating 3D skill icon cloud + styles
│   ├── work/                  # FlagshipProject (featured block), FlagshipVideo, TractionStrip, PhoneScreens + styles
│   ├── recommendation/        # Framed LinkedIn recommendation + styles
│   ├── case-study/            # Standalone case study page: hero, architecture diagram, screenshots + styles
│   ├── ApproxValue.jsx        # Stat value that sets a leading "~" in the mono face
│   └── internship-globe/      # GlobeCanvas + InternshipTooltip
│
├── projects/
│   └── realtime-assistant.jsx # Entry script for /projects/realtime-assistant
│
├── hooks/
│   ├── useAvailableImages.js  # Hides optional media (e.g. app screenshots) until the files exist
│   └── useScrollToHash.js     # Lands "/#contact"-style deep links on the right section
│
└── data/
    ├── aloAloo.js             # Featured case study 02; edit `metrics` to update traction
    ├── realtimeAssistantFeatured.js # Featured case study 01 (block on the home page); edit `metrics` there
    ├── gsDepot.js             # Featured case study 03 (client's internal tool: text only, no screenshots or links)
    ├── realtimeAssistant.js   # Case study content; edit `results` to update the numbers
    ├── workProjects.js        # "Earlier work" list (name, one-line summary, link; tags feed the skill map)
    ├── recommendations.js     # IPACT Consult recommendation (quote, attribution, screenshot)
    ├── skillCloudItems.js     # Skill icons + labels for the cloud
    ├── internshipLocations.js # Globe pin data (city, lat/lng, company, tasks)
    ├── siteLinks.js           # Social and external links used across components
    └── emailjsConfig.js       # EmailJS service / template / public-key config
```

Static assets live in `public/images/`. Skill logos are under `public/images/official-logos/`. Case study media lives in `public/projects/<slug>/`.

### Case study pages

The home page is a single-page app with no router. Each case study is its own static HTML entry instead: `projects/<slug>/index.html` (static `<title>`, description, canonical and Open Graph tags, so link previews work without running JS) loads `src/projects/<slug>.jsx`. `vite.config.js` lists every page under `build.rollupOptions.input`, so `npm run build` emits `dist/projects/<slug>/index.html`, which any static host serves at `/projects/<slug>`. The dev and preview servers rewrite the bare path the same way.

To add another case study: copy `projects/realtime-assistant/index.html`, `src/projects/realtime-assistant.jsx` and `src/data/realtimeAssistant.js`, add the page to `input` in `vite.config.js`, and add a featured data module whose `links` point at `/projects/<slug>` (internal links open in the same tab), listed in `FEATURED_PROJECTS` in `src/components/Work.jsx`.

---

## Getting Started

**Prerequisites:** Node.js 18+

```bash
# Install dependencies
npm install

# Start dev server → http://localhost:5173
npm run dev

# Production build → dist/
npm run build

# Preview production build locally
npm run preview

# Lint
npm run lint
```

---

## Before Deploying

1. **Resume** — Add your CV as `public/resume.pdf` so the Hero "Resume" button works. To use a hosted URL instead, update `SITE_LINKS.resume` in `src/data/siteLinks.js`.
2. **EmailJS** — Set your service ID, template ID, and public key in `src/data/emailjsConfig.js`.
3. **SEO / link previews** — The canonical domain is `https://medaziznacib.tech`. If it changes, update:
   - `SITE_ORIGIN` in `src/data/siteLinks.js`
   - In `index.html` and each `projects/*/index.html`: `link rel="canonical"`, `og:url`, `og:image`, and `twitter:image` (must be absolute URLs)
4. **ALO ALOO** — In `src/data/aloAloo.js`, replace `APP_STORE_URL` / `PLAY_STORE_URL` (the store buttons stay hidden until they are real `https://` URLs) and drop app screenshots at `public/images/aloaloo/screen-1.png` … `screen-3.png` (the phone area stays hidden until at least one exists).
5. **Real-Time AI Interview Assistant** — Update the numbers in `results` in `src/data/realtimeAssistant.js` (marked with a TODO) and in `metrics` in `src/data/realtimeAssistantFeatured.js`. This is a private commercial product, so keep the page free of external links and brand names. To swap the home-page loop, overwrite `public/projects/realtime-assistant/assistant-loop.mp4` and `assistant-loop-poster.webp` with files of the same name (16:7); no code change is needed.

---

## Accessibility

All scroll-reveal and parallax animations are disabled automatically when the user has `prefers-reduced-motion: reduce` set in their OS settings.
