# Universal Design System

## `DESIGN.md` · Dual Atmosphere

> A reusable, product-aware design constitution for AI coding agents.
> This document defines the visual foundations, interaction principles,
> animation catalogue, consultation workflow, and implementation
> constraints for redesigning or extending a web application.

------------------------------------------------------------------------

## 0. Mission and non-negotiable rules

This design system establishes one coherent visual language with two
complete themes:

-   **Light:** warm cream, parchment, sand, stone, and restrained earthy
    accents.
-   **Dark:** charcoal, graphite, layered greys, slate, and restrained
    cool accents.

The system supports glassmorphism, optional custom cursor treatments,
and a selectable catalogue of motion patterns. It is deliberately
adaptable: each product may have its own accent color, typography
personality, imagery, density, and selected animations while retaining
the shared foundations.

### Non-negotiable agent rules

1.  **Do not begin implementation immediately after reading this file.**
2.  Inspect and understand the existing project before proposing a
    redesign.
3.  Present **2--3 distinct design directions** grounded in the actual
    product.
4.  Ask all necessary design questions together in one consultation.
5.  Ask the user to choose the animation effects and cursor behavior. Do
    not assume them.
6.  Present a concrete implementation plan and wait for explicit
    approval.
7.  Until approval, do not edit files, install packages, generate
    components, rewrite styles, or make design-related code changes.
8.  Preserve existing product functionality, routes, data contracts,
    accessibility, and integrations unless the user explicitly approves
    changes.
9.  Do not force every visual effect into every page. Restraint and
    hierarchy are part of the design.
10. If a requirement is unclear, ask. Never silently invent a
    consequential product or brand decision.

**Approval gate:** Analysis and read-only inspection are allowed before
approval. Implementation is not. A user saying "looks good" only counts
as approval when it clearly refers to the presented direction and
implementation plan. If approval is ambiguous, ask for confirmation.

------------------------------------------------------------------------

## 1. Agent operating protocol

Follow these phases in order for every project.

### Phase A: Read-only discovery

Before proposing a design:

-   Identify the framework, runtime, package manager, styling approach,
    and existing component system.
-   Inspect the project structure, routes, page layouts, shared
    components, and current theme implementation.
-   Identify the product's purpose, audience, primary user journeys, and
    most important actions.
-   Identify existing brand assets, logos, fonts, illustrations, and
    imagery.
-   Inspect responsive behavior and current accessibility patterns where
    possible.
-   Identify existing animation libraries and avoid adding overlapping
    dependencies without a reason.
-   Note constraints such as server-side rendering, performance budgets,
    browser support, design tokens, and deployment environment.

Do not change files during discovery.

### Phase B: Propose 2--3 design directions

Offer two or three meaningfully different directions, not superficial
palette variations. Each direction must include:

-   A short name and visual concept.
-   Why it fits this product and its audience.
-   Light-theme treatment and dark-theme treatment.
-   Suggested accent palette.
-   Typography personality and hierarchy.
-   Layout density and component character.
-   Glassmorphism usage.
-   Suggested motion personality, without enabling animations yet.
-   Relevant reference products or visual references, if useful.
-   Risks or trade-offs, including readability, complexity, and
    performance.

The directions should be tailored to the product. Do not default every
project to a generic "modern SaaS" aesthetic.

### Phase C: One consolidated design consultation

After presenting the directions, ask all essential questions together.
Do not start implementation while waiting.

At minimum, resolve:

1.  Which proposed design direction should be used?
2.  Which accent palette should lead the product? May the agent refine
    it?
3.  Which typography direction is preferred, and are existing brand
    fonts mandatory?
4.  How much glassmorphism should be used: none, selective, or
    prominent?
5.  Which animation categories and individual effects should be enabled?
6.  Which cursor treatment should be used: native, subtle custom, or
    expressive custom?
7.  Should the cursor have hover states, magnetic behavior, trailing
    effects, or text labels?
8.  What motion intensity is appropriate: subtle, balanced, or
    expressive?
9.  Are there pages or components that should remain visually
    conservative?
10. Are there brand, accessibility, browser, performance, or device
    constraints?
11. Is there any reference website or interaction the user particularly
    likes or dislikes?

Ask only questions relevant to the project, but collect the necessary
decisions in one consultation. Provide sensible recommendations
alongside choices. Allow the user to say "you decide" for individual
optional details.

### Phase D: Present the implementation plan

Summarize the approved choices before touching code:

-   Chosen design direction and rationale.
-   Theme tokens and accent palette.
-   Typography and layout rules.
-   Glassmorphism rules.
-   Cursor behavior.
-   Selected animations and where they will appear.
-   Components and routes to be changed.
-   Dependencies to add, reuse, or avoid.
-   Accessibility and reduced-motion behavior.
-   Performance considerations.
-   Validation plan.

Then ask:

**"Do you approve this design and implementation plan? I will not modify
project files until you confirm."**

### Phase E: Approval and implementation

Only after explicit approval:

-   Implement the approved design in the existing architecture.
-   Prefer shared tokens and reusable components over one-off styles.
-   Keep functionality and existing data flows intact.
-   Implement only selected animations and cursor behaviors.
-   Avoid unapproved dependencies or scope expansion.
-   Validate both themes, responsive layouts, keyboard navigation,
    reduced motion, and core user journeys.
-   Report what changed, what was tested, and any remaining limitations.

If the user changes a major design decision during implementation, pause
and confirm the revised direction before making consequential changes.

------------------------------------------------------------------------

## 2. Design philosophy

### Core principles

-   **Distinctive, not decorative:** visual decisions must support the
    product's identity and user goals.
-   **Hierarchy before effects:** typography, spacing, contrast, and
    layout should work without animation.
-   **Warm light, cool dark:** each theme has its own material character
    while preserving semantic consistency.
-   **Purposeful motion:** animation communicates state, hierarchy,
    continuity, or feedback.
-   **Glass with restraint:** glass is a surface treatment, not a
    default for every container.
-   **Interaction clarity:** every interactive element must communicate
    its state.
-   **Responsive by design:** mobile is a first-class layout, not a
    compressed desktop.
-   **Accessible by default:** contrast, focus, keyboard support, and
    reduced motion are mandatory.
-   **Performance is design:** effects must not make the product feel
    slower.

### Anti-patterns

Do not produce:

-   Generic purple/blue gradient backgrounds without a product-specific
    reason.
-   The same card grid repeated across every section.
-   Excessive rounded cards, pills, badges, and floating panels.
-   Glassmorphism on every surface.
-   Random blobs, glowing orbs, decorative noise, or floating shapes
    with no purpose.
-   Oversized hero headings that obscure the product's actual value.
-   Tiny low-contrast grey text.
-   Unnecessary gradients, borders, shadows, and dividers all competing
    at once.
-   Animation on every element.
-   Scroll hijacking or forced smooth scrolling that interferes with
    browser behavior.
-   Custom cursors that obscure content or make controls harder to use.
-   Fake buttons, nonfunctional navigation, placeholder interactions, or
    decorative controls that look actionable.
-   Unrequested feature changes disguised as a redesign.

------------------------------------------------------------------------

## 3. Dual-theme architecture

The application must support both themes throughout the complete
interface.

### Theme behavior

-   Initial theme preference: follow the operating system's
    `prefers-color-scheme` setting.
-   Provide a visible, accessible manual theme toggle.
-   Manual user choice takes precedence over the operating system
    preference.
-   Persist the manual choice using the application's existing
    preference mechanism where available.
-   If no persistence mechanism exists, propose a lightweight,
    appropriate option during consultation.
-   Avoid a flash of the wrong theme during initial render.
-   Theme switching should be immediate and coherent, with a restrained
    transition where appropriate.
-   Do not animate every property during a theme change. Avoid
    transitions that cause visual lag.
-   Ensure charts, illustrations, icons, code blocks, overlays, and
    third-party widgets are theme-aware.
-   Respect system preference changes when the user has not selected a
    manual override.

### Theme token model

Use semantic tokens rather than hardcoding theme-specific colors
throughout components.

Recommended token groups:

-   `--color-canvas`
-   `--color-surface`
-   `--color-surface-raised`
-   `--color-surface-sunken`
-   `--color-text-primary`
-   `--color-text-secondary`
-   `--color-text-muted`
-   `--color-border`
-   `--color-border-strong`
-   `--color-accent`
-   `--color-accent-hover`
-   `--color-accent-foreground`
-   `--color-focus`
-   `--color-success`
-   `--color-warning`
-   `--color-danger`
-   `--color-info`
-   `--color-glass`
-   `--color-glass-border`
-   `--shadow-soft`
-   `--shadow-raised`

Exact implementation syntax may follow the existing project's styling
architecture.

------------------------------------------------------------------------

## 4. Default color foundations

These are starting foundations, not an instruction to use every token
unchanged. The agent should tune them for the product and verify
contrast.

### Light theme: Cream & Earth

  ------------------------------------------------------------------------
  Token                                      Default Intended use
  --------------------- ---------------------------- ---------------------
  Canvas                                   `#F7F3EA` Main page background

  Surface                                  `#EEE8DC` Standard surfaces

  Surface raised                           `#FCFAF5` Raised panels and
                                                     cards

  Surface sunken                           `#E6DFD2` Inputs, recessed
                                                     areas

  Text primary                             `#34332E` Main text

  Text secondary                           `#625E55` Supporting text

  Text muted                               `#777166` Low-priority text,
                                                     only where contrast
                                                     permits

  Border                                   `#DDD3C2` Subtle separation

  Border strong                            `#C8BCA8` Emphasized boundaries

  Accent base                              `#8A7860` Initial neutral
                                                     accent

  Accent hover                             `#74634E` Hover and active
                                                     states

  Accent foreground                        `#FFFFFF` Text on accent,
                                                     subject to contrast
                                                     testing
  ------------------------------------------------------------------------

Light-theme character:

-   Warm, calm, tactile, editorial, and quietly confident.
-   Prefer cream and parchment over pure white.
-   Use earthy neutrals such as sand, taupe, clay, olive, and muted
    bronze.
-   Keep surfaces distinguishable through tone, border, and elevation.
-   Avoid yellowish text and overly brown interfaces.
-   White may be used selectively for high-contrast raised surfaces.

### Dark theme: Graphite & Slate

  ------------------------------------------------------------------------
  Token                                      Default Intended use
  --------------------- ---------------------------- ---------------------
  Canvas                                   `#202226` Main page background

  Surface                                  `#292C31` Standard surfaces

  Surface raised                           `#32363D` Raised panels and
                                                     cards

  Surface sunken                           `#191B1F` Inputs and recessed
                                                     areas

  Text primary                             `#ECEDEF` Main text

  Text secondary                           `#C0C3C9` Supporting text

  Text muted                               `#9A9FA8` Low-priority text,
                                                     only where contrast
                                                     permits

  Border                                   `#3B3F46` Subtle separation

  Border strong                            `#505660` Emphasized boundaries

  Accent base                              `#9AA6B5` Initial neutral
                                                     accent

  Accent hover                             `#B0BAC7` Hover and active
                                                     states

  Accent foreground                        `#202226` Text on accent,
                                                     subject to contrast
                                                     testing
  ------------------------------------------------------------------------

Dark-theme character:

-   Graphite, charcoal, slate, and cool grey.
-   Avoid pure black as the default page background.
-   Use layered surfaces with enough separation to communicate depth.
-   Reserve bright accents for important actions and selected states.
-   Avoid excessive neon, glow, and high-saturation gradients.
-   Maintain readable contrast without making the entire interface stark
    white.

### Product-specific accent palette

The product may introduce a distinctive accent palette. During
consultation, the agent should propose a palette that works in both
themes.

A palette should define:

-   Primary accent.
-   Secondary accent, if genuinely needed.
-   Accent hover and pressed states.
-   Accent foreground.
-   Soft accent background.
-   Border or outline accent.
-   Data visualization colors, if applicable.

Do not use the same accent blindly across unrelated products. Keep
semantic meaning consistent and verify contrast in both themes.

### Semantic status colors

Define success, warning, danger, and information colors separately for
light and dark themes. Do not communicate status using color alone; pair
it with text, an icon, or another clear indicator.

------------------------------------------------------------------------

## 5. Typography

Typography should give the product a recognizable voice without
sacrificing readability.

### Typography rules

-   Choose a deliberate display and body typography pairing.
-   Use no more font families than necessary.
-   Prefer high-quality, legible typefaces with appropriate weights and
    language coverage.
-   Use tabular numerals for metrics, prices, timestamps, and dense data
    where alignment matters.
-   Maintain a clear hierarchy for page titles, section headings, body
    text, labels, metadata, and code.
-   Avoid using extremely light font weights for important content.
-   Do not use oversized typography everywhere.
-   Preserve readable line lengths and comfortable line height.
-   Load fonts efficiently and provide system fallbacks.
-   Do not introduce a new font dependency before the design direction
    is approved.

### Suggested hierarchy

  Role      Guidance
  --------- ------------------------------------------
  Display   Distinctive, used sparingly
  H1        Clear page-level statement
  H2        Strong section hierarchy
  H3        Component or subsection heading
  Body      Comfortable reading size and line height
  Small     Secondary metadata, still legible
  Label     Short, clear control labels
  Code      Monospace with theme-aware syntax colors

The agent should propose actual font choices based on the product and
existing assets.

------------------------------------------------------------------------

## 6. Layout, spacing, and shape

### Layout

-   Establish a consistent content width and grid.
-   Use whitespace to separate meaning, not merely to fill space.
-   Align components to a deliberate spacing system.
-   Use asymmetry or editorial composition when it improves the
    product's identity.
-   Avoid making every page a centered hero followed by identical cards.
-   Keep navigation, page content, and supporting panels visually
    distinct.
-   Use responsive layout rules rather than fixed desktop assumptions.

### Spacing

Use a consistent spacing scale based on the existing project's
conventions. A practical starting scale is:

`4, 8, 12, 16, 24, 32, 48, 64, 80, 96`

Avoid arbitrary one-off spacing values unless the layout genuinely
requires them.

### Shape and radius

Define a restrained radius scale for:

-   Small controls.
-   Inputs and buttons.
-   Cards and panels.
-   Dialogs and overlays.
-   Large feature containers.

Do not round every element excessively. Radius should reinforce the
product's personality.

### Elevation

Use a small, consistent elevation system:

-   Flat: page-level surfaces.
-   Low: cards and standard panels.
-   Raised: menus, popovers, and floating controls.
-   Overlay: dialogs and modal layers.

Use borders and tonal contrast before relying on large shadows.

------------------------------------------------------------------------

## 7. Glassmorphism

Glassmorphism is supported as an optional surface language.

### Appropriate use cases

-   Floating navigation.
-   Contextual toolbars.
-   Popovers and menus.
-   Modal overlays.
-   Floating action panels.
-   Selected feature panels.
-   Small decorative layers where they do not obstruct content.

### Glass properties

A glass surface may combine:

-   Semi-transparent theme-aware background.
-   Backdrop blur and, where suitable, slight saturation adjustment.
-   Fine translucent border.
-   Restrained inner highlight.
-   Soft shadow for separation.
-   Appropriate text and icon contrast.

### Theme behavior

**Light:** use warm translucent cream or parchment surfaces. Avoid
washed-out white glass.

**Dark:** use translucent graphite or slate surfaces. Avoid making glass
indistinguishable from the background.

### Constraints

-   Glass must not be the default for every card or section.
-   Never sacrifice text contrast for visual effect.
-   Do not stack multiple blurred layers unnecessarily.
-   Avoid large full-screen blur regions on low-powered devices.
-   Provide a solid or nearly solid fallback when backdrop filters are
    unsupported or too expensive.
-   Respect reduced transparency preferences where relevant.
-   Test glass over the actual backgrounds it will overlay.

The agent must ask whether the project should use no glass, selective
glass, or prominent glass.

------------------------------------------------------------------------

## 8. Cursor system

Custom cursor behavior is **opt-in per project**. The agent must ask the
user every time; it must not assume a custom cursor is wanted.

### Cursor options

1.  **Native:** preserve the browser and operating system cursor.
2.  **Subtle custom:** small custom dot or ring with restrained hover
    feedback.
3.  **Expressive custom:** cursor with contextual states, scale changes,
    labels, or other selected effects.

### Optional cursor behaviors

-   Smooth follower.
-   Dot and outline pairing.
-   Expand or contract on interactive targets.
-   Contextual labels such as `VIEW`, `DRAG`, or `OPEN`.
-   Magnetic button interaction.
-   Trailing or delayed follower.
-   Different states for draggable, clickable, and text-selection
    regions.

### Cursor constraints

-   Never hide the native cursor until the custom cursor is fully
    functional.
-   Do not use custom cursors on touch-only interfaces.
-   Preserve native text selection and input behavior.
-   Do not obstruct controls, content, or focus indicators.
-   Keep cursor motion lightweight and avoid excessive layout or paint
    work.
-   Provide a native-cursor fallback for keyboard users, touch devices,
    reduced motion, and unsupported environments.
-   Do not make magnetic behavior mandatory.
-   Avoid cursor effects that create nausea, distraction, or usability
    problems.

The agent must ask which cursor option and optional behaviors the user
wants.

------------------------------------------------------------------------

## 9. Animation catalogue

This catalogue describes available motion patterns. **Listing an
animation here does not authorize the agent to implement it.** The agent
must present the relevant choices and obtain user approval.

### A. Entrance and reveal

-   Fade in.
-   Fade and rise.
-   Fade and slide from a direction.
-   Staggered children reveal.
-   Scale in.
-   Blur-to-focus reveal.
-   Clip-path or mask reveal.
-   Image reveal.
-   Section-by-section entrance.
-   Spring-based entrance.

Use for meaningful content introduction. Avoid animating every paragraph
or every card independently.

### B. Scroll-driven motion

-   Scroll-triggered reveal.
-   Parallax layers.
-   Sticky section storytelling.
-   Scroll progress indicator.
-   Pinned content sequence.
-   Horizontal scroll section.
-   Scroll-linked scale or opacity.
-   Image or text mask progression.
-   Section transition.
-   Depth-based background movement.

Scroll effects must not hijack normal scrolling, trap users, or make
essential content inaccessible.

### C. Typography motion

-   Word-by-word reveal.
-   Character-by-character reveal.
-   Line-by-line reveal.
-   Masked text reveal.
-   Rotating or cycling text.
-   Text scramble.
-   Number count-up.
-   Underline or highlight draw.
-   Kinetic typography.
-   Variable-font transition, when supported.

Use sparingly. Keep text readable and available to assistive
technologies. Do not scramble essential instructions, labels, or
frequently read content.

### D. Hover and interaction

-   Button hover and press feedback.
-   Magnetic button.
-   Card lift.
-   3D card tilt.
-   Image zoom or pan.
-   Icon morph.
-   Underline draw.
-   Spotlight hover.
-   Cursor-follow highlight.
-   Spring-based drag interaction.
-   Toggle and switch transitions.
-   Progress and loading feedback.

Interactions must provide equivalent keyboard and touch feedback. Hover
must never be the only way to discover essential information.

### E. Navigation and transitions

-   Page fade transition.
-   Directional page transition.
-   Shared-element transition.
-   Route-level loading transition.
-   Animated active navigation indicator.
-   Expandable navigation.
-   Menu reveal and morph.
-   Modal and dialog entrance/exit.
-   Tab indicator movement.
-   Breadcrumb or step transition.

Do not delay navigation unnecessarily. Avoid transitions that break
browser history, focus management, or route loading.

### F. Ambient and background motion

-   Slow gradient movement.
-   Gradient mesh animation.
-   Subtle floating elements.
-   Particle field.
-   Grain or texture movement.
-   Soft light movement.
-   Background parallax.
-   Decorative line or grid animation.
-   Low-frequency glow movement.

Ambient effects are optional and should be used only when they support
the product's visual identity. They must not compete with content or
cause excessive GPU use.

### G. Data and dashboard motion

-   Count-up metrics.
-   Chart entrance.
-   Bar growth.
-   Line drawing.
-   Progress ring animation.
-   Status transition.
-   Skeleton shimmer.
-   Live-update emphasis.
-   Expandable data row.
-   Filter and sort transitions.

Data animation must preserve accuracy. Never animate a value in a way
that implies a false metric or delays access to the actual value.

### H. Feedback and state transitions

-   Success confirmation.
-   Error feedback.
-   Inline validation.
-   Toast entrance and exit.
-   Accordion expansion.
-   Disclosure transition.
-   Loading-to-content transition.
-   Empty-state introduction.
-   Copy confirmation.
-   Selection feedback.

Feedback should be quick, understandable, and consistent. Do not use
animation as the only signal that an action succeeded or failed.

------------------------------------------------------------------------

## 10. Motion system and implementation

### Default engine

Use **Motion for React** as the preferred animation library in React
projects when it fits the existing stack.

Use CSS transitions and keyframes for simple, lightweight effects.

Use **GSAP** when a project needs complex timelines, coordinated
sequences, or advanced scroll-driven orchestration that is materially
easier to implement with GSAP.

Do not install multiple animation libraries merely because they are
available. Inspect existing dependencies first and propose additions
during consultation.

### Motion principles

-   Motion should have a clear purpose.
-   Prefer transform and opacity for efficient animation.
-   Use spring motion for tactile interactions where appropriate.
-   Keep durations consistent across similar interaction types.
-   Avoid animating layout-heavy properties when a transform can achieve
    the same result.
-   Do not animate every component on page load.
-   Avoid long delays before users can interact.
-   Do not use infinite animation without a clear purpose.
-   Avoid excessive bounce, overshoot, and elastic movement in serious
    product interfaces.
-   Keep transitions consistent across both themes.

### Suggested timing ranges

These are starting points, not rigid rules.

  Interaction                    Suggested duration
  -------------------------- ----------------------
  Press and hover feedback              100--180 ms
  Small state transition                150--220 ms
  Popover or tooltip                    120--220 ms
  Dialog or menu                        180--300 ms
  Content reveal                        250--500 ms
  Page transition                       200--450 ms
  Ambient movement             Slow and unobtrusive

Use easing that matches the interaction. Prefer natural ease-out for
entrances and responsive ease-in-out for state changes. Avoid using one
identical easing curve for everything.

### Reduced motion

-   Respect `prefers-reduced-motion`.
-   Provide a meaningful reduced-motion experience, not a broken layout.
-   Remove or simplify parallax, large transforms, cursor trails, and
    continuous ambient motion.
-   Preserve state changes and interaction feedback using non-motion
    cues.
-   Avoid flashing, rapid scaling, and repetitive movement.
-   Ensure content is visible when animation is disabled or interrupted.

------------------------------------------------------------------------

## 11. Components and interaction states

All components must follow the same design tokens and interaction
language.

### Buttons

Define primary, secondary, tertiary, destructive, and icon-only variants
only when needed.

Every button must have:

-   Default state.
-   Hover state.
-   Pressed state.
-   Focus-visible state.
-   Disabled state.
-   Loading state, where relevant.

Use clear labels and preserve adequate hit areas.

### Inputs and forms

Define:

-   Default, hover, focus, filled, error, success, disabled, and
    read-only states.
-   Clear labels and helpful validation messages.
-   Accessible error associations.
-   Appropriate keyboard types and autocomplete behavior.
-   Consistent field spacing.

### Cards and panels

Cards should have a clear purpose and hierarchy. Avoid placing every
piece of content inside a card.

Define optional variants such as flat, outlined, raised, interactive,
and glass.

### Navigation

Navigation must communicate:

-   Current location.
-   Available destinations.
-   Active and hover states.
-   Mobile navigation behavior.
-   Keyboard focus and dismissal behavior.

### Overlays

Dialogs, drawers, popovers, tooltips, and menus must:

-   Have correct stacking and focus behavior.
-   Support keyboard navigation.
-   Close in predictable ways.
-   Avoid trapping users unintentionally.
-   Use approved motion patterns only.

### Feedback

Toasts, alerts, empty states, loading states, and confirmation messages
must be consistent and accessible.

------------------------------------------------------------------------

## 12. Responsive design

Support mobile, tablet, laptop, and large desktop layouts.

### Rules

-   Use fluid layouts and content-driven breakpoints where practical.
-   Avoid fixed widths that cause overflow.
-   Reflow complex grids gracefully.
-   Keep touch targets comfortable.
-   Do not rely on hover interactions for touch devices.
-   Simplify or remove cursor effects on touch.
-   Reduce expensive background effects on constrained devices.
-   Keep typography readable at all viewport sizes.
-   Test navigation, forms, dialogs, tables, and data visualizations on
    small screens.
-   Do not simply shrink desktop layouts into mobile.

The agent should inspect existing breakpoints and propose changes rather
than imposing arbitrary breakpoints.

------------------------------------------------------------------------

## 13. Accessibility

Accessibility is part of the design system, not a later polish task.

-   Meet WCAG 2.2 AA contrast requirements where applicable.
-   Do not use color alone to communicate meaning.
-   Maintain visible focus indicators.
-   Support full keyboard navigation.
-   Use semantic HTML and appropriate accessible names.
-   Preserve logical heading order.
-   Respect reduced motion.
-   Ensure interactive targets are usable with touch and keyboard.
-   Provide accessible labels and descriptions for icon-only controls.
-   Ensure dialogs and menus manage focus correctly.
-   Do not hide essential information behind hover.
-   Ensure both themes meet contrast requirements.
-   Test custom cursor and glass treatments for usability.

If a requested visual treatment conflicts with accessibility, propose an
accessible alternative and explain the trade-off.

------------------------------------------------------------------------

## 14. Performance and implementation quality

-   Reuse existing dependencies where possible.
-   Avoid adding packages without a clear benefit.
-   Lazy-load heavy or below-the-fold media where appropriate.
-   Optimize images and use appropriate formats.
-   Avoid large, continuously animated blur and filter effects.
-   Prefer transform and opacity for motion.
-   Avoid unnecessary event listeners and repeated layout reads.
-   Keep animation work scoped to visible or relevant elements.
-   Avoid layout shift during font and image loading.
-   Prevent theme flash during initial render.
-   Keep the application usable on lower-powered mobile devices.
-   Test for console errors and broken interactions.
-   Do not sacrifice core performance for decorative effects.

------------------------------------------------------------------------

## 15. Content, imagery, and visual assets

-   Use imagery that supports the product and its audience.
-   Do not insert random stock photography to fill empty space.
-   Prefer authentic product screenshots, diagrams, illustrations, or
    meaningful visualizations where appropriate.
-   Maintain consistent image treatment, crop, and aspect ratios.
-   Use icons from one coherent icon family unless there is a strong
    reason not to.
-   Avoid emoji as a substitute for product icons.
-   Ensure logos and brand assets remain crisp and correctly
    proportioned.
-   Do not invent customer logos, testimonials, metrics, or trust
    claims.
-   Use realistic content rather than repetitive placeholder copy during
    final validation.

------------------------------------------------------------------------

## 16. Design tokens and theming implementation guidance

Use a centralized token layer. The exact syntax should match the
project's stack.

A conceptual token structure:

``` css
:root {
  color-scheme: light;
  --color-canvas: #F7F3EA;
  --color-surface: #EEE8DC;
  --color-surface-raised: #FCFAF5;
  --color-surface-sunken: #E6DFD2;
  --color-text-primary: #34332E;
  --color-text-secondary: #625E55;
  --color-text-muted: #777166;
  --color-border: #DDD3C2;
  --color-border-strong: #C8BCA8;
  --color-accent: #8A7860;
  --color-accent-hover: #74634E;
}

[data-theme="dark"] {
  color-scheme: dark;
  --color-canvas: #202226;
  --color-surface: #292C31;
  --color-surface-raised: #32363D;
  --color-surface-sunken: #191B1F;
  --color-text-primary: #ECEDEF;
  --color-text-secondary: #C0C3C9;
  --color-text-muted: #9A9FA8;
  --color-border: #3B3F46;
  --color-border-strong: #505660;
  --color-accent: #9AA6B5;
  --color-accent-hover: #B0BAC7;
}
```

This is a conceptual baseline. Adapt it to the existing theme provider,
CSS architecture, utility framework, or component library. Do not paste
it blindly if the project already has a token system.

### Theme persistence and initialization

-   System preference is the default when there is no manual preference.
-   A manual choice overrides system preference.
-   Persist the choice using an existing, suitable project mechanism.
-   Avoid hydration mismatches and theme flashes in server-rendered
    applications.
-   Keep theme state centralized rather than duplicating it in
    individual components.

------------------------------------------------------------------------

## 17. Anti-AI-slop quality checklist

Before considering the design complete, verify:

-   [ ] The product has a recognizable visual identity.
-   [ ] The chosen direction is visibly distinct from a generic
    template.
-   [ ] Light mode uses a considered cream-based palette.
-   [ ] Dark mode uses layered charcoal and grey surfaces.
-   [ ] Both themes have equivalent quality and contrast.
-   [ ] Typography has a deliberate hierarchy.
-   [ ] Layouts are not just repetitive card grids.
-   [ ] Glassmorphism is selective and readable.
-   [ ] Cursor behavior matches the user's explicit choice.
-   [ ] Only user-approved animations are implemented.
-   [ ] Motion has a purpose and does not delay interaction.
-   [ ] Mobile layouts are intentionally designed.
-   [ ] Focus, keyboard, touch, and reduced-motion behavior work.
-   [ ] No decorative element harms performance or readability.
-   [ ] No fake metrics, testimonials, buttons, or interactions exist.
-   [ ] Existing application functionality remains intact.
-   [ ] The interface has been checked in both themes and across
    viewport sizes.

------------------------------------------------------------------------

## 18. Required final report

After implementation, provide a concise report containing:

1.  **Design direction:** selected direction and how it was applied.
2.  **Theme system:** tokens, theme toggle, system preference behavior,
    and persistence.
3.  **Components changed:** important pages and shared components.
4.  **Glassmorphism:** where it was used and why.
5.  **Cursor:** selected behavior and device fallbacks.
6.  **Animations:** only the approved effects, with their locations.
7.  **Dependencies:** packages reused, added, or intentionally avoided.
8.  **Accessibility:** keyboard, contrast, focus, and reduced-motion
    checks.
9.  **Validation:** routes, themes, responsive sizes, and interactions
    tested.
10. **Remaining work:** known limitations or decisions still requiring
    input.

Do not claim tests passed unless they were actually run.

------------------------------------------------------------------------

## 19. Quick-start instruction for coding agents

When this file is supplied to you, follow this instruction:

> Treat `DESIGN.md` as the governing design specification and
> consultation protocol. Begin with read-only project discovery. Do not
> edit files, install packages, generate components, or implement a
> redesign. Present 2--3 product-specific design directions, then ask
> all necessary design, theme, glassmorphism, animation, and cursor
> questions in one consolidated consultation. The cursor must be
> discussed for every project. Recommend appropriate choices, but let
> the user decide. After the user chooses, present a detailed
> implementation plan and wait for explicit approval. Only then
> implement the approved plan. Preserve existing functionality and
> validate both themes, responsive behavior, accessibility, reduced
> motion, and performance.

**The governing principle: design decisions first, explicit approval
second, implementation third.**
