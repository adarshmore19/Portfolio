# Design Spec: Cinematic Atmospheric Glass Redesign

**Date:** 2026-12-23  
**Project:** Adarsh More Engineering Portfolio (`/home/adarsh/Documents/Portfolio`)  
**Primary Visual & Motion Reference:** `GlassEffect.mp4`

---

## 1. Intent & Why

Redesign the existing engineering portfolio from a dark-indigo prismatic card layout into a **Cinematic Atmospheric Glass Interface** inspired by `GlassEffect.mp4`. Instead of floating CSS gradient blobs and repetitive glass cards across every section, the portfolio uses a realistic misty architectural environment as its continuous depth canvas, framed by a single suspended, thin-bordered glass hero window and selective editorial glass surfaces below.

---

## 2. Goals, Non-Goals & Anti-Goals

### Goals
- **Atmospheric Immersion:** Replace CSS-only ambient blobs in `BackgroundSystem.jsx` with a bespoke, high-resolution **Misty Architectural Research Pavilion** environment (Option A) featuring desaturated slate-blue fog, concrete-and-steel pavilion geometry, reflective terrain, volumetric mist layers, and subtle scroll-linked parallax.
- **Signature Glass Frame & Intro Sequence:** Recreate the `GlassEffect.mp4` reveal—full-screen atmospheric scene, SVG rounded-rectangle border drawing from top-center, bottom-left `0% → 100%` lightweight tabular counter, and staged content reveal—while keeping it brief (~1.9s), skippable, once-per-session, and accessible under `prefers-reduced-motion`.
- **Editorial Restraint:** Use lightweight, stacked Hero typography with line-by-line tonal contrast (warm white vs. frosted mist white), asymmetric placement, and a single dark-frosted focal module (`ArchitectureInspector`) anchored bottom-right inside the hero frame.
- **Selective Glass Across Sections:** Present Projects, Experience, Skills, Hackathons, Education, and Contact as cohesive editorial compositions rather than uniform rounded-card grids.
- **Full Functional Preservation:** Keep React 19, Vite 8, Tailwind CSS v4, Framer Motion, Lenis smooth scroll, all 5 interactive `ProjectShowcase` modules, `ArchitectureInspector`, `ProjectModal`, `CommandPalette`, `FloatingDock`, Web Audio cues (`SoundContext`), all 5 verified projects, all 6 hackathon recognitions, and the corrected MIT-WPU education record.

### Non-Goals
- Rebuilding data schemas or changing verified project/hackathon/education facts in `src/data/projects.js`.
- Adding a theme switcher or light mode (single cohesive dark atmospheric identity only; supersede root `DESIGN.md` dual-theme rules for this portfolio).
- Reproducing the wooden forest cabin from `GlassEffect.mp4` literally.

### Anti-Goals (Failure Conditions)
- Generic SaaS glassmorphism dashboard with every item wrapped in identical `glass-elevated` cards.
- Saturated neon purple/cyan/lime highlights or leftover copper/amber identity.
- Unreadable foreground text over bright fog areas (must maintain WCAG AA contrast via controlled scrim gradients and dark-frosted panel backing).
- Blocking or trapping users in a slow unskippable preloader.

---

## 3. Approaches Considered & Chosen Direction

### Visual Environment
- **Chosen — Option A (Misty Architectural Research Pavilion):** Original generated wide-format architectural photograph/render of a minimalist concrete-and-steel engineering pavilion in desaturated midnight-slate fog with subtle interior instrument glow. Mirrors the horizon, atmospheric depth, and quiet focal anchor of `GlassEffect.mp4` while fitting a software systems engineer.
- *Rejected — Option B (Monolithic Telemetry Towers):* More abstract/industrial, less grounded horizon balance.

### Layout Framing
- **Chosen — Hero Stage Frame + Continuous Atmospheric Scroll:** The `GlassEffect.mp4` SVG-drawn rounded glass frame spans the full-viewport Hero stage (`min-h-[100svh]` / responsive padding), housing the integrated minimal navigation bar, asymmetric headline, bottom-left intro/links, and bottom-right dark-frosted `ArchitectureInspector`. Scrolling transitions smoothly out of the hero stage over the fixed parallax atmospheric backdrop with selective glass framing for lower sections; a slim sticky top glass bar fades in once scrolled past the hero.
- *Rejected — Persistent Viewport-Locked Frame:* Traps content inside a fixed inset box on smaller viewports and collides with `FloatingDock` and sticky section flow.

---

## 4. Visual Token System

### Atmospheric Color Palette
- **Primary Deep Canvas:**
  - `--bg`: `#080D14` (Deep midnight slate)
  - `--bg-secondary`: `#0E1722` (Desaturated navy)
  - `--bg-elevated`: `#152230` (Slate blue)
  - `--mist-grey`: `#8BA0B2` (Atmospheric mist grey)
- **Foreground & Hairlines:** ￼
￼
2026-12-23-cinematic-glass-redesign-design.md
 and confirm if you approve this design so I can create the
  - `--fg`: `#F3F5F7` (Warm mist white)
  - `--fg-frost`: `rgba(243, 245, 247, 0.58)` (Secondary headline / mist layer white)
  - `--fg-muted`: `#B4C2CE` (Soft slate grey — readable body copy)
  - `--fg-dim`: `#7B8FA1` (Muted blue-grey metadata)
  - `--fg-line`: `rgba(226, 236, 245, 0.12)`
  - `--fg-line-strong`: `rgba(226, 236, 245, 0.28)`
- **Restrained Accents (no neon/lime/copper):**
  - `--accent`: `#4E7A96` (Desaturated slate-steel primary)
  - `--accent-cyan`: `#6EC4D8` (Subtle atmospheric cyan)
  - `--accent-secondary`: `#8E99CC` (Restrained cool violet-slate)
  - `--accent-highlight`: `#D8E4EE` (Cool crisp mist highlight)
  - `--status-active`: `#7DD3B0` (Muted seafoam status indicator)
  - `--status-completed`: `#6EC4D8`

### Glass Surfaces (Restrained)
- **Hero Outer Frame (`--glass-frame`):** `rgba(12, 20, 30, 0.18)` with `backdrop-filter: blur(8px) saturate(110%)`, thin `1px` border `rgba(235, 243, 250, 0.26)`, subtle top-left inner highlight `inset 0 1px 0 rgba(255, 255, 255, 0.14)`, large corner radius (`24px`–`32px`).
- **Focused Dark Frosted Panel (`--glass-dark`):** `rgba(9, 15, 23, 0.62)` with `backdrop-filter: blur(18px) saturate(120%)`, border `rgba(226, 236, 245, 0.14)`—used for the hero `ArchitectureInspector`, project showcase panels, and modal/palette overlays.
- **Hairline / Scrim Surfaces:** Sections use subtle top/bottom hairlines (`var(--fg-line)`) and wide translucent backdrops (`rgba(10, 17, 26, 0.34)`) rather than boxing every item in cards.

### Typography
- **Display & UI Sans:** `Jost` (already loaded: weights `300`, `400`, `500`, `600`). Hero `h1` uses **lightweight (`font-light` / 300)** tight tracking (`-0.03em`) and tight leading (`0.98–1.04`) with tonal hierarchy across lines (full `--fg` + `--fg-frost` + `--fg`)—capturing `GlassEffect.mp4`’s signature editorial lightness.
- **Technical Metadata / Code:** `JetBrains Mono` (`400`, `500`) for indices, coordinates, tech stacks, and code traces.
- **Primary Action Pill:** Crisp warm-white pill (`bg-[#F3F5F7] text-[#080D14]`) for primary CTA (`Explore Projects` / `Get in Touch`) echoing the high-contrast white pill in `GlassEffect.mp4`.

---

## 5. Architecture & Section Design

### A. BackgroundSystem (`src/components/BackgroundSystem.jsx`)
- **Layer 1:** Full-bleed responsive `<img />` (generated high-res `public/images/atmos-pavilion.png` or `src/assets/atmos-pavilion.png` bundled/preloaded) with `object-cover`, subtle initial scale (`1.04 → 1.0`) and slow scroll-linked vertical parallax (`useScroll` + `useTransform`).
- **Layer 2:** Controlled atmospheric fog & contrast scrims—subtle linear vignette (`rgba(7, 12, 18, 0.55)` at bottom/edges, soft mist wash at upper-left) plus a gentle horizontal mist-drift layer (CSS transform-only, disabled under `prefers-reduced-motion`) so text stays above 4.5:1 contrast everywhere.
- **Layer 3:** Fine static grain texture (`opacity-[0.035]`) for photographic cohesion.

### B. Cinematic Intro Sequence (`src/components/CinematicIntro.jsx` + Hero Frame integration)
Mirrors `GlassEffect.mp4`:
1. **Stage 0 (0ms):** Background environment is immediately visible (`opacity: 1`).
2. **Stage 1 (0–1150ms):** A viewport-locked (`fixed inset-4 sm:inset-6` / `max-w-[1320px] mx-auto h-[calc(100svh-2rem)] sm:h-[calc(100svh-3rem)]`) SVG `<rect>` path draws cleanly around the rounded frame (`pathLength: 0 → 1`) while a bottom-left lightweight `tabular-nums` counter animates `0%` → `100%`. Locking Stage 1 to the viewport guarantees the full border draw and percentage counter always stay inside the fold on mobile (`320px`) and `720px` laptops, even when the settled Hero stacks taller.
3. **Stage 2 (1150–1850ms):** Counter fades out, the viewport intro overlay cross-fades cleanly into the settled Hero Glass Frame (`glass-frame`), masked headline lines reveal upward through mist, followed by top navigation bar, bottom-left bio/metadata/links, and bottom-right dark-frosted `ArchitectureInspector`.
4. **Skip & Session Behavior:** Clicking anywhere, pressing `Escape`/`Space`/`Enter`, or clicking a subtle `"Skip"` button completes the sequence immediately. Stored in `sessionStorage` (`portfolio_intro_seen`) so internal reloads/jumps don't replay; skipped instantly when `prefers-reduced-motion: reduce` is active. Content remains in the DOM (semantic HTML) so screen readers and fast navigators are never blocked.

### C. Hero Experience & Navigation (`Hero.jsx`, `Navbar.jsx`)
- **Hero Glass Frame:** Centered large container (`max-w-[1320px]`, `min-h-[calc(100svh-3rem)]`, `rounded-[28px]`) suspended over the full-screen atmospheric backdrop. On desktop (`>=1280px`), `ArchitectureInspector` uses compact vertical rhythm so the entire frame fits comfortably within `100svh`; on smaller/mobile viewports, the frame expands gracefully with scroll without clipping content.
- **Top Bar Inside Frame:** Left: minimal monogram + `Adarsh More` + compact status dot. Right: minimal text nav links (`Projects`, `Experience`, `Capabilities`, `Recognition`, `Education`), `⌘K` & Sound icon toggles (quiet, borderless/subtle), and crisp warm-white `Get in Touch` pill CTA (collapsing to a clean mobile drawer trigger below `lg`).
- **Sticky Scroll Navbar:** When scrolled past the hero (`scrollY > 560`), a compact floating dark-frosted navigation bar fades smoothly into the top of the viewport (`max-w-[1320px]` aligned with the hero, while inner reading sections keep comfortable `max-w-6xl` line lengths).
- **Hero Grid Inside Frame:**
  - **Middle-Left:** Giant lightweight editorial `h1` (3 lines with `--fg` / `--fg-frost` tonal contrast), e.g., *"Engineering / quiet, verified / systems."*
  - **Bottom-Left:** Concise 2-sentence engineering intro, compact metadata strip (`Pune, IN · Integrated CSE · 5 Systems`), `Explore Projects` white pill CTA + `GitHub` and `LinkedIn` links.
  - **Bottom-Right:** Restrained dark-frosted `ArchitectureInspector` panel (`glass-dark`), retaining all 4 live architecture tabs (`CareOS Saathi`, `Spastata`, `KernelLab`, `MiniLang VM`), clickable stage pipeline, contract readout, and metrics—styled without rainbow borders or heavy neon badges. (`PrismaticArtifact.jsx` and the 3 pillar sub-cards are removed from the hero to preserve `GlassEffect.mp4`’s spatial calm.)

### D. Projects (`Projects.jsx` + `ProjectShowcase.jsx` + `ProjectModal.jsx`)
- **Cinematic Compositions (replacing boxed card grid):** Each of the 5 verified projects (`CareOS Saathi`, `Spastata`, `MiniLang`, `KernelLab`, `PRISM`) is presented as a **full-width editorial split band** separated by subtle hairlines, alternating left/right composition with subtle scroll-linked vertical parallax on the visual frame (`ProjectShowcase`).
- **Focused Glass Use:** Only the interactive `ProjectShowcase` console / visual frame uses `--glass-dark` framing; the editorial title, short description, verified highlights, tech list, GitHub link, live demo link, and `Inspect Case Study` action sit cleanly on an atmospheric scrim without redundant nested card borders.
- **Category Filter:** Minimal underline/pill filter bar (`All Systems`, `Full-Stack & Civic`, `Deterministic NLP`, `Compilers & OS`) with shared Framer Motion `layoutId` indicator.
- **Modal:** `ProjectModal.jsx` updated to `--glass-dark` modal aesthetics while keeping all keyboard/focus/ESC accessibility and full `ProjectShowcase` + highlights.

### E. Other Sections
- **Experience (`Experience.jsx`):** Minimal vertical/horizontal **timeline ledger** with hairlines, period + ownership, project name, and clickable technology filter pills—zero duplicated project descriptions, zero card grid clutter.
- **Skills (`Skills.jsx`):** Interactive **technology-to-project trace matrix**: a restrained frosted trace bar at top (showing selected capability + animated SVG connection line to linked project jump-buttons) above a clean 2-column hairline-divided capability index (hover/click/focus updates trace).
- **Hackathons (`Hackathons.jsx`):** Experimental editorial grid with a clean **6-item structure**:
  - Oversized lightweight typographic centerpiece for **Catalyst by MnM — `83rd` / `1,000`** with a refined hairline scale rail.
  - Connected 2025 → 2026 Smart India Hackathon feature row with SVG bridge.
  - Clean 3-column typographic strip for Seva First, CodeAstra India 2026, and Adaptics Open Innovation.
- **Education (`Education.jsx`):** Minimal framed single glass panel (`--glass-frame` / `--glass-dark` split) preserving exact verified copy:
  - *Higher Education* / *Integrated B.Tech in Computer Science Engineering* / *MIT World Peace University (MIT-WPU)* / *2024 – 2030 (Expected)* / *CGPA: 8.07/10*.
- **Contact (`Contact.jsx` & `Footer.jsx`):** Cinematic closing composition—subtle atmospheric backdrop darkening into a wide minimal framed split: left side editorial closing statement, copyable email, location/IST availability, GitHub/LinkedIn links; right side restrained dark-frosted inquiry form preserving EmailJS + `mailto:` fallback.

---

## 6. Animation & Interaction System

- **Preserved Engines:** Framer Motion (`<MotionConfig reducedMotion="user">`) + Lenis smooth scroll (`App.jsx`).
- **Centralized Tokens (`src/utils/motion.js`):**
  - `SVG border draw`: `pathLength` animation tuned to `cubic-bezier(0.22, 1, 0.36, 1)` for hero intro frame and section divider rules.
  - `Mask typography reveals`: `y: '105%' → '0%'` inside `overflow-hidden` spans for headlines.
  - `Scroll-linked movement`: `useScroll` + `useTransform` on background atmosphere (`y: [0, -45]`, subtle scale) and project visual frames.
  - `Pointer-responsive depth`: subtle mouse-driven radial mist sheen and hairline highlight inside the hero glass frame (desktop non-touch only, disabled on reduced motion).
  - `Performance discipline`: Animate only GPU-composited properties (`transform`, `opacity`, `clip-path`, SVG `stroke-dashoffset`/`pathLength`); no continuous infinite floating loops on cards/text.

---

## 7. What Is Left to the Builder / Implementation Plan

- Generate and optimize the original `atmos-pavilion` background artwork (16:9 / 16:10 high-res, compressed WebP/PNG for fast LCP) via `image-generator`.
- Audit and remove unused `PrismaticArtifact.jsx` import and obsolete copper/amber/lime/rainbow CSS rules in `src/index.css` and `index.html` (`theme-color` updated to `#080D14`).
- Verify responsive layouts (`320px`, `768px`, `1024px`, `1440px`), keyboard navigation, contrast, `prefers-reduced-motion`, `npm run lint`, and `npm run build`.

