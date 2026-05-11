# Claude 101 — Project Architecture

> Production-grade technical documentation of the **Claude 101** static learning platform.
> Authored as a pre-optimization audit baseline. No code has been modified.
> Scope: full topology, file relationships, runtime behavior, and scalability surface.

---

## 1. Project Overview

**Claude 101** is a Hebrew-language (RTL) static teaching site that delivers a structured 8-chapter / 24-lesson course on Claude, prompt engineering, and AI productivity. The platform has three layers:

| Layer | Purpose | Files |
| --- | --- | --- |
| Homepage | Course landing — branding, chapter index, syllabus link | `/index.html`, `/styles.css`, `/script.js` |
| Syllabus | Course-level overview presentation | `/00 - Course Syllabus/*` |
| Lessons | 24 self-contained "Cinematic AI Learning OS" presentations | `/Chapter N - .../N.M - .../`*  |

There is **no build step, no framework, no bundler**. Each lesson is a standalone HTML page with its own copy of the design system. The course is glued together by **two shared assets** at the project root:

- `course-nav.css` — shared top/bottom navigation chrome (≈540 lines)
- `course-nav.js` — manifest-driven nav builder (≈330 lines)

Deployment target is **Vercel** (or any static host); no server-side rendering is involved.

---

## 2. Full Folder Structure

```
Claude 101/
├── index.html                         # Homepage (601 lines)
├── styles.css                         # Homepage styles (1257 lines)
├── script.js                          # Homepage interactions (145 lines)
├── course-nav.css                     # SHARED · injected nav stylesheet
├── course-nav.js                      # SHARED · injected nav builder + manifest
├── restructure.js                     # DEV-ONLY · regenerates cloudcode/ mirror
├── err.txt, out.txt                   # DEV-ONLY · empty log artifacts
│
├── 00 - Course Syllabus/              # depth 1 — overview presentation
│   ├── index.html  (1291 lines)
│   ├── styles.css  (4875 lines)
│   ├── script.js   (372 lines)
│   └── print.css
│
├── Chapter 1 - What is Claude/
│   ├── 1.1 - What is Claude/          # depth 2 — canonical lesson layout
│   │   ├── index.html  (~1594 lines)
│   │   ├── styles.css  (4868 lines)
│   │   ├── script.js   (372 lines)
│   │   └── print.css   (195 lines)
│   ├── 1.2 - Claude vs Google/        # same shape
│   └── 1.3 - How Claude Works/        # same shape
│
├── Chapter 2 ... Chapter 8/           # 24 lessons total, same pattern
│
└── cloudcode/                         # GENERATED MIRROR of all lessons
    ├── chapter-0/                     # = 00 - Course Syllabus
    ├── chapter-1/
    │   ├── 1-1-what-is-claude/        # near-byte-identical mirror
    │   ├── 1-2-claude-vs-google/
    │   └── 1-3-how-claude-works/
    └── chapter-2 ... chapter-8/
```

### Key facts about the topology

- **Naming convention is dual**: human-readable folders with spaces and dots (`Chapter 1 - What is Claude/1.1 - What is Claude/`) live alongside a kebab-case mirror under `cloudcode/`. The mirror is produced by `restructure.js`.
- **Spaces in folder names** are intentional and URL-encoded (`%20`) anywhere they are referenced from HTML or the nav manifest.
- **Depth 1** (syllabus) vs **depth 2** (lessons) is significant: the shared nav script defaults to `ROOT = "../../"` (2 levels up) and is overridden to `"../"` by `<body data-course-root="../">` on the syllabus page.
- **Some lesson directories contain `generate_*.js` files** (chapters 7.3, 8.1, 8.2, 8.3). These are **dev-time scaffolding scripts** (Node.js / CommonJS) used to regenerate the HUD + scene boilerplate from a template; they are never served or executed in the browser.

---

## 3. Homepage Architecture (`/index.html`)

A single-route landing page. The DOM is small (~600 lines) and is structured around five visual sections:

| `<section>` | Class | Role |
| --- | --- | --- |
| Atmosphere | `.atmosphere` | Fixed background: gradient, grid, two orbs, noise overlay |
| Nav | `.nav` (sticky) | Brand glyph, anchor links, CTA to syllabus, mobile menu |
| Hero | `.hero` | Title, subtitle, two CTAs, 4-stat strip |
| Path | `.path` | "4 tracks" feature grid (auto-fit, minmax 230px) |
| Chapters | `.chapters` | Grid of 8 `.chapter-card` articles; each lists 2–4 `.lesson-btn` links |
| About | `.about` | 2-column copy + feature list |
| Footer | `.footer` | Brand, 3 nav columns, copyright + credit |

**Stylesheet (`styles.css`, 1257 lines)** is organized into 13 numbered sections (§1 Tokens → §13 Accessibility). It defines the homepage-only design language (ember/violet glassmorphism) and is **independent of the lesson design system**.

**Script (`script.js`, 145 lines)** runs five small responsibilities:

1. Sets the year in the footer.
2. Toggles the `.is-scrolled` class on the nav at `scrollY > 12`.
3. Opens/closes the mobile menu and syncs `aria-expanded`.
4. `IntersectionObserver` with `threshold: 0.12` + `rootMargin: 0px 0px -8% 0px` reveals `[data-reveal]` elements with a DOM-order cascade (delay = `min(idx, 8) * 70ms`).
5. `pointermove`-driven parallax on `.atmosphere__orb` (offset −30..+30 px each, RAF-throttled).
6. Smooth-scroll handling for in-page anchors (`a[href^="#"]`).

There are no third-party libraries on the homepage. All interactions degrade cleanly under `prefers-reduced-motion`.

---

## 4. Lesson Architecture (the "Cinematic AI Learning OS")

Every lesson is a self-contained, **scroll-based** presentation — not a slide deck. The user scrolls vertically through 12–14 full-bleed `<section class="scene">` "acts" while a fixed HUD acts as a scroll-spy and quick-jump navigator.

### 4.1 File contract per lesson

```
Chapter N - <Title>/N.M - <Lesson Title>/
├── index.html      Document structure + content (1000–2400 lines)
├── styles.css      Lesson design system (~4868 lines, mostly identical across lessons)
├── script.js       Runtime engine (372 lines, mostly identical)
└── print.css       Print stylesheet (~195 lines)
```

### 4.2 HTML structure of a lesson (the "page template")

```html
<html dir="rtl" lang="he">
  <head>
    <link rel="stylesheet" href="./styles.css">
    <link rel="stylesheet" href="./print.css" media="print">
    <link rel="stylesheet" href="../../course-nav.css">   <!-- shared chrome -->
    <link href="…fonts.googleapis.com/css2?Heebo+Inter+JetBrains+Mono…" rel="stylesheet">
  </head>
  <body data-mood="ember" data-hud-revealed="false" data-lesson="N.M">

    <!-- 1. Inline SVG icon sprite (≈30 <symbol> definitions, referenced by <use>) -->
    <svg class="svg-sprite" aria-hidden="true"><defs>…</defs></svg>

    <!-- 2. Atmosphere layer (fixed, behind everything) -->
    <div class="atmosphere-layer" aria-hidden="true">
      <div class="deep-fog"></div>
      <div class="ambient-fog"></div>
      <svg class="neural-grid">…</svg>
      <div class="light-beams"><div class="beam beam--ember"></div><div class="beam beam--violet"></div></div>
      <canvas class="particle-field"></canvas>
    </div>

    <!-- 3. Floating decorative glyph layer (~12–18 absolute-positioned spans with per-element animation-duration) -->
    <div class="floating-claude-layer" aria-hidden="true">…</div>

    <!-- 4. Meteor shower layer (8 streaks) -->
    <div class="meteor-shower-layer" aria-hidden="true">…</div>

    <!-- 5. Spatial cursor (custom cursor element, hidden on coarse pointer) -->
    <div class="spatial-cursor" aria-hidden="true"><div class="cursor-halo"></div><div class="cursor-core"></div></div>

    <!-- 6. Lesson HUD (fixed top): sigil + scroll-spy rail of "acts" + progress stream -->
    <header class="lesson-hud" data-hud-state="expanded">
      <div class="hud-sigil">…</div>
      <nav class="hud-rail">
        <div class="hud-rail__track">
          <button class="hud-act" data-scene-act="0" data-state="current">…</button>
          <!-- one button per scene -->
        </div>
      </nav>
      <div class="hud-progress-stream"></div>
    </header>

    <!-- 7. The actual content -->
    <main class="presentation-container">
      <section class="scene scene--hero" data-scene-act="0" data-scene-mood="ember">…</section>
      <section class="scene scene--concept scene--feature" data-scene-act="1" …>…</section>
      <!-- 10–13 more scenes; final scene is the "ownership chamber" -->
    </main>

    <script src="../../course-nav.js" defer></script>   <!-- shared nav -->
    <script src="./script.js" defer></script>           <!-- lesson engine -->
  </body>
</html>
```

The body's data attributes are the contract between markup, CSS, and JS:

| Attribute | Set by | Consumed by |
| --- | --- | --- |
| `data-lesson="N.M"` (or `"syllabus"`) | Author | `course-nav.js` (lookup in manifest) |
| `data-course-root="../"` | Author (syllabus only) | `course-nav.js` (overrides default `"../../"`) |
| `data-mood="ember"\|"violet"` | Author | `styles.css` (gradient mood wash) |
| `data-hud-revealed="true\|false"` | `script.js` | `styles.css` (HUD entry animation) |
| `data-revealed="true"` on `.scene` | IntersectionObserver | `styles.css` (puzzle-piece assembly) |
| `data-state="past\|current\|future"` on `.hud-act` | `script.js` scroll-spy | `styles.css` (HUD button states) |

### 4.3 Lesson runtime (`script.js`, 372 lines)

The engine is an IIFE with no external state. It composes seven subsystems:

1. **Feature detection** — `prefers-reduced-motion` and `pointer: coarse` are checked at the top and gate every subsequent subsystem.
2. **GSAP / ScrollTrigger registration** — *optional and conditional on `window.gsap`*. The lessons do **not** ship a vendored copy of GSAP; if present (e.g. via a CDN script tag inserted manually), it is wired up. In the current repository there is no `<script src=".../gsap…">` tag, so this branch is a no-op.
3. **Lenis smooth scroll** — also optional (`window.Lenis`). When available, intercepts wheel events and drives a `requestAnimationFrame` loop. When absent, a passive native `scroll` listener publishes `--scroll-progress` instead.
4. **Spatial cursor** — RAF-lerped (`0.18` factor) cursor element; publishes normalized `--cursor-x`, `--cursor-y` CSS variables. Disabled on `coarse` pointers and reduced motion.
5. **Cursor proximity** — every `.surface` element gets a `--proximity` (0..1) variable updated each frame based on distance from the cursor (240px radius). Drives glow effects in CSS.
6. **Particle field** — `<canvas class="particle-field">` with 28 / 55 / 100 particles depending on viewport width. Each particle has position, velocity, breathing phase, and reacts to cursor proximity. Re-initialized on resize (160ms debounce). DPR-aware (`min(2, window.devicePixelRatio)`).
7. **Scene reveal** — paired `IntersectionObserver`s. A "reveal" observer (threshold 0.12, rootMargin `0px 0px -10% 0px`) sets `data-revealed="true"`. A "reset" observer (rootMargin `60% 0px 60% 0px`) clears it once the scene exits a 1.5× viewport buffer, so puzzle animations replay on re-entry. The hero scene is pinned revealed.
8. **HUD scroll-spy** — on every RAF-throttled scroll tick, finds the scene under the 40% viewport probe line and updates `data-state="past|current|future"` on the corresponding `.hud-act` buttons. On viewports ≤ 720px, the active button is auto-centered in the rail via `hudRail.scrollBy`.
9. **Scroll-return beacon** — visible after 0.6 viewport heights of scroll; clicking returns to top via Lenis or native smooth-scroll.

### 4.4 Lesson design system (`styles.css`, ~4868 lines)

Authored as a heavily-commented monolithic stylesheet, organized into ~36 numbered sections. Key building blocks:

- **Design tokens** (`:root`) — ember, violet, magenta gradient palette; 4 glass-surface opacity tiers; signal colors (success/warn/error); HUD blur strength; easing curves; z-index scale (`--z-deep-atmosphere: -200` → `--z-cursor: 9999`).
- **Atmosphere & ambience** — fog gradients, neural grid SVG, two light beams (`screen` blend mode + `filter: blur(40–90px)`), floating glyphs, meteor streaks.
- **HUD** — `backdrop-filter: blur(28px) saturate(150%)` glass bar with sigil, act rail (with horizontal scroll on mobile), progress stream, signature.
- **Scenes** — `.scene` + variants (`--hero`, `--concept`, `--feature`, `--ownership`); each scene has its own `.scene-bg-glow` (`filter: blur(60–90px)`).
- **Surfaces** — `.surface` is the universal card primitive. Variants: glass, hologram, portal. Reads the `--proximity` variable published by JS.
- **Content components** — `.mind-reader-grid`, `.analogy-pair`, `.verb-matrix`, `.tone-grid`, `.mistake-grid`, `.anatomy-stack`, `.summary-pillar`, `.completion-seal`, `.constellation-summary`, `.paradigm-shift-diagram`, `.integration-diagram`, plus puzzle-piece reveal animations (CSS transforms keyed by `:nth-child`).
- **Animations** — ~44 `@keyframes` definitions; ~21 of them are declared `animation-iteration-count: infinite` (ambient fog drift, beam drift, halo breathing, ring rotation, particle breathing, meteor falls, edge flow, constellation pulse, etc.).
- **Media queries** — 16 breakpoint groups, predominantly `760px`, `720px`, `480px`, `360px`; an `@media (pointer: coarse), (prefers-reduced-motion: reduce)` block disables the spatial cursor; `@media (prefers-reduced-motion: reduce)` and `@media print` blocks appear repeatedly throughout the file (animation strip + layout collapse).
- **Mobile hardening** — section §34 has 10 sub-blocks (A–I) addressing tap feedback, HUD snap-scroll, ambient-layer battery savings, diagram legibility scaling, and safe touch targets.

### 4.5 Lesson variants

Most lessons share **byte-identical** `styles.css` (4868 lines) and `script.js` (372 lines). The variants are:

| Lesson(s) | `styles.css` | `script.js` | Variation |
| --- | --- | --- | --- |
| 1.1, 1.2, 1.3, 2.3, 4.3, 4.4, 5.x, 6.x, 7.2, 7.3, 8.x | 4868 | 372 | Canonical baseline |
| 2.1, 2.2, 7.1, syllabus | 4869–4877 | 372 | Minor (1–9 line) per-lesson tweaks |
| **3.1** | 5625 (+757) | 372 | Adds prompt-engineering components (formula display, code windows, prompt blocks, analogy comparisons, tone grids) |
| **3.2** | 5756 (+888) | 372 | Adds myth/truth surfaces, mistake/correct surfaces, discipline grid, refinement-mindset diagrams |
| **3.3** | 2840 (−2028) | 363 | Slim variant — lesson-specific content inlined |
| **4.1** | 2863 (−2005) | 337 | Slim variant — drops spatial cursor and proximity glow logic |
| **4.2** | 2881 (−1987) | 337 | Slim variant — same delta as 4.1 |

The variant scripts (3.3, 4.1, 4.2) trim out the spatial cursor element and the `updateProximity()` function (4.1 / 4.2) and shift the mobile HUD breakpoint from 720→840px (4.1). The variant CSS (3.1, 3.2) appends lesson-specific component sections (§200, §300) at the bottom of the baseline.

### 4.6 Print architecture (`print.css`, ~195 lines)

Each lesson has its own `print.css` linked with `media="print"`. Strategy:

- `@page { size: A4 portrait; margin: 14mm 12mm; background: #0a0a0f; }`
- `print-color-adjust: exact` to preserve the dark theme.
- Hides all live chrome: HUD, scroll beacons, spatial cursor, particle canvas, light beams, ambient fog, hero orbital ring, scene background glows.
- Each `.scene` after the hero forces `page-break-before: always` → one act per page.
- Card primitives (`.surface`, `.mind-card`, `.verb-cell`, `.tone-card`, `.summary-pillar`, etc.) carry `break-inside: avoid`.
- Prompt/code blocks (`pre`, `code`, `.phrasing-pair__prompt`, …) also `break-inside: avoid`.
- Multi-column pair layouts (`.analogy-pair`, `.phrasing-pair`, `.depth-pair`, `.examples-pair`, `.mindset-flip__row`, …) collapse to `grid-template-columns: 1fr`.
- All gradient-text effects (`background-clip: text`) are flattened to solid color (`#ff9466`) for predictable print rendering.
- Global `* { animation: none !important; transition: none !important; }` inside the `@media print` block.
- The shared `course-nav.css` separately hides `.course-nav` and `.course-footer-nav` and zeroes the body top-padding under print.

---

## 5. Shared Navigation System (`course-nav.css` + `course-nav.js`)

This is the **only true cross-lesson coupling** in the platform. Every lesson page and the syllabus page include both files. The homepage does **not** include them — it has its own nav.

### 5.1 The manifest

`course-nav.js` declares a `LESSONS` array of 24 entries and a `CHAPTERS` map. Each lesson entry is `{ id, ch, title, dir }`. The `dir` field is the un-encoded folder path relative to the course root (e.g. `"Chapter 1 - What is Claude/1.1 - What is Claude"`). This array is the **single source of truth for lesson order, titles, and URL paths**.

### 5.2 What it injects at runtime

On `DOMContentLoaded` (or immediately if late), the script:

1. Reads `<body data-lesson="…">` to identify the current page.
2. Reads optional `<body data-course-root="../">` to override the default `"../../"` root.
3. Looks up `cur`, `prev`, `next` from the manifest.
4. Builds a **fixed top nav** (`<header class="course-nav">`) with: home button → centered chapter/lesson indicator → prev/next pills → a 2px progress strip whose width = `((idx + 1) / total) * 100%`.
5. Builds an **in-flow bottom nav** (`<section class="course-footer-nav">`) with: prev card, home card (gradient ember/violet), next card. End-cap states ("you're at the start" / "you've finished the course") are rendered when prev/next are null.
6. Adds `body.classList.add("course-nav-mounted")` which applies `padding-top: var(--cnav-h)` to push content below the fixed nav.
7. Binds `keydown` handlers: ArrowRight → prev (RTL convention), ArrowLeft → next, with input/textarea/contentEditable guards.
8. Binds an auto-hide behavior on `scroll`: hides the top nav when scrolling down past 80px, reveals it when scrolling up (12px threshold, RAF-throttled).

### 5.3 The "syllabus" pseudo-entry

The script special-cases `data-lesson="syllabus"`: it synthesizes a `cur` of `{ id: "00", ch: 0, title: "סילבוס מלא של הקורס", syllabus: true }`, with `prev = null` and `next = LESSONS[0]`. The UI shows "Course Syllabus" instead of a chapter and labels the next button "התחילו" (Start) instead of "הבא" (Next).

### 5.4 Stylesheet (`course-nav.css`, 542 lines)

Defines its own `--cnav-*` tokens (independent from the lesson tokens), the fixed top bar with `backdrop-filter: blur(22px) saturate(140%)`, the progress strip with an ember→violet gradient, the bottom card grid (`grid-template-columns: 1fr auto 1fr` collapsing to `1fr` ≤ 880px), and a `@media print` block that hides both navs.

---

## 6. Route / Link Structure

The site has no router. All navigation is plain `<a href>` between static documents.

### 6.1 From the homepage (`/index.html`)

- In-page anchors: `#chapters`, `#path`, `#about`, `#top`.
- 24 lesson links of the form `./Chapter%20N%20-%20.../N.M%20-%20.../` (URL-encoded spaces).
- Syllabus link: `./00%20-%20Course%20Syllabus/`.

### 6.2 From inside a lesson

- Course root: `../../` (handled by `course-nav.js`, encodable via `data-course-root`).
- Prev/next: lessons resolved from the manifest, URL-encoded by `course-nav.js`'s `encodePath()` helper.
- Keyboard: ← / → (with RTL inversion).
- The HUD acts are intra-page anchors only — they scroll the page, they do not change route.

### 6.3 From the syllabus

- Same as a lesson, but with `data-course-root="../"` so all routes resolve one level up.
- Next button points to lesson 1.1.

### 6.4 URL hygiene

- All cross-document links use **trailing slash** form (e.g. `…/1.1 - What is Claude/`) and rely on the static host serving `index.html` from a directory request. This works on Vercel out of the box.
- Spaces are URL-encoded (`%20`) consistently in markup; the manifest stores raw paths and encodes lazily via `encodePath()`.

---

## 7. Vercel Deployment Behavior

The project is a pure static site, so Vercel:

- Serves every directory's `index.html` on a trailing-slash URL.
- Does not require any `vercel.json` (no rewrites, no edge functions, no headers).
- Caches assets aggressively by content hash (filename-based, so without versioned filenames cache busts depend on Vercel's deploy-level cache invalidation).
- Compresses HTML/CSS/JS with Brotli/gzip at the edge — meaningful given the ~5000-line stylesheets per lesson.
- Honors `prefetch` / `preconnect` hints in `<head>` (Google Fonts is the only external preconnect).

**No build pipeline.** What is in the repo is what gets served. `restructure.js` and `generate_*.js` are run **locally** by the author, not at deploy time.

**Important consequence**: every lesson currently ships its own ~5000-line copy of `styles.css`. The browser cache will hit after the first lesson load only if the byte payload of the file is byte-identical and the URL is byte-identical. Because the URLs differ (one per lesson directory) **the browser cannot share the cached file across lessons** — every lesson page is a fresh download of ~125 KB of CSS even though most of the content is identical. This is a deployment-level reality, not a code bug, and is one of the headline architectural concerns in the audit.

---

## 8. Shared Assets and Dependencies

### 8.1 In-repo shared assets

| Asset | Used by | Notes |
| --- | --- | --- |
| `course-nav.css` | All 24 lessons + syllabus | Linked as `../../course-nav.css` (lessons) or `../course-nav.css` (syllabus). Cached after first load. |
| `course-nav.js` | All 24 lessons + syllabus | Same caching behavior; the manifest is what makes this scale. |

### 8.2 External dependencies

| Origin | Resource | Loaded by | Cost |
| --- | --- | --- | --- |
| `fonts.googleapis.com` | CSS for Heebo, Inter, JetBrains Mono | Homepage, syllabus, every lesson | One render-blocking stylesheet |
| `fonts.gstatic.com` | Actual font files (woff2) | Same | Multiple weights per family |

The homepage requests Heebo weights 300/400/500/600/700/800/900 + Inter 400/500/600/700/800 + JetBrains Mono 400/500. Lessons request a slightly slimmer set (no 900 Heebo, no 800 Inter). All requests use `display=swap`.

**There is no vendored GSAP, Lenis, ScrollTrigger, or other library in the repo.** The lesson engine checks `window.gsap` / `window.Lenis` and degrades gracefully when absent. In the current deployment those globals are absent, so smooth scroll is native and animations are CSS-only.

### 8.3 Per-page assets (NOT shared)

| Asset | Where | Why not shared |
| --- | --- | --- |
| Inline SVG icon sprite | Every lesson + syllabus, ~30 `<symbol>` definitions | Inlined into each `index.html` |
| `styles.css` | Each lesson directory | Author chose self-contained lessons; near-duplicates not deduplicated |
| `script.js` | Each lesson directory | Same |
| `print.css` | Each lesson directory | Same |

---

## 9. Navigation Flow Between Lessons

```
                  ┌─────────────────────────────────┐
                  │           Homepage              │
                  │       /index.html (#top)        │
                  └────────┬──────────────────┬─────┘
                           │                  │
                ┌──────────▼──────────┐    "סילבוס מלא" CTA
                │  24 lesson links    │       │
                │  in chapter cards   │       ▼
                └──────────┬──────────┘   ┌──────────────┐
                           │              │   Syllabus   │
                           │              │  /00 - .../  │
                           │              │ data-lesson= │
                           │              │  "syllabus"  │
                           │              └───────┬──────┘
                           │                      │
                           │       course-nav: next → 1.1
                           │       Home card     ─▶ /index.html
                           │                      │
                           ▼                      ▼
                 ┌──────────────────────────────────────┐
                 │                                      │
                 │     Lesson N.M (any of 24)           │
                 │     data-lesson="N.M"                │
                 │                                      │
                 │   Within-page:  HUD acts scroll      │
                 │                 between scenes       │
                 │                                      │
                 │   Cross-page:                        │
                 │     ← prev (manifest order)          │
                 │     → next (manifest order)          │
                 │     Home  → ../../ (course root)     │
                 │     Bottom-nav cards = same          │
                 │     Keyboard: ArrowRight = prev      │
                 │               ArrowLeft  = next      │
                 └──────────────────────────────────────┘
```

The manifest in `course-nav.js` defines the linear order. Lessons are not aware of their siblings — they only know their own `data-lesson` id. The injected nav handles everything else.

---

## 10. Responsive Architecture

### 10.1 Homepage breakpoints

- **960px** — Desktop nav collapses to mobile burger; `.about` becomes single-column; footer becomes single-column.
- **720px** — Hero stat dividers selectively hidden; `.chapter-grid` → 1 column; footer nav → 2 columns.
- **480px** — Brand subtext hidden; chapter card padding tightened; footer nav → 1 column; button padding tightened.

The grid systems use `auto-fit, minmax(…, 1fr)`, so most layouts are intrinsically responsive without explicit breakpoints.

### 10.2 Lesson breakpoints (within `styles.css`)

- **880px** — Bottom nav grid collapses to single column.
- **760px**, **720px** — major mobile reflow: scene padding shrinks, HUD rail switches to horizontal scroll, typography scales down (`clamp()` driven), particle count drops to 28.
- **480px** — Further tightening of cards and grids.
- **360px** — Ultra-narrow phone safeguards.

Inside `course-nav.css`:

- **980px** — Tablet: chapter label font shrinks, home button text hides.
- **640px** — Mobile: step button labels hide (icons only); lesson title truncates to 30vw.
- **420px** — Small phone: nav padding tightens; lesson title truncates to 24vw.

### 10.3 Coarse pointer / reduced motion

Two orthogonal media queries gate expensive behaviors:

- `@media (pointer: coarse)` — hides the spatial cursor, disables hover-only effects, expands touch targets.
- `@media (prefers-reduced-motion: reduce)` — kills ambient orb animation, scene puzzle reveals, particle field initialization, smooth scroll (Lenis is skipped), HUD entry animation.

Both queries are also consulted in JS so the runtime aligns with the CSS.

---

## 11. Design System Structure

There are **two parallel design systems** with overlapping but distinct vocabularies:

### 11.1 Homepage system (`/styles.css`)

- Tokens: `--color-void`, `--color-carbon`, …, `--color-ember`, `--color-magenta-cinema`, `--color-violet-soft`, …
- Surfaces: `--surface-glass-1`, `--surface-glass-2`, `--surface-glass-edge`, `--surface-glass-hl`.
- Type: `--font-display: Inter`, `--font-hebrew: Heebo`, `--font-mono: JetBrains Mono`.
- Components: `.btn` (primary/ghost), `.chapter-card`, `.lesson-btn`, `.path__track`, `.hero__stat`, `.about__feature`, `.footer__col`.

### 11.2 Lesson system (per-lesson `/styles.css`)

- A superset of the same token language (same color names, same fonts) **but redefined inside each lesson stylesheet** — these are NOT loaded from a shared file.
- Additional tokens: `--hud-blur`, `--fog-strength`, `--neural-edge-opacity`, `--z-deep-atmosphere` … `--z-cursor`, easing curves `--ease-expo` / `--ease-smooth` / `--ease-spring` / `--ease-cinematic` / `--ease-orbit`.
- Components: `.scene`, `.surface`, `.lesson-hud`, `.hud-act`, `.atmosphere-layer`, `.particle-field`, `.spatial-cursor`, `.scroll-return`, plus dozens of lesson-specific composites.

### 11.3 Course-nav system (`/course-nav.css`)

- Its own isolated `--cnav-*` tokens (`--cnav-bg`, `--cnav-border`, `--cnav-ember`, `--cnav-violet`, `--cnav-h`).
- The course nav intentionally **does not** depend on the page's local tokens — it ships its own theme so it works identically on homepage / syllabus / any lesson.

This three-way duplication is deliberate (it preserves lesson autonomy) but it's also the dominant **scalability concern** — see §14.

---

## 12. Reusable Components & Patterns

### Patterns shared across lessons (via copy)

- **Atmosphere layer** (`.deep-fog` + `.ambient-fog` + `.neural-grid` + `.light-beams` + `.particle-field`) — fixed-position background composition; one canvas plus three blurred gradient layers.
- **HUD** (`.lesson-hud` + `.hud-sigil` + `.hud-rail` + `.hud-act` + `.hud-progress-stream`) — scroll-spy navigation rail.
- **Scene** (`<section class="scene scene--variant" data-scene-act data-scene-mood>`) — the fundamental unit of a lesson.
- **Surface** (`.surface`) — universal card; reads JS-published `--proximity` variable to drive glow.
- **Spatial cursor + cursor proximity** — JS publishes `--cursor-x/y` and per-`.surface` `--proximity` CSS variables, consumed by CSS for hover-glow without `:hover` selectors (so it works across all scene content uniformly).
- **Puzzle-piece reveal** — driven by `[data-revealed="true"]` toggled by IntersectionObserver; CSS animations key off `:nth-child` selectors to give each piece a different transform origin.
- **Ownership chamber** — every lesson closes with a final `<section class="scene scene--ownership">` that includes a signature glyph and a course completion seal.

### Patterns shared across nav (via shared file)

- **Course nav top bar + auto-hide on scroll-down** — `course-nav.js` + `course-nav.css`.
- **Course nav bottom three-card grid** — same.

### Homepage-only patterns

- `.atmosphere` (different from `.atmosphere-layer`) — gradient + orbs + noise SVG; no particle canvas.
- `.chapter-card` + `.lesson-list` + `.lesson-btn`.

---

## 13. Technical Decisions Currently In Use

| Decision | Reasoning (inferable) | Trade-off |
| --- | --- | --- |
| **Static HTML, no framework** | Zero build complexity; every lesson is a standalone artifact. | Lots of duplicated payload; manual sync of design changes. |
| **One folder per lesson** | Easy mental model; can be served from any static host; lessons can diverge without breaking siblings. | Massive duplication of CSS/JS. |
| **`cloudcode/` mirror** | Provides kebab-case URLs for environments that dislike spaces/dots. | Doubles the on-disk footprint; two trees to keep in sync. |
| **Shared `course-nav.{js,css}` only** | The bare minimum cross-cutting concern (navigation) is shared; everything else stays per-lesson. | Design system changes still require touching every lesson. |
| **Manifest-driven navigation** | One JS array is the source of truth for ordering, titles, paths. | Order changes require a single edit (good); content drift between manifest and folder paths is possible (risk). |
| **RTL + Hebrew-first** | Target audience. Body `dir="rtl"`, RTL-aware transforms in CSS (e.g. `[dir="rtl"] .lesson-btn:hover { transform: translateX(3px) }`). | All directional code (arrows, transforms, paddings) needs explicit RTL handling. |
| **CSS variable driven cursor proximity** | Avoids per-element JS style writes for highlight effects; only one root-level write per RAF tick. | Requires reading `getBoundingClientRect` for every `.surface` every frame — see audit. |
| **IntersectionObserver-based scene reveal with re-trigger** | Puzzle animations replay on re-entry, giving a "cinematic" feel on every visit. | Constantly toggling `data-revealed` causes paint+composite churn — see audit. |
| **Canvas particle field + DOM atmosphere layers** | Best balance: particles are cheap in canvas, ambient blur is cheaper as CSS. | Layering blurred elements over a blurred backdrop is expensive on mobile GPUs — see audit. |
| **Optional GSAP/Lenis with feature detection** | Lessons can be deployed with or without smooth scroll without code changes. | Currently those libs are not loaded; the conditional branches are dead code in production. |
| **Print stylesheet per lesson** | Each lesson controls its own print fidelity. | Same duplication concern as `styles.css`. |
| **No favicon, no OG image, no robots.txt yet** | MVP focus on content. | SEO/social and PWA-shell capabilities are still open. |

---

## 14. Potential Scalability Concerns

These are observations only — no remediation has been applied. They are the seeds for the optimization phase that will follow this audit.

### 14.1 Content / payload scalability

- **CSS triplication / 24×plication.** Each of the 24 lessons ships its own ~125 KB stylesheet. ≥17 of them are byte-identical to lesson 1.1's `styles.css`. The browser cannot share these across navigation because the URLs differ. A single lesson visit pays for ~125 KB CSS; visiting the whole course pays for ~3 MB. Two of the 24 (3.1, 3.2) are 30% bigger; three (3.3, 4.1, 4.2) are 40% smaller — they will diverge over time and silently break consistency if not consolidated.
- **`cloudcode/` doubles the repo.** It is generated from `restructure.js`; if a lesson is hand-edited but the script is not re-run, the two trees drift.
- **Inline SVG icon sprites.** Each lesson inlines ~30 `<symbol>` definitions (~3–4 KB). Could be a single shared external SVG referenced via `<use href="../../icons.svg#…">`.
- **Inline floating-glyph layer + meteor layer.** A dozen + 8 absolutely-positioned elements per page; identical across lessons.

### 14.2 Authoring scalability

- **Cross-lesson design changes require N edits.** Adjusting a token, fixing a bug in the engine, tweaking a media query — all require 24 edits (or 48, counting the `cloudcode/` mirror).
- **Manifest drift risk.** Adding a lesson means: create folder, copy template, hand-edit `data-lesson`, append a `LESSONS[]` entry in `course-nav.js`. There is no automated check.
- **Variant lessons (3.x slim, 4.1/4.2 slim, 3.1/3.2 fat).** Slim variants have already removed features (spatial cursor, proximity). They will rot vs. canonical unless someone explicitly tracks the divergence.
- **Three parallel design systems** (`/styles.css`, lesson `styles.css`, `course-nav.css`) with overlapping tokens but no shared definition file.

### 14.3 Runtime scalability

- **`updateProximity()` reads `getBoundingClientRect()` for every `.surface` every animation frame.** With 30–60 surfaces per page, that's ~30–60 forced reflow reads at 60 Hz on desktop. The script intentionally caches the `proximityTargets` array, but the rect reads still force layout.
- **Particle field always re-renders the full canvas each frame**, even if the user is not interacting. There is no `IntersectionObserver`-driven pause for off-screen tabs (only the browser's automatic RAF throttling).
- **~21 `infinite` CSS animations run continuously** regardless of viewport visibility. Several use `filter: blur()` or `transform: scale + translate3d` and live behind the content, forcing the compositor to keep their layers active.
- **`backdrop-filter` is used on multiple layers per page** — HUD, surfaces, course-nav, footer. Each stacked filter is a separate full-page composite read on mobile GPUs.
- **The scene reveal IO toggles `data-revealed` constantly on scroll-down/up**, which retriggers CSS animations on multiple child elements simultaneously each time a scene re-enters the viewport.

### 14.4 SEO / discoverability

- No sitemap.
- No canonical URLs (the two URL-structure trees mean Google could index both).
- Hebrew-only content but no `og:locale` / explicit alternate languages.
- No structured data (Course / Lesson schema) for rich result eligibility.

### 14.5 Accessibility surface

- Strong: skip-to-content patterns via in-page anchors, `aria-label`, `aria-hidden` on decorative layers, `prefers-reduced-motion` honored throughout, `:focus-visible` styles defined.
- Open: HUD acts are buttons but rely on visual state (`data-state`) for "current"; `aria-current` is set, which is good. The auto-hide top nav on scroll could obscure focus targets if users are tabbing while scrolling.
- The spatial cursor is purely decorative and hidden from AT (`aria-hidden`), but the page-level cursor is still the system default for keyboard users — acceptable.

### 14.6 Operational

- `restructure.js` mirrors the canonical tree to `cloudcode/`, but there is no documented runbook for when to run it.
- `generate_*.js` files exist inside lesson folders and were apparently used during scaffolding. They are dev artifacts that will be served by Vercel as static `.js` files (harmless but unused).
- `err.txt` and `out.txt` are empty placeholders at the project root — also harmless artifacts.

---

## 15. Summary

Claude 101 is a deliberately framework-free static course. The headline strengths are: lesson autonomy, manifest-driven navigation, graceful degradation under reduced-motion, and a coherent visual language. The headline structural costs are: large per-lesson duplication of CSS/JS, a parallel `cloudcode/` mirror that doubles disk footprint, and ambient runtime effects (continuous canvas particles, infinite CSS animations, per-frame `getBoundingClientRect` reads, stacked `backdrop-filter` layers) that are designed for desktop GPUs.

The companion document, **`PERFORMANCE_AUDIT.md`**, dissects those runtime and payload costs without proposing code changes, so the optimization phase that follows can pick its battles deliberately.

## 16. Phase 3 � Modular Isolation Strategy

As part of the Phase 3 modular hardening, Claude 101 was refactored to act as a production-ready, isolated module that can safely coexist inside a larger future platform ecosystem without UI or logic collisions.

### 16.1 Asset Naming & Namespace Strategy
All shared global assets were renamed to use a `claude-` prefix to prevent naming collisions with future platform-level systems:
- `shared-core.css` -> `claude-shared-core.css`
- `shared-print.css` -> `claude-shared-print.css`
- `course-nav.css` -> `claude-course-nav.css`
- `course-nav.js` -> `claude-course-nav.js`
- `styles.css` (homepage) -> `claude-home.css`
- `script.js` (homepage) -> `claude-home.js`

### 16.2 Route & Embedding Compatibility
All paths throughout the HTML files remain strictly relative. This guarantees that the entire course can be safely moved or embedded under any base path (e.g., `/courses/claude-101/`) without breaking asset loading or internal navigation.

### 16.3 JavaScript Runtime Safety
To prevent duplicate execution and unintended window/global pollution when embedded, initialization guards were added to the course's IIFE runtimes:
- `claude-home.js` now uses `window.__CLAUDE_HOME_INIT__`.
- `claude-course-nav.js` now uses `window.__CLAUDE_NAV_INIT__`.
Event listeners rely on these guards to ensure they are bound only once per lifecycle, avoiding memory accumulation.

### 16.4 Remaining Risks
- **CSS Generic Selectors**: `claude-shared-core.css` and the lesson-specific `styles.css` still redefine base tags like `*`, `body`, `h1`. If the course is directly embedded into another DOM (rather than an iframe), these rules will pollute the host page. True CSS encapsulation would require wrapping the course in a strict `.claude-101-module` class.
- **Z-Index Layering**: The internal z-index scale (from `-200` to `9999`) is designed for a standalone full-screen experience. Embedding the course in a platform with its own fixed headers will likely cause z-index wars.

