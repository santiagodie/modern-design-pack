---
title: Audit method, automated tool coverage, headless manual protocols, reporting and severity
topic: accessibility
file: a11y-04-audit-method-tools.md
covers: What automated tools can and cannot detect, with independent and vendor coverage figures; manual protocols a model with a headless browser can run (keyboard pass, accessibility tree snapshots, reflow, resize, text spacing, forced colors, reduced motion); what needs a human with a screen reader; most common real failures; sampling for a 3-page read-only audit; how to word probable failures without legal conclusions; severity grading.
not_here: Criterion-by-criterion WCAG 2.2 detail and alt text (a11y-01); component patterns and cognitive guidance (a11y-02); law and statements (a11y-03).
window: 2023-12-01..2026-12-01
generated: 2026-12-01
source_count: 11
---

# Audit method, automated tool coverage, headless manual protocols, reporting and severity

Abbreviations used: WCAG (Web Content Accessibility Guidelines), SC (success criterion), WCAG-EM (WCAG Evaluation Methodology), ARIA (Accessible Rich Internet Applications), AT (assistive technology), DOM (Document Object Model), CSS (Cascading Style Sheets), GDS (UK Government Digital Service), WAVE (WebAIM's evaluation tool), DOJ (US Department of Justice), CAPTCHA (Completely Automated Public Turing test to tell Computers and Humans Apart).

## Summary

- Automated tools detect a subset of WCAG failures; a clean automated result never means accessible or conformant. WebAIM, Lighthouse and DOJ all say so.
- Coverage figures depend on how they are counted: Deque says axe-core finds on average 57% of WCAG issues (vendor claim, weighted by issue volume); GDS's independent test pages show axe detecting 41 of 142 distinct failure types (28.9%) in its published dataset. Report neither as "the" coverage number.
- Lighthouse's accessibility audits run axe-core (Lighthouse 13.6.0 depends on axe-core 4.14.1), so running both does not double coverage.
- Six failure types account for 96% of errors WAVE detects on the top million home pages (2026): low contrast, missing alt, missing labels, empty links, empty buttons, missing document language. Check these first.
- A headless browser can run real manual protocols: keyboard tab pass, accessibility tree snapshots (Playwright aria snapshots), reflow at 320 CSS px, text resize 200%, text spacing overrides, forced colors and reduced motion emulation.
- Screen reader behaviour, live announcements, real AT and browser combinations, and judgement of meaning (alt quality, instructions, error messages) need a human.
- With at most 3 pages, the audit cannot make a WCAG conformance claim; it reports probable failures per SC, "needs review" items and untested scope, with no aggregate score.
- Severity is graded by user impact and by whether the issue blocks an essential task; the vocabulary can borrow the WCAG 3 draft tags (harm, risk, barrier, friction) as a plugin convention, not a standard.

## Findings

### A11Y-301 Automated results are evidence, not verdicts

- **Rule:** Present automated output as "detected issues" and "not detected by automated checks", never as "accessible", "compliant" or a pass of WCAG.
- **Why:** WebAIM states all automated tools have limitations and absence of detected errors does not show a page is accessible or conformant (S-01). Lighthouse's own category text says automatic detection finds only a subset and does not guarantee accessibility (S-04). DOJ guidance: a clean report does not necessarily mean accessible, and some reported errors do not necessarily mean barriers (S-10).
- **When it flips:** none.
- **Values:** none.
- **Support/status:** n/a.
- **Evidence:** S-01 (T2), S-04 (T1, tool's own docs), S-10 (T1); verified.
- **Confidence:** high.
- **Reuse:** summarise-only.

### A11Y-302 Coverage numbers: count method matters

- **Rule:** When stating tool coverage, give the figure with its counting method and source type, or do not give one.
- **Why:** axe-core's README claims it finds "on average 57% of WCAG issues automatically" and returns "incomplete" for items needing manual review; this is a vendor claim by Deque, based on issue volume in Deque's own data (S-03). GDS's independent test suite of 142 distinct failure types (results in tests.json) records axe as detecting 41 (28.9%); the best tool in that dataset, SortSite, detected 57 (40.1%) (S-05, computed from the published data). The GDS suite counts types of failure once each, regardless of how common they are; Deque's figure weights by occurrence [inference from the two methods].
- **When it flips:** If an independent, recent study with a stated method appears, prefer it (Open questions).
- **Values:** 57% (vendor, volume-weighted); 28.9% of 142 failure types for axe, 40.1% for SortSite (independent, type-counted, results largely from the 2017 study with later contributions).
- **Support/status:** n/a.
- **Evidence:** S-03 (T1 for the tool's own claims, vendor), S-05 (T2); conflicting.
- **Confidence:** medium.
- **Reuse:** summarise-only (S-05 data MIT licence).

### A11Y-303 Which engine to run

- **Rule:** Run one rules engine (axe-core) on each page in its rendered state, and treat its "incomplete" results as needs-review items; do not add Lighthouse as a second opinion for coverage.
- **Why:** Lighthouse 13.6.0 declares axe-core 4.14.1 as a dependency, and its configuration lists 10 manual-only accessibility audits it cannot automate (S-04). axe-core covers WCAG 2.0, 2.1 and 2.2 A, AA and AAA rules plus best practices, and reports uncertain results as "incomplete" (S-03).
- **When it flips:** A second engine with different rules (for example WAVE, which the WebAIM Million uses) may add detections; label each finding with the engine that produced it [inference from S-01 and S-05 showing different detection sets].
- **Values:** axe-core 4.14.1; Lighthouse 13.6.0 (S-03, S-04, GitHub main/develop at access).
- **Support/status:** n/a.
- **Evidence:** S-03, S-04; T1 (tool repositories); verified.
- **Confidence:** high.
- **Reuse:** link.

### A11Y-304 Check the most common real failures first

- **Rule:** Order the audit by prevalence: low-contrast text, missing alt text, unlabeled form inputs, empty links, empty buttons, missing page language.
- **Why:** These six account for 96% of errors WAVE detected on the top 1,000,000 home pages in February 2026, and have been the top six for 7 years (S-01).
- **When it flips:** For applications behind login or with complex widgets, interaction failures (A11Y-313) may matter more than home-page prevalence.
- **Values (S-01, 2026):** 95.9% of home pages had detected WCAG 2 failures (94.8% in 2025); 56.1 errors per page on average; low contrast on 83.9% (34 instances per page on average); missing alt on 53.1%; missing labels on 51% (33.1% of inputs unlabeled); empty links 46.3%; empty buttons 30.6%; missing language 13.5%; 10.8% of images with alt had questionable or repetitive alt; 41.8% of pages skipped heading levels; 1 in 10 skip links broken.
- **Support/status:** n/a.
- **Evidence:** S-01; T2; single-source (largest available dataset).
- **Confidence:** high.
- **Reuse:** link (WebAIM copyright; cite figures, do not copy tables).

### A11Y-305 ARIA volume as a risk signal

- **Rule:** When a page has heavy ARIA or custom widgets (especially `role="menu"`), raise the priority of manual keyboard and tree checks.
- **Why:** In 2026, pages with ARIA averaged 59.1 errors versus 42 without; more ARIA attributes correlated with more errors; 22% of ARIA menus introduced barriers through missing markup or interactions. WebAIM notes this is correlation, partly due to complexity (S-01).
- **When it flips:** Correlation only; do not penalise correct ARIA.
- **Values:** 133 ARIA attributes per page on average, 27% more than 2025 (S-01).
- **Support/status:** n/a.
- **Evidence:** S-01; T2; single-source.
- **Confidence:** medium (correlational).
- **Reuse:** link.

### A11Y-306 What automation cannot decide

- **Rule:** Mark as "needs human judgement": alt text meaning, link and button purpose in context, heading and reading order meaning, instructions and error message clarity, consistent help placement across pages, cognitive load, CAPTCHA alternatives, and whether a drag or authentication flow has an alternative.
- **Why:** Lighthouse lists audits it cannot automate (S-04); WCAG-EM says evaluators may use techniques and failures but must judge each SC, and that the methodology alone usually does not produce conformance claims (S-08). Detail per criterion is in a11y-01.
- **When it flips:** Mechanical checks (file-name alt text, empty accessible name) can be definite.
- **Values:** Lighthouse: 10 manual audits in default config (S-04).
- **Support/status:** n/a.
- **Evidence:** S-04, S-08; T1; list composition is [inference].
- **Confidence:** medium.
- **Reuse:** adapt.

### A11Y-307 Keyboard-only pass (headless)

- **Rule:** For each page and each breakpoint tested, press Tab from the top to the end and back with Shift+Tab, recording for each stop: element, accessible name, whether focus is visible, whether it is fully or partly covered by sticky content, and whether focus can leave every component; then operate each interactive component with Enter, Space, Escape and arrows as its pattern requires.
- **Why:** Covers SC 2.1.1 Keyboard, 2.1.2 No Keyboard Trap, 2.4.3 Focus Order, 2.4.7 Focus Visible, 2.4.11 Focus Not Obscured (a11y-01) and APG keyboard models (a11y-02) [inference: protocol assembled from those criteria].
- **When it flips:** Do not submit forms or trigger purchases (read-only); record such steps as "not exercised".
- **Values:** none.
- **Support/status:** n/a.
- **Evidence:** [inference] built on a11y-01 and a11y-02 sources.
- **Confidence:** medium (protocol, not a published standard).
- **Reuse:** adapt.

### A11Y-308 Accessibility tree snapshot

- **Rule:** Capture an aria snapshot of each page (and of each opened widget) and check: every link and button has a meaningful name; headings form a sensible outline; landmarks exist; form fields have names; states (`expanded`, `checked`, `pressed`, `selected`, `disabled`, `level`) change when the widget is operated.
- **Why:** Playwright aria snapshots give a YAML representation of the accessibility tree with role, accessible name and attributes such as checked, disabled, expanded, invalid, level, pressed, required, selected; templates can match partially and use regular expressions (S-06). Headings are the first method 71.6% of screen reader users use to find information on long pages, and 88.8% find heading levels very or somewhat useful (S-02).
- **When it flips:** The snapshot shows the browser's accessibility tree, not what a given screen reader announces; announcement problems still need A11Y-313 [inference].
- **Values:** none.
- **Support/status:** Playwright feature documented on main branch (S-06).
- **Evidence:** S-02 (T2), S-06 (T1 tool docs); verified.
- **Confidence:** high for capability; medium for sufficiency.
- **Reuse:** link (Playwright docs; code examples Apache 2.0 per repo, not checked).

### A11Y-309 Reflow (SC 1.4.10)

- **Rule:** Load each page at a viewport width of 320 CSS px and flag content that needs horizontal scrolling or loses information or function, except parts that need two-dimensional layout.
- **Why:** SC 1.4.10 requires no two-dimensional scrolling at a width equivalent to 320 CSS px; this equals a 1280 CSS px window at 400% zoom; maps, diagrams, video, games, presentations, data tables and toolbars kept in view are exceptions (S-07).
- **When it flips:** Horizontally scrolling content (vertical writing) is tested at a height of 256 CSS px (1024 at 400%) (S-07). A data table may scroll; its cells may not overflow (S-07 Understanding).
- **Values:** 320 CSS px; 256 CSS px; 400% (S-07).
- **Support/status:** WCAG 2.1 and 2.2 AA.
- **Evidence:** S-07; T1; verified.
- **Confidence:** high. Setting the viewport to 320 px approximates but is not identical to browser zoom [inference]; also test 1280 px at deviceScaleFactor or zoom if possible.
- **Reuse:** summarise-only.

### A11Y-310 Resize text 200% (SC 1.4.4)

- **Rule:** Zoom or scale text to 200% and flag clipped, overlapping or hidden text and controls.
- **Why:** Text, except captions and images of text, must resize to 200% without assistive technology and without loss of content or function (S-07).
- **When it flips:** Responsive layouts may reduce CSS font size at narrow widths as long as 200% enlargement is still achievable (S-07 Understanding).
- **Values:** 200% (S-07).
- **Support/status:** WCAG 2.0 to 2.2 AA.
- **Evidence:** S-07; T1; verified.
- **Confidence:** high.
- **Reuse:** summarise-only.

### A11Y-311 Text spacing override (SC 1.4.12)

- **Rule:** Inject a stylesheet setting line height 1.5, paragraph spacing 2 em, letter spacing 0.12 em and word spacing 0.16 em on all text, change nothing else, and flag clipped, overlapping or truncated text or controls.
- **Why:** SC 1.4.12 requires no loss of content or functionality when users set those four values; authors need not use them by default (S-07).
- **When it flips:** Languages or scripts that do not use one of these properties conform using only the properties that exist for them (S-07).
- **Values:** line height at least 1.5 times font size; paragraph spacing at least 2 times; letter spacing at least 0.12 times; word spacing at least 0.16 times (S-07).
- **Support/status:** WCAG 2.1 and 2.2 AA.
- **Evidence:** S-07; T1; verified.
- **Confidence:** high.
- **Reuse:** summarise-only.

### A11Y-312 Forced colors and reduced motion

- **Rule:** Emulate `forced-colors: active` and check that focus indicators, icons, borders of controls and state indications remain visible; emulate `prefers-reduced-motion: reduce` and check that non-essential motion stops.
- **Why:** Playwright `page.emulateMedia` supports `forcedColors` and other media features (S-06). Both media features are Baseline widely available (forced-colors since 2025-03-12; prefers-reduced-motion since 2022-07-15) (S-09).
- **When it flips:** Emulation in a headless engine may not reproduce Windows contrast themes exactly; confirm visually important cases manually [inference].
- **Values:** Baseline dates as above (S-09).
- **Support/status:** forced-colors: widely available (low 2022-09-12, high 2025-03-12); prefers-reduced-motion: widely available (low 2020-01-15, high 2022-07-15) (S-09).
- **Evidence:** S-06, S-09; T1; verified.
- **Confidence:** medium (emulation fidelity unverified).
- **Reuse:** link.

### A11Y-313 What needs a human with a screen reader

- **Rule:** Mark as "requires screen reader testing" any custom widget (menu, tabs, combobox, dialog, carousel), live updates and status messages, CAPTCHA flows, and anything where the accessible name exists but its spoken result is uncertain; recommend at least NVDA or JAWS on Windows and VoiceOver on iOS.
- **Why:** Users rank CAPTCHA first and "interactive elements like menus, tabs and dialogs do not behave as expected" second among problems; screens changing unexpectedly is fourth (S-02). Users run many AT and browser combinations: JAWS with Chrome 24.7%, NVDA with Chrome 21.3%, JAWS with Edge 11.4%, NVDA with Firefox 10.0%, VoiceOver with Safari 7.0%; 71.6% use more than one desktop screen reader; 91.3% use a screen reader on mobile, 70.6% on iOS (S-02). APG itself warns its examples need AT testing (a11y-02).
- **When it flips:** If the project has no custom widgets, the human screen reader pass can be shorter [inference].
- **Values:** Survey #10: 1,539 responses, December 2023 to January 2024, uncontrolled sample (S-02).
- **Support/status:** n/a.
- **Evidence:** S-02; T2; single-source.
- **Confidence:** high for the user data; recommended AT set is [inference].
- **Reuse:** link.

### A11Y-314 Scope and sampling for a 3-page audit

- **Rule:** Choose the 3 pages to cover common views and essential functionality (for example home, a content page, and the main task page such as a form or product page), state them in the report, and state that the result is not a conformance evaluation of the whole site.
- **Why:** WCAG-EM 2 asks for a structured sample reflecting common views, essential functionality, types of samples and technologies, plus a random sample of 10% of the structured set, compared afterwards (S-08). With 3 pages a random 10% is less than one page [inference], and WCAG-EM states the methodology alone usually does not result in conformance claims (S-08).
- **When it flips:** If the owner supplies a sitemap and asks for more, follow WCAG-EM sizing factors (size, age, complexity, consistency, process maturity, required confidence) (S-08).
- **Values:** random sample 10% of the structured sample (S-08).
- **Support/status:** WCAG-EM 2.0 is a draft W3C Note (S-08).
- **Evidence:** S-08; T1; single-source.
- **Confidence:** medium (draft document).
- **Reuse:** adapt (W3C licence).

### A11Y-315 Wording a probable failure without a legal conclusion

- **Rule:** Use fixed outcome labels per SC and per page: "probable failure", "needs review", "no issues detected by the checks run", "not present", "not tested"; tie each probable failure to an SC number, the evidence (selector, screenshot, steps to reproduce) and, when it matches, the W3C failure technique ID; never write "violates the law", "non-compliant with the EAA/ADA" or "illegal".
- **Why:** Techniques and failures are informative and evaluators may use other methods (S-08; a11y-01 A11Y-011). WCAG-EM recommends clear issue descriptions, steps to reproduce, severity, screenshots or videos (S-08) and allows marking SCs with no relevant content as "not present" because they are satisfied (S-08). Whether a site breaks a law depends on scope, exemptions and national transposition (a11y-03).
- **When it flips:** none. A qualified lawyer, not the audit, draws legal conclusions.
- **Values:** none.
- **Support/status:** n/a.
- **Evidence:** S-08 (T1), plus a11y-03; label set is [inference] building on WCAG-EM.
- **Confidence:** high.
- **Reuse:** adapt.
- Template line [inference]: "Probable failure of SC 2.4.11 Focus Not Obscured (Minimum), Level AA, on /checkout at 390 px width: the focused 'Apply coupon' button is entirely covered by the sticky footer (screenshot 3). Matches W3C failure F110. Severity: Barrier."

### A11Y-316 No aggregate score

- **Rule:** Do not output a single accessibility score or percentage; if a number is shown, show counts of probable failures by SC and severity, with the scope.
- **Why:** WCAG-EM says no single metric is known to be reliable, accurate and practical, scores can mislead, and WCAG 2 has no rating scheme (S-08). WebAIM calls error density alone an unreliable metric (S-01).
- **When it flips:** Tool-specific scores (for example Lighthouse) may be mentioned only as that tool's output, with its caveat (S-04).
- **Values:** none.
- **Support/status:** n/a.
- **Evidence:** S-01, S-08; T1/T2; verified.
- **Confidence:** high.
- **Reuse:** summarise-only.

### A11Y-317 Severity grading

- **Rule:** Grade each probable failure by user impact on the page's essential task: Critical (prevents completing an essential task or risks harm, money, health, legal or privacy loss), Major (blocks a non-essential task or a whole user group from some content), Minor (adds effort or confusion but a workaround exists); state the basis in one sentence.
- **Why:** WCAG 2 has no severity scheme (S-08). The WCAG 3 draft tags core requirements by consequence: physical harm, risk (financial, medical, legal, privacy, security), barrier (prevents proceeding), friction (hinders) (S-11). WCAG-EM recommends recording severity (S-08). The three-level mapping is a plugin convention [inference].
- **When it flips:** Raise severity when the failure sits on essential functionality identified in WCAG-EM Step 2.2 (S-08); lower it when an equivalent accessible path exists on the same page.
- **Values:** mapping [inference]: harm or risk → Critical; barrier on essential task → Critical; barrier elsewhere → Major; friction → Minor.
- **Support/status:** WCAG 3 is a draft; tags may change (S-11).
- **Evidence:** S-08, S-11; T1; [inference] for the scale.
- **Confidence:** medium.
- **Reuse:** adapt.

### A11Y-318 Read-only limits

- **Rule:** List as "not tested (read-only)" any SC that needs submitting data, logging in or completing a multi-step process (3.3.1 to 3.3.4 error handling, 3.3.7 Redundant Entry, 3.3.8 authentication beyond static inspection).
- **Why:** These criteria are evaluated over processes (a11y-01 A11Y-008, A11Y-009); a read-only skill cannot complete them [inference].
- **When it flips:** If the owner provides a test account or staging environment and explicitly permits submissions.
- **Values:** none.
- **Support/status:** n/a.
- **Evidence:** [inference] from a11y-01 sources.
- **Confidence:** high.
- **Reuse:** adapt.

## Conflicts

| Claim | Position A + sources | Position B + sources | Better supported and why |
|---|---|---|---|
| Share of WCAG issues automated tools find | axe-core finds on average 57% of WCAG issues (Deque, vendor, S-03) | axe detected 28.9% of 142 failure types in GDS's independent suite (S-05) | Neither is "the" number: they count different things (volume-weighted vs type-counted). Report both with method, or say "a subset" (S-01, S-04). Independent figure is older (mostly 2017 tool versions). |
| Lighthouse accessibility score as a measure of accessibility | Lighthouse shows an accessibility score (S-04) | Lighthouse says automatic detection is a subset and manual testing is encouraged (S-04); WCAG-EM: scores can mislead (S-08) | Position B. |
| Error density as quality metric | Error density is offered in WebAIM's site lookup (S-01) | WebAIM: error density alone is unreliable (S-01) | Position B, from the same source. |

## Popular but unsupported

- "A Lighthouse score of 100 means the site is accessible." Lighthouse states it detects a subset (S-04).
- "Automated tools catch 30% of issues" or "57% of issues" as universal facts. Depends on counting method and dataset (S-03, S-05).
- "Overlays or automated fixes make a site compliant." DOJ warns automated checkers and overlays need careful use (S-10).
- "If it passes axe, it works with screen readers." Screen reader behaviour varies across combinations (S-02) and needs human testing (A11Y-313).
- "Accessibility can be summarised as a percentage." WCAG-EM advises against relying on aggregated scores (S-08).

## Open questions

- A recent (2024 to 2026) independent, peer-reviewed comparison of automated tool coverage against expert audits: search ACM ASSETS and CHI proceedings for "automated accessibility testing coverage evaluation".
- The date of the last update to GDS tests.json (GitHub API rate limit prevented reading commit dates).
- Fidelity of Chromium/Firefox/WebKit forced-colors emulation in headless mode versus Windows contrast themes: test or find browser vendor documentation.
- WCAG-EM 2.0 publication status after the first Draft Note (February 2026, seen in search results only): check w3.org/WAI/test-evaluate/conformance/wcag-em/.
- ACT Rules Format outcome terms (passed, failed, inapplicable, cantTell) as an alternative label set: the source file was not retrievable from GitHub in this pass; open w3.org/TR/act-rules-format/.
- WebAIM Screen Reader User Survey #11: not found; #10 (2024) is the latest located.

## Sources

| S-ID | Title | Publisher/author | Published | Updated | Accessed | Tier | Licence | URL |
|---|---|---|---|---|---|---|---|---|
| S-01 | The WebAIM Million: The 2026 report on the accessibility of the top 1,000,000 home pages | WebAIM (Utah State University) | 2026-03 (data February 2026) | 2026-03-30 | 2026-12-01 | T2 | © WebAIM; terms at webaim.org/copyright | https://webaim.org/projects/million/ |
| S-02 | Screen Reader User Survey #10 Results | WebAIM | 2024-02 (survey Dec 2023 to Jan 2024) | 2024-02-22 | 2026-12-01 | T2 | © WebAIM | https://webaim.org/projects/screenreadersurvey10/ |
| S-03 | axe-core README and package.json (v4.14.1) | Deque Systems (vendor; claims labelled as vendor) | continuous | develop branch at access | 2026-12-01 | T1 (own product docs) | see repository licence (not checked) | https://github.com/dequelabs/axe-core |
| S-04 | Lighthouse default-config.js and package.json (v13.6.0) | Google Chrome team | continuous | main branch at access | 2026-12-01 | T1 (own product docs) | see repository licence (not checked) | https://github.com/GoogleChrome/lighthouse |
| S-05 | Accessibility tool audit (README and tests.json) | UK Government Digital Service (GDS) | 2017-02 (pre-window, foundational: only open, independent, maintained test-case dataset found) | not determined | 2026-12-01 | T2 | MIT | https://github.com/alphagov/accessibility-tool-audit |
| S-06 | Playwright docs: Snapshot testing (aria snapshots); Page.emulateMedia | Microsoft Playwright | continuous | main branch at access | 2026-12-01 | T1 (own product docs) | see repository licence (not checked) | https://github.com/microsoft/playwright/blob/main/docs/src/aria-snapshots.md |
| S-07 | WCAG 2.2 SC 1.4.4, 1.4.10, 1.4.12 normative text and Understanding Reflow / Resize Text / Text Spacing (source files) | W3C AG WG | 2023-10-05 standard (pre-window, foundational) | main branch at access | 2026-12-01 | T1 | W3C licence | https://github.com/w3c/wcag/tree/main/guidelines/sc |
| S-08 | WCAG Evaluation Methodology (WCAG-EM) 2.0, editor's draft source (procedure, status) | W3C WAI | draft | main branch at access | 2026-12-01 | T1 | W3C licence | https://github.com/w3c/wai-wcag-em |
| S-09 | web-features data: forced-colors, prefers-reduced-motion | W3C WebDX Community Group | continuous | main branch at access | 2026-12-01 | T1 | Apache 2.0 | https://github.com/web-platform-dx/web-features/tree/main/features |
| S-10 | Guidance on Web Accessibility and the ADA | US Department of Justice, ADA.gov | 2022-03-18 (pre-window, foundational) | page metadata 2026-07-29 | 2026-12-01 | T1 | public domain | https://www.ada.gov/resources/web-guidance/ |
| S-11 | WCAG 3 Introduction (conformance tags in September 2026 draft) | W3C WAI | not stated | 2026-11-16 | 2026-12-01 | T1 | W3C licence | https://www.w3.org/WAI/standards-guidelines/wcag/wcag3-intro/ |
