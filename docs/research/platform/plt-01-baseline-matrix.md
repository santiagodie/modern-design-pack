---
title: Web platform support matrix (Baseline status and safe-use rules)
topic: platform
file: plt-01-baseline-matrix.md
covers: Baseline status, dates and minimum browser versions for 36 CSS, HTML and JavaScript features, with a safe-use rule for each
not_here: Core Web Vitals, Lighthouse, images, fonts, page weight and third parties (plt-02-performance.md); security headers and framework versions (plt-03-security-frameworks.md)
window: 2023-12-01..2026-12-01
generated: 2026-12-01
source_count: 6
---

# Web platform support matrix

## Summary

- Abbreviations used: CSS = Cascading Style Sheets; HTML = HyperText Markup Language; API = application programming interface; LCP = Largest Contentful Paint; INP = Interaction to Next Paint; WCAG = Web Content Accessibility Guidelines; OWASP = Open Worldwide Application Security Project; DOM = Document Object Model; OKLCH = the polar form of the Oklab colour space.
- Every status, date and version below comes from one dataset: web-features 3.48.0 (S-01), published to npm on 2026-11-26 and accessed 2026-12-01. web-features is the data package that defines Baseline; Baseline badges on webstatus.dev and MDN are rendered from it [inference: S-01 README describes itself as the source of Baseline status reports].
- Baseline terms used here: `widely` = Baseline widely available (date given), `newly` = Baseline newly available (date given), `limited` = not Baseline. Never write "supported in modern browsers".
- Decision rule for the plugin: features that are `widely` can be used without a fallback. Features that are `newly` can be used when the page still works, and still reads correctly, without them. Features that are `limited` are enhancement-only: the design must be complete without them (PLT-001).
- Watch the feature-level versus property-level trap: several features are `limited` as a whole while their core properties are already `newly` (anchor positioning, text-box). The matrix lists both where they differ (PLT-002).
- Two features crossed to `widely` in the last weeks of the window: `light-dark()` and `text-wrap: balance` (both 2026-11-13).
- Data changes monthly. Any file that cites this matrix should quote the dataset version (3.48.0) and re-check before relying on a `newly` or `limited` row.
- Safe-use rules in the matrix are the author's synthesis from the status data and the cited guidance; they are marked as inference in PLT-001.

## Matrix

Browser columns give the first version with full support of the feature as defined by web-features: C = Chrome and Edge desktop (Edge listed only where it differs), F = Firefox, S = Safari macOS (iOS listed only where it differs). A dash means no full support in the dataset. Source for every row: S-01.

| Feature | web-features ID | Status | Newly since | Widely since | C | F | S | Safe-use rule |
|---|---|---|---|---|---|---|---|---|
| light-dark() | light-dark | widely | 2024-05-13 | 2026-11-13 | 123 | 120 | 17.5 | Use freely; requires `color-scheme` on the element or root to take effect. `source: pending` |
| color-scheme | color-scheme | widely | 2022-02-03 | 2024-08-03 | 98 | 96 | 13 | Use freely; declare both schemes only when both are designed and tested. `source: pending` |
| oklch() (Oklab and OkLCh) | oklab | widely | 2023-05-09 | 2025-11-09 | 111 | 113 | 15.4 | Use freely as the authoring space for tokens. `source: pending` |
| color-mix() | color-mix | widely | 2023-05-09 | 2025-11-09 | 111 | 113 | 16.2 | Use freely. `source: pending` |
| Relative color syntax | relative-color | newly | 2024-09-16 | not yet | 125 | 128 | 18 | Precede with a static colour declaration so older engines keep a legible value. `source: pending` |
| contrast-color() | contrast-color | newly | 2026-04-10 | not yet | 147 | 146 | 26 | Precede with an explicit colour; still verify contrast against WCAG ratios, the function does not replace a contrast check. `source: pending` |
| text-wrap: balance | text-wrap-balance | widely | 2024-05-13 | 2026-11-13 | 114 | 121 | 17.5 | Use on short headings; unbalanced wrapping is the fallback and is acceptable. `source: pending` |
| text-wrap: pretty | text-wrap-pretty | limited | - | - | 117 | - | 26 | Enhancement only; never design copy length around it. `source: pending` |
| text-wrap (shorthand, text-wrap-style) | text-wrap | newly | 2024-10-17 | not yet | 130 | 124 | 17.5 | Use the shorthand; the property-level values above set the real status. `source: pending` |
| text-box (feature as a whole) | text-box | limited | - | - | 133 | - | 18.2 | See next row; the whole feature includes values not yet everywhere. `source: pending` |
| text-box, text-box-trim, text-box-edge (properties) | text-box (compat keys) | newly | 2026-08-18 | not yet | 133 | 154 | 18.2 | Enhancement only: spacing must look acceptable untrimmed. `source: pending` |
| size-adjust (@font-face descriptor) | font-size-adjust (compat key) | widely | 2023-09-18 | 2026-03-18 | 92 | 92 | 17 | Use freely to match fallback font size. `source: pending` |
| ascent-override, descent-override, line-gap-override | font-metric-overrides | limited | - | - | 87 | 89 | - | Use together with size-adjust; Safari ignores them, so accept a small residual shift there. `source: pending` |
| corner-shape | corner-shape | limited | - | - | 139 | - | - | Decoration only; plain border-radius must be the designed fallback. `source: pending` |
| Container size queries | container-queries | widely | 2023-02-14 | 2025-08-14 | 105 | 110 | 16 | Use freely for component-level layout. `source: pending` |
| Container style queries (custom properties) | container-style-queries | newly | 2026-05-19 | not yet | 111 | 151 | 18 | Use only for non-essential variants; default styles must be complete. `source: pending` |
| :has() | has | widely | 2023-12-19 | 2026-06-19 | 105 | 121 | 15.4 | Use freely; keep selectors scoped for style-recalculation cost. `source: pending` |
| CSS nesting | nesting | widely | 2023-12-11 | 2026-06-11 | 120 | 117 | 17.2 | Use freely. `source: pending` |
| Subgrid | subgrid | widely | 2023-09-15 | 2026-03-15 | 117 | 71 | 16 | Use freely. `source: pending` |
| @scope | scope | newly | 2026-03-24 | not yet | 143 | 146 | 26.4 | Do not rely on it for isolation yet; unscoped rules would leak in older engines. `source: pending` |
| @layer (cascade layers) | cascade-layers | widely | 2022-03-14 | 2024-09-14 | 99 | 97 | 15.4 | Use freely. `source: pending` |
| @property (registered custom properties) | registered-custom-properties | newly | 2024-07-09 | not yet | 85 | 128 | 16.4 | Use; unregistered custom properties still work, only typing and animation are lost. `source: pending` |
| @starting-style | starting-style | newly | 2024-08-06 | not yet | 117 | 129 | 17.5 | Use for entry transitions; without it elements simply appear. `source: pending` |
| Anchor positioning (feature as a whole) | anchor-positioning | limited | - | - | 157 | - | 27 | See next two rows. `source: pending` |
| Anchor positioning core (anchor-name, anchor(), position-area, position-try-fallbacks) | anchor-positioning (compat keys) | newly | 2026-01-13 | not yet | 125 to 129 | 147 | 26 | Use for tooltips and menus only with a usable non-anchored fallback position. `source: pending` |
| position-anchor property | anchor-positioning (compat key) | newly | 2026-09-14 | not yet | 151 | 151 | 27 | Treat as limited until more versions age in. `source: pending` |
| Popover API | popover | newly | 2025-01-27 | not yet | 116 | 125 | 17 (iOS 18.3) | Use for non-modal overlays. `source: pending` |
| dialog closedby attribute | dialog-closedby | limited | - | - | 134 | 141 | - | Script the light-dismiss behaviour or accept that Safari ignores it. `source: pending` |
| Invoker commands (command, commandfor) | invoker-commands | newly | 2025-12-12 | not yet | 135 | 144 | 26.2 | Use with a small script fallback where the action is essential. `source: pending` |
| Customizable select (appearance: base-select) | customizable-select | limited | - | - | 135 | - | 27 | Enhancement only; the native select is the fallback and must be acceptable. `source: pending` |
| field-sizing | field-sizing | newly | 2026-06-16 | not yet | 123 | 152 | 26.2 | Use; fixed-size fields are the fallback. `source: pending` |
| hidden="until-found" | hidden-until-found | limited | - | - | 102 | 148 | - | Do not hide essential content with it; Safari would keep it hidden from find-in-page. `source: pending` |
| Exclusive details (name attribute) | details-name | newly | 2024-09-03 | not yet | 120 | 130 | 17.2 | Use; without it several panels can be open, which is harmless. `source: pending` |
| View transitions, same-document | view-transitions | newly | 2025-10-14 | not yet | 111 | 144 | 18 | Feature-detect startViewTransition and update the DOM directly otherwise. `source: pending` |
| View transitions, cross-document (@view-transition) | cross-document-view-transitions | limited | - | - | 126 | - | 18.2 | Pure enhancement; navigation must not depend on it. `source: pending` |
| Scroll-driven animations | scroll-driven-animations | newly | 2026-10-27 | not yet | 115 | 159 | 26 | Wrap in @supports and keep content visible when the animation never runs. `source: pending` |
| interpolate-size | interpolate-size | limited | - | - | 129 | - | - | Enhancement only; the element should open instantly elsewhere. `source: pending` |
| calc-size() | calc-size | limited | - | - | 129 | - | - | Same as interpolate-size. `source: pending` |
| dvh, svh, lvh (viewport unit variants) | viewport-unit-variants | widely | 2022-12-05 | 2025-06-05 | 108 | 101 | 15.4 | Use freely. `source: pending` |
| env(safe-area-inset-*) | safe-area-inset | widely | 2020-01-15 | 2022-07-15 | 69 (Edge 79) | 65 | 11.1 (iOS 11.3) | Use freely; needs viewport-fit=cover to have non-zero values. `source: pending` |
| Speculation rules | speculation-rules | limited | - | - | 109 | - | - | Add as an enhancement; other browsers ignore the script type. `source: pending` |
| fetchpriority attribute | fetch-priority | newly | 2024-10-29 | not yet | 103 | 132 | 17.2 | Use on the likely LCP image; it is a hint and safe to ignore. `source: pending` |
| loading="lazy" on iframes | loading-lazy (html.elements.iframe.loading) | widely | 2023-12-19 | 2026-06-19 | 77 (Edge 79) | 121 | 16.4 | Use freely for below-the-fold embeds. `source: pending` |
| content-visibility | content-visibility | newly | 2025-09-15 | not yet | 108 | 130 | 26 | Use with contain-intrinsic-size; without support the page renders normally. `source: pending` |
| Navigation API | navigation | newly | 2026-01-13 | not yet | 102 | 147 | 26.2 | Feature-detect window.navigation; keep History API code paths. `source: pending` |
| dialog element (reference) | dialog | widely | 2022-03-14 | 2024-09-14 | 37 (Edge 79) | 98 | 15.4 | Use freely. `source: pending` |

## Findings

### PLT-001 Choose the usage pattern from the Baseline tier
- **Rule:** Use `widely` features without fallback; use `newly` features when the page remains complete without them; use `limited` features only as enhancements that the design does not depend on.
- **Why:** Baseline newly available means the feature works in the current core browser set, but users on older versions still lack it; widely available means 30 months have passed since that point [inference: the 30-month gap is observable in every pair of dates in S-01].
- **When it flips:** In a controlled audience (an internal tool with a managed browser), a `limited` feature supported by that browser can be used directly. For legal, accessibility or security requirements, never depend on a `newly` or `limited` feature to meet the requirement.
- **Values:** widely = 30 months after newly (example: light-dark() 2024-05-13 to 2026-11-13).
- **Support/status:** see matrix.
- **Evidence:** S-01, T1, verified.
- **Confidence:** high, the dates are machine-readable data, not prose.
- **Reuse:** adopt (data under Apache-2.0).

### PLT-002 Check property-level status before trusting a feature-level "limited"
- **Rule:** When a feature is `limited`, check its individual properties before ruling it out, and when it is `newly`, check whether the specific value you need is covered.
- **Why:** web-features computes a feature's status from all its compat keys, so one late sub-value can hold back the whole feature. Anchor positioning is `limited` overall, yet anchor-name, anchor(), position-area and position-try-fallbacks are `newly` since 2026-01-13; text-box is `limited` overall, yet text-box-trim and text-box-edge are `newly` since 2026-08-18.
- **When it flips:** If you use the exact sub-feature that is holding the feature back (for example position-anchor, `newly` only since 2026-09-14), treat it at that stricter status.
- **Values:** none.
- **Support/status:** see matrix rows for anchor positioning and text-box.
- **Evidence:** S-01, T1, verified (by_compat_key data).
- **Confidence:** high.
- **Reuse:** adopt.

### PLT-003 Pair light-dark() with color-scheme and keep both schemes designed
- **Rule:** Use light-dark() for paired tokens when the root declares `color-scheme: light dark`, and only when both palettes have been designed and contrast-checked.
- **Why:** light-dark() resolves according to the used color-scheme; without a color-scheme declaration it always returns the light value [inference from the function's definition; not re-verified in a separate source within this file].
- **When it flips:** A single-scheme product should declare one scheme and skip light-dark().
- **Values:** none.
- **Support/status:** light-dark() widely since 2026-11-13; color-scheme widely since 2024-08-03.
- **Evidence:** S-01, T1, single-source for status; behaviour is inference.
- **Confidence:** high for status, medium for behaviour statement.
- **Reuse:** adopt.

### PLT-004 Author colour tokens in OKLCH and derive variants with color-mix(); treat relative colour and contrast-color() as layered extras
- **Rule:** Use oklch() and color-mix() directly; when using relative colour syntax or contrast-color(), place a static fallback declaration first.
- **Why:** oklch() and color-mix() are widely available since 2025-11-09; relative colour is newly since 2024-09-16; contrast-color() is newly since 2026-04-10, so a large share of devices in the 30-month tail may lack the latter two [inference].
- **When it flips:** After 2027-03-16 relative colour reaches widely available by the 30-month pattern [inference]; re-check S-01 then.
- **Values:** none.
- **Support/status:** see matrix.
- **Evidence:** S-01, T1, verified.
- **Confidence:** high.
- **Reuse:** adopt.

### PLT-005 Do not treat contrast-color() as an accessibility guarantee
- **Rule:** Run an explicit contrast check on any pair produced by contrast-color() before shipping.
- **Why:** Accessibility requirements are absolute (plugin principle); a browser-chosen colour that has not been measured cannot be claimed to meet a ratio. The function is also `newly`, so a fallback colour is what many users will see.
- **When it flips:** Never for compliance claims.
- **Values:** none in this file; contrast thresholds belong to the accessibility files of this set.
- **Support/status:** newly since 2026-04-10.
- **Evidence:** S-01, T1 for status; rule is inference.
- **Confidence:** medium.
- **Reuse:** adapt.

### PLT-006 Use size-adjust freely and the metric overrides as a partial improvement
- **Rule:** Match the fallback font to the web font with size-adjust everywhere, and add ascent, descent and line-gap overrides knowing Safari ignores them.
- **Why:** size-adjust is widely since 2026-03-18; the overrides are `limited` (Chrome 87, Firefox 89, no Safari). Font swaps that change line boxes cause layout shift (see plt-02, PLT-031 and PLT-035).
- **When it flips:** With `font-display: optional` and a preloaded font, the swap rarely happens and the overrides matter less.
- **Values:** none.
- **Support/status:** see matrix.
- **Evidence:** S-01, T1, verified; S-04 for the layout-shift mechanism.
- **Confidence:** high.
- **Reuse:** adopt.

### PLT-007 Build layout on container size queries, :has(), nesting, subgrid and @layer without fallbacks
- **Rule:** Use these five features as baseline tools in every project.
- **Why:** All are widely available: container size queries since 2025-08-14, :has() since 2026-06-19, nesting since 2026-06-11, subgrid since 2026-03-15, cascade layers since 2024-09-14.
- **When it flips:** Style queries and @scope are not in this group; they are newly (2026-05-19 and 2026-03-24) and should not carry essential styling yet.
- **Values:** none.
- **Support/status:** widely (dates above).
- **Evidence:** S-01, T1, verified.
- **Confidence:** high.
- **Reuse:** adopt.

### PLT-008 Prefer native overlays (dialog, popover, invoker commands) over script-built ones, with a fallback for the newest parts
- **Rule:** Use dialog for modal content and popover for non-modal overlays; add commandfor buttons with a script fallback when the action is essential; do not rely on closedby.
- **Why:** dialog is widely since 2024-09-14 and popover newly since 2025-01-27; invoker commands are newly since 2025-12-12; closedby is `limited` with no Safari support.
- **When it flips:** If the audience includes iOS below 18.3, popover is not available there (S-01 lists iOS 18.3).
- **Values:** none.
- **Support/status:** see matrix.
- **Evidence:** S-01, T1, verified.
- **Confidence:** high.
- **Reuse:** adopt.

### PLT-009 Treat customizable select, hidden="until-found", corner-shape, interpolate-size and cross-document view transitions as enhancement-only
- **Rule:** Design the complete experience with the native or simpler behaviour first, then add these features without changing content or function.
- **Why:** All five are `limited` in S-01; customizable select and cross-document view transitions lack Firefox; hidden="until-found" and corner-shape lack Safari; interpolate-size is Chromium-only.
- **When it flips:** hidden="until-found" is dangerous rather than merely absent: in Safari the content stays hidden and cannot be found with find-in-page [inference from the attribute's purpose]. Do not use it on essential content.
- **Values:** none.
- **Support/status:** limited.
- **Evidence:** S-01, T1, verified.
- **Confidence:** high.
- **Reuse:** adopt.

### PLT-010 Feature-detect same-document view transitions and scroll-driven animations, and respect reduced motion
- **Rule:** Call document.startViewTransition only when it exists, and wrap scroll-driven animations in @supports, keeping content visible if they never run.
- **Why:** Same-document view transitions are newly since 2025-10-14; scroll-driven animations only became newly on 2026-10-27 (Firefox 159), so much of the installed base lacks them [inference].
- **When it flips:** Never make content reachable only through an animation end state.
- **Values:** none.
- **Support/status:** see matrix.
- **Evidence:** S-01, T1, verified. Motion preferences are covered in the motion files of this set.
- **Confidence:** high.
- **Reuse:** adopt.

### PLT-011 Use fetchpriority, lazy iframes and content-visibility as performance hints that fail safely
- **Rule:** Set fetchpriority="high" on the one likely LCP image, loading="lazy" on below-the-fold iframes, and content-visibility: auto with contain-intrinsic-size on long off-screen sections.
- **Why:** These are hints; unsupported browsers ignore them. web.dev advises against prioritising more than one or two images (S-02) and lists content-visibility as a way to reduce rendering work for INP (S-03).
- **When it flips:** Never lazy-load the LCP image (S-02). content-visibility without an intrinsic size can cause scroll jumps [inference].
- **Values:** fetchpriority newly 2024-10-29; iframe lazy loading widely 2026-06-19; content-visibility newly 2025-09-15.
- **Support/status:** see matrix.
- **Evidence:** S-01, S-02, S-03, T1, verified.
- **Confidence:** high.
- **Reuse:** adopt.

### PLT-012 Add speculation rules only as a Chromium enhancement and keep server-side effects safe
- **Rule:** Add prefetch or prerender rules for likely next pages when the site is mostly static and GET requests have no side effects.
- **Why:** Speculation rules are `limited` (Chrome and Edge 109, no Firefox or Safari). OWASP notes that speculative navigation may send Fetch Metadata values that differ from the final navigation (S-05), so state-changing GET endpoints are a risk.
- **When it flips:** Do not prerender pages that trigger analytics, cart or login state on load.
- **Values:** none.
- **Support/status:** limited.
- **Evidence:** S-01 T1, S-05 T2, verified.
- **Confidence:** medium, browser behaviour is still evolving per S-05.
- **Reuse:** adapt.

### PLT-013 Feature-detect the Navigation API and keep History API paths
- **Rule:** Use window.navigation only after checking it exists; keep routing working through the History API.
- **Why:** The Navigation API became newly available on 2026-01-13 (Firefox 147, Safari 26.2).
- **When it flips:** Frameworks may already wrap this; follow the framework's router rather than adding a second one.
- **Values:** none.
- **Support/status:** newly since 2026-01-13.
- **Evidence:** S-01, T1, single-source.
- **Confidence:** high for status.
- **Reuse:** adopt.

## Conflicts

| Claim | Position A and sources | Position B and sources | Better supported and why |
|---|---|---|---|
| Anchor positioning availability | Limited availability as a feature (S-01 feature-level status) | Supported in Chrome 125, Firefox 147, Safari 26 (web.dev browser-support widgets, S-06) | Both are true. S-06 reports core properties, which S-01 marks newly since 2026-01-13; the feature-level status is lower because of position-anchor and other sub-features. Cite the property-level row. |
| Popover availability on iOS | Popover newly since 2025-01-27 with Safari 17 (S-01, desktop) | iOS needs 18.3 in the same dataset (S-01) | Not a contradiction but a platform split; the newly date is set by the last engine to ship (iOS 18.3). |
| @scope minimum Chrome version | Chrome 143 for full support (S-01) | Common practitioner claims that @scope shipped much earlier in Chromium | S-01, because it records full support of all compat keys; earlier versions had partial support [inference; earlier ship version not re-verified here]. |

## Popular but unsupported

- "Supported in all modern browsers": not a Baseline term and not checkable. Use the tier and date from S-01.
- "Anchor positioning is Chrome-only": outdated since 2026-01-13 for the core properties (S-01).
- "Cross-document view transitions work everywhere now": Firefox has no support in S-01; the feature is limited.
- "light-dark() needs a fallback": no longer needed for general audiences; widely since 2026-11-13 (S-01).

## Open questions

- Exact ship versions where Chrome or Safari had partial support before the versions shown (for example @scope). Settle by reading MDN browser-compat-data per compat key for the specific value used.
- Whether contrast-color() always returns a WCAG-compliant pair for every input. Settle with the CSS Color Level 5 specification text and a test page.
- Baseline status after 1 December 2026. Re-run with the latest web-features release or the webstatus.dev API.

## Sources

| S-ID | Title | Publisher/author | Published | Updated | Accessed | Tier | Licence | URL |
|---|---|---|---|---|---|---|---|---|
| S-01 | web-features 3.48.0 (data.json and README) | W3C WebDX Community Group (web-platform-dx) | 2026-11-26 (npm publish time) | 2026-11-26 | 2026-12-01 | T1 | Apache-2.0 | https://www.npmjs.com/package/web-features |
| S-02 | Optimize Largest Contentful Paint | web.dev, Philip Walton and Barry Pollard | 2020-04-30 | 2025-03-31 | 2026-12-01 | T1 | CC BY 4.0 (code Apache 2.0) | https://web.dev/articles/optimize-lcp |
| S-03 | Optimize Interaction to Next Paint | web.dev, Jeremy Wagner, Philip Walton, Barry Pollard | 2023-05-19 | 2025-09-02 | 2026-12-01 | T1 | CC BY 4.0 (code Apache 2.0) | https://web.dev/articles/optimize-inp |
| S-04 | Best practices for fonts | web.dev, Katie Hempenius and Barry Pollard | not shown | 2022-10-04 (pre-window, foundational: still the current Google guidance page) | 2026-12-01 | T1 | CC BY 4.0 (code Apache 2.0) | https://web.dev/articles/font-best-practices |
| S-05 | Cross-Site Request Forgery Prevention Cheat Sheet | OWASP Cheat Sheet Series | not shown | not shown | 2026-12-01 | T2 | CC BY-SA 4.0 | https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html |
| S-06 | Interop 2025: another year of web platform improvements | web.dev blog | not shown in excerpt | not shown | 2026-12-01 | T1 | not stated in excerpt | https://web.dev/blog/interop-2025 |

Note on S-06: seen through a search-result excerpt only; it is used solely to explain the conflict row and is not the evidence for any status. Treat it as an unverified lead.
