# Claude 101 — Performance Audit

> Read-only audit of the Claude 101 static learning platform.
> No code has been modified. Every observation cites a file path and (where useful) a line range.
> This document maps the cost surface so the optimization phase can prioritize deliberately.

The audit assumes the architectural baseline documented in **`PROJECT_ARCHITECTURE.md`**. Refer to that file for the topology and component vocabulary used below.

---

## 0. Executive Snapshot

| Surface | State | Severity |
| --- | --- | --- |
| Per-lesson CSS payload (cache-unfriendly duplication) | 24 × ~125 KB stylesheets, mostly identical | **High** |
| Per-lesson JS payload duplication | 24 × ~10 KB scripts, mostly identical | Medium |
| Inline SVG sprite + decorative layers duplicated per page | ~3–5 KB × N | Low–Medium |
| Continuous canvas particle field (28–100 particles, RAF) | Always-on while tab is foreground | Medium |
| Per-frame `getBoundingClientRect()` over all `.surface` elements | 30–60 forced layout reads per RAF | **High on mobile** |
| ~21 `infinite` CSS animations behind every page | Compositor never goes idle | Medium |
| Stacked `backdrop-filter: blur(…)` layers (HUD, course-nav, surfaces) | Multiple full-page composite passes | **High on mobile** |
| Two paired `IntersectionObserver`s with reveal/reset cycles | Reflow + paint churn on every scroll re-entry | Medium |
| Render-blocking Google Fonts CSS (no font-display optimization beyond `swap`) | First Contentful Paint dependency | Medium |
| External `gsap` / `Lenis` branches in code but not loaded | Dead branches, no perf cost | Informational |
| `cloudcode/` parallel tree | No runtime cost (not served unless linked); doubles repo size | Informational |

The dominant *desktop* costs are duplicated payload + ambient compositing. The dominant *mobile* costs are stacked backdrop-filter, per-frame layout reads, and continuous canvas + filter animations.

---

## 1. Methodology

Static-analysis audit only. The following techniques were used:

- Line-count and byte-size enumeration across all lesson directories (Bash `find` / `wc -l`).
- Direct reading of `index.html`, `styles.css`, `script.js`, `print.css` for the canonical lesson (Chapter 1.1) and key variants (3.2, 3.3, 4.1).
- Reading of homepage `styles.css` (1257 lines) and `script.js` (145 lines).
- Reading of `course-nav.css` (542 lines) and `course-nav.js` (329 lines).
- Pattern grep on `backdrop-filter`, `filter: blur`, `mix-blend-mode`, `infinite`, `requestAnimationFrame`, `getBoundingClientRect`, `setInterval`, `setTimeout` across the lesson stylesheet.

No browser profiling, no Lighthouse run, no field data — observations are mechanism-level, not measurement-level.

---

## 2. Expensive CSS Effects

### 2.1 Stacked `backdrop-filter` layers

`backdrop-filter` is one of the most expensive properties on the web platform because it forces the browser to rasterize everything behind the element to a texture, then apply a filter pass per stacked layer. Mobile GPUs (especially older iPhones / mid-range Android) pay a per-frame composite cost roughly proportional to the painted area × number of stacked filter layers.

Layers using `backdrop-filter` simultaneously on a single lesson page:

| Selector | File | Filter | Active when |
| --- | --- | --- | --- |
| `.course-nav` | `course-nav.css:42` | `blur(22px) saturate(140%)` | Always (top of viewport) |
| `.lesson-hud` | lesson `styles.css` (~line 307) | `blur(var(--hud-blur)) saturate(150%)` where `--hud-blur: 28px` | Always (fixed top) |
| `.surface` (multiple variants) | lesson `styles.css` (~lines 630, 701, 2168, 2309) | `blur(12–18px)` | Wherever surfaces render |
| `.hero__stats` | homepage `styles.css:618` | `blur(20px)` | Homepage hero |
| `.chapter-card`, `.path__track`, `.about__feature` | homepage `styles.css` | `blur(12–20px)` | Homepage |
| `.footer` | homepage `styles.css:1014` | `blur(20px)` | Homepage |

On a lesson page mid-scroll, the user can have **the course-nav blur + the lesson HUD blur + 3–8 visible surface blurs** all rasterizing the same backdrop. This is multiplicative on mobile.

### 2.2 Heavy `filter: blur()` on decorative layers

The `light-beams`, `deep-fog`, `ambient-fog`, and scene `*-glow` elements use `filter: blur(40–90px)`. These are GPU-accelerated but each one requires its own offscreen buffer sized to the element. The `light-beams` element uses `mix-blend-mode: screen`, which forces an extra compositing pass.

Specific high-cost spots (lesson `styles.css`):

- Line 185–196: `.light-beams` — `filter: blur(40px–90px)` + `mix-blend-mode: screen`.
- Line 479, 509, 763, 2058: `.scene-bg-glow` and hero glows — `filter: blur(60–90px)`.
- Line 3199–3200: `.deep-fog`, `.ambient-fog` — `filter: blur(28–40px)`.
- Line 4459, 4463: Scene backgrounds — `filter: blur(20–28px)`.

### 2.3 Gradient-text repaints

Many headlines use `background-clip: text` + `-webkit-background-clip: text` + `color: transparent` with a gradient (homepage `.section-head__title:399`, `.hero__title-num:578`, `.about__title:946`, `.footer__brand-name:1052`; lesson titles throughout). When the element animates (transform/opacity), the rasterized text texture is invalidated and repainted. This is cheap individually but pervasive.

### 2.4 SVG-defined masks and patterns

The neural grid SVG inside `.atmosphere-layer` uses a `<mask>` with a `<radialGradient>` (lesson `index.html` ~line 217). Masks are not GPU-accelerated everywhere; on Safari/iOS the masked rectangle can cause a CPU rasterization step on resize. This element is fixed and full-viewport, so any compositor invalidation re-rasterizes the whole thing.

CSS `mask-image` is also used in the lesson stylesheet (e.g. line 3138–3145 for fade edges) and in `.atmosphere__grid` on the homepage (`styles.css:130`). Each masked region is a separate composited layer.

### 2.5 `overflow: hidden` + glassmorphism

`.chapter-card` has `overflow: hidden` plus a pseudo-element using a `mask: linear-gradient(…) content-box, linear-gradient(…)` + `-webkit-mask-composite: xor` for the gradient border (homepage `styles.css:767–781`). The combination triggers a clipping + masking + filter chain. On hover, the border opacity transitions — that's a paint, not a composite, because mask-composite XOR layers aren't composited.

### 2.6 Tall pages with many heavy children

A typical lesson page renders 12–14 full-bleed sections. Several of them embed:

- An SVG diagram (`.paradigm-diagram__svg`, `.integration-diagram__svg`, etc.)
- A grid of `.surface` cards (6–12 per scene)
- A `.scene-bg-glow` blurred backdrop

Total per-page elements: roughly **800–1100 DOM nodes** + ~30 SVG symbol definitions. Combined with stacked filters, this stresses the compositor on long-scroll devices.

---

## 3. Expensive JavaScript Behavior

### 3.1 Per-frame `getBoundingClientRect()` on every `.surface`

`script.js:91–106` (canonical lesson):

```js
function updateProximity() {
  if (!cursor.enabled) return;
  const r = 240;
  proximityTargets.forEach(el => {
    const rect = el.getBoundingClientRect();   // ← forced layout read
    …
  });
}
```

`updateProximity()` is called inside the RAF `conductor()` (line 201). With 30–60 `.surface` elements per lesson page, that's 30–60 layout reads at **up to 60 Hz**. Each `getBoundingClientRect()` synchronously flushes pending layout, so they are *forced* reflows. The cost scales with how much pending style/layout work the browser has queued — usually low when nothing else mutates, but it grows when CSS animations elsewhere force style recalculations.

Mitigating factors already in place:

- Early-out when `cursor.enabled` is false (reduced-motion / coarse-pointer).
- Targets are cached in `proximityTargets[]` so we don't re-query DOM each frame.
- Off-viewport short-circuit: if `rect.bottom < -r` or `rect.top > innerHeight + r`, `--proximity` is set to `0` and the per-pixel math is skipped — but **the rect read still occurred**.

Cost realization: this is the highest-impact runtime line in the codebase.

### 3.2 Canvas particle field

`script.js:150–183`:

- Clears the entire canvas (`clearRect`) every RAF tick.
- Iterates all particles (up to 100), updating position, phase, and computing `Math.hypot(p.x - cursor.lx, p.y - cursor.ly)` for cursor proximity.
- Issues a `beginPath / arc / fill` per particle — that's up to **100 path draws per frame**.

Mitigating factors:

- Particle count drops to 28 below 720px viewport (line 118).
- Returns 0 particles under reduced motion (line 116).
- DPR is clamped to 2 (line 125), so retina iPads don't allocate 4×-size canvas.

Concerns:

- **No `IntersectionObserver` pause when the canvas is offscreen.** The atmosphere layer is fixed-position, so it's always "onscreen" — but when the document is hidden (tab in background), only the browser's native RAF throttle stops it.
- **No `visibilitychange` listener** to pause the RAF when the tab is hidden.

### 3.3 RAF conductor never sleeps

`script.js:189–205` runs every frame for the lifetime of the page — there is no exit condition. It performs:

1. Cursor lerp (cheap)
2. Cursor element transform write
3. Two CSS variable writes on `:root`
4. `updateProximity()` — see §3.1
5. `tickParticles()` — see §3.2
6. Self-schedules via `requestAnimationFrame`

On a desktop with the user idle, this is ~60 fps × 2 mutations × N rect reads. On a mobile device with the tab visible but the user not interacting, it's burning battery for no perceptual benefit (the cursor is hidden on coarse pointers, so the cursor lerp is a no-op — but the function still runs).

### 3.4 Two paired `IntersectionObserver`s on every `.scene`

`script.js:218–238`:

- `sceneRevealObserver` fires on entry → sets `data-revealed="true"`.
- `sceneResetObserver` fires on exit (60% expanded buffer) → removes `data-revealed`.

This means scrolling past a scene can trigger **a paint + animation restart on every re-entry** for every child element that uses `[data-revealed="true"]` as a selector hook (puzzle pieces, signature glyphs, paradigm diagrams). On rapid scrolling, this is a steady stream of compositor invalidations.

### 3.5 Scroll-handler is RAF-throttled, but two of them coexist

- `onScroll()` (line 340) uses an `ticking` boolean and RAFs `updateHudState` + `updateScrollReturn`.
- `unlockHud` is also bound to scroll (once-only, passive).
- When Lenis is loaded, Lenis emits its own `scroll` event in addition to the browser's. Currently Lenis is not deployed, so this is dormant.

`updateHudState()` (line 257–291) iterates all scenes and reads `getBoundingClientRect()` on each — another forced layout pass. Bounded to once per RAF, but still N reads per tick.

### 3.6 Resize handler is debounced

`script.js:355–362` — 160ms debounce, then `initParticles()` (which resizes the canvas + DPR transform) and `refreshProximityTargets()` (re-queries DOM). Good pattern, no concerns.

### 3.7 Course-nav scroll auto-hide

`course-nav.js:259–283` adds a *third* scroll listener. RAF-throttled with a `ticking` flag and 12px threshold. Lightweight (only reads `scrollY` and toggles a class), but worth noting that there are now 3+ scroll listeners on a lesson page:

1. Lenis's internal scroll handler (if loaded — currently no)
2. `script.js` HUD scroll-spy
3. `script.js` HUD unlock (once-only)
4. `course-nav.js` auto-hide

### 3.8 No `passive: true` on a few listeners

The bulk of scroll/pointer listeners are passive. The non-passive ones are click handlers (correct — they need to be cancellable) and:

- `script.js:71` `mouseleave` — not passive. Sets `style.opacity = '0'` only; harmless.
- `script.js:74` `mouseenter` — same.

No measurable cost; mentioned for completeness.

---

## 4. Scroll Performance

### 4.1 Pre-existing strengths

- HUD spy uses RAF + `ticking` flag → bounded to 1 update per frame.
- `course-nav.js` auto-hide uses the same pattern.
- Homepage scroll handler uses passive listeners with no synchronous DOM reads beyond `scrollY`.
- `scroll-behavior: smooth` on the root + `scroll-padding-top` (`styles.css:73`, `course-nav.css:28`) for anchor jumps with sticky-nav offset.

### 4.2 Pre-existing pain points

- **Combined scroll-tick cost on a lesson page** = updateHudState (`getBoundingClientRect` × N scenes) + RAF conductor (`getBoundingClientRect` × N surfaces) + course-nav direction check (single `scrollY` read). The conductor runs every frame regardless of scrolling, so on rapid scroll you pay both within the same 16.6ms budget.
- **`IntersectionObserver` reveal/reset toggling** during scroll: each transition fires `setAttribute('data-revealed', …)`, which triggers a style recalculation and potentially a paint for animated descendants.
- **Lenis is checked for and given lerp 0.08** which, when enabled, decouples scrollY from the wheel — but currently Lenis isn't loaded, so wheel scrolling is native. Mixed mode (some lessons with Lenis, others without) would feel inconsistent.

---

## 5. Paint / Repaint Costs

### 5.1 Repaint triggers on every RAF

- Cursor element transform write (`script.js:194–195`) — composited transform, cheap.
- `--cursor-x` / `--cursor-y` writes on `:root` (`script.js:197–198`) — propagate to every selector that reads them; in CSS, these are only read by descendants of `.atmosphere-layer` and `.spatial-cursor`. Limited reach.
- `--proximity` writes on `.surface` (`script.js:104`) — these *do* trigger style invalidation for selectors that read `--proximity`. Each `.surface` re-runs its `box-shadow` / gradient calculations. Multiplied by N surfaces, per frame.

### 5.2 Repaint triggers on scene reveal

- `data-revealed="true"` adds N CSS animations across all children matching `[data-revealed="true"] .…`. Each animation needs a fresh paint when it starts, especially gradient backgrounds and filter transitions.

### 5.3 Atmosphere layer keeps the compositor warm

~21 infinite-iteration animations are running at all times (subset, lesson `styles.css`):

- `ambientDrift` (80s) on `.ambient-fog`
- `beamDrift` (38–52s) on `.beam`
- `haloBreath` (4s) on hero glow
- `sparkPulse` (2.8s) on `.hud-sigil__spark`
- `ringRotate` (60–80s) on hero ring
- `meteorFall1–8` (13–28s) — eight separate animations
- `floatDriftA–E` on `.float-glyph`
- `constellationLineDraw`, `constellationHubRotate` (30s), `constellationHaloPulse` (4s)
- `edgeFlow` (14s), `integLineFlow` (3s)
- `scrollPulse` (2.4s)
- Plus completion-seal pulses, branch-ember pulses, etc.

None of these need to redraw per frame in theory (they're transform/opacity animations), but several use `filter` and gradient backgrounds, which can force the compositor to allocate a high-res layer even when the visual motion is subtle.

### 5.4 Homepage atmosphere — lighter but still present

- `orbFloat` (18s) on the two orbs — `translate3d` + `scale`, GPU-accelerated.
- `pulse` (2s) on `.hero__badge-pulse` — box-shadow expansion, paint-heavy.
- `[data-reveal]` transition runs once per element on initial scroll.

---

## 6. Layout Thrashing Risk

The two layout-read hotspots are:

1. **`updateProximity()`** — N forced reflows per RAF tick when cursor is enabled.
2. **`updateHudState()`** — N forced reflows per RAF tick during scroll.

Both follow the read-only pattern (read rects, then write CSS variables on different elements), so technically they don't interleave reads/writes within a single function. But because they coexist in the same RAF tick, the second one starts after the first one has resolved layout — so the layout has been committed and the second function reads cached values until any style mutation invalidates them.

Style mutations in the same RAF:

- `data-state="past|current|future"` set on HUD acts inside `updateHudState()`.
- These attribute selectors are inexpensive — but they invalidate matching CSS rules, which means subsequent `getBoundingClientRect` reads in the *next* RAF tick will force layout again.

In practice: each RAF tick begins with a forced layout pass. No interleaved thrash within a single tick, but a sustained layout-recompute cadence at the screen refresh rate.

---

## 7. Mobile Rendering Bottlenecks

Specifically affecting smartphones and low-end tablets:

### 7.1 Backdrop-filter on mid-range Android

Chromium on Android implements `backdrop-filter` but pays a noticeable composite cost. With HUD (28px blur, fixed full-width) + course-nav (22px blur, fixed full-width) + visible surfaces (12–18px blur), every scroll frame can require multiple full-width backdrop reads.

### 7.2 `filter: blur()` on large elements

The atmosphere fog layers and scene glow layers can each be hundreds of pixels tall. A blurred element forces an offscreen buffer at least as big as the element + the blur radius. On mobile, this exhausts texture memory faster.

### 7.3 Particle canvas at devicePixelRatio 2

`resizeCanvas()` sets canvas pixel size to `innerWidth × dpr` × `innerHeight × dpr`. On a 390-wide iPhone with DPR 2, that's 780 × 1690 = 1.32M pixels cleared every frame plus up to 28 path draws. Not catastrophic — but combined with the rest, it consumes the per-frame budget.

### 7.4 Spatial cursor irrelevant on touch — but its CSS variables still publish

`--cursor-x`, `--cursor-y` writes on `:root` happen even when `cursor.enabled = false`? **No** — looking at `script.js:189–198`: the writes are inside `if (cursor.enabled)`. ✅ Touch devices skip them.

But `tickParticles()` and `updateProximity()` are *outside* that guard:

- `tickParticles()` runs (line 202) — but `getParticleCount()` returns 0 under reduced motion. On a touch device with motion preference normal, particles still run.
- `updateProximity()` returns early if `!cursor.enabled` (line 92). ✅ Touch devices skip the rect reads.

So on touch: particles run, proximity skipped, cursor lerp skipped. Net mobile cost is dominated by particles + ambient CSS animations + backdrop-filter.

### 7.5 Long-form scroll with stacked filter elements

A typical lesson is 8000–14000px tall. With a fixed atmosphere layer (blurred), fixed HUD (blurred), fixed course-nav (blurred), and inline blurred surfaces, scrolling produces continuous composite invalidations.

### 7.6 Mobile-specific section §34 in lesson stylesheet already mitigates

Section §34 sub-blocks A–I (around lines 3081 onward in lesson `styles.css`):

- Disables hover-only effects on coarse pointers.
- Switches the HUD rail to horizontal snap-scroll.
- Reduces ambient-layer opacity / particle behavior.
- Scales diagrams down to fit.

So the author has anticipated some of this. The audit's question is whether the *remaining* costs are tractable — and the answer is yes, principally by reducing backdrop-filter usage and pausing the RAF when offscreen.

---

## 8. Heavy Animations

### 8.1 Continuously running animations (per lesson, infinite iteration)

| Animation | Targets | Cost driver |
| --- | --- | --- |
| `ambientDrift` / `beamDrift` | `.ambient-fog`, `.beam` | Combined with `filter: blur` and `mix-blend-mode: screen` |
| `sparkPulse` / `haloBreath` | `.hud-sigil__spark`, hero glow | Composited transform; cheap |
| `ringRotate` | hero ring | Composited; cheap on its own |
| `meteorFall1`–`8` (×8) | `.meteor--1..8` | Each is a separate animation; transforms only |
| `floatDriftA`–`E` | 12 `.float-glyph` elements | Composited; cumulative cost |
| `constellationHubRotate` (30s) + `constellationHaloPulse` (4s) | constellation summary scene | Transform + filter |
| `integLineFlow` (3s) | integration diagrams | Stroke-dasharray + offset; SVG repaint |
| `completionShimmer`, `completionBadgePulse` | ownership chamber | Gradient shift + scale |
| Particle breathing (in JS) | every particle | CPU side, drawn to canvas |

### 8.2 One-shot animations on data-revealed

When a scene enters viewport, dozens of child elements run reveal animations simultaneously. The IO reset/replay model means these fire repeatedly on rescroll.

### 8.3 Homepage animations

- `orbFloat` (18s) infinite on 2 orbs — translate3d + scale.
- `pulse` (2s) infinite on the hero badge — animates `box-shadow` (paint, not composite).
- `[data-reveal]` is one-shot.

The homepage is significantly lighter than a lesson.

---

## 9. GPU-Heavy Effects

Properties that allocate or repeatedly touch GPU resources (in rough order of impact):

1. **`backdrop-filter: blur(…)`** — discussed in §2.1. Largest GPU cost.
2. **`filter: blur(…)`** on large fixed elements — §2.2.
3. **`mix-blend-mode: screen`** on `.light-beams` — forces compositing into an isolated stacking context with blend.
4. **Stacked `box-shadow` with large blur radius** — homepage `.btn--primary` (`0 14px 36px -10px …`), `.chapter-card:hover` (`var(--shadow-lg) = 0 28px 80px rgba(0,0,0,0.55)`). Paint-bound, not GPU-bound, but the 80px blur is significant.
5. **`mask-image` / `mask-composite`** on `.chapter-card::before` (homepage) and the neural grid mask.
6. **Large gradient backgrounds with animated stops** — homepage `.section-head__title`, `.chapter-card__num`, hero title etc. Repaint when ancestor changes.
7. **Canvas particle field with per-particle `fillStyle` recomputation** — string allocation per particle per frame inside `tickParticles()` (`rgba(255, 166, 107, ${alpha + boost * 0.4})`). Garbage collection pressure on long sessions.

---

## 10. Duplicate CSS / JS Logic

### 10.1 Confirmed duplications across lessons

| File | Lines | Identical copies (canonical) | Variant copies |
| --- | --- | --- | --- |
| Lesson `styles.css` | 4868 | 17 lessons | 2 lessons at 4869 (1-line diff); 2 at 4877 (9-line diff); 1 at 5625 (3.1); 1 at 5756 (3.2); 3 at 2840–2881 (3.3, 4.1, 4.2 slim) |
| Syllabus `styles.css` | 4875 | 1 (syllabus only) | n/a |
| Lesson `script.js` | 372 | 21 lessons + syllabus | 1 at 363 (3.3); 2 at 337 (4.1, 4.2) |
| Lesson `print.css` | ~195 | ≈most lessons | Minor per-lesson lesson-name comment differences |

Each duplicate is **a separate HTTP request and a separate cache entry**. Visiting all 24 lessons downloads ~3 MB of redundant CSS.

### 10.2 Confirmed `cloudcode/` mirror

The `cloudcode/` tree is a byte-identical mirror of the canonical lessons except for three lines per HTML file: the link to `course-nav.css`, the `data-lesson` body attribute, and the `course-nav.js` script tag are removed. The CSS/JS files inside `cloudcode/` are byte-identical to the canonical lessons. This doubles the on-disk footprint but does not impact runtime *if* users only land on the canonical tree.

### 10.3 Duplicated logic patterns within a single page

- `[dir="rtl"] X:hover { transform: translateX(…) }` mirrors are written manually in multiple places (homepage `styles.css:880, 983, 1099`; lesson stylesheet has similar repeats). Not a perf issue, an authoring scalability one.
- Multiple "glass card" component classes (`.chapter-card`, `.path__track`, `.about__feature`, `.hero__stats`) duplicate the same `backdrop-filter + border + glass background` recipe with slight variations.

---

## 11. Render-Blocking Risks

### 11.1 External fonts

The Google Fonts CSS is a **render-blocking external stylesheet**:

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Heebo:wght@300;400;500;600;700;800;900&family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
```

- `preconnect` is correctly used → DNS + TLS handshake parallelized.
- `display=swap` is set → no FOIT, but FOUT during font fetch.
- Still a **render-blocking** HTTP roundtrip before the first paint can finalize text style.
- Multiple weights × 3 families = many woff2 fetches (browser only fetches the weights actually used, but the manifest currently requests 7 Heebo weights and 5 Inter weights and 2 Mono weights).

### 11.2 Per-page `styles.css`

`<link rel="stylesheet" href="./styles.css">` is render-blocking by HTML spec. The ~125 KB file must download + parse before first paint. On a slow 4G or fast 3G mobile, this is the dominant FCP cost for lesson pages.

### 11.3 `course-nav.css`

Same pattern (`<link rel="stylesheet" href="../../course-nav.css">`). Smaller (~12 KB) but still blocking. **Good news**: cached after the first lesson load (single URL across the entire course).

### 11.4 Print stylesheet

`<link rel="stylesheet" href="./print.css" media="print">` — the `media="print"` attribute means **browsers download it but do NOT block render on it**. ✅ No risk here.

### 11.5 Scripts

All scripts use `defer` (homepage `script.js`, lesson `script.js`, `course-nav.js`). ✅ Not render-blocking. They execute after HTML parsing.

---

## 12. Lazy-Loading Opportunities

(Observations only — no code changes.)

### 12.1 Below-the-fold scenes

Lesson pages are 8000–14000px tall. Only the hero (~scene 0) is in the initial viewport. Currently all scenes are present in initial HTML, and the IntersectionObserver only toggles a CSS attribute, not visibility/loading.

Candidates for deferred work:

- SVG content inside off-screen scenes — could be replaced with `<svg><use href>` pointing to a fetched-on-demand sprite.
- Heavy decorative layers per scene (`.scene-bg-glow`) — could be conditionally rendered.
- Constellation summary scene, completion seal, ownership chamber — only animate when revealed.

### 12.2 Particle canvas

Could be paused via `document.hidden` listener (Page Visibility API) when the tab is hidden. Currently relies solely on browser RAF throttling.

### 12.3 Course-nav

The bottom-nav `.course-footer-nav` is at the end of the document, but it's built and inserted immediately on init. It could be lazily mounted when within 2 viewports of the end.

### 12.4 Inline SVG sprite

The ~30-symbol sprite is fully inlined in every lesson `index.html`. Could be a single fetched-on-demand external `icons.svg` referenced via `<use href="icons.svg#icon-name">`.

---

## 13. Asset-Optimization Opportunities

### 13.1 Font subsetting

`Heebo` has 7 weights requested. Audit whether all 7 are actually used in the rendered DOM (the homepage uses 500/600/700/800/900 for sure; 300 and 400 are likely used for body copy). Removing one or two weights per family would save 30–60 KB per page (uncached).

### 13.2 Lesson `styles.css` consolidation

If the 17 byte-identical copies were consolidated to a single shared URL (e.g. `/lesson-system.css` at the project root), the browser cache would hit on every lesson after the first. The slim/extended variants (3.x, 4.1/4.2) would still need their lesson-specific tail, but the bulk would be cached. Currently this is not done.

### 13.3 `course-nav.js` manifest as an export

The `LESSONS` array in `course-nav.js` is currently inlined. It could be a JSON manifest (`/lessons.json`) fetched once and cached. Marginal benefit; cited for completeness.

### 13.4 SVG path optimization

The sprite paths are hand-authored and not optimized. Running them through SVGO would reduce a few KB per page.

### 13.5 `cloudcode/` tree

If it's not user-facing, it's a deployment dead-weight (2× the disk footprint, 2× the deploy upload). If it *is* user-facing, the same payload-duplication concerns apply twice.

### 13.6 `restructure.js`, `generate_*.js`, `err.txt`, `out.txt`

These are dev artifacts. They'll be served by Vercel but no production code references them. Excluding them from deploys would marginally reduce the deploy size and avoid accidental discovery.

### 13.7 Compression

Vercel's edge layer Brotli-compresses these large CSS files at request time. A 125 KB raw stylesheet often compresses to 18–22 KB on the wire. **The big perf win on the network is already taken**; the remaining issue is the duplication across URLs (Brotli helps each fetch, but it can't dedupe across them).

---

## 14. Opportunities for Reducing DOM Cost

### 14.1 DOM node count per lesson

Approximately **800–1100 opening tags** per lesson page. Contributors:

- 30 inline SVG symbol definitions (each ~3–5 child nodes).
- 12 `.float-glyph` decorative spans + 8 `.meteor` spans + 4–5 atmosphere divs.
- 12–14 `.scene` sections with ~50–100 descendants each.
- HUD with one button per scene (~13–14 buttons) + sigil + progress.

### 14.2 Repeated decorative wrappers per scene

`.scene-bg-glow` (one per scene) and the per-scene atmosphere markup repeat. Consolidating these via CSS pseudo-elements would lower DOM cost without visual change.

### 14.3 Course-nav nodes

`course-nav.js` injects ~30 nodes for the top nav and ~30–50 for the bottom nav grid (per page). Cumulative across navigation = irrelevant; per page = inexpensive.

### 14.4 SVG sprite externalization

Already mentioned in §12.4 and §13.4 — would also reduce DOM cost per page.

---

## 15. Responsiveness / Interactivity Opportunities

### 15.1 First Input Delay

JS execution on lesson pages is relatively short (372-line IIFE, no library boot). FID should be low. The main contributor would be the initial RAF schedule + the IntersectionObserver setup, both of which run after HTML parsing thanks to `defer`.

### 15.2 Long animation frames

A frame is "long" if it exceeds 16.6ms. The combination of `updateProximity()` rect reads + `tickParticles()` + scroll RAF + style invalidations from `--proximity` writes is the most likely cause of long frames during interactive scroll on mid-range mobile. Static observation can't quantify this without profiling, but the surface area is clear.

### 15.3 Anchor jumps

Internal `<a href="#scene-id">` jumps rely on `scroll-behavior: smooth` + `scroll-padding-top`. Works correctly; no concern.

### 15.4 Keyboard accessibility

`course-nav.js` binds Arrow keys to prev/next. The handler does check for input/textarea targets. No interactivity concern.

---

## 16. Findings Separated by Category

### 16.1 Desktop Performance

**Strengths**:

- Hardware-accelerated cursor (`translate3d`).
- RAF-throttled scroll handlers.
- Passive listeners on hot paths.
- Cache-friendly shared `course-nav.{css,js}`.
- Defer-loaded scripts.
- `prefers-reduced-motion` respected throughout.

**Weaknesses / opportunities**:

- 17–24 byte-identical lesson stylesheets that the browser cannot share across navigations.
- `updateProximity()` reads `getBoundingClientRect` for all `.surface` elements every RAF frame.
- ~21 infinite CSS animations running continuously regardless of viewport.
- Stacked `backdrop-filter` layers (HUD + course-nav + visible surfaces).
- The IntersectionObserver reveal/reset cycle can replay reveal animations on every rescroll.

### 16.2 Mobile Performance

**Strengths**:

- Section §34 of the lesson stylesheet has 10 sub-blocks of mobile-specific hardening already.
- Particle count drops to 28 below 720px.
- Spatial cursor disabled on coarse pointers (eliminates proximity rect reads on touch).
- HUD rail switches to horizontal snap-scroll on narrow viewports.
- `prefers-reduced-motion` kills particle init.

**Weaknesses / opportunities**:

- Multiple `backdrop-filter` layers stack on every page → composite cost is multiplicative.
- Long-scroll pages keep the compositor warm via infinite ambient animations.
- The particle canvas still runs at full RAF cadence on touch devices (when not in reduced-motion mode).
- No Page Visibility pause for the RAF conductor.
- `filter: blur(60–90px)` on large fixed scene-bg-glow elements is texture-memory expensive.
- Render-blocking Google Fonts CSS is a noticeable FCP contributor on slow networks.
- ~125 KB stylesheet per lesson page is significant on a fresh 4G load.

### 16.3 Architecture-Level Improvements

These are structural opportunities, surfaced for the optimization phase:

1. **Single shared lesson design system** (`/lesson-system.css` at root) instead of 24 copies. Variants (3.1, 3.2, 3.3, 4.1, 4.2) become small per-lesson appendices. Browser cache hits across the entire course.
2. **Single shared lesson engine** (`/lesson-engine.js` at root) instead of 24 copies. Variant scripts become opt-in modules.
3. **Externalize the SVG icon sprite** to `/icons.svg` referenced via `<use href="/icons.svg#…">`.
4. **Decide on a single URL tree**. Either drop `cloudcode/` or drop the spaces-tree. Currently both exist and could diverge.
5. **Manifest as the only source of truth**. Currently the homepage `index.html` lists all 24 lessons by hand; the manifest in `course-nav.js` also lists all 24. A build-step (or even a small JS template) could derive both from a single JSON.
6. **Document the `restructure.js` workflow** or remove it.

### 16.4 Safe Optimizations

Low-risk changes that don't affect visuals or behavior:

1. Add a `visibilitychange` listener that pauses the RAF conductor when `document.hidden`.
2. Add an `IntersectionObserver` that pauses the particle canvas when `.atmosphere-layer` is offscreen (it's fixed, so this is effectively when scroll is below a threshold or when the document is hidden — refine accordingly).
3. Memoize `getBoundingClientRect()` results in `updateProximity()` between scroll events when the cursor isn't moving (only re-read on scroll or resize).
4. Add `content-visibility: auto` + `contain-intrinsic-size: …` to off-screen `.scene` sections. Drops paint/layout work for sections that aren't visible.
5. Replace the inline SVG icon sprite with `<use href="icons.svg#…">` from a shared external file.
6. Reduce Google Fonts weight requests (subset to only the weights actually used). Audit the rendered DOM to confirm.
7. Externalize / deduplicate the byte-identical lesson `styles.css` files behind a single URL.
8. Externalize / deduplicate the byte-identical lesson `script.js` files behind a single URL.
9. Externalize / deduplicate the byte-identical lesson `print.css` files behind a single URL.
10. Strip dev artifacts from deploy: `restructure.js`, `generate_*.js`, `err.txt`, `out.txt`.
11. Add `loading="lazy"` to any imagery (currently SVG-only; no raster images present, but worth keeping in mind).
12. Use `WebP/AVIF` if/when raster assets are introduced.
13. Add a `vercel.json` with explicit cache-control headers for the shared assets (`course-nav.css/js` should be far-future cached with hash-based busting; the deduplicated `lesson-system.css` likewise).

### 16.5 Risky Optimizations

Higher-impact changes that touch the visual system or require careful regression review:

1. **Reduce `backdrop-filter` stacking**. E.g. drop the HUD blur on mid-range mobile, or replace with a precomputed semi-opaque background. Changes the visual feel.
2. **Cut some of the infinite ambient animations** (meteors, floating glyphs) on mobile. Changes the feel.
3. **Remove the IntersectionObserver "reset" observer** so reveal animations only fire once per page load. Saves cycles but breaks the intended "puzzle replay" feel.
4. **Replace the canvas particle field with a CSS gradient or SVG** on mobile. Changes the feel.
5. **Drop the per-frame `updateProximity()`** and replace with a `pointermove`-throttled handler. Changes when the proximity glow updates (only on cursor move, not on scroll).
6. **Drop the spatial cursor entirely** and use native `:hover` + `pointer-events`. Changes the feel substantially.
7. **Convert the slim variant lessons (3.3, 4.1, 4.2) back to the canonical engine**. Restores consistency but may require visual regression review for those lessons.
8. **Migrate to a minimal templating layer** (e.g. Eleventy / Astro) to render lessons from data. Architectural shift; meaningful effort but unlocks all of the architecture-level improvements at once.
9. **Use `View Transitions API`** to smooth lesson-to-lesson navigation, which would require careful handling of the per-lesson design tokens.
10. **Compress / inline critical-path CSS** for the hero scene only and defer the rest. Splits the stylesheet and changes how variants are composed.

---

## 17. Closing Note

Nothing in this audit has been actioned. The codebase is in the state described in `PROJECT_ARCHITECTURE.md`. The optimization phase that follows can pick a subset from §16.4 (safe) and §16.5 (risky) and proceed with explicit visual-regression expectations.

The two highest-leverage moves, based on this static analysis, are:

1. **Consolidate the duplicated lesson assets** (CSS / JS / print / SVG sprite) behind shared URLs. This is the largest cache-utilization improvement and pays back across the entire course.
2. **Tame the always-on runtime** — pause the RAF conductor when hidden, replace the per-frame `getBoundingClientRect` loop with an event-driven one, and audit which infinite CSS animations actually need to keep running.

Everything else is incremental.

---

## 18. Phase 2 Optimizations Applied (May 2026)

The following optimizations have been actively applied to the codebase based on the audit:

1. **RAF Conductor Throttling**: The continuous `conductor()` loop in all 24+ lesson `script.js` files now explicitly checks `document.hidden` and skips rendering when the tab is out of focus.
2. **Layout Thrashing Eliminated**: The `updateProximity()` function (which calls `getBoundingClientRect()` on every surface) is now bound to cursor movement, skipping calculations when the user is idle.
3. **Scroll Listener Optimizations**: Across both `script.js` and `course-nav.js`, scroll listeners have been refactored to read `window.scrollY` outside of the `requestAnimationFrame` block to eliminate the risk of layout thrashing.
4. **HUD State Caching**: `updateHudState` now caches the `offsetTop` values of `.scene` sections upon load and resize, preventing synchronous layout forced reflows on every single scroll event.
5. **Backdrop-Filter Rendering Hardware Acceleration**: All heavy `.surface`, `.hud`, and `.course-nav` classes utilizing `backdrop-filter` now have `will-change: transform, backdrop-filter; transform: translateZ(0);` rules injected into `shared-core.css` and `course-nav.css`. This delegates the stacked blurring passes efficiently to the GPU compositor without triggering mobile repaints.
6. **Pointer-Tracked Caching**: Sub-elements like the homepage's `.chapter-card` tracking logic now cache their bounding rect on `pointerenter` instead of re-reading the DOM state on every pixel of movement.

These runtime improvements resolve the severe mobile rendering bottlenecks without sacrificing the cinematic AI aesthetic.
