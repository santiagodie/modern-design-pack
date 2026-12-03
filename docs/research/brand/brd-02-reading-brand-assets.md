---
title: Reading brand material, logos and favicons, photography and icon systems
topic: brand identity derivation (BRD)
file: brd-02-reading-brand-assets.md
covers: reading guidelines (fixed versus interpretable), owner interviews without guidelines, logo behaviour at small sizes, dark mode and one colour, favicon and touch icon sizes, photography briefs, icon libraries and their licences
not_here: homogenization and distinctive-asset theory (brd-01-homogenization.md); typography, colour construction, style versus identity (brd-03-type-colour-style.md)
window: 2023-12-01..2026-12-01
generated: 2026-12-01
source_count: 20
---

# Reading brand assets

## Summary

- Brand guidelines mix two kinds of material.
  - **Fixed elements:** logo artwork, specified colour values, legally protected marks.
  - **Interpretable elements:** personality, attributes, photo mood.
  - Brand attributes (typically 3 to 7) work best as a test applied to each design decision (S-25).
- Accessibility overrides brand colour except inside the logo. WCAG 2.2 exempts text that is part of a logo or logotype from contrast requirements, but not other text in corporate colours (S-26).
- An owner without guidelines still has material in public use (sign, packaging, menus). These elements may already have some recognition and should be inventoried before anything new is proposed (S-14, S-15).
- **Favicons:** Google Search requires a square favicon of at least 8×8 pixels and recommends larger than 48×48 (S-19). The old "multiple of 48 px" rule has been replaced.
- **Installable web apps:** Chromium needs at least a 192×192 and a 512×512 icon (S-20). The maskable safe zone is a centred circle with a diameter of 80% of the icon (S-21).
- **Apple touch icon:** 180×180 is documented only in Apple's archived Safari guide (S-22).
- **Dark mode favicons via a media query inside an SVG** are not dependable. Safari 26.3 ignores them (S-23), and installed app icons keep the state they had at install time (S-20).
- **Icon libraries differ in licence:**
  - Lucide: ISC, with MIT for the parts derived from Feather (S-30).
  - Material Symbols: Apache 2.0 (S-31).
  - Font Awesome Free: CC BY 4.0 for icons, SIL Open Font License (OFL) 1.1 for fonts, MIT for code (S-32).
  - Heroicons, Phosphor and Tabler: MIT, verified only through secondary listings.
- No T1 or T2 source was found on responsive logo systems or on photography briefs for owner-supplied photos. The findings on those topics are marked as inference.

## Findings

### BRD-101 Sort guideline content into fixed and interpretable before designing

- **Rule:** When an owner supplies guidelines, list each element as fixed or interpretable before making any design decision. Fixed: logo files, clear space, minimum sizes, specified colour values, registered names. Interpretable: personality words, mood descriptions, photo style. Change fixed elements only with the owner's approval, and record how each interpretable element was translated.
- **Why:**
  - Nielsen Norman Group (NN/g) defines brand promise, personality, attributes, vision, mission and principles as the framework teams must share to make consistent decisions (S-25).
  - Attributes are typically 3 to 7 well-defined traits. They act as a test of whether a flow or a piece of copy fits the brand (S-25).
  - The split between fixed and interpretable is a working synthesis `[inference]`.
- **When it flips:** When a fixed element conflicts with law or accessibility (see BRD-102). The legal or accessibility requirement wins and the conflict is reported to the owner.
- **Values:** 3 to 7 brand attributes is typical (S-25).
- **Support/status:** n/a
- **Evidence:** S-25 (T2, pre-window foundational: no newer NN/g vocabulary article found). `single-source`
- **Confidence:** Medium-low. Thin evidence; mostly a process recommendation.
- **Reuse:** summarise-only (all rights reserved).

### BRD-102 Brand colours do not override contrast, except inside the logo

- **Rule:** When a guideline colour fails contrast for text or for meaningful non-text elements, keep it for the logo and for decoration. Use a darker or lighter tone of the same hue for text and controls, and tell the owner why.
- **Why:**
  - WCAG 2.2 success criterion 1.4.3 exempts text that is part of a logo or brand name from contrast requirements (S-26).
  - The same document states that low contrast caused by corporate identity or brand guidelines is not exempt beyond logos and logotypes (S-26).
  - The current WCAG 3 draft keeps a logo exception for text contrast (S-28).
- **When it flips:** Never for text and meaningful non-text elements: this is an accessibility requirement (MUST). Purely decorative elements are outside scope.
- **Values:**
  - Text: 4.5:1 minimum; large text: 3:1 minimum (S-26).
  - User interface components and meaningful graphics: 3:1 against adjacent colours (S-27).
  - Thresholds are not rounded: 4.499:1 fails (S-26).
- **Support/status:** WCAG 2.2 Level AA, W3C Recommendation. pre-window (foundational): October 2023 is the current normative version.
- **Evidence:** S-26 (T1), S-27 (T1), S-28 (T1, Working Draft). `verified`
- **Confidence:** High. Normative text.
- **Reuse:** link (W3C Document License permits quotation with attribution; link preferred).

### BRD-103 With no guidelines, inventory what is already in public use

- **Rule:** When the owner has no guidelines, collect real material before proposing anything. Ask which of these elements customers already recognise, and treat those as candidate assets.
- **What to collect:**
  - Photos of the façade and signage.
  - Packaging, bags and labels.
  - Printed menus or price lists.
  - Vehicles and uniforms.
  - Existing social posts.
  - Receipts and stamps.
  - A sample of how the owner writes and speaks to customers.
- **Questions to ask the owner:**
  - What do regular customers call the place?
  - What would they miss if it changed?
  - What do you never want to look like?
  - Which competitors do people confuse you with?
- **Why:**
  - Fame is built through repeated co-presentation with the name (S-15). An element that has been on the sign for years may already carry recognition that a new asset would need years to build `[inference]`.
  - Romaniuk notes that many different assets could work in any category. Whether one becomes strong depends on consistent use after selection (S-14).
- **When it flips:** When existing material is low quality or legally problematic (for example a third-party mark used without permission). Record it, but do not carry it forward.
- **Values:** none
- **Support/status:** n/a
- **Evidence:** S-14 (T3), S-15 (T3). The questionnaire is `[inference]`; no source was found for an owner interview protocol.
- **Confidence:** Low-medium.
- **Reuse:** summarise-only.

### BRD-104 Never fill gaps in brand material with invented facts

- **Rule:** When the inventory lacks a fact (founding year, awards, number of customers, origin story), leave a visible placeholder and ask the owner. Do not write plausible-sounding claims.
- **Why:**
  - This is the plugin's truthfulness principle (MUST).
  - Homogenization research shows that models fill gaps with typical content (S-05 in brd-01), so invented brand stories will also converge on category clichés `[inference]`.
- **When it flips:** Never.
- **Values:** none
- **Support/status:** Truthfulness requirement of the plugin; consumer-protection law on misleading claims is out of scope for this file.
- **Evidence:** Plugin principle; `[inference]` from brd-01.
- **Confidence:** High as a rule; low as a research claim.
- **Reuse:** n/a

### BRD-105 Derive a square mark for small surfaces

- **Rule:** When the logo is a wide wordmark, derive a square mark for favicons and app icons. Use a symbol, an initial, or a cropped element that already appears in the logo, and test it at 16, 32 and 48 pixels on light and dark backgrounds.
- **Why:**
  - Google Search requires a square, 1:1 favicon of at least 8×8 pixels. It recommends larger than 48×48 so the icon looks good on various surfaces (S-19).
  - Google also asks that the favicon visually represent the site's brand (S-19).
  - The specific test sizes are `[inference]`.
- **When it flips:** When the logo is already square or a simple symbol.
- **Values:**
  - Square, at least 8×8 pixels; larger than 48×48 recommended (S-19).
  - One favicon per hostname. The favicon URL should be stable (S-19).
- **Support/status:** Google Search eligibility requirement.
- **Evidence:** S-19 (T1). `verified`
- **Confidence:** High for the sizes; medium for the derivation advice.
- **Reuse:** link (Google developer documentation; licence not shown in the extract).

### BRD-106 Ship the current minimum icon set

- **Rule:** For a site that may be installed or saved to a home screen, provide the following icons.
  - An SVG favicon with a raster fallback.
  - A 180×180 apple-touch-icon.
  - Manifest icons at 192×192 and 512×512.
  - A separate maskable icon whose important content sits inside the safe zone.
- **Why:**
  - Chromium requires at least a 192×192 and a 512×512 icon. Chrome scales from those two; additional icons should step in increments of 48 density-independent pixels (S-20).
  - The maskable safe zone is a circle with a diameter of 80% of the icon's smallest dimension. Maskable icons need an opaque background (S-21).
  - Apple's touch icon sizes (180×180 for iPhone retina, 152×152 and 167×167 for iPad) come from the archived Safari Web Content Guide (S-22).
- **When it flips:** A plain website that is never meant to be installed needs only the favicon and the touch icon `[inference]`.
- **Values:**
  - Manifest icons: 192×192 and 512×512 (S-20).
  - Maskable safe zone: circle at 80% diameter, about 409×409 pixels on a 512×512 icon (S-21).
  - Apple touch icon: 180×180, plus 152×152 and 167×167 for iPad (S-22).
- **Support/status:** Web app manifest icons are supported in Chromium; the Apple sizes come from archived documentation.
- **Evidence:** S-20 (T1), S-21 (T1), S-22 (T1, archived and pre-window: no current Apple page states the touch icon size). `verified` for S-20 and S-21; `single-source` for S-22.
- **Confidence:** High for Chromium; medium for Apple.
- **Reuse:** link; MDN content is CC BY-SA 2.5 (adapt with attribution).

### BRD-107 Make the favicon legible in both themes without relying on a media query

- **Rule:** Give the favicon its own background shape, or a colour with enough contrast against both light and dark browser chrome. Treat a `prefers-color-scheme` rule inside the SVG as an enhancement only.
- **Why:**
  - A WebKit bug confirmed in March 2026 reports that Safari 26.3 ignores media query overrides in SVG favicons, including dark mode. Chromium and Firefox honour them (S-23).
  - Chromium-based browsers support SVG app icons that respond to `prefers-color-scheme`, but those icons keep the state they had at install time instead of updating live (S-20).
- **When it flips:** If the WebKit bug is fixed and the fix ships to the browsers the project supports. Recheck bug 309949.
- **Values:** Safari 26.3 is affected; bug status NEW as of the last comment, 2026-04-11 (S-23).
- **Support/status:** Not interoperable. No Baseline entry was checked for SVG favicon media queries (see Open questions).
- **Evidence:** S-23 (T1 vendor bug tracker), S-20 (T1). `verified`
- **Confidence:** High that the behaviour is inconsistent today.
- **Reuse:** link.

### BRD-108 Set theme colour per colour scheme in HTML, not in the manifest

- **Rule:** When the brand needs a different browser-chrome colour in dark mode, use two `meta name="theme-color"` elements with `media` attributes. Do not expect the manifest to switch.
- **Why:** web.dev documents per-scheme theme colours through the `media` attribute of the meta element. The same preference cannot be defined in the manifest (S-20).
- **When it flips:** n/a
- **Values:** Browser support shown on the page: Chrome 93, Edge 93, Firefox 106, Safari 15 (S-20).
- **Support/status:** Browser versions as listed by web.dev; no Baseline label was shown in the extract.
- **Evidence:** S-20 (T1). `single-source`
- **Confidence:** Medium-high.
- **Reuse:** link.

### BRD-109 Prepare one-colour and dark variants of the mark

- **Rule:** Produce at least a full-colour mark, a one-colour (monochrome) mark and a version checked on dark backgrounds before shipping. If the mark is used as a control or as information (a link back home with no text, for example), it must meet 3:1 non-text contrast.
- **Why:**
  - Apple's current icon workflow annotates default, dark and mono appearance variants (S-24). This shows platforms will render a mark in variants the designer did not draw `[inference for the web]`.
  - Logos are exempt from text contrast (S-26). Meaningful graphics and controls still need 3:1 against adjacent colours (S-27). Whether a linked logo counts as a control is a judgement call `[inference]`.
- **When it flips:** n/a
- **Values:** 3:1 non-text contrast (S-27).
- **Support/status:** WCAG 2.2 Level AA (S-27).
- **Evidence:** S-24 (T1), S-27 (T1). `verified` for each part; applying the Apple variants to the web is `[inference]`.
- **Confidence:** Medium.
- **Reuse:** link.

### BRD-110 Responsive logo lockups (inference only)

- **Rule:** When the header width varies across phone, tablet and desktop, define two or three lockups (full, compact, symbol only) and switch at layout widths, not at device names. Use the symbol alone only once the symbol is established (brd-01, BRD-012).
- **Why:** No T1 or T2 source in the window was found on responsive logo systems. This finding combines distinctive-asset research (an asset must be co-presented with the name to build a link to it, S-15) with general responsive practice `[inference]`.
- **When it flips:** When the full logo stays legible at the smallest header size.
- **Values:** none
- **Support/status:** n/a
- **Evidence:** S-15 (T3) for the co-presentation part only. `single-source`
- **Confidence:** Low.
- **Reuse:** n/a

### BRD-111 Write a photography brief from the owner's own photos

- **Rule:** Before the owner shoots or selects photos, write a short brief derived from their best existing images. Cover what is shown, the light, the setting, and the crops and ratios the layout needs, and note where text will sit. Avoid placing text over photos unless contrast is guaranteed by an overlay or a solid panel.
- **Why:**
  - NN/g restates that text on top of images is a bad idea because contrast is often too low. Translucent controls over busy backgrounds reduce legibility (S-44).
  - WCAG 1.4.3 applies to images of text. It exempts text that is part of a picture containing significant other visual content (S-26).
  - The brief structure is `[inference]`; no source on art direction for owner-supplied photography was found.
- **When it flips:** When the photo is purely decorative and carries no text, contrast rules do not apply to it.
- **Values:** 4.5:1 for text over images, or 3:1 for large text (S-26).
- **Support/status:** WCAG 2.2 Level AA for any text placed over images.
- **Evidence:** S-44 (T2), S-26 (T1). `verified` for the contrast part.
- **Confidence:** Medium for the text-over-image rule; low for the brief structure.
- **Reuse:** summarise-only (S-44); link (S-26).

### BRD-112 Do not present stock or generated images as the owner's business

- **Rule:** When the owner lacks photos, use clearly generic imagery (texture, product category) or leave placeholders. Never show stock or generated people, premises or products as if they were the owner's real staff, shop or goods.
- **Why:** Plugin truthfulness principle (MUST). No external source was checked for this file.
- **When it flips:** Never for depictions presented as real. Illustration that is obviously illustration is outside this rule.
- **Values:** none
- **Support/status:** Truthfulness principle; legal status not researched here.
- **Evidence:** Plugin principle.
- **Confidence:** High as a rule.
- **Reuse:** n/a

### BRD-113 Keep icon licence notices and respect trademark limits

- **Rule:** When shipping a library icon set, keep the licence file or embedded notice in the distributed code. Never use brand icons (other companies' logos) except to represent that company.
- **Why:**
  - **Lucide:** ISC licence; icons derived from Feather are MIT. Both require the notice in copies (S-30).
  - **Material Symbols:** Apache 2.0 (S-31). Google's repository says attribution in an about screen is welcome but not required (S-33).
  - **Font Awesome Free:**
    - Icons in SVG and JavaScript form are CC BY 4.0.
    - Font files are SIL OFL 1.1.
    - Other files are MIT.
    - Attribution is required, and the files already embed it.
    - Brand icons are trademarks to be used only for the company they represent (S-32).
- **When it flips:** n/a
- **Values:** none
- **Support/status:** Licence terms as published by each project, read 2026-12-01.
- **Evidence:** S-30 (T1), S-31 (T1), S-32 (T1), S-33 (T1). `verified`. Heroicons, Phosphor and Tabler: MIT according to S-34 and S-35 (secondary package listings). Primary licence files not opened: `single-source`.
- **Confidence:** High for Lucide, Material Symbols and Font Awesome; low for the other three until verified.
- **Reuse:** link (licence texts may be quoted in full by design).

### BRD-114 Load only the icons used

- **Rule:** When using an icon font, request only the named icons, or use per-icon SVG.
- **Why:**
  - Google's guide shows that loading Material Symbols Outlined with default settings fetches every icon, about 295 KB.
  - Naming only the icons needed brings the payload down to about 1.7 KB.
  - The full variable font with all axes is about 7.9 MB (S-31).
- **When it flips:** In an app that genuinely uses hundreds of icons, measure before deciding.
- **Values:** 295 KB (all icons, default axes); 1.7 KB (three named icons); 7.9 MB (all axes) (S-31).
- **Support/status:** n/a
- **Evidence:** S-31 (T1). `single-source`
- **Confidence:** High.
- **Reuse:** link.

### BRD-115 Commission a custom icon or illustration system only when it will be seen often

- **Rule:** Use a library for functional interface icons. Consider custom icons or illustration only when they will appear often and consistently across the site and other channels, so they can become a recognisable asset.
- **Why:**
  - Romaniuk argues that an asset is strong when it is used commonly, not only on special occasions, and that wider usability raises its value (S-14).
  - No T1 or T2 study comparing custom and library icon systems for small businesses was found `[inference]`.
- **When it flips:** When the owner already has illustrations in use (packaging, signage). Extending them is then a continuation of existing material, not a new commission.
- **Values:** none
- **Support/status:** n/a
- **Evidence:** S-14 (T3). `single-source`
- **Confidence:** Low.
- **Reuse:** summarise-only.

## Conflicts

| Claim | Position A and sources | Position B and sources | Better supported and why |
|---|---|---|---|
| Google favicon size | Must be a multiple of 48 px square: 48, 96, 144 (older text, still shown in some translated versions of the page, S-19b) | Square, at least 8×8; larger than 48×48 recommended (current English page, S-19) | Position B. It is the current English version; translations lag. |
| Apple touch icon size | 180×180 (S-22) | No current, maintained Apple page states it (absence noted; the archived guide is the only primary source) | Keep 180×180 with medium confidence. Nothing contradicts it; it is simply not maintained. |
| SVG favicon dark mode | Cheat sheets claim modern browsers, including Safari 15 and later, handle it (excluded secondary sources) | WebKit confirms Safari 26.3 ignores media queries in SVG favicons (S-23) | Position B. Primary vendor tracker with a reproduced test case. |
| Brand colours and contrast | Common belief that brand guidelines justify low-contrast brand text (popular, no source) | Only logo and logotype text is exempt (S-26) | Position B. Normative text. |
| Material icon attribution | Often assumed to be required for open icon sets | Apache 2.0; attribution welcome but not required (S-33) | Position B for Material. Font Awesome Free does require attribution (S-32), so the answer depends on the set. |

## Popular but unsupported

- **"Favicons must be multiples of 48 px."** Replaced by "square, at least 8×8, larger than 48×48 recommended" (S-19).
- **"Put prefers-color-scheme in the SVG favicon and dark mode is handled."** Not in Safari 26.3 (S-23), and not live for installed apps (S-20).
- **"Brand guidelines override accessibility."** Only logo text is exempt (S-26).
- **"Open-source icons need no notice."** ISC, MIT and CC BY all require keeping the notice or attribution (S-30, S-32).
- **"Text over a hero photo is fine with a little shadow."** NN/g reports low contrast is common with text over images (S-44). Contrast must be measured (S-26).

## Open questions

- **Responsive logo systems:** no T1 or T2 source was found. Search NN/g, the GOV.UK Design System, IBM Carbon, Atlassian and Microsoft Fluent 2 brand pages for "logo lockup", "responsive logo" and "minimum size".
- **Photography briefs for small businesses:** no T1 or T2 source was found. Search design-system brand sections (Carbon, Atlassian, Shopify Polaris) for "photography guidelines" and "art direction".
- **SVG favicon support status:** check webstatus.dev and MDN for the Baseline status of SVG favicons and of `prefers-color-scheme` inside them.
- **Home-screen tinting of web clips:** Apple's handling of dark and tinted home-screen appearances for web clips and installed web apps has no primary documentation found. Search Apple Developer documentation and WebKit release notes.
- **Licences not verified at source:** open the LICENSE files in the tailwindlabs/heroicons, phosphor-icons and tabler/tabler-icons repositories.
- **Whether a linked logo is a user interface component under 1.4.11:** check the W3C Understanding document and WCAG issue threads.

## Sources

| S-ID | Title | Publisher / author | Published | Updated | Accessed | Tier | Licence | URL |
|---|---|---|---|---|---|---|---|---|
| S-14 | Leaning on meaning could undermine your distinctive assets | Marketing Week; Jenni Romaniuk | 2025-09 (inferred) | not shown | 2026-12-01 | T3 | all rights reserved | https://www.marketingweek.com/jenni-romaniuk-meaning-distinctive-assets/ |
| S-15 | Mumbrella360: Ehrenberg-Bass Professor on fame scores | Mumbrella | 2024-05 (inferred) | not shown | 2026-12-01 | T3 | all rights reserved | https://mumbrella.com.au/mumbrella360-ehrenberg-bass-professor-says-youre-poorly-branding-if-youre-focusing-on-assets-over-your-brand-832843 |
| S-19 | Define a favicon to show in search results | Google Search Central | not shown | not shown | 2026-12-01 | T1 | not stated | https://developers.google.com/search/docs/appearance/favicon-in-search?hl=en |
| S-19b | Same page, older translated version (multiple-of-48 rule) | Google Search Central | not shown | not shown | 2026-12-01 | T1 | not stated | https://developers.google.com/search/docs/appearance/favicon-in-search?hl=ur |
| S-20 | Add a web app manifest | web.dev; Beaufort, LePage, Steiner, Rodionov | not shown | not shown | 2026-12-01 | T1 | not stated | https://web.dev/articles/add-manifest |
| S-21 | Define your app icons | MDN Web Docs | not shown | not shown | 2026-12-01 | T1 | CC BY-SA 2.5 | https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/How_to/Define_app_icons |
| S-22 | Configuring Web Applications (Safari Web Content Guide, archived) | Apple | pre-window (archived) | not shown | 2026-12-01 | T1 | all rights reserved | https://developer.apple.com/Library/ios/documentation/AppleApplications/Reference/SafariWebContent/ConfiguringWebApplications/ConfiguringWebApplications.html |
| S-23 | Bug 309949: SVG favicons don't respect media query overrides, notably for dark mode | WebKit Bugzilla | 2026-03-13 | 2026-04-11 | 2026-12-01 | T1 | not stated | https://bugs.webkit.org/show_bug.cgi?id=309949 |
| S-24 | App icons (Human Interface Guidelines) | Apple | not shown | not shown | 2026-12-01 | T1 | all rights reserved | https://developer.apple.com/design/human-interface-guidelines/app-icons |
| S-25 | Brand Vocabulary in the Context of UX: Key Terms Defined | Nielsen Norman Group; Gibbons, Kaplan | 2017-05-21 (pre-window, foundational) | not shown | 2026-12-01 | T2 | all rights reserved | https://www.nngroup.com/articles/ux-brand-terms-defined/ |
| S-26 | Understanding SC 1.4.3 Contrast (Minimum) | W3C WAI | 2023-10 (WCAG 2.2) | not shown | 2026-12-01 | T1 | W3C Document License | https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html |
| S-27 | Understanding SC 1.4.11 Non-text Contrast | W3C WAI | 2023-10 (WCAG 2.2) | not shown | 2026-12-01 | T1 | W3C Document License | https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast |
| S-28 | W3C Accessibility Guidelines (WCAG) 3.0, Working Draft | W3C Accessibility Guidelines Working Group | 2026-09-10 | not shown | 2026-12-01 | T1 | W3C Document License | https://www.w3.org/TR/wcag-3.0/ |
| S-30 | Lucide License | Lucide | not shown | not shown | 2026-12-01 | T1 | ISC; MIT for Feather-derived icons | https://lucide.dev/license |
| S-31 | Material Symbols guide | Google Fonts developer documentation | not shown | not shown | 2026-12-01 | T1 | not stated (icons Apache 2.0) | https://developers.google.com/fonts/docs/material_symbols |
| S-32 | Font Awesome Free README (7.x) | Fonticons (Font Awesome) | not shown | not shown | 2026-12-01 | T1 | CC BY 4.0 icons, OFL 1.1 fonts, MIT code | https://raw.githubusercontent.com/FortAwesome/Font-Awesome/7.x/README.md |
| S-33 | material-design-icons README | Google | not shown | not shown | 2026-12-01 | T1 | Apache 2.0 | https://raw.githubusercontent.com/google/material-design-icons/master/README.md |
| S-34 | iconflow crate documentation (licence table of icon packs) | docs.rs, third-party package | not shown | not shown | 2026-12-01 | T3 (secondary) | MIT (package) | https://docs.rs/crate/iconflow/2.1.0 |
| S-35 | stroke_morph_icons licence page (Lucide, Tabler, Heroicons notices) | pub.dev, third-party package | not shown | not shown | 2026-12-01 | T3 (secondary) | MIT (package) | https://pub.dev/packages/stroke_morph_icons/license |
| S-44 | Liquid Glass Is Cracked, and Usability Suffers in iOS 26 | Nielsen Norman Group; Raluca Budiu | 2025-10-10 | not shown | 2026-12-01 | T2 | all rights reserved | https://nngroup.com/articles/liquid-glass |

### Read depth

- **Opened in full:** S-14, S-20, S-25, S-44.
- **Read from search extracts of the primary page:** S-19, S-19b, S-21, S-22, S-23, S-24, S-26, S-27, S-30, S-31, S-32, S-33.
- **Read from the abstract or summary only:** S-15.
- **Secondary sources used only to flag licences for verification:** S-34, S-35.
