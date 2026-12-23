# Cinematic Atmospheric Glass Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Redesign the existing React 19 / Vite 8 / Tailwind CSS v4 portfolio into a Cinematic Atmospheric Glass Interface modeled on `GlassEffect.mp4` with an original Misty Architectural Research Pavilion background, SVG-drawn glass hero frame, `0% → 100%` intro sequence, restrained midnight-slate palette, and editorial section layouts.

**Architecture:** Replace CSS-only glow blobs in `BackgroundSystem.jsx` with a generated wide-format architectural environment (`src/assets/atmos-pavilion.png`) layered with scroll-linked parallax, contrast scrims, and subtle mist drift. Anchor the entry experience inside a suspended rounded glass frame (`CinematicIntro.jsx` + `Hero.jsx`) that houses minimal navigation, lightweight stacked typography with line-contrast hierarchy, and the dark-frosted `ArchitectureInspector`, then transition cleanly into hairline-separated editorial compositions for Projects, Experience, Skills, Hackathons, Education, and Contact.

**Tech Stack:** React 19, Vite 8, Tailwind CSS v4, Framer Motion 12, Lenis, React Icons, Web Audio API (`SoundContext`), `oxlint`.

**Spec:** [docs/superpowers/specs/2026-12-23-cinematic-glass-redesign-design.md](file:///home/adarsh/Documents/Portfolio/docs/superpowers/specs/2026-12-23-cinematic-glass-redesign-design.md)

## Global Constraints

- Preserve React 19, Vite 8, Tailwind CSS v4, Framer Motion, Lenis, Web Audio (`SoundContext`), `CommandPalette`, `FloatingDock`, `ProjectShowcase` (all 5 project interactive modules), `ArchitectureInspector`, and `ProjectModal`.
- Single cohesive dark atmospheric palette (`--bg: #080D14`, `--bg-secondary: #0E1722`, `--bg-elevated: #152230`, `--mist-grey: #8BA0B2`, `--fg: #F3F5F7`, `--fg-frost: rgba(243, 245, 247, 0.58)`, `--fg-muted: #B4C2CE`, `--fg-dim: #7B8FA1`, `--accent: #4E7A96`, `--accent-cyan: #6EC4D8`, `--accent-secondary: #8E99CC`, `--accent-highlight: #D8E4EE`); zero copper/amber/lime/rainbow tokens and no theme-switching UI.
- Preserve all 5 verified projects (`CareOS Saathi`, `Spastata`, `MiniLang`, `KernelLab`, `PRISM`), all 6 hackathon outcomes (including Catalyst by MnM `83rd` / `1,000`), and exact education copy (`Higher Education`, `Integrated B.Tech in Computer Science Engineering`, `MIT World Peace University (MIT-WPU)`, `2024 – 2030 (Expected)`, `CGPA: 8.07/10`). Do not duplicate project descriptions in Experience.
- Respect `prefers-reduced-motion` (`MotionConfig reducedMotion="user"` + explicit `useReducedMotion()` guards); keep intro brief (~1.9s), skippable, and played once per session (`sessionStorage` key `portfolio_intro_seen`).
- Verification uses existing project scripts (`npm run lint`, `npm run build`) and live browser checks via Playwright (no new test runners added).

## Review Focus

- **Intro clipping on small/short viewports:** During Stage 1 on `320x568` mobile or `1280x720` laptop, `CinematicIntro` must stay locked to `100svh` so the bottom-left `0% → 100%` counter and full SVG border are visible above the fold even when the settled Hero expands taller.
- **Text contrast over misty areas:** Atmospheric fog behind lightweight hero typography and section headers must never drop below WCAG AA 4.5:1 contrast; verify controlled scrims in `BackgroundSystem` and `Hero`.
- **Keyboard & screen-reader access during intro:** Even while `CinematicIntro` runs, users must be able to skip with `Escape`/`Space`/`Enter` or click, and main landmark content must become immediately interactive on skip/completion without focus traps.
- **Overflow & horizontal scroll:** Large rounded frames (`rounded-[28px]`), oversized `83rd` display numerals, and interactive showcases must not cause horizontal overflow at `320px`.
- **Modal/Palette backdrop & surface consistency:** `ProjectModal` and `CommandPalette` must render cleanly above the atmospheric canvas without stale `#090B18` or violet/lime remnants.

---

### Task 1: Atmospheric Visual Asset & Design Token Foundation

**Files:**
- Create: `src/assets/atmos-pavilion.png` (generated via `image-generator` subagent, optimized if needed)
- Modify: `index.html:11,30`
- Modify: `src/index.css:1-284`
- Modify: `src/utils/motion.js:1-224`

**Interfaces:**
- Produces CSS custom properties (`--bg`, `--bg-secondary`, `--bg-elevated`, `--fg`, `--fg-frost`, `--fg-muted`, `--fg-dim`, `--fg-line`, `--fg-line-strong`, `--accent`, `--accent-cyan`, `--accent-secondary`, `--accent-highlight`, `--status-active`, `--status-completed`, `--glass-frame-bg`, `--glass-dark-bg`, `--glass-subtle-bg`, `--glass-border`, `--glass-border-strong`, `--glass-highlight`) and surface utilities (`.glass-frame`, `.glass-dark`, `.glass-subtle`, `.glass-modal`) in `src/index.css`.
- Produces motion helpers (`TIMING`, `EASING`, `SPRING`, `maskLineVariants`, `wordRevealVariants`, `fadeUpVariants`, `staggerContainerVariants`, `panelVariants`, `dialogVariants`, `backdropVariants`, `tactileProps`, `borderDrawTransition`) in `src/utils/motion.js`.

- [ ] **Step 1: Generate the Option A atmospheric architectural environment**
  Invoke `image-generator` to create `src/assets/atmos-pavilion.png` (16:9 wide cinematic landscape): a serene minimalist concrete-and-glass architectural engineering research pavilion set in dark wet basalt/grass terrain and deep desaturated midnight slate-blue fog (`#080D14` to `#263B4D`), volumetric mist layers, subtle cool-warm interior laboratory glow behind tall glass windows, upper-left open foggy sky for readable lightweight headline typography, no neon, no text, no people.

- [ ] **Step 2: Update `index.html` metadata and font weights**
  Set `<meta name="theme-color" content="#080D14" />` and ensure `Jost:wght@300;400;500;600` + `JetBrains+Mono:wght@400;500;600` are loaded cleanly.

- [ ] **Step 3: Rewrite `src/index.css` token system and glass utilities**
  Replace `#090B18` / `#5146E5` / `#C3FF6B` / `.prismatic-edge` rainbow tokens with the atmospheric slate palette and restrained glass classes (`.glass-frame`, `.glass-dark`, `.glass-subtle`, `.glass-interactive`, `.glass-modal`), keeping `@supports (backdrop-filter: ...)` fallbacks, `.grain-overlay`, `.tech-badge`, focus rings, and `@media (prefers-reduced-motion: reduce)`.

- [ ] **Step 4: Update `src/utils/motion.js`**
  Preserve existing exported symbols and signatures while tuning `TIMING` / `EASING` for mist-like reveals and adding `borderDrawTransition(reduced)` for SVG frame drawing.

- [ ] **Step 5: Verify build & lint**
  Run: `npm run lint && npm run build`
  Expected: Zero errors, bundle includes `atmos-pavilion.png`.

---

### Task 2: Atmospheric Background System & Cinematic Intro Sequence

**Files:**
- Modify: `src/components/BackgroundSystem.jsx`
- Create: `src/components/CinematicIntro.jsx`
- Modify: `src/App.jsx`

**Interfaces:**
- `BackgroundSystem()` renders fixed atmospheric image (`atmos-pavilion.png`), scroll-linked vertical parallax (`useScroll` + `useTransform`), controlled directional contrast scrims, slow CSS mist drift (disabled under reduced motion), and fine grain overlay.
- `CinematicIntro({ onComplete })` renders the viewport-locked (`fixed inset-4 sm:inset-6 max-w-[1320px] mx-auto`) SVG `<rect rx="28">` border-draw animation (`pathLength: 0 → 1`), bottom-left lightweight `0% → 100%` `tabular-nums` counter, `"Skip"` button, and `Escape`/`Space`/`Enter`/click skip handling; writes `sessionStorage.setItem('portfolio_intro_seen', '1')`.
- `App.jsx` tracks `introDone` (initialized to `true` if `prefers-reduced-motion` or `sessionStorage.getItem('portfolio_intro_seen') === '1'`) and passes `introDone` to `Hero`.

- [ ] **Step 1: Implement `BackgroundSystem.jsx`**
  Render `atmos-pavilion.png` full-bleed with `object-cover object-center`, subtle scroll parallax (`[0, -48]`), protective gradient scrims for upper-left headline legibility and lower-section readability, and a gentle horizontal mist-drift layer.

- [ ] **Step 2: Create `CinematicIntro.jsx`**
  Implement the 2-phase `GlassEffect.mp4` sequence: SVG rounded-rect `pathLength` draw from top-center (`0 → 1` over ~1.15s) synchronized with `0% → 100%` counter via `requestAnimationFrame` / Framer Motion `animate(0, 100)`, fading smoothly out as `onComplete()` fires. Ensure keyboard (`Escape`, `Space`, `Enter`) and pointer skip work immediately.

- [ ] **Step 3: Wire `CinematicIntro` into `src/App.jsx`**
  Preserve Lenis setup, `MotionConfig`, `SoundProvider`, `CommandPalette`, `FloatingDock`, and section order. Restyle top scroll-progress bar to subtle cyan-to-mist gradient (`var(--accent-cyan)` → `var(--accent-highlight)`).

- [ ] **Step 4: Verify lint & build**
  Run: `npm run lint && npm run build`
  Expected: PASS.

---

### Task 3: Hero Glass Frame, Integrated Navigation & Dark-Frosted Architecture Inspector

**Files:**
- Modify: `src/components/Hero.jsx`
- Modify: `src/components/Navbar.jsx`
- Modify: `src/components/hero/ArchitectureInspector.jsx`
- Delete or unreference: `src/components/hero/PrismaticArtifact.jsx` (remove import from `Hero.jsx`; remove unused file if no other references exist)

**Interfaces:**
- `Hero({ introReady, onOpenPalette })` renders the full-screen Hero Glass Frame (`max-w-[1320px] min-h-[calc(100svh-3rem)] rounded-[28px] glass-frame`), containing:
  - Integrated minimal top bar (identity left, nav links + `⌘K` + sound toggle + white `Get in Touch` pill right, mobile menu drawer below `lg`).
  - Middle-left lightweight (`font-light`) 3-line stacked `<h1>` with `--fg` / `--fg-frost` / `--fg` tonal hierarchy and masked reveal gated by `introReady`.
  - Bottom-left concise 2-sentence engineering intro, compact metadata (`Pune, India · Integrated CSE · 5 Systems`), white `Explore Projects` CTA, and `GitHub` / `LinkedIn` links.
  - Bottom-right `ArchitectureInspector` inside a restrained `.glass-dark` panel.
- `Navbar({ onOpenPalette })` becomes a scroll-revealed floating dark-frosted bar (`scrollY > 560`) matching `max-w-[1320px]` so the Hero starts clean with the single integrated top bar from `GlassEffect.mp4`.

- [ ] **Step 1: Refine `ArchitectureInspector.jsx` into `.glass-dark` atmospheric styling**
  Remove `.prismatic-edge`, neon lime status backgrounds, and oversized spacing; tighten padding/margins so desktop `>=1280px` fits comfortably inside `100svh`, while keeping all 4 tabs (`CareOS Saathi`, `Spastata`, `KernelLab`, `MiniLang VM`), clickable stage pipeline, contract readout, metrics, and source/live links.

- [ ] **Step 2: Redesign `Hero.jsx` & integrate `HeroTopBar` + asymmetric layout**
  Build the `.glass-frame` container with pointer-responsive subtle inner highlight (desktop non-touch, disabled under reduced motion), integrated top bar (with sound toggle & `⌘K` & mobile drawer), stacked lightweight editorial `<h1>`, bottom-left intro/meta/actions, and bottom-right `ArchitectureInspector`. Remove `PrismaticArtifact` and the 3 pillar cards.

- [ ] **Step 3: Convert `Navbar.jsx` to scroll-revealed sticky navigation**
  Keep active section `IntersectionObserver`, `⌘K` palette button, sound toggle, mobile drawer, and `Get in Touch` pill; show cleanly once scrolled past the hero (`scrollY > 560`, or always accessible via skip/anchor).

- [ ] **Step 4: Remove unused `src/components/hero/PrismaticArtifact.jsx` if unreferenced**
  Check `rg PrismaticArtifact src/` first, then remove cleanly.

- [ ] **Step 5: Verify lint & build**
  Run: `npm run lint && npm run build`
  Expected: PASS.

---

### Task 4: Cinematic Projects Composition, Showcases & Case Study Modal

**Files:**
- Modify: `src/components/ui/SectionHeader.jsx`
- Modify: `src/components/Projects.jsx`
- Modify: `src/components/projects/ProjectShowcase.jsx`
- Modify: `src/components/ProjectModal.jsx`

**Interfaces:**
- `SectionHeader` keeps existing prop contract (`tag`, `title`, `accentWord`, `subtitle`, `headingId`, `rightSlot`) using lightweight atmospheric editorial typography (`font-light`) and a subtle slate-to-cyan SVG hairline draw.
- `Projects.jsx` renders all 5 verified projects as alternating full-width hairline-separated compositions (`CareOS Saathi`, `Spastata`, `MiniLang`, `KernelLab`, `PRISM`) with scroll-linked subtle image/frame movement and selective `.glass-dark` framing around `ProjectShowcase` only.
- `ProjectShowcase.jsx` and `ProjectModal.jsx` drop `#090B18` / `.prismatic-edge` / neon-lime styles in favor of `.glass-dark` / `.glass-modal` and atmospheric cyan/slate accents while keeping every interactive control (CareOS screen switcher + rule trace, Spastata quote-span verifier, MiniLang pipeline + PNG gallery, KernelLab FCFS/SJF/RR Gantt simulator, PRISM 4-stage pipeline).

- [ ] **Step 1: Update `SectionHeader.jsx` typography and SVG rule**
  Shift heading weight to lightweight editorial (`font-light` / `300–400`), remove heavy gradient `.hl` rainbow text, use clean frost/cyan highlight contrast.

- [ ] **Step 2: Redesign `Projects.jsx` into cinematic alternating bands**
  Keep category filter tabs (`All Systems`, `Full-Stack & Civic`, `Deterministic NLP`, `Compilers & OS`) with `layoutId`, replace repetitive boxed cards with spacious alternating editorial splits + scroll-linked parallax on the `.glass-dark` showcase frame.

- [ ] **Step 3: Restyle `ProjectShowcase.jsx` and `ProjectModal.jsx`**
  Update surfaces, active tab pills, KernelLab Gantt bar tones (`#4E7A96`, `#6EC4D8`, `#8E99CC`, `#D8E4EE` with accessible contrast text), and modal sticky header/backdrop to `#080D14/80`.

- [ ] **Step 4: Verify lint & build**
  Run: `npm run lint && npm run build`
  Expected: PASS.

---

### Task 5: Experience, Skills, Hackathons, Education, Contact, Footer & Overlays

**Files:**
- Modify: `src/components/Experience.jsx`
- Modify: `src/components/Skills.jsx`
- Modify: `src/components/Hackathons.jsx`
- Modify: `src/components/Education.jsx`
- Modify: `src/components/Contact.jsx`
- Modify: `src/components/Footer.jsx`
- Modify: `src/components/CommandPalette.jsx`
- Modify: `src/components/FloatingDock.jsx`

**Interfaces:**
- `Experience.jsx`: Minimal vertical timeline ledger with shared-stack filter strip and project-to-technology rows (zero duplicated project descriptions).
- `Skills.jsx`: Top `.glass-dark` interactive trace bar with animated SVG link line + hairline-divided 2-column capability matrix linking each technology to its projects.
- `Hackathons.jsx`: Editorial grid featuring oversized lightweight `83rd` (`1,000 participants`) Catalyst by MnM centerpiece, connected SIH 2025 ↔ 2026 SVG-bridged row, and Seva First / CodeAstra India 2026 / Adaptics Open Innovation entries.
- `Education.jsx`: Minimal single `.glass-frame` / `.glass-dark` panel with exact verified MIT-WPU details and `8.07/10` CGPA gauge.
- `Contact.jsx` & `Footer.jsx`: Cinematic closing split with copyable email, IST availability, GitHub/LinkedIn, and EmailJS/`mailto:` form inside a `.glass-dark` frame.
- `CommandPalette.jsx` & `FloatingDock.jsx`: Restyled to `.glass-modal` / `.glass-dark` atmospheric tokens.

- [ ] **Step 1: Redesign `Experience.jsx` as a minimal timeline ledger**
  Replace boxed cards with hairline-delimited rows showing period, category, project title, ownership, and clickable tech tags.

- [ ] **Step 2: Redesign `Skills.jsx` into interactive trace + hairline index**
  Preserve hover/click/focus selection and `jumpToProject` scroll links; use `.glass-dark` selectively on the active trace inspector bar.

- [ ] **Step 3: Redesign `Hackathons.jsx` with experimental editorial grid & `83rd` centerpiece**
  Preserve all 6 verified outcomes (`SIH 2025`, `SIH 2026`, `Seva First Innovation Challenge`, `Catalyst by MnM`, `CodeAstra India 2026`, `Adaptics Open Innovation`) with an oversized `font-light` `83rd` typographic treatment.

- [ ] **Step 4: Redesign `Education.jsx`, `Contact.jsx`, `Footer.jsx`, `CommandPalette.jsx`, `FloatingDock.jsx`**
  Apply unified atmospheric tokens, remove all `.prismatic-edge` / `#090B18` / lime remnants, and preserve all form, clipboard, keyboard (`Cmd/Ctrl+K`, `ESC`, arrow keys), and scroll-to-top behaviors.

- [ ] **Step 5: Verify lint & build**
  Run: `npm run lint && npm run build`
  Expected: PASS with zero lint errors and clean production bundle.

---

### Task 6: Comprehensive Visual, Responsive, Motion & Accessibility Verification

**Files:**
- Modify (if fixes needed): any component exhibiting layout, contrast, overflow, or reduced-motion issues during verification.

- [ ] **Step 1: Run `npm run lint` and `npm run build`**
  Confirm clean production build in `dist/`.

- [ ] **Step 2: Launch Vite preview/dev server and inspect in Playwright (`browser` / Playwright MCP)**
  Verify across viewports:
  - Desktop (`1440x900`) — verify Cinematic Intro (`0% → 100%` + border draw), Skip button, settled Hero Glass Frame fit, all 5 projects + interactive showcases, Experience filters, Skills trace, Hackathons `83rd`, Education, Contact form, `⌘K` Command Palette, `FloatingDock`, zero console/page errors.
  - Tablet (`768x1024`) — verify responsive layout, mobile nav drawer, no clipping.
  - Mobile (`320x568` / `390x844`) — verify intro fits in `100svh`, zero horizontal overflow (`scrollWidth <= innerWidth`), readable contrast.
  - `prefers-reduced-motion: reduce` — verify intro skips immediately and animations settle cleanly.
  - Check for any leftover copper/amber/lime/prismatic strings across `src/` via `rg`.

---

## Self-Review Checklist (Completed)
- **Spec coverage:** Every section (Background, Intro, Hero, Nav, Projects, Experience, Skills, Hackathons, Education, Contact, CommandPalette, FloatingDock, Motion, Verification) maps directly to Tasks 1–6.
- **Type/interface consistency:** Token names (`.glass-frame`, `.glass-dark`, `.glass-subtle`, `.glass-modal`), `introReady` prop on `Hero`, `onComplete` on `CinematicIntro`, and `onOpenPalette` on `Hero`/`Navbar`/`FloatingDock` match across tasks.
- **Review Focus coverage:** Viewport-locked `CinematicIntro` (`100svh`), scrim contrast, keyboard skip, `320px` overflow check, and modal backdrop consistency are explicitly addressed and tested in Tasks 2–6.

