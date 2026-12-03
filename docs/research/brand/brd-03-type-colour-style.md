---
title: Typography and colour as reasoning; style versus identity
topic: brand identity derivation (BRD)
file: brd-03-type-colour-style.md
covers: criteria for choosing typefaces (purpose, language coverage, licence, variable fonts), documented AI default fonts, OKLCH and contrast-driven colour scales, dynamic colour, dark mode, the current status of contrast standards, recognisable styles versus identity
not_here: homogenization theory and distinctive assets (brd-01-homogenization.md); guidelines, owner interviews, logos, favicons, photography, icon licences (brd-02-reading-brand-assets.md)
window: 2023-12-01..2026-12-01
generated: 2026-12-01
source_count: 19
---

# Type, colour and style

## Summary

- **Choosing type:** decide in this order:
  - Reading context and role.
  - Language coverage, tested on the owner's real copy: Spanish needs á é í ó ú ü ñ ¿ ¡, and fonts can fail shaping even when listed as covering the language (S-37).
  - Licence: the SIL Open Font License (OFL) allows web use and bundling, but not selling the font on its own (S-36).
  - Character, last.
  - Romaniuk notes that a font is a less versatile brand asset than a tagline, because it works only for words and only in visual media (S-14).
- **AI default fonts:** the model vendor names Inter, Roboto, Open Sans, Lato, Arial and system fonts, then Space Grotesk as a second-order default (S-13). No peer-reviewed measurement was found.
- **Variable fonts:** `font-variation-settings` is Baseline widely available since 2021-03-05 (S-39). Use the regular properties (`font-weight`, `font-style`) where possible (S-39).
- **Pairing rules:** no T1 or T2 evidence was found. Treat them as hypotheses.
- **OKLCH:** `oklch()` is Baseline widely available, with interoperable support since May 2023 (S-40). Its L channel is perceptual lightness, which suits stepping a scale.
  - Contrast must still be computed against WCAG 2.2: 4.5:1 for text, 3:1 for large text and non-text elements (S-26, S-27).
- **`contrast-color()`:** became Baseline newly available in April 2026. It usually resolves to black or white, so it is a safety net, not a brand tool (S-41).
- **Material 3 dynamic colour:** derives roles from a seed colour, with tone controlling contrast (S-42, S-43). Some scheme variants deliberately move away from the seed hue, which matters when the owner's colour must survive.
- **APCA:** the Accessible Perceptual Contrast Algorithm (APCA) is not the WCAG 3 algorithm. The September 2026 draft says the algorithm is still to be determined (S-28), and APCA was dropped from the drafts in 2023 (S-29).
- **Style versus identity:** a recognisable style becomes identity only when it comes from the owner's material or the product's function and still passes contrast and usability checks. NN/g documents legibility and predictability costs in the 2025 glass style (S-44, S-46).

## Findings

### BRD-201 Choose type by role and reading context before character

- **Rule:** Choose the body typeface for the reading context first: long or short text, screen size, density, language. Let a display typeface or a logo lettering carry more of the identity only where text is short.
- **Why:**
  - Romaniuk ranks a font as a less valuable distinctive asset than a tagline, because a font works only for words and only in visual media (S-14). Identity should therefore not rest on the body face alone `[inference]`.
  - WCAG 3 draft requirements on readable text style and text blocks are still at "values to be determined" (S-28). No normative numeric typography thresholds beyond text resizing exist yet.
- **When it flips:** When the owner already has lettering or a typeface in public use (signage, packaging). Reuse or match it where it is legible (see brd-02, BRD-103).
- **Values:** Text must be resizable to at least 200% of the platform default body-text size (WCAG 3 draft, S-28).
- **Support/status:** WCAG 3 is a Working Draft (2026-09-10) and not normative (S-28).
- **Evidence:** S-14 (T3), S-28 (T1, draft). `verified` for each part; the ordering is `[inference]`.
- **Confidence:** Medium-low.
- **Reuse:** summarise-only (S-14); link (S-28).

### BRD-202 Test language coverage with the owner's real copy

- **Rule:** Before accepting a typeface, render the owner's actual text in every weight and style that will be used. Include uppercase accented letters and the Spanish characters á é í ó ú ü ñ Ñ ¿ ¡. Reject or substitute fonts that fall back to another face for any of them.
- **Why:**
  - Google Fonts' QA tooling flags fonts that fail to shape languages within their declared glyph set. For Spanish, missing combining acute, tilde and diaeresis marks were reported (S-37).
  - A catalogue label claiming Latin coverage is therefore not proof that composed or decomposed Spanish text renders correctly `[inference]`.
- **When it flips:** n/a. Missing characters are a correctness failure.
- **Values:** Spanish marks reported missing in the example: combining acute (U+0301), combining tilde (U+0303), combining diaeresis (U+0308) (S-37).
- **Support/status:** n/a
- **Evidence:** S-37 (T1 vendor issue tracker). `single-source`
- **Confidence:** Medium. One documented case, but the test is cheap and decisive.
- **Reuse:** link.

### BRD-203 Record the licence of every font, and prefer OFL or explicitly web-licensed fonts

- **Rule:** For each typeface, record the licence and where it came from. Prefer OFL or another licence that explicitly allows web embedding. For owner-supplied commercial fonts, confirm that a web licence exists before using them on the site.
- **Why:** The OFL FAQ (update 7, November 2023) states the following (S-36):
  - OFL fonts may be bundled with software, including commercial software.
  - Only the font portions must stay under the OFL.
  - The fonts cannot be sold on their own.
  - Documents and artwork made with the font are not subject to the OFL.
  - Modified versions cannot use Reserved Font Names.
- **When it flips:** n/a
- **Values:** none
- **Support/status:** OFL 1.1; FAQ version 1.1-update7, November 2023 (S-36).
- **Evidence:** S-36 (T1; licence steward's text, read from a verbatim copy distributed with a font package). `single-source`
- **Confidence:** High for the stated points.
- **Reuse:** link (the FAQ may be copied verbatim per its own notice).

### BRD-204 Use variable fonts through the standard properties

- **Rule:** When several weights or widths are needed, consider a variable font. Set axes with `font-weight`, `font-stretch` and `font-style` where these exist, and use `font-variation-settings` only for custom axes.
- **Why:**
  - MDN notes that `font-variation-settings` overrides the basic font properties wherever it appears in the cascade (S-38).
  - The web-features explorer recommends using the other CSS font properties when possible (S-39).
- **When it flips:** When only one or two static weights are needed. Static files may then be smaller. No measured threshold was found (see Open questions).
- **Values:**
  - Interoperable across browsers since September 2018 (MDN, S-38).
  - Baseline widely available since 2021-03-05 (web-features, S-39).
- **Support/status:** Baseline widely available (S-38, S-39).
- **Evidence:** S-38 (T1), S-39 (T1). `verified`
- **Confidence:** High for support status.
- **Reuse:** adapt (MDN is CC BY-SA 2.5 with attribution).

### BRD-205 Treat pairing rules as hypotheses to test, not as rules

- **Rule:** Justify a type pair by a stated role difference (for example display against reading text) and by testing both faces on real content at real sizes. Do not justify it by a rule such as "serif plus geometric sans".
- **Why:**
  - No peer-reviewed or T2 evidence on typeface pairing was found in the window.
  - The vendor prompt in S-13 offers "high contrast is interesting" as a heuristic, not as a finding.
- **When it flips:** If controlled studies on pairing appear (see Open questions).
- **Values:** none
- **Support/status:** n/a
- **Evidence:** Absence of evidence after searching; S-13 (T1, heuristic only). `single-source`
- **Confidence:** Low.
- **Reuse:** n/a

### BRD-206 Flag documented AI default fonts in review, do not ban them

- **Rule:** In review, flag any typeface from the documented default list and require a project-specific reason for keeping it. The reason must come from the owner's material, product function or language needs.
- **Why:**
  - Anthropic documents that its model, without guidance, converges on Inter, Roboto, Open Sans, Lato, Arial and system fonts.
  - Told to avoid those, it converges on other common choices such as Space Grotesk (S-13).
  - A neutral interface face can still be right for dense application interfaces `[inference]`.
- **When it flips:**
  - When the owner's existing material already uses the face.
  - When the product is an application where a neutral, well-hinted interface face is the functional choice.
- **Values:**
  - First-order defaults: Inter, Roboto, Open Sans, Lato, Arial, system fonts.
  - Second-order default: Space Grotesk (S-13).
- **Support/status:** n/a
- **Evidence:** S-13 (T1 vendor observation about its own model). `single-source`. No independent measurement was found.
- **Confidence:** Medium.
- **Reuse:** link.

### BRD-207 Build colour scales in OKLCH by stepping lightness, then verify contrast numerically

- **Rule:** Start each scale from the owner's real colour (sampled from signage, packaging or photos), converted to OKLCH. Step L (lightness) while holding H (hue) roughly constant. Reduce C (chroma) at the extremes so the colour stays inside the display gamut. Then compute contrast for every text and background pair that will actually be used.
- **Why:**
  - `oklch()` expresses colour with L as perceived lightness from 0 (black) to 1 (white), C as chroma and H as hue angle.
  - It supports relative colour syntax, which derives new colours from an origin colour (S-40).
  - Perceptual lightness steps make ramps more even than steps in HSL `[inference; not tested in a cited study]`.
  - Equal L does not guarantee equal WCAG contrast, because WCAG uses relative luminance, so the ratio must be computed (S-26) `[inference]`.
- **When it flips:** When the owner's guideline specifies exact values for a scale. Use them, and adjust only failing text pairs (brd-02, BRD-102).
- **Values:**
  - In `oklch()`, chroma at 100% equals 0.4; in practice chroma does not exceed about 0.5 (S-40).
  - Contrast targets: 4.5:1 text, 3:1 large text, 3:1 non-text (S-26, S-27).
- **Support/status:** `oklch()` Baseline widely available, interoperable since May 2023. Some sub-features vary, as marked on MDN (S-40).
- **Evidence:** S-40 (T1), S-26 (T1), S-27 (T1). `verified`
- **Confidence:** High for syntax and support; medium for the ramp method.
- **Reuse:** adapt (MDN CC BY-SA 2.5).

### BRD-208 Use contrast-color() only as a safety net

- **Rule:** Use `contrast-color()` to pick readable text over colours the plugin does not control (for example user-chosen tag colours), with a fallback declaration. Do not use it to derive brand palettes.
- **Why:**
  - web.dev reports `contrast-color()` became Baseline newly available in April 2026.
  - It returns a high-contrast companion colour, typically black or white.
  - Mid-tone colours still need attention (S-41).
- **When it flips:** None for brand palettes. For arbitrary user content it is the right tool once the fallback is in place.
- **Values:** Baseline newly available April 2026 (S-41). Widely available would follow about 30 months later, around October 2028 `[inference from the Baseline definition, not verified in this session]`.
- **Support/status:** Baseline newly available (April 2026).
- **Evidence:** S-41 (T1). `single-source`
- **Confidence:** High for status; medium for the usage advice.
- **Reuse:** link.

### BRD-209 Choose a dynamic-colour variant that preserves the owner's hue when it must be recognisable

- **Rule:** When generating a scheme algorithmically from a seed colour (for example with Material Color Utilities), choose a variant that keeps the seed's hue and chroma if the owner's colour is a recognised asset. Use variants that shift hue only when the colour is not an asset.
- **Why:**
  - Material Color Utilities generate roles from a source colour in the HCT (hue, chroma, tone) space.
    - In non-fidelity schemes, each role's tone is fixed.
    - Fidelity schemes adjust tone to reach the preferred chroma.
    - A final pass adjusts foreground tone until contrast targets are met (S-42).
  - The make-schemes guide exposes a contrast level parameter on scheme constructors (S-47).
  - Android documentation states that tone difference determines contrast (S-43).
  - A third-party port's documentation describes the "expressive" variant as one where the source hue does not appear (S-45).
- **When it flips:** When the owner has no colour asset and wants a palette derived from a photo. Here the content-based extraction in these tools is useful `[inference]`.
- **Values:** Contrast level 0.0 is the default in documented examples (S-47).
- **Support/status:** Library behaviour; Material 3 and the 2025 specification are both referenced in ports (S-45).
- **Evidence:** S-42 (T1), S-43 (T1), S-47 (T1), S-45 (T3 third-party documentation). `verified` for the tone and contrast mechanism; `single-source` for the expressive variant.
- **Confidence:** Medium.
- **Reuse:** link (licence of the repository not shown in extracts).

### BRD-210 Re-derive dark mode, do not invert

- **Rule:** Build dark mode by reassigning roles to different tones of the same hues, then recompute contrast for every pair. Do not invert or desaturate the light palette. Set `theme-color` separately for each scheme in HTML (brd-02, BRD-108).
- **Why:**
  - Tone difference sets contrast (S-43). Contrast thresholds apply equally in dark mode (S-26, S-27).
  - Material schemes are generated separately for dark and light from the same seed (an `isDark` flag in S-47).
- **When it flips:** n/a
- **Values:** Same thresholds: 4.5:1 and 3:1 (S-26, S-27).
- **Support/status:** n/a
- **Evidence:** S-43 (T1), S-47 (T1), S-26 (T1). `verified` for the mechanism; the rule is `[inference]`.
- **Confidence:** Medium.
- **Reuse:** link.

### BRD-211 Test contrast with WCAG 2.2; use APCA only as a secondary check

- **Rule:** Pass or fail colours with the WCAG 2.x contrast ratio. If APCA is used, report it as additional information, never as a replacement.
- **Why:**
  - The WCAG 3 Working Draft of 2026-09-10 states that the contrast algorithm is yet to be determined (S-28).
  - WCAG 3 does not deprecate WCAG 2, which will remain required in many countries for a long time (S-28).
  - Roselli documents that APCA was removed from the July 2023 WCAG 3 draft for lack of working-group support (S-29).
- **When it flips:** If a future WCAG 3 Recommendation adopts a specific algorithm and the project's legal context references it.
- **Values:** 4.5:1, 3:1 (S-26, S-27).
- **Support/status:**
  - WCAG 2.2: W3C Recommendation; pre-window (foundational): it is the current normative version.
  - WCAG 3: Working Draft.
- **Evidence:** S-28 (T1), S-29 (T3), S-26 (T1). `verified`
- **Confidence:** High.
- **Reuse:** link.

### BRD-212 Do not convey information by hue alone

- **Rule:** When the palette uses hue to separate meanings (status, categories), add a second cue such as text, icon or shape.
- **Why:** The WCAG 3 draft keeps a "hue not relied on" core requirement. It exempts artistic or expressive content (S-28). WCAG 2.2 use-of-colour rules are referenced in S-27.
- **When it flips:** Purely decorative or artistic colour use (S-28).
- **Values:** none
- **Support/status:** WCAG 2.2 Level A (1.4.1); WCAG 3 draft core requirement.
- **Evidence:** S-28 (T1), S-27 (T1). `verified`
- **Confidence:** High.
- **Reuse:** link.

### BRD-213 A recognisable style is identity only when it comes from the material and still passes usability checks

- **Rule:** Before adopting a named style (glass and translucency, brutalism, dark "software as a service"), state where it comes from in the owner's material or product function. Then verify that it passes contrast, target size and predictability checks. If it does neither, treat it as the current season's template and do not use it as identity.
- **Why:**
  - NN/g's review of iOS 26 Liquid Glass found the following problems (S-44):
    - Translucent controls over busy backgrounds reduce legibility.
    - Decorative animation distracts.
    - Tap targets became smaller and more crowded.
    - Changing control positions reduce predictability.
  - NN/g's glassmorphism guidance requires meeting contrast requirements and recommends more background blur over intricate backgrounds (S-46).
  - A style adopted by many sites in one season is by definition shared across competitors, which makes it a weak distinctive asset (S-14) `[inference]`.
- **When it flips:** When the style is part of the owner's established material (for example a shop whose signage and print are deliberately raw and typographic). It is then identity, as long as accessibility holds.
- **Values:** NN/g cites a 1 cm by 1 cm tap area and at least 0.4 cm between targets as long-standing guidance (S-44).
- **Support/status:** n/a
- **Evidence:** S-44 (T2), S-46 (T2), S-14 (T3). `verified` for the usability costs; the identity test is `[inference]`.
- **Confidence:** Medium.
- **Reuse:** summarise-only.

### BRD-214 Keep controls conventional, put identity in the surface

- **Rule:** Keep interactive controls, navigation order and control placement consistent and conventional across pages. Express identity through colour, type, imagery and voice.
- **Why:**
  - The WCAG 3 draft lists consistent interactions, consistent control location and conventional patterns under expected behaviour, and recognisable layouts under layout (S-28).
  - NN/g shows the cost when a platform changes established conventions: existing users must relearn (S-44).
  - See brd-01, BRD-014 for the prototypicality evidence.
- **When it flips:** n/a for controls. Surface treatment may be as distinctive as the material supports.
- **Values:** none
- **Support/status:** WCAG 3 Working Draft (developing status).
- **Evidence:** S-28 (T1, draft), S-44 (T2). `verified`
- **Confidence:** Medium-high.
- **Reuse:** link (S-28); summarise-only (S-44).

### BRD-215 Carry identity across marketing, app and documentation through shared tokens (inference)

- **Rule:** Define colour, type, spacing and voice decisions once, as named tokens with the reason recorded next to each. Apply the same tokens to the marketing site, the app and the documentation. Allow surfaces to differ in density, not in core values.
- **Why:**
  - No T1 or T2 source on cross-surface identity was opened in this session.
  - The vendor post describes encoding a company's design system into reusable instructions so that output stays consistent (S-13).
  - The rest of the rule is `[inference]`.
- **When it flips:** When marketing and the product are deliberately separate brands.
- **Values:** none
- **Support/status:** n/a
- **Evidence:** S-13 (T1, tangential). `single-source`
- **Confidence:** Low.
- **Reuse:** n/a

## Conflicts

| Claim | Position A and sources | Position B and sources | Better supported and why |
|---|---|---|---|
| APCA is the WCAG 3 contrast method | Widely repeated by vendors and blogs (excluded or secondary sources) | Algorithm yet to be determined (S-28); APCA removed in 2023 (S-29) | Position B. The normative draft text says so explicitly. |
| Fixing AI typography | Publish a list of "good" fonts by aesthetic (S-13) | Plugin principle: no starter font lists; S-13 reports convergence on new defaults | Derive from material (BRD-206). The vendor's own observation supports B. Conflicts with the plugin principle. |
| When `font-variation-settings` became usable | Available across browsers since September 2018 (S-38) | Widely available since 2021-03-05 (S-39) | Not a contradiction. The first is the "newly available" date, the second is the "widely available" date. Use S-39 for the widely-available claim. |
| Glass and translucent styles | Marketed as modern and premium in vendor and blog content (excluded) | Legibility, motion and target-size costs documented (S-44); usable only with strict contrast (S-46) | Position B for evidence. A can be true for aesthetic perception, but no T1 or T2 source supports it. |
| Perceptual colour spaces give accessible palettes | Commonly implied by OKLCH tutorials | Contrast is defined on relative luminance and must be computed (S-26) | Position B. OKLCH helps build scales, not pass contrast. |

## Popular but unsupported

- **"Pair a serif with a sans-serif" or "never use more than two fonts."** No T1 or T2 evidence was found (BRD-205).
- **"APCA replaces WCAG 2 contrast."** Not adopted; the algorithm is still undecided (S-28, S-29).
- **"`contrast-color()` makes any brand colour accessible."** It typically returns black or white, and mid-tones still need care (S-41).
- **"Industry palettes: finance is navy, health is teal."** Found only in excluded sources such as third-party prompt files. It conflicts with the plugin principle and with distinctive-asset research (S-14).
- **"Avoiding Inter removes the AI look."** A second-order default replaces it (S-13).

## Open questions

- **Typeface pairing:** search ACM CHI 2023 to 2026, Visible Language and Information Design Journal for "typeface pairing perception" and "font combination study".
- **Payload of variable versus static fonts:** look for web.dev or HTTP Archive Web Almanac (Fonts chapter, 2024 and 2025) data on file sizes.
- **AI default fonts:** find an independent measurement beyond the vendor's statement. Search arXiv for "LLM generated websites font frequency".
- **Material dynamic colour variants:** the official m3.material.io page on scheme variants (tonal spot, fidelity, content, expressive) was not opened. Verify the variant descriptions there.
- **WCAG 2.2 and OKLCH ramps:** no source tests whether equal OKLCH lightness steps produce predictable WCAG ratios. A small computation over sample ramps would settle this.
- **Design-system sources on brand across marketing, product and documentation:** search IBM Carbon, Atlassian, Shopify Polaris and GitHub Primer for brand and marketing sections.
- **Primary OFL FAQ:** S-36 was read from a verbatim copy. Open https://openfontlicense.org to confirm it is the current FAQ version.

## Sources

| S-ID | Title | Publisher / author | Published | Updated | Accessed | Tier | Licence | URL |
|---|---|---|---|---|---|---|---|---|
| S-13 | Improving frontend design through Skills | Anthropic (Claude blog) | 2025-11-12 | not shown | 2026-12-01 | T1 (vendor, own product) | not stated | https://claude.com/blog/improving-frontend-design-through-skills |
| S-14 | Leaning on meaning could undermine your distinctive assets | Marketing Week; Jenni Romaniuk | 2025-09 (inferred) | not shown | 2026-12-01 | T3 | all rights reserved | https://www.marketingweek.com/jenni-romaniuk-meaning-distinctive-assets/ |
| S-20 | Add a web app manifest | web.dev | not shown | not shown | 2026-12-01 | T1 | not stated | https://web.dev/articles/add-manifest |
| S-26 | Understanding SC 1.4.3 Contrast (Minimum) | W3C WAI | 2023-10 (pre-window, foundational) | not shown | 2026-12-01 | T1 | W3C Document License | https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html |
| S-27 | Understanding SC 1.4.11 Non-text Contrast | W3C WAI | 2023-10 (pre-window, foundational) | not shown | 2026-12-01 | T1 | W3C Document License | https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast |
| S-28 | W3C Accessibility Guidelines (WCAG) 3.0, Working Draft | W3C Accessibility Guidelines Working Group | 2026-09-10 | not shown | 2026-12-01 | T1 | W3C Document License | https://www.w3.org/TR/wcag-3.0/ |
| S-29 | WCAG3 Contrast as of April 2026 | Adrian Roselli | 2026-04 | not shown | 2026-12-01 | T3 | not stated | https://adrianroselli.com/2026/04/wcag3-contrast-as-of-april-2026.html |
| S-36 | OFL FAQ, version 1.1-update7 | SIL International (verbatim copy distributed via CTAN) | 2023-11 (pre-window, foundational) | not shown | 2026-12-01 | T1 | verbatim copying permitted | https://ctan.math.washington.edu/tex-archive/fonts/gentium-sil/GentiumBook/OFL-FAQ.txt |
| S-37 | google/fonts issue 7610 (language shaping failures in GF glyph sets) | Google Fonts on GitHub | not shown | not shown | 2026-12-01 | T1 | not stated | https://github.com/google/fonts/issues/7610 |
| S-38 | font-variation-settings | MDN Web Docs | not shown | not shown | 2026-12-01 | T1 | CC BY-SA 2.5 | https://developer.mozilla.org/en-US/docs/Web/CSS/font-variation-settings |
| S-39 | font-variation-settings (web-features explorer) | W3C WebDX Community Group | not shown | not shown | 2026-12-01 | T1 | not stated | https://web-platform-dx.github.io/web-features-explorer/features/font-variation-settings |
| S-40 | oklch() | MDN Web Docs | not shown | not shown | 2026-12-01 | T1 | CC BY-SA 2.5 | https://developer.mozilla.org/docs/Web/CSS/color_value/oklch |
| S-41 | April 2026 Baseline monthly digest | web.dev; Jeremy Wagner | 2026-05-27 | not shown | 2026-12-01 | T1 | not stated | https://web.dev/blog/baseline-digest-apr-2026 |
| S-42 | MCU scheme generation (concepts) | Material Color Utilities (Google), Chromium mirror | not shown | not shown | 2026-12-01 | T1 | not stated | https://chromium.googlesource.com/external/github.com/material-foundation/material-color-utilities/+/91da30d89e70c3dc9575ec71a1ebe8874d881f29/concepts/scheme_generation.md |
| S-43 | Color system (Wear OS, Material 3 Expressive) | Android Developers | not shown | not shown | 2026-12-01 | T1 | not stated | https://developer.android.com/design/ui/wear/guides/styles/color/system |
| S-44 | Liquid Glass Is Cracked, and Usability Suffers in iOS 26 | Nielsen Norman Group; Raluca Budiu | 2025-10-10 | not shown | 2026-12-01 | T2 | all rights reserved | https://nngroup.com/articles/liquid-glass |
| S-45 | material_color_utilities library documentation (libmonet port) | pub.dev, third-party | not shown | not shown | 2026-12-01 | T3 | not stated | https://pub.dev/documentation/libmonet/latest/material_color_utilities/ |
| S-46 | Glassmorphism: Definition and Best Practices | Nielsen Norman Group | not shown | not shown | 2026-12-01 | T2 | all rights reserved | https://www.nngroup.com/articles/glassmorphism/ |
| S-47 | make_schemes.md | Material Color Utilities on GitHub | not shown | not shown | 2026-12-01 | T1 | not stated | https://www.github.com/material-foundation/material-color-utilities/blob/main/make_schemes.md |

### Read depth

- **Opened in full:** S-13, S-14, S-20, S-28, S-44.
- **Read from search extracts of the primary page:** S-26, S-27, S-29, S-36, S-37, S-38, S-39, S-40, S-41, S-42, S-43, S-45, S-46, S-47.

Re-open extract-only sources before quoting exact wording in plugin reference files.
