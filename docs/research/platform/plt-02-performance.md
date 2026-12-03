---
title: Keeping pages fast (Core Web Vitals, Lighthouse, images, fonts, JavaScript and third parties)
topic: performance
file: plt-02-performance.md
covers: Core Web Vitals thresholds and diagnosis, Lighthouse 12 and 13 changes including Agentic Browsing, image formats and markup, font loading, page-weight reference data and third-party facades
not_here: Baseline status of individual CSS and HTML features (plt-01-baseline-matrix.md); Content Security Policy, Subresource Integrity, Trusted Types, forms and framework versions (plt-03-security-frameworks.md)
window: 2023-12-01..2026-12-01
generated: 2026-12-01
source_count: 15
---

# Keeping pages fast

## Summary

- Abbreviations used: CWV = Core Web Vitals; LCP = Largest Contentful Paint; INP = Interaction to Next Paint; CLS = Cumulative Layout Shift; TTFB = Time to First Byte; FCP = First Contentful Paint; TBT = Total Blocking Time; CrUX = Chrome User Experience Report; RUM = Real User Monitoring; CDN = content delivery network; WOFF2 = Web Open Font Format 2; PWA = Progressive Web App; ARD = Agent Resource Discovery (Lighthouse audit name); WebMCP = Web Model Context Protocol (Chrome proposal).
- Pass thresholds at the 75th percentile of page loads: LCP up to 2500 ms, INP up to 200 ms, CLS up to 0.1; the same thresholds apply to mobile and desktop (PLT-020).
- Field data (CrUX or RUM) decides priorities; Lighthouse is a debugging tool with a single device, network and location (PLT-021).
- Fix LCP by subpart: the two "delay" subparts should each stay under about 10 percent of LCP; never lazy-load the LCP image (PLT-022).
- Lighthouse 12.0.0 (2024-04-22) removed the PWA category and performance budgets; 12.7.0 (2025-06-27) made insights the default view; Lighthouse 13.0.0 (2025-10-10) replaced most performance audits with insight audits without changing scoring; Lighthouse 13.3.0 (2026-05-07) added the experimental Agentic Browsing category (PLT-024 to PLT-026).
- Serve AVIF or WebP with a JPEG fallback; JPEG XL is still not Baseline (PLT-027).
- Lighter pages pass CWV more often: 57 percent of mobile home pages under 1 MB pass versus 30 percent at 5 MB or more (2025 Web Almanac, correlational) (PLT-037).
- No source in the window publishes evidence-based byte budgets per page type. The Web Almanac publishes distributions; the plugin should set budgets as a position in that distribution, not as invented absolute numbers (PLT-037).

## Findings

### PLT-020 Judge pages against the published Core Web Vitals thresholds at the 75th percentile
- **Rule:** Treat a page as passing a metric only when its 75th-percentile field value is within the "good" threshold, on mobile and desktop separately.
- **Why:** The thresholds combine perception research with achievability on real origins; the 75th percentile means three of four visits meet the target while limiting the effect of outliers (S-07).
- **When it flips:** Sites with very little traffic have no CrUX data; use RUM or treat lab data as a proxy and say so (S-02).
- **Values:** LCP good at or below 2500 ms, poor above 4000 ms; INP good at or below 200 ms, poor above 500 ms; CLS good at or below 0.1, poor above 0.25; percentile 75. Same thresholds for phone and desktop (S-07).
- **Support/status:** n/a.
- **Evidence:** S-07 (T1), S-02 (T1), S-03 (T1); verified.
- **Confidence:** high, two current Google pages agree.
- **Reuse:** adopt (CC BY 4.0).

### PLT-021 Prioritise field data and use Lighthouse only to diagnose
- **Rule:** Start every performance review from CrUX or RUM data; use lab tools to reproduce and fix what the field shows.
- **Why:** Lab runs use one device, one network and one location, a cold cache and no user interaction, so they miss back/forward cache restores, returning visitors, scroll-triggered layout shifts and real interaction timing (S-08). When Lighthouse and CrUX disagree, CrUX is likely the more accurate picture (S-02). CrUX reports a 28-day distribution (S-08).
- **When it flips:** Before launch there is no field data; lab data is then the only signal. Field data also excludes users who could not load the site at all (S-08).
- **Values:** CrUX window 28 days (S-08).
- **Support/status:** n/a.
- **Evidence:** S-08 (T1, pre-window foundational: last updated 2022-07-18, still the current Google explainer), S-02 (T1); verified.
- **Confidence:** high.
- **Reuse:** adopt.

### PLT-022 Diagnose LCP by its four subparts and remove the delays first
- **Rule:** Make the LCP resource discoverable in the initial HTML, give it high fetch priority, and keep both delay subparts small before compressing images further.
- **Why:** LCP equals TTFB plus resource load delay plus resource load duration plus element render delay, with no gaps. Shrinking an image does not help if the time moves to render delay (for example when JavaScript hides the element). Google's research says load duration is usually not the bottleneck (S-02).
- **When it flips:** Text LCP rendered with a system font has zero resource subparts; then TTFB and render-blocking CSS dominate (S-02).
- **Values:** Target shares on a well-optimised page: TTFB about 40 percent, resource load delay under 10 percent, resource load duration about 40 percent, element render delay under 10 percent; these are guidelines, not absolute times. Do not set fetchpriority="high" on more than one or two images (S-02).
- **Support/status:** fetchpriority Baseline newly available since 2024-10-29 (S-01).
- **Evidence:** S-02 (T1), S-01 (T1); single-source for the percentages.
- **Confidence:** high.
- **Reuse:** adopt.

### PLT-023 Diagnose INP by input delay, processing duration and presentation delay
- **Rule:** Find slow interactions in the field, reproduce them in the lab, then shorten whichever of the three subparts dominates: break up long tasks, yield after the visual update, avoid layout thrashing and keep the DOM small.
- **Why:** INP is the longest qualifying interaction of a visit (sometimes ignoring outliers); each subpart adds to it. Script evaluation during load lengthens input delay; large DOMs lengthen presentation delay; content-visibility can reduce rendering work (S-03). TBT, the lab proxy, ignores user timing and the mobile tap delay, so a page can have good TBT and poor INP (S-08).
- **When it flips:** Pages with almost no interactive elements may report little or no INP; do not optimise a metric that has no data [inference].
- **Values:** INP good at or below 200 ms (S-03). Without a mobile viewport declaration, browsers add a 300 ms tap delay that counts toward INP (S-08).
- **Support/status:** content-visibility newly available since 2025-09-15 (S-01).
- **Evidence:** S-03 (T1), S-08 (T1); verified.
- **Confidence:** high.
- **Reuse:** adopt.

### PLT-024 Know what Lighthouse 12 changed
- **Rule:** Do not expect a PWA score from Lighthouse 12 or later, and read performance advice from the Insights group rather than the old opportunity audits.
- **Why:** The default configuration of 11.7.1 contains a PWA category; 12.0.0 does not (S-09). The 12.0.0 changelog states the PWA category was removed following Chrome's updated installability criteria, and lists the removal of the budgets feature as a breaking change (S-18). An Insights group first appears in the config in 12.5.0 (S-09); 12.6.0 added a toggle to view insights, and 12.7.0 made insight audits the default view of the Performance category (S-18).
- **When it flips:** Tools pinned to Lighthouse 11 or earlier still show PWA scores and budgets; record the Lighthouse version with every report.
- **Values:** 12.0.0 published 2024-04-22; Node requirement 18.16 or later (S-09). Insights toggle in 12.6.0 (2025-04-28); insights default in 12.7.0 (2025-06-27) (S-18).
- **Support/status:** n/a.
- **Evidence:** S-09 (T1, package source inspected), S-18 (T1, official changelog), S-10 (T1); verified.
- **Confidence:** high, package source and changelog agree.
- **Reuse:** summarise-only.

### PLT-025 Know what Lighthouse 13 changed and what it did not
- **Rule:** Map old audit names to insight audits when reading Lighthouse 13 reports, and do not attribute score changes to the audit migration.
- **Why:** Lighthouse 13 removed the old audits from both the report and the JSON, replacing them with shared DevTools insights; scoring is unchanged because it is based on metrics, not audits (S-10). Removed without replacement: first-meaningful-paint, font-size, no-document-write, offscreen-images, preload-fonts, third-party-facades, uses-passive-event-listeners, uses-rel-preload (S-10).
- **When it flips:** CI scripts keyed on removed audit IDs will silently lose checks; migrate them.
- **Values:** 13.0.0 published 2025-10-10; Node 22.19 or later; Chrome 143 DevTools. Scored metric weights in 13.6.0, identical to 12.0.0: FCP 10, LCP 25, TBT 30, CLS 25, Speed Index 10 (S-09). Seventeen insight audits in the default config, including image-delivery-insight, lcp-discovery-insight, lcp-breakdown-insight, inp-breakdown-insight, cls-culprits-insight, font-display-insight, third-parties-insight (S-09).
- **Support/status:** latest release 13.6.0, published 2026-10-27 (S-09).
- **Evidence:** S-09 (T1), S-10 (T1); verified.
- **Confidence:** high.
- **Reuse:** summarise-only.

### PLT-026 Treat the Agentic Browsing category as experimental diagnostics, not a ranking signal
- **Rule:** Use the Agentic Browsing results to find accessibility-tree and layout-stability problems; do not promise visibility gains from llms.txt or WebMCP.
- **Why:** The category is defined in the default config from Lighthouse 13.3.0 onward and is absent in 13.2.0 (S-09). Google labels it experimental and based on proposed standards; it shows a pass ratio instead of a 0 to 100 score; audits cover WebMCP tools, an agent-relevant subset of accessibility checks, CLS and llms.txt (S-11). The ARD schema audit was added in 13.5.0 (S-09).
- **When it flips:** If a site deliberately exposes WebMCP tools, the WebMCP audits become a real correctness check.
- **Values:** Introduced in 13.3.0, published 2026-05-07; the changelog entry reads that the new category was added to the default config (S-18). ARD audit from 13.5.0, published 2026-09-18 on npm (changelog date 2026-09-17) (S-09, S-18). The category was disabled in PageSpeed Insights API calls in 13.4.0 and enabled through the PageSpeed Insights API in 13.4.1 (2026-07-20) (S-18). Requires Chrome 150 or later; WebMCP audits require the WebMCP origin trial (S-11).
- **Support/status:** experimental (S-11).
- **Evidence:** S-09 (T1), S-18 (T1), S-11 (T1); verified.
- **Confidence:** high for version and scoring facts.
- **Reuse:** summarise-only.

### PLT-027 Serve AVIF or WebP with a JPEG fallback; keep JPEG XL optional
- **Rule:** Offer AVIF and WebP through picture with type attributes or CDN content negotiation, with JPEG or PNG in the img fallback; add JPEG XL only as an extra source.
- **Why:** AVIF and WebP are Baseline widely available; JPEG XL is limited (no Edge in S-01). Unsupported types in picture are skipped (S-14).
- **When it flips:** For tiny images, icons and line art, SVG or PNG may be smaller than either modern format [inference].
- **Values:** AVIF newly 2024-01-25, widely 2026-07-25; WebP widely 2023-03-16; JPEG XL limited (Chrome 155, Firefox 158, Safari 17, no Edge) (S-01).
- **Support/status:** as above.
- **Evidence:** S-01 (T1), S-14 (T1); verified.
- **Confidence:** high.
- **Reuse:** adopt.

### PLT-028 Use srcset with sizes for resolution switching and picture for art direction or format choice
- **Rule:** Use img with srcset width descriptors and sizes when only the resolution changes; use picture with media conditions only when the crop changes, or with type when offering formats.
- **Why:** The browser chooses among srcset candidates from the slot width given by the first matching sizes condition; x-descriptors suffice for fixed-size images; picture handles art direction and needs an img fallback with src and alt. Do not combine media on source with media conditions in sizes (S-14).
- **When it flips:** sizes="auto" for lazy images is not Baseline (S-01: sizes-auto limited); do not rely on it.
- **Values:** srcset and sizes widely since 2019-09-27; picture widely since 2018-09-21 (S-01).
- **Support/status:** as above.
- **Evidence:** S-14 (T1), S-01 (T1); verified.
- **Confidence:** high.
- **Reuse:** adapt (MDN content is CC BY-SA 2.5).

### PLT-029 Reserve space for every image, iframe and embed
- **Rule:** Put width and height attributes on img and iframe (and on source elements in art-directed picture) and set height: auto in CSS; use aspect-ratio for containers whose content arrives late.
- **Why:** Images and iframes without dimensions are a common cause of layout shift, often after scrolling where lab tests miss it (S-08). Lighthouse 13 kept unsized-images as a separate diagnostic (S-10).
- **When it flips:** Content of unknown height (third-party embeds) cannot be fully reserved; reserve the most likely height and accept residual risk, which is why CLS "good" is 0.1 rather than 0.05 (S-07).
- **Values:** aspect-ratio widely since 2024-03-20 (S-01).
- **Support/status:** as above.
- **Evidence:** S-08, S-10, S-07, S-01 (all T1); verified.
- **Confidence:** high.
- **Reuse:** adopt.

### PLT-030 Use an image CDN when images are many, user-supplied or need several formats and sizes
- **Rule:** Adopt an image CDN, preferably proxied through the site's own origin, when hand-producing variants is impractical; otherwise generate variants at build time.
- **Why:** Image CDNs generate size, density, format and compression variants on request and can pick formats per browser; a third-party domain adds connection cost on the LCP path, which proxying avoids (S-12, S-02).
- **When it flips:** A small static site with a handful of images gains little; build-time generation is simpler and free [inference].
- **Values:** Reported savings of 40 to 80 percent in image bytes (S-12, sourced to a conference video; single-source, pre-window).
- **Support/status:** n/a.
- **Evidence:** S-12 (T1, pre-window foundational: last updated 2019-08-14, no newer Google page found), S-02 (T1); single-source for the savings figure.
- **Confidence:** medium.
- **Reuse:** summarise-only.

### PLT-031 Choose font-display from the role of the font
- **Rule:** Use font-display: optional when performance and stability matter most, swap when the brand font must appear and can be delivered early, and avoid block except for short brand text.
- **Why:** Without font-display, Chromium and Firefox hide text for up to 3 s and Safari indefinitely. optional delays text at most 100 ms and never swaps late, so it causes no font-swap layout shift; swap shows text immediately but can shift when the font arrives (S-04).
- **When it flips:** Icon fonts behave badly with any fallback; replace them with SVG (S-04).
- **Values:** block: 2 to 3 s block, infinite swap; swap: 0 ms block, infinite swap; fallback: 100 ms block, 3 s swap; optional: 100 ms block, no swap (S-04).
- **Support/status:** font-display widely since 2022-07-15 (S-01).
- **Evidence:** S-04 (T1, pre-window foundational: last updated 2022-10-04, still the current Google page), S-01; verified.
- **Confidence:** high.
- **Reuse:** adopt.

### PLT-032 Get fonts discovered early by inlining @font-face; preload only the one or two critical files
- **Rule:** Put @font-face declarations in a style element in the head; preload a font only when it is referenced from an external stylesheet and is needed for above-the-fold text.
- **Why:** A font downloads only when used styling references it, so late stylesheets delay fonts. Preload competes with other resources and ignores unicode-range (S-04). Lighthouse 13 removed both preload-fonts and uses-rel-preload, citing the risk of over-recommending (S-10).
- **When it flips:** When fonts come from a third-party origin, preconnect to it (with crossorigin for the font origin) (S-04).
- **Values:** none.
- **Support/status:** n/a.
- **Evidence:** S-04, S-10 (T1); verified.
- **Confidence:** high.
- **Reuse:** adopt.

### PLT-033 Ship WOFF2 only, subset by script, and confirm the licence allows it
- **Rule:** Serve WOFF2, split by unicode-range for the scripts the content uses, and check the font licence before subsetting or self-hosting.
- **Why:** WOFF2 uses Brotli and compresses about 30 percent better than WOFF; Latin fonts hold roughly 100 to 1000 glyphs while CJK fonts can exceed 10,000 (S-04). Self-hosting is not automatically faster; it needs a CDN and HTTP/2 to beat third-party hosting (S-04).
- **When it flips:** Pages in several scripts need several subsets; one large file is worse.
- **Values:** median font bytes 122 KB on mobile home pages, median 4 font requests (S-13).
- **Support/status:** n/a.
- **Evidence:** S-04, S-13; verified.
- **Confidence:** high.
- **Reuse:** adopt.

### PLT-034 Use a variable font only when the design needs several weights or styles
- **Rule:** Choose a variable font when three or more static weights or styles would otherwise load; otherwise load the static files actually used [the three-file trigger is an inference].
- **Why:** A variable font replaces several files but is larger than any single static file (S-04).
- **When it flips:** If only regular and bold are used, two static files are usually smaller [inference].
- **Values:** none.
- **Support/status:** font-variation-settings widely since 2021-03-05 (S-01).
- **Evidence:** S-04 (T1), S-01; single-source for the trade-off.
- **Confidence:** medium.
- **Reuse:** adapt.

### PLT-035 Match fallback font metrics to reduce font-swap layout shift
- **Rule:** Define a fallback @font-face on a local system font with size-adjust, and add ascent-override, descent-override and line-gap-override, so fallback and web font occupy the same space.
- **Why:** Font swaps shift layout when fallback and web font take up different space (S-04). size-adjust works everywhere; the overrides do not work in Safari (S-01).
- **When it flips:** With font-display: optional the swap rarely happens on first view, so the gain is smaller.
- **Values:** size-adjust widely since 2026-03-18; overrides limited (Chrome 87, Firefox 89) (S-01).
- **Support/status:** as above.
- **Evidence:** S-04, S-01 (T1); verified.
- **Confidence:** high.
- **Reuse:** adopt.

### PLT-036 Use the 2025 Web Almanac distributions as the reference for "typical" page weight
- **Rule:** Compare a page's bytes against the Web Almanac percentiles for its device and page type before calling it heavy or light.
- **Why:** These are the most recent large-sample measurements (July 2025 crawl) (S-13).
- **When it flips:** Almanac bytes for JavaScript are compressed transfer sizes and exclude inline scripts; compare like with like (S-13).
- **Values (all from S-13):** median mobile home page 2,559 KB (desktop 2,862 KB). Median mobile home page by type: HTML 22 KB, CSS 77 KB, fonts 122 KB, JavaScript 632 KB, images 911 KB; mobile inner pages: images 354 KB, JavaScript 660 KB. All-pages total weight, mobile: p10 516 KB, p25 1,127 KB, p50 2,164 KB, p75 4,119 KB, p90 8,337 KB. JavaScript per page, mobile: p10 89 KB, p25 270 KB, p50 646 KB, p75 1,233 KB, p90 1,910 KB. Unused JavaScript (uncompressed) median 251 KB mobile. Median requests 72 mobile, of which 22 JavaScript. 98.1 percent of pages request at least one JavaScript file.
- **Support/status:** n/a.
- **Values, 2024 comparison (S-19):** median JavaScript 558 KB mobile and 613 KB desktop (up 14 percent on the previous edition); unused JavaScript 206 KB, about 44 percent of bytes, at the mobile median; 22 JavaScript requests at the mobile median. Field INP: mobile 100 ms at the median and 150 ms at p75; 275 ms at p90. Lab: the median mobile page has 14 long tasks totalling 2,366 ms.
- **Evidence:** S-13 (T2), S-19 (T2); verified. 2024 and 2025 figures come from different chapters and queries, so year-on-year differences are indicative only [inference].
- **Confidence:** high for the numbers as published.
- **Reuse:** adapt (Almanac repository is Apache-2.0).

### PLT-037 Set page-weight and JavaScript budgets as a position in the distribution, not a borrowed number
- **Rule:** Set each page type's budget from its real content and aim to sit below the web's median for that page type; flag any page above the 75th percentile for review.
- **Why:** No T1 or T2 source in the window publishes evidence-based byte budgets per page type; the Almanac reports distributions only (S-13). Absolute budgets copied from blogs would be invented precision, which conflicts with the plugin principle on not inventing claims [inference]. The Almanac does show that lighter pages pass CWV more often, which supports aiming low (S-13). Lighthouse no longer enforces budgets since 12.0.0 removed the feature (S-18), so a budget needs another check in the build [inference].
- **When it flips:** A product with field data can set budgets from its own CWV correlation, which is stronger evidence than any web-wide percentile. The weight-to-CWV relationship is a correlation in CrUX-eligible (more popular) pages, not proof that removing bytes alone fixes CWV (S-13).
- **Values:** mobile JavaScript median 646 KB and p75 1,233 KB; total mobile page median 2,164 KB and p75 4,119 KB (S-13). CWV assessment pass rate by home page weight: mobile 57 percent under 1 MB versus 30 percent at 5 MB or more; desktop 70 percent versus 38 percent; 2 to 3 MB range 53 percent mobile and 63 percent desktop. Desktop inner pages: 79 percent under 1 MB versus 50 percent at 5 MB or more (S-13).
- **Support/status:** n/a.
- **Evidence:** S-13 (T2), S-18 (T1); the budget method is inference.
- **Confidence:** medium, the method is reasoned; the correlation data is measured.
- **Reuse:** adapt.

### PLT-038 Use facades for heavy embeds that are not the page's primary task
- **Rule:** Load chat widgets, video players and maps as a static placeholder that loads the real embed on interaction, when the embed is below the fold or optional.
- **Why:** Bytes for an embed the user never opens are never requested (S-13). In the 2025 crawl (run with Lighthouse 12), 41 percent of mobile and 77 percent of desktop home pages could have benefited from facades (S-13).
- **When it flips:** When the embed is the main content (a video page, a store locator), load it directly; facades can add a perceptible delay and a second tap for video (S-13). Lighthouse 13 no longer audits facades, so absence of a warning proves nothing (S-10).
- **Values:** 41 percent mobile home pages, 77 percent desktop home pages, 46 percent mobile inner pages, 74 percent desktop inner pages flagged (S-13).
- **Support/status:** third-party-facades audit removed in Lighthouse 13 (S-10).
- **Evidence:** S-13 (T2), S-10 (T1); verified.
- **Confidence:** high.
- **Reuse:** summarise-only.

### PLT-039 Count analytics and tag managers as page weight and main-thread work
- **Rule:** Load analytics asynchronously after consent, keep one analytics tool per purpose, and measure its INP cost in the field.
- **Why:** Third-party scripts add both bytes and main-thread work, and long tasks during load lengthen INP input delay (S-03, S-13). The 2025 Almanac describes tag managers as scripts that tend to load many other scripts and consent providers as usually loaded on the critical path (S-20).
- **When it flips:** Server-side tracking moves requests through the first-party domain; the Almanac then counts them as first party, so they disappear from third-party statistics without necessarily disappearing from the page (S-20).
- **Values:** at least 90 percent of pages use one or more third parties; median 16 third-party domains per page; googletagmanager.com and google-analytics.com are among the top ten third-party domains; median inclusion-chain depth 3 (third parties loading further third parties) (S-20). Per-tool byte or INP cost: not found in any T1 or T2 source opened.
- **Support/status:** n/a.
- **Evidence:** S-03, S-13, S-20; the per-tool cost remains an open question.
- **Confidence:** low for any quantified claim.
- **Reuse:** adapt.

## Conflicts

| Claim | Position A and sources | Position B and sources | Better supported and why |
|---|---|---|---|
| Median mobile home page weight in 2025 | 2,362 KB (S-13, page-weight-over-time paragraph) | 2,559 KB (S-13, Figure 14.1 description and Figure 14.7) | Both come from the same chapter. Use 2,559 KB, which matches the figure data and the per-type breakdown; the 2,362 KB sentence is internally inconsistent [inference]. |
| Lighthouse 13 removed Speed Index | Claimed in an aggregator summary (daily.dev, excluded tier) | Speed Index is still a scored metric with weight 10 in 13.6.0 (S-09) and scoring is unchanged (S-10) | Position B: verified in the package source and official blog. |
| Self-hosting fonts is always faster | Common advice | S-04: self-hosting needs a CDN and HTTP/2 to win; an earlier Almanac found third-party fonts rendered faster | S-04, which is T1 and cites measured data. |
| Median mobile home page weight label | Featured statistic: 2,164 KB is "the median weight of a mobile home page" (S-13 chapter front matter) | Figure 14.3 data: 2,164 KB is the median of all mobile pages; home pages are 2,559 KB (S-13) | The figure data; the featured label is mislabelled. |
| CLS measurement window | S-13 describes CLS as measuring shifts during the first five seconds of load | S-08: field CLS covers unexpected shifts throughout the page's lifespan | S-08 (T1, the metric owner); do not reuse S-13's definition. |
| Unused JavaScript share in 2024 | 47 percent (S-19 featured statistic) | 44 percent, 206 KB (S-19 body text) | Unresolved within the source; cite the body figure with its byte value. |
| Agentic Browsing in the PageSpeed Insights API | A third-party scraper listing says the API does not expose it (excluded tier) | Changelog: enabled via the PageSpeed Insights API in 13.4.1 (S-18) | S-18, the primary changelog. |
| Lab versus field priority | Some workflows optimise Lighthouse score first | S-02 and S-08: field data should set priorities | S-02 and S-08 (T1). |

## Popular but unsupported

- "A Lighthouse score of 100 means a fast site": Lighthouse is one lab run; field CWV decide (S-08, S-02).
- "Adding llms.txt improves AI or search visibility": Lighthouse checks llms.txt only in an experimental, unscored-style category aimed at browser agents (S-11). No T1 source in this research supports a ranking effect.
- "Lazy-load every image": never for the LCP image; it always adds resource load delay (S-02). Lighthouse 13 also removed offscreen-images because the browser already deprioritises them (S-10).
- "Preload all fonts": preload competes for bandwidth and ignores unicode-range (S-04); Lighthouse removed its preload audits (S-10).
- "Keep JavaScript under X KB" with a single universal number: not found in any T1 or T2 source in the window (PLT-037).

## Open questions

- Resolved in this revision: Lighthouse insights default (12.7.0), CWV pass rates by page weight (S-13), 2024 JavaScript figures (S-19), third-party prevalence (S-20). The 2025 Web Almanac has no JavaScript chapter (absent from its table of contents and its source repository).
- Quantified cost of common analytics and tag-manager setups on INP and bytes: still not found in T1 or T2 sources. Settle with a controlled lab comparison or the third-party-web dataset that the Almanac uses for categories.
- Current CrUX status of LCP subparts and resource types (S-02 refers to a February 2025 CrUX post). Settle with the CrUX release notes.
- Whether 2024 and 2025 JavaScript medians are comparable (different chapters, queries and possibly page sets). Settle by reading both SQL queries linked from the chapters.

## Sources

| S-ID | Title | Publisher/author | Published | Updated | Accessed | Tier | Licence | URL |
|---|---|---|---|---|---|---|---|---|
| S-01 | web-features 3.48.0 (data.json and README) | W3C WebDX Community Group | 2026-11-26 | 2026-11-26 | 2026-12-01 | T1 | Apache-2.0 | https://www.npmjs.com/package/web-features |
| S-02 | Optimize Largest Contentful Paint | web.dev, Philip Walton, Barry Pollard | 2020-04-30 | 2025-03-31 | 2026-12-01 | T1 | CC BY 4.0 | https://web.dev/articles/optimize-lcp |
| S-03 | Optimize Interaction to Next Paint | web.dev, Jeremy Wagner, Philip Walton, Barry Pollard | 2023-05-19 | 2025-09-02 | 2026-12-01 | T1 | CC BY 4.0 | https://web.dev/articles/optimize-inp |
| S-04 | Best practices for fonts | web.dev, Katie Hempenius, Barry Pollard | not shown | 2022-10-04 | 2026-12-01 | T1 (pre-window, foundational) | CC BY 4.0 | https://web.dev/articles/font-best-practices |
| S-07 | How the Core Web Vitals metrics thresholds were defined | web.dev, Bryan McQuade, Barry Pollard | 2020-05-21 | 2025-05-07 | 2026-12-01 | T1 | CC BY 4.0 | https://web.dev/articles/defining-core-web-vitals-thresholds |
| S-08 | Why lab and field data can be different (and what to do about it) | web.dev, Philip Walton | not shown | 2022-07-18 | 2026-12-01 | T1 (pre-window, foundational) | CC BY 4.0 | https://web.dev/articles/lab-and-field-data-differences |
| S-09 | lighthouse npm package, versions 11.7.1, 12.0.0, 12.3.0, 12.5.0 to 12.8.2, 13.0.0 to 13.6.0 (core/config/default-config.js, package.json, publish times) | GoogleChrome Lighthouse team | per version (see findings) | 2026-10-27 (13.6.0) | 2026-12-01 | T1 | Apache-2.0 | https://www.npmjs.com/package/lighthouse |
| S-10 | What's new in Lighthouse 13 | Chrome for Developers, Barry Pollard, Connor Clark | 2025-10-10 | not shown | 2026-12-01 | T1 | not shown in markdown export (Google developer pages are normally CC BY 4.0 [inference]) | https://developer.chrome.com/blog/lighthouse-13-0 |
| S-11 | Agentic Browsing category: scoring | Chrome for Developers (Lighthouse docs) | not shown | not shown | 2026-12-01 | T1 | not stated in export | https://developer.chrome.com/docs/lighthouse/agentic-browsing/scoring |
| S-12 | Use image CDNs to optimize images | web.dev, Jeremy Wagner, Katie Hempenius, Barry Pollard | not shown | 2019-08-14 | 2026-12-01 | T1 (pre-window, foundational) | CC BY 4.0 | https://web.dev/articles/image-cdns |
| S-13 | The 2025 Web Almanac: Page Weight (DOI 10.5281/zenodo.18246723) | HTTP Archive, Richard Barret, Jamie Indigo | 2026-01-15 | 2026-01-16 | 2026-12-01 | T2 | Apache-2.0 (repository licence; chapter source read from GitHub) | https://almanac.httparchive.org/en/2025/page-weight |
| S-14 | Using responsive images in HTML | MDN Web Docs, MDN contributors | not shown | 2025-11-06 | 2026-12-01 | T1 | CC BY-SA 2.5 | https://developer.mozilla.org/en-US/docs/Web/HTML/Guides/Responsive_images |
| S-18 | Lighthouse changelog (changelog.md, entries 12.0.0 to 13.6.0) | GoogleChrome Lighthouse team | per entry | 13.6.0 entry dated 2026-10-27 | 2026-12-01 | T1 | Apache-2.0 | https://github.com/GoogleChrome/lighthouse/blob/main/changelog.md |
| S-19 | The 2024 Web Almanac: JavaScript (chapter source) | HTTP Archive | not shown in source file (2024 edition) | not shown | 2026-12-01 | T2 | Apache-2.0 (repository licence) | https://almanac.httparchive.org/en/2024/javascript |
| S-20 | The 2025 Web Almanac: Third Parties (chapter source) | HTTP Archive | not shown in source file (2025 edition) | not shown | 2026-12-01 | T2 | Apache-2.0 (repository licence) | https://almanac.httparchive.org/en/2025/third-parties |
