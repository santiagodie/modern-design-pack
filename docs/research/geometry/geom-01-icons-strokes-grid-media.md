---
title: Element geometry - icons, strokes, grids, media, shape (gap-filling)
topic: geometry
file: geom-01-icons-strokes-grid-media.md
covers: icon sizing and naming, border and hairline behaviour, grid and alignment, media geometry, corner shape, pending verifications, evidence check of existing spacing and shape rules
not_here: spacing scale values, density, containers and gutters, safe areas, radius scale values, elevation and z-index rules (existing plugin files); colour contrast rules; typography scale
window: 2023-12-01..2026-12-01
generated: 2026-12-04
source_count: 21
---

## Summary
- Size and weight icons relative to the adjacent text, not as free-standing pixel values. Apple defines symbol scales against cap height. Google exposes optical size, weight and grade so icons can track the text (GEOM-001, GEOM-002).
- Use fill versus outline to signal state only together with a programmatic state (GEOM-004).
- Every icon-only control needs an accessible name. Visible labels remain the stronger usability choice (GEOM-005).
- Separate the visible icon size from the hit area. 24 by 24 CSS pixels (WCAG 2.5.8, Level AA) is the floor. 48dp is the Android touch recommendation (GEOM-006).
- `box-shadow` is forced to `none` in forced-colors mode, so any boundary drawn only by a shadow disappears. Borders survive with system colours (GEOM-008).
- Use spacing and grouping before borders or dividers. Use subgrid (Baseline widely available) to share alignment edges across cards (GEOM-010, GEOM-012).
- Always reserve media space with `width`/`height` attributes or `aspect-ratio`. Art-directed `<picture>` sources can carry their own dimensions (GEOM-015, GEOM-016).
- `corner-shape` is limited availability (Chromium only), so use it only as progressive enhancement. Apple confirms the concentric radius rule as inner = parent − padding (GEOM-018, GEOM-019).
- Status of newer features: `text-box`, `contrast-color()` and container style queries are all Baseline newly available in 2026.
- The iOS 16px input-zoom threshold has no Apple or WebKit primary source (GEOM-023).

## Findings

### GEOM-001 Icon size tracks adjacent text
- **Rule:** Size an inline or labelled icon relative to the adjacent text's cap height and font size; when the text size changes, scale the icon with it.
- **Why:** Apple defines three symbol scales (small, medium, large) relative to the system font's cap height. This lets emphasis vary without breaking alignment with same-size text (S-16). Google's optical-size axis adjusts stroke thickness as the icon scales, so small and large icons look like the same family (S-17).
- **When it flips:** Standalone icons with no adjacent text (empty states, illustrations) are sized by layout role, not by text.
- **Values:** Apple offers 3 scales (small, medium, large), measured against cap height (S-16). Material Symbols optical size runs from 20dp to 48dp; Google's sample CSS uses `font-size: 24px` as its preferred size (S-17). This is a library default, not a plugin default.
- **Support/status:** n/a (design guidance). For alignment support see GEOM-020.
- **Evidence:** S-16 (T1), S-17 (T1); verified.
- **Confidence:** high; two platform owners describe the same mechanism.
- **Reuse:** summarise-only (S-16 all rights reserved; S-17 licence not stated).

### GEOM-002 Icon stroke weight matches text weight
- **Rule:** Match icon stroke weight (and grade, where available) to the weight of the adjacent text; when text is bold, use the heavier icon weight.
- **Why:** Apple maps each of 9 symbol weights to a weight of the system font for precise matching (S-16). Google says weight and grade both change thickness, and recommends matching the icon grade to the text grade (S-17).
- **When it flips:** Decorative or illustrative icons that are not read with text. Also low-emphasis cases: Google suggests a lower grade for light icons on dark backgrounds to reduce glare (S-17).
- **Values:** Apple: 9 weights, ultralight to black (S-16). Material Symbols: weight 100–700 (regular 400); grade from -50 to 200, with -25 for low emphasis and 200 for high emphasis (S-17).
- **Support/status:** n/a.
- **Evidence:** S-16 (T1), S-17 (T1); verified.
- **Confidence:** high.
- **Reuse:** summarise-only.

### GEOM-003 One icon family per product
- **Rule:** Use one icon family (or custom icons drawn on that family's template) across a product; when a needed glyph is missing, draw it to the family's detail level, optical weight and alignment rather than importing from another set.
- **Why:** Apple asks custom symbols to stay consistent with system symbols in level of detail, optical weight, alignment, position and perspective (S-16). NN/g lists shared icons and style as what makes a product feel like one family (S-19).
- **When it flips:** Brand marks and third-party logos keep their own drawing.
- **Values:** none.
- **Support/status:** n/a.
- **Evidence:** S-16 (T1), S-19 (T2, pre-window); verified. No study measures the cost of mixing families.
- **Confidence:** medium; consensus guidance, no experiment.
- **Reuse:** summarise-only.

### GEOM-004 Filled versus outlined for state
- **Rule:** Use the outline variant next to text and in toolbars. Switch to the fill variant to show selection or emphasis, and expose the same state programmatically.
- **Why:** Apple: outline suits toolbars and lists; fill gives more emphasis and suits selection, such as tab bars (S-16). Google: use the fill axis (0 to 1) to convey a state transition (S-17).
- **When it flips:** Do not rely on fill change alone for state; screen-reader users cannot perceive it [inference]. Android asks descriptions to convey purpose and role semantics to expose type (S-07).
- **Values:** fill 0 (default) or 1 (filled) (S-17).
- **Support/status:** n/a.
- **Evidence:** S-16 (T1), S-17 (T1); verified for the visual convention. The programmatic part is [inference].
- **Confidence:** medium.
- **Reuse:** summarise-only.

### GEOM-005 Icon-only buttons and accessible names
- **Rule:** Give every icon-only control an accessible name that states its purpose. When the icon has a visible text label, the name must contain that text, ideally at the start.
- **Why:** WCAG 2.5.3 (Level A) requires the accessible name of a component with a visible text label to contain that text. Best practice puts it at the start. Speech-input users speak the visible label (S-11). Symbolic glyphs (B, I, ">") are not labels; the name should be the function (S-11). NN/g: most icons are ambiguous, so labels should be visible and not hover-only (S-19). Apple: when there is no clear shorthand, a text label is better (S-15).
- **When it flips:** 2.5.3 does not apply when no visible text label exists. The name is then governed by 4.1.2 Name, Role, Value (S-11). A few icons are near-universal (home, print, search) (S-19).
- **Values:** none.
- **Support/status:** WCAG 2.2 SC 2.5.3 Level A.
- **Evidence:** S-11 (T1), S-19 (T2), S-15 (T1); verified.
- **Confidence:** high.
- **Reuse:** link or adapt S-11 (W3C licence, with attribution); summarise-only S-15 and S-19.

### GEOM-006 Visual size versus hit area
- **Rule:** On the web, keep the hit area at least 24 by 24 CSS px (MUST, WCAG 2.5.8) and aim for 44 by 44 CSS px under `pointer: coarse` (SHOULD). When the visible glyph is smaller, enlarge the target with padding or spacing, not by enlarging the glyph. 48dp is the native Android recommendation, in Android density-independent pixels; it is not a CSS value, so do not mix it with the web figures.
- **Why:** WCAG 2.5.8 measures the region that accepts the pointer action. Undersized targets pass only if a 24px circle centred on each does not intersect neighbours (S-12). W3C notes the benefit of enlarging the active area without enlarging the visible target (S-12). Android recommends 48dp by 48dp touch targets; padding can make the visible size smaller than the touch target (S-07).
- **When it flips:** Inline links in sentences are exempt from 2.5.8 (S-12). Android allows smaller targets for precise input such as a mouse or trackpad (S-07).
- **Values:**
  - Web, in CSS px: 24 by 24 minimum (2.5.8, Level AA; MUST); 44 by 44 (2.5.5, Level AAA; SHOULD under `pointer: coarse`) (S-12).
  - Native Android, in dp: 48 by 48 touch-target recommendation (S-07). Do not convert it into CSS px or mix it with the web values.
- **Support/status:** WCAG 2.2 SC 2.5.8 Level AA. Whether AA is legally binding depends on jurisdiction; not verified here.
- **Evidence:** S-12 (T1), S-07 (T1); verified.
- **Confidence:** high.
- **Reuse:** link or adapt S-12; adapt S-07 per Android Content License.

### GEOM-007 Optical alignment of icon and label
- **Rule:** Centre icon and label against the visible glyphs, not the font's line box. When a glyph has a badge or asymmetric mass, offset it optically.
- **Why:** Leading above and below glyphs makes boxes look off-centre. `text-box` trims to cap height and alphabetic baseline so flex centring uses visible letters (S-01). Apple supports negative side margins on custom symbols for optical horizontal alignment (S-16).
- **When it flips:** Multi-line body text; trimming is for UI labels and headings, not paragraphs [inference from S-01 scope].
- **Values:** `text-box: trim-both cap alphabetic` (the edge pair named in S-01).
- **Support/status:** `text-box` Baseline newly available August 2026 (GEOM-020).
- **Evidence:** S-01 (T1), S-16 (T1); verified.
- **Confidence:** medium; the mechanism is verified, but the visual benefit is not measured.
- **Reuse:** adapt S-01 (CC BY 4.0).

### GEOM-008 Borders survive forced colours, shadows do not
- **Rule:** When a surface's boundary or a control's affordance is carried only by `box-shadow`, also give it a border or outline, or add one under `@media (forced-colors: active)`.
- **Why:** In forced-colors mode `box-shadow` and `text-shadow` are forced to `none`, while `border-color` and `outline-color` are replaced by system colours (S-06). Shadow-only cards and buttons lose their edges.
- **When it flips:** When the element already has a border or outline, nothing is needed. Do not build a separate design for forced colours; MDN says to make only small targeted tweaks (S-06).
- **Values:** none.
- **Support/status:** `forced-colors` media feature Baseline widely available since September 2022 (S-06).
- **Evidence:** S-06 (T1); verified. The claim in the brief is confirmed.
- **Confidence:** high.
- **Reuse:** summarise-only (S-06, MDN, CC BY-SA 2.5).

### GEOM-009 Hairlines on high-density screens
- **Rule:** Use sub-pixel borders only inside a resolution query, keep a 1 CSS pixel fallback, and never use a hairline as the only cue for an interactive boundary.
- **Why:** WebKit has an open bug: half-pixel borders round to 0 (invisible) on non-retina screens. The reporter needed retina-only media queries (S-21).
- **When it flips:** If a design token already resolves to a device-pixel-ratio-aware value, the query is redundant [inference].
- **Values:** 0.5px only at device pixel ratio 2 or higher (S-21 context).
- **Support/status:** Cross-browser sub-pixel border rendering not verified. Baseline status of the `resolution` media feature not verified in this session.
- **Evidence:** S-21 (T1, pre-window, bug still open); single-source.
- **Confidence:** low.
- **Reuse:** link.

### GEOM-010 Separate by space first, then fill, then border
- **Rule:** Separate groups with spacing and grouping first. Add a fill change or a border only when space cannot carry the grouping (dense lists, tables, narrow screens). Avoid dividers between items that spacing already separates.
- **Why:** Proximity can override similarity of colour or shape. Whitespace alone can split groups (S-18). Apple says hierarchy should come from layout and grouping rather than decoration. It replaced hard dividers with scroll-edge blur, and asks teams to remove extra backgrounds and borders on bars (S-15).
- **When it flips:** When responsive stacking pushes related items apart or pulls unrelated ones together, proximity alone breaks (S-18); add a common region or border.
- **Values:** none.
- **Support/status:** n/a.
- **Evidence:** S-18 (T2, pre-window), S-15 (T1); verified. "Divider overuse" as a measured harm: no study found.
- **Confidence:** medium.
- **Reuse:** summarise-only.

### GEOM-011 Intrinsic layouts over fixed column counts
- **Rule:** Choose the grid type from the content (hierarchical, modular, column). Let tracks size flexibly; when the window changes, reflow, resize or reveal cells rather than forcing a fixed column count.
- **Why:** Android describes hierarchical, modular and column grids. Each adapts by reflowing or resizing, and columns should keep flexible sizing (S-08).
- **When it flips:** Data tables and dense dashboards may need fixed tracks for scanning [inference].
- **Values:** Android size classes: compact, medium, expanded (S-08).
- **Support/status:** CSS Grid support not re-verified here.
- **Evidence:** S-08 (T1); single-source.
- **Confidence:** medium.
- **Reuse:** adapt (Android Content License).

### GEOM-012 Subgrid for shared alignment edges
- **Rule:** When sibling cards must align internal rows (title, body, actions), make each card a subgrid of the parent grid's rows; otherwise use plain nested grid or flex.
- **Why:** Subgrid lets a grid item inherit the parent's track definition (S-05).
- **When it flips:** Single cards or masonry-like layouts with no cross-card alignment.
- **Values:** none.
- **Support/status:** Baseline newly available 2023-09-15; widely available since 2026-03-15. Chrome 117, Edge 117, Firefox 71, Safari 16 (S-05).
- **Evidence:** S-05 (T1); verified.
- **Confidence:** high.
- **Reuse:** link.

### GEOM-013 Baseline grids on the web
- **Rule:** Do not enforce a strict typographic baseline grid on web layouts. Use a consistent spacing base, and use `text-box` trimming where edges must align with the text.
- **Why:** No user study was found showing comprehension or speed gains from web baseline grids. Android uses a 4dp grid for type as a system convention (S-08), not as a tested benefit.
- **When it flips:** Multi-column editorial layouts where cross-column line alignment is visible [inference].
- **Values:** Android: 8dp grid for layout, 4dp for icons and type (S-08).
- **Support/status:** n/a.
- **Evidence:** S-08 (T1); no T2 evidence found.
- **Confidence:** low.
- **Reuse:** summarise-only.

### GEOM-014 Optical versus mathematical centring
- **Rule:** Centre mathematically by default. Offset subtly when a shape's visual mass is asymmetric (triangular play glyphs, circles beside capitals, badged icons), and check by eye.
- **Why:** Apple: views are centred mathematically when that works and subtly offset when it does not, to preserve optical balance (S-15). Apple's negative side margins serve the same purpose (S-16).
- **When it flips:** Rigid data alignment (numbers in columns) stays mathematical [inference].
- **Values:** none; no source gives offset amounts.
- **Support/status:** n/a.
- **Evidence:** S-15 (T1), S-16 (T1); single-publisher.
- **Confidence:** medium.
- **Reuse:** summarise-only.

### GEOM-015 Reserve media space against layout shift
- **Rule:** Always set `width` and `height` attributes on images and video, or reserve the box with CSS `aspect-ratio`. When late content (embeds) has unknown size, reserve a `min-height`.
- **Why:** Browsers derive a default aspect ratio from `width`/`height` before load, so layout reserves space. Missing dimensions are a top cause of poor CLS (Cumulative Layout Shift) (S-13).
- **When it flips:** If real dimensions differ from the attributes, some shift still occurs after load, but less than with no dimensions (S-13).
- **Values:** Good CLS is at most 0.1 for at least 75% of page visits; poor is above 0.25 (S-13).
- **Support/status:** S-13 states all browsers apply the default ratio. The `aspect-ratio` property's Baseline status was not verified in this session.
- **Evidence:** S-13 (T1); verified.
- **Confidence:** high.
- **Reuse:** adapt (CC BY 4.0).

### GEOM-016 Art direction with picture
- **Rule:** When a different crop is needed per viewport, use `<picture>` with `<source media>`, and put `width`/`height` on each `<source>` so each crop reserves its own ratio. With plain `srcset`, keep every candidate at the same ratio.
- **Why:** S-13 states Chrome, Firefox and Safari support dimensions on `<source>` inside `<picture>`. `srcset` candidates must share one ratio for the `<img>` attributes to hold.
- **When it flips:** When only resolution changes (same crop), `srcset` with `sizes` is enough.
- **Values:** none.
- **Support/status:** S-13 says supported in Chrome, Firefox, Safari. Baseline id not verified.
- **Evidence:** S-13 (T1); single-source.
- **Confidence:** medium.
- **Reuse:** adapt (CC BY 4.0).

### GEOM-017 Consistent ratios in card grids
- **Rule:** Within one card grid, give every media slot the same aspect ratio. Fill it with `object-fit: cover` and steer the crop with `object-position`; use `contain` when the whole image must stay visible.
- **Why:** Android recommends consistent aspect ratios on images and surfaces (S-08). `cover` keeps the ratio and clips; `contain` letterboxes; the initial value `fill` stretches (S-14).
- **When it flips:** Galleries where the original ratio is the content (charts, documents, artwork) should use `contain` or natural sizing.
- **Values:** Android's recommended ratios are 16:9, 3:2, 4:3, 1:1, 3:4 and 2:3 (S-08). These are a source range, not a default.
- **Support/status:** `object-fit` Baseline widely available since January 2020 (S-14).
- **Evidence:** S-08 (T1), S-14 (T1); verified.
- **Confidence:** high.
- **Reuse:** summarise-only (S-14, MDN, CC BY-SA 2.5).

### GEOM-018 corner-shape (squircle) as enhancement only
- **Rule:** Use `corner-shape` only inside `@supports`, with a `border-radius` result that is acceptable on its own.
- **Why:** The feature ships only in Chromium. Unsupporting browsers fall back to round corners [inference from spec design; fallback not tested here].
- **When it flips:** When all core browsers ship it (watch the Baseline entry).
- **Values:** none.
- **Support/status:** Limited availability. Chrome 139 (2025-08-05), Edge 139 (2025-08-07). Firefox not supported (position: positive). Safari not supported (position: support) (S-04, web-features data as of November 2026; web-features version not recorded).
- **Evidence:** S-04 (T1); verified.
- **Confidence:** high.
- **Reuse:** link.

### GEOM-019 Concentric radii and shape types
- **Rule:** Use three shape types: fixed radius, capsule (radius = half the height) and concentric (radius = parent radius − padding). When a component may also stand alone, give it a fallback radius.
- **Why:** Apple states this geometry for its 2025 design system. It names corners that look too pinched or flared in nested containers as a symptom of non-concentric radii (S-15).
- **When it flips:** In dense desktop layouts, Apple reserves capsules for standout actions and keeps rounded rectangles for small controls (S-15).
- **Values:** capsule radius = height / 2; concentric radius = parent radius − padding (S-15).
- **Support/status:** n/a. Material 3 shape pages could not be read (JavaScript-only).
- **Evidence:** S-15 (T1); single-source (beyond design blogs).
- **Confidence:** medium.
- **Reuse:** summarise-only.

### GEOM-020 text-box (pending verification F3)
- **Rule:** Use `text-box` to trim leading on UI labels, badges and headings when edges must hug glyphs; treat it as progressive enhancement for older browsers.
- **Why:** `text-box-edge` picks the metric to trim to; `text-box-trim` picks the side(s) (S-01).
- **When it flips:** Do not apply to long-form body text [inference].
- **Values:** none.
- **Support/status:** Baseline newly available, August 2026. Safari 18.2, Chrome 133, Firefox 154 (S-01).
- **Evidence:** S-01 (T1); verified.
- **Confidence:** high.
- **Reuse:** adapt (CC BY 4.0).

### GEOM-021 contrast-color() (pending verification F4)
- **Rule:** Use `contrast-color()` only for clearly light or clearly dark backgrounds, and still check contrast manually.
- **Why:** It returns only `white` or `black`. Mid-tone backgrounds may produce text that is not readable at small sizes (S-02).
- **When it flips:** When brand colours are mid-tones, define explicit text colours instead.
- **Values:** returns `white` or `black`; returns white on a tie (S-02).
- **Support/status:** Baseline newly available since April 2026 (S-02).
- **Evidence:** S-02 (T1); verified.
- **Confidence:** high.
- **Reuse:** summarise-only (S-02, MDN, CC BY-SA 2.5).

### GEOM-022 Container style queries (pending verification F5)
- **Rule:** Use `@container style(--prop: value)` to vary a component by a parent's custom property. Do not expect queries on standard properties.
- **Why:** The 2026 Baseline milestone covers querying custom properties of a parent container (S-03).
- **When it flips:** When targeting browsers older than the 2026 releases, keep a class-based fallback.
- **Values:** none.
- **Support/status:** Baseline newly available, May 2026 (S-03). Per-browser versions were not opened in this session.
- **Evidence:** S-03 (T1); single-source.
- **Confidence:** medium.
- **Reuse:** link.

### GEOM-023 iOS input zoom at small font sizes (pending verification F2)
- **Rule:** On touch layouts, keep text-entry controls at a computed font size of at least 16px. Never suppress the zoom by disabling user scaling.
- **Why:** Practitioners report that Safari on iOS zooms into focused inputs below 16px (S-10). WebKit confirms that focus-zoom exists, and in 2016 changed it to respect an author maximum scale of 1 (S-09). No Apple or WebKit document states the 16px threshold.
- **When it flips:** Pointer-only desktop layouts are unaffected [inference].
- **Values:** 16px, from T3 only. Not a verified threshold.
- **Support/status:** partly verified.
- **Evidence:** S-10 (T3, pre-window), S-09 (T1, mechanism only); conflicting (see Conflicts).
- **Confidence:** low.
- **Reuse:** link.

### GEOM-024 Evidence check: proximity as grouping
- **Rule:** Keep the existing rule that related items sit closer than unrelated ones, and re-check groupings at every breakpoint.
- **Why:** NN/g treats proximity as one of the most important grouping cues; responsive stacking can destroy groupings (S-18). The perceptual principle comes from Gestalt psychology; the UI claims are practitioner observations.
- **When it flips:** When spacing cannot carry the grouping, use common region (a background or border) instead (S-18).
- **Values:** none.
- **Support/status:** n/a.
- **Evidence:** S-18 (T2, pre-window); single-source in this file.
- **Confidence:** medium.
- **Reuse:** summarise-only.

### GEOM-025 Evidence check: origin of the 4/8 spacing base
- **Rule:** Treat a 4/8 base as a platform convention that eases consistency, not as a perceptual law. Adopt it when it fits the project's type sizes.
- **Why:** Android states its UI uses an 8dp grid for layout, components and spacing, and 4dp for icons, type and small elements. It advises sticking to 4 and 8 if a baseline grid is used (S-08). No source tested 8-based spacing against other bases.
- **When it flips:** When the project's type scale or density does not divide cleanly into 4/8 steps.
- **Values:** 8dp layout grid; 4dp for icons and type (S-08).
- **Support/status:** n/a.
- **Evidence:** S-08 (T1); verified as an origin claim. No efficacy evidence found.
- **Confidence:** medium (origin), low (benefit).
- **Reuse:** summarise-only.

### GEOM-026 Evidence check: whitespace and comprehension
- **Rule:** Keep margins around reading text. Do not claim specific comprehension gains.
- **Why:** In a 2004 Wichita State study, text with margins affected reading speed and comprehension compared with no margins, and participants preferred margins. Leading did not affect performance but did affect preference (S-20).
- **When it flips:** Dense operational UIs; the study tested reading passages, not interfaces [inference].
- **Values:** none from an opened source.
- **Support/status:** n/a.
- **Evidence:** S-20 (T2, pre-window, abstract only); single-source.
- **Confidence:** low.
- **Reuse:** summarise-only.

## Conflicts
| Claim | Position A + sources | Position B + sources | Better supported and why |
|---|---|---|---|
| iOS zoom threshold | Zoom when computed size is below 16px; 16px is safe (S-10) | Rick Strahl's 2023 post reports 16px is not enough and size must be greater than 16px (read in a search snippet only, not opened) | Neither has a T1 source. A is more widely reported; test on device. |
| Border OR shadow (existing rule) | Choose border or shadow, not both (plugin rule) | Shadow-only boundaries vanish in forced colours (S-06) | B for affordance-carrying edges: add a border or a forced-colours fallback. |
| Material Symbols default optical size | 48 (S-17, static font paragraph) | 24 (S-17, font payload paragraph) | Unresolved; internal inconsistency in one document. |
| Whitespace and reading speed | Margins affected speed and comprehension (S-20 abstract) | A secondary summary says speed dropped with margins (Think Company blog, snippet only) | Abstract direction is unclear; read the full paper before using. |

## Popular but unsupported (Folklore)
- "White space increases comprehension by almost 20% (Lin, 2004)." Found only in a 2009 Smashing listicle snippet. No primary Lin 2004 paper was found. Verdict: primary not located; do not cite. S-20 is a different study and gives no such figure.
- "Strict baseline grids make web pages easier to read." Only practitioner blog posts; no user study found. Verdict: unsupported (GEOM-013).
- "8pt grids are optimal for perception." Only the platform-convention origin is documented (S-08). Verdict: folklore.
- "Squircles look friendlier than rounded rectangles." Design-blog claim; no T1/T2 study found. Verdict: unsupported.
- "Outline icons are faster to recognise than filled icons (or the reverse)." No T1/T2 evidence opened. Platform guidance only assigns roles (S-16).
- "Use `maximum-scale=1` to stop iOS input zoom." Practitioner advice in comments. It blocks a user need [inference]; prefer 16px fields (GEOM-023).

## Open questions
- An Apple or WebKit primary statement of the 16px focus-zoom threshold. Search WebKit source for the focus-zoom font-size constant in `WKContentViewInteraction`.
- Material 3 shape and corner-radius pages need a JavaScript-capable fetch; do a browser-rendered read of m3.material.io/styles/shape.
- Baseline status of `aspect-ratio`, `resolution` media queries and `<source>` width/height. Check webstatus.dev entries.
- Whether a transparent border becomes visible in forced-colors mode across engines. Search for the CSS Color Adjust spec text on `transparent` under forced colours.
- Controlled studies on divider density or icon fill versus outline recognition. Search the ACM Digital Library for CHI papers on separators and icon style.
- Whether WCAG 2.5.8 (Level AA) is legally required for a given market. Check EN 301 549 and national transpositions.

## Sources
| S-ID | Title | Publisher/author | Published | Updated | Accessed | Tier | Licence | URL |
|---|---|---|---|---|---|---|---|---|
| S-01 | New to the web platform in August | web.dev / Rachel Andrew | 2026-08-28 | 2026-08-28 | 2026-12-04 | T1 | CC BY 4.0 | https://web.dev/blog/web-platform-08-2026 |
| S-02 | contrast-color() CSS function | MDN | not shown | 2026-04-22; web-features version not recorded | 2026-12-04 | T1 | CC BY-SA 2.5 (MDN prose; verified in docs/research/tokens-sources.md) | https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/color_value/contrast-color |
| S-03 | May 2026 Baseline monthly digest | web.dev / Jeremy Wagner | 2026-06-03 | not shown; web-features version not recorded | 2026-12-04 | T1 | not shown in .md view | https://web.dev/blog/baseline-digest-may-2026.md.txt |
| S-04 | corner-shape (page and JSON) | web-features explorer | not shown | data Nov 2026; web-features version not recorded | 2026-12-04 | T1 | not stated | https://web-platform-dx.github.io/web-features-explorer/features/corner-shape |
| S-05 | Subgrid | web-features explorer | not shown | data Nov 2026; web-features version not recorded | 2026-12-04 | T1 | not stated | https://web-platform-dx.github.io/web-features-explorer/features/subgrid |
| S-06 | forced-colors CSS media feature | MDN | not shown | 2026-04-20 | 2026-12-04 | T1 | CC BY-SA 2.5 (MDN prose; verified in docs/research/tokens-sources.md) | https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/%40media/forced-colors |
| S-07 | Make apps more accessible | Android Developers | not shown | 2026-11-13 | 2026-12-04 | T1 | Android Content License | https://developer.android.com/guide/topics/ui/accessibility/apps |
| S-08 | Grids and units | Android Developers | not shown | 2026-11-13 | 2026-12-04 | T1 | Android Content License | https://developer.android.com/design/ui/mobile/guides/layout-and-content/grids-and-units |
| S-09 | Bug 157771: focus may zoom page despite max scale 1 | WebKit Bugzilla / C. Fleizach | 2016-05-16 | 2016-05-23 | 2026-12-04 | T1, pre-window (only primary trace of focus-zoom) | not stated | https://bugs.webkit.org/show_bug.cgi?id=157771 |
| S-10 | 16px or Larger Text Prevents iOS Form Zoom | CSS-Tricks / Chris Coyier | 2021-05-04 | 2021-05-04 | 2026-12-04 | T3, pre-window | CSS-Tricks licence (not checked) | https://css-tricks.com/16px-or-larger-text-prevents-ios-form-zoom/ |
| S-11 | Understanding SC 2.5.3 Label in Name | W3C WAI | 2023 (WCAG 2.2) | 2026-10-04 | 2026-12-04 | T1 | W3C permissive licence | https://www.w3.org/WAI/WCAG22/Understanding/label-in-name.html |
| S-12 | Understanding SC 2.5.8 Target Size (Minimum) | W3C WAI | 2023 (WCAG 2.2) | 2026-11-16 | 2026-12-04 | T1 | W3C permissive licence | https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html |
| S-13 | Optimize Cumulative Layout Shift | web.dev / A. Osmani, B. Pollard | 2020-05-05 | 2025-02-07 | 2026-12-04 | T1 | CC BY 4.0 | https://web.dev/articles/optimize-cls |
| S-14 | object-fit CSS property | MDN | not shown | 2026-07-21 | 2026-12-04 | T1 | CC BY-SA 2.5 (MDN prose; verified in docs/research/tokens-sources.md) | https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/object-fit |
| S-15 | Get to know the new design system (WWDC25 session 356) | Apple | 2025-06 | not shown | 2026-12-04 | T1 | all rights reserved | https://developer.apple.com/videos/play/wwdc2025/356/?time=126 |
| S-16 | SF Symbols (Human Interface Guidelines) | Apple | not shown | 2025-07-28 | 2026-12-04 | T1 | all rights reserved | https://developer.apple.com/design/human-interface-guidelines/sf-symbols.md |
| S-17 | Material Symbols guide | Google Fonts | not shown | not shown | 2026-12-04 | T1 | not stated (icons Apache 2.0) | https://developers.google.com/fonts/docs/material_symbols.md.txt |
| S-18 | Proximity Principle in Visual Design | NN/g / Aurora Harley | 2020-08-02 | not shown | 2026-12-04 | T2, pre-window (no newer replacement found) | all rights reserved | https://www.nngroup.com/articles/gestalt-proximity/ |
| S-19 | Icon Usability | NN/g / Aurora Harley | 2014-07-27 | not shown | 2026-12-04 | T2, pre-window (still cited) | all rights reserved | https://www.nngroup.com/articles/icon-usability/ |
| S-20 | Reading Online Text: A Comparison of Four White Space Layouts | Chaparro, Baker, Shaikh, Hull, Brady; Usability News (SURL) 6 | 2004-07 | n/a | 2026-12-04 | T2, pre-window (canonical) | all rights reserved (record page) | https://portfolio.erau.edu/en/publications/reading-online-text-a-comparison-of-four-white-space-layouts/ |
| S-21 | Bug 151150: Half-pixel borders round to 0 on non-retina | WebKit Bugzilla / N. Vasilyev | 2015-11-11 | 2015-11-13 | 2026-12-04 | T1, pre-window (still open) | not stated | https://bugs.webkit.org/show_bug.cgi?id=151150 |

## Pending verifications (scope F)
| Item | Verdict | Finding | URL |
|---|---|---|---|
| F1 Android 48 by 48dp touch target | verified (smaller allowed for precise pointers) | GEOM-006 | https://developer.android.com/guide/topics/ui/accessibility/apps |
| F2 iOS zoom below 16px | partly verified (no Apple or WebKit primary) | GEOM-023 | https://bugs.webkit.org/show_bug.cgi?id=157771 |
| F3 text-box Baseline | verified: newly available Aug 2026 | GEOM-020 | https://web.dev/blog/web-platform-08-2026 |
| F4 contrast-color() Baseline | verified: newly available Apr 2026 | GEOM-021 | https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/color_value/contrast-color |
| F5 Container style queries Baseline | verified: newly available May 2026 (custom properties) | GEOM-022 | https://web.dev/blog/baseline-digest-may-2026.md.txt |

## Against the existing rules
| Existing rule | Verdict | Basis |
|---|---|---|
| Spacing scale | nuanced: 4/8 is a platform convention, no efficacy evidence | GEOM-025 |
| Three spacing levels; more space above a heading than below | confirmed (as principle) | GEOM-024, S-18 |
| Density | nuanced: smaller targets acceptable for precise pointers | S-07, S-12 |
| Containers and gutters | no evidence found | not researched here |
| Safe areas | no evidence found | not researched here |
| Target 24 CSS px MUST | confirmed as WCAG 2.2 Level AA; legal force by jurisdiction unverified | GEOM-006 |
| Target 44 SHOULD under pointer: coarse | confirmed (2.5.5 Level AAA = 44; Android 48dp for touch) | GEOM-006 |
| Radius scale by role | nuanced: Apple frames it as fixed, capsule and concentric types | GEOM-019 |
| Concentric radii, inner = outer − gap, with floor | confirmed formula; floor not evidenced (Apple uses a fallback radius instead) | GEOM-019 |
| Shadow scale by purpose | no evidence found | n/a |
| Border OR shadow | confirmed; already covered (tokens-space.md §8: shadow-only edges get a real border in forced colors) | GEOM-008 |
| Layered shadows | no evidence found | n/a |
| z-index layers | no evidence found | n/a |