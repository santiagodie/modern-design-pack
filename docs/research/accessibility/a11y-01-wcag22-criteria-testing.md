---
title: WCAG 2.2 new success criteria, WCAG 3 and APCA status, alternative text decisions
topic: accessibility
file: a11y-01-wcag22-criteria-testing.md
covers: What each WCAG 2.2 addition requires, how it fails and how to test it; removal of 4.1.1; what is safe to say about WCAG 3 and APCA; alt text decisions by image purpose.
not_here: ARIA components and cognitive accessibility (a11y-02); EU, Spanish and US law and accessibility statements (a11y-03); automated tool coverage, headless manual protocols, severity and reporting language (a11y-04).
window: 2023-12-01..2026-12-01
generated: 2026-12-01
source_count: 14
---

# WCAG 2.2 new success criteria, WCAG 3 and APCA status, alternative text decisions

Abbreviations used: WCAG (Web Content Accessibility Guidelines), SC (success criterion), AA/AAA (WCAG conformance levels), W3C (World Wide Web Consortium), WAI (Web Accessibility Initiative), AG WG (Accessibility Guidelines Working Group), APCA (Accessible Perceptual Contrast Algorithm), CSS (Cascading Style Sheets), CAPTCHA (Completely Automated Public Turing test to tell Computers and Humans Apart), ISO/IEC (International Organization for Standardization / International Electrotechnical Commission), EN (European Norm).

## Summary

- The audit baseline is WCAG 2.2 Level A and AA. Six of the nine new criteria are A or AA and are pass/fail items: 2.4.11, 2.5.7, 2.5.8, 3.2.6, 3.3.7, 3.3.8. Three are AAA (2.4.12, 2.4.13, 3.3.9) and are reported as advisory only.
- 4.1.1 Parsing is obsolete and removed; the skill never reports markup validity as a WCAG failure.
- Understanding documents and Techniques are informative. A matched "Failure" technique (F108, F109, F110) is strong evidence of a failure, not a legal or conformance verdict.
- The plugin's 24 by 24 CSS px MUST is stricter than SC 2.5.8, which has five exceptions; the audit must apply those exceptions before calling a failure.
- WCAG 3 is a Working Draft, years from completion; nothing in it is a requirement. APCA is not part of the current WCAG 3 draft; contrast verdicts use the WCAG 2 ratio only.
- WCAG 2.2 is also ISO/IEC 40500:2025 (the October 2023 text). Cite WCAG 2.2 as the standard, with the 12 December 2024 update noted.
- Alt text is decided by the image's purpose in context (decorative, functional, informative, complex, text), not by what the image depicts. An empty alt is correct for decorative and redundant images and never correct for an image that is the only content of a link or button.
- Alt text must never carry claims, keywords or marketing that the image itself does not show (truthfulness principle).

## Findings

### A11Y-001 4.1.1 Parsing is not reported

- **Rule:** Do not report HTML validation errors as a WCAG 2.2 failure; report only their user-facing consequences under 1.3.1 Info and Relationships or 4.1.2 Name, Role, Value.
- **Why:** W3C states parsing problems were relevant when assistive technology parsed markup itself; it now relies on the browser, so issues that matter fail other criteria instead (S-08).
- **When it flips:** When an audit is explicitly against WCAG 2.0 or 2.1, those versions now carry a note that 4.1.1 is always satisfied for HTML or XML content, so the result is the same (S-08). Duplicate IDs that break a label or ARIA reference are still reported, under 1.3.1 or 4.1.2.
- **Values:** none.
- **Support/status:** Normative removal in WCAG 2.2 (Recommendation 5 October 2023, updated 12 December 2024).
- **Evidence:** S-01, S-08; T1; verified.
- **Confidence:** high; stated directly in the W3C FAQ and the standard's What's New page.
- **Reuse:** summarise-only (link to S-08).

### A11Y-002 2.4.11 Focus Not Obscured (Minimum), AA

- **Rule:** Flag a failure when a focused component is entirely hidden by author content (sticky header, sticky footer, cookie banner, chat widget, non-modal overlay) at any tested viewport.
- **Why:** Sighted keyboard, switch and voice users must see where focus is; if they cannot, they may think the page has stopped responding (S-02).
- **When it flips:** Partly hidden passes at AA (full visibility is the AAA SC 2.4.12). Content the user opened does not fail if the user can reveal the focused item without moving focus, for example by pressing Escape or scrolling. A correctly built modal dialog always passes because it takes focus. Only the initial position of user-movable panels is tested (S-02).
- **Values:** "entirely hidden" is the threshold; the component, not its focus ring, is measured.
- **Support/status:** WCAG 2.2 AA, normative.
- **Evidence:** S-01, S-02; T1; verified. Failure technique F110 (sticky header or footer completely hiding focus); sufficient technique C43 (CSS `scroll-padding`).
- **Confidence:** high; normative text plus Understanding document.
- **Reuse:** adapt (paraphrase; link to S-02).
- Test outline [inference]: Tab through each page at desktop and phone widths; after each Tab, compare the focused element's bounding box with the boxes of every fixed or sticky element and of visible overlays; record "entirely covered" as probable failure, "partly covered" as AAA advisory. If the focus indicator itself is fully covered, also check 2.4.7 Focus Visible (S-02).

### A11Y-003 2.4.12 Focus Not Obscured (Enhanced), AAA

- **Rule:** Report any partial covering of the focused component as an advisory improvement, never as an AA failure.
- **Why:** The more of a component is covered, the harder focus is to see; AAA requires no part to be hidden (S-01, S-02).
- **When it flips:** Becomes a requirement only if the project explicitly targets AAA.
- **Values:** zero pixels of the component hidden by author content.
- **Support/status:** WCAG 2.2 AAA.
- **Evidence:** S-01, S-02; T1; verified.
- **Confidence:** high.
- **Reuse:** summarise-only.

### A11Y-004 2.4.13 Focus Appearance, AAA, as a design target

- **Rule:** Use the 2.4.13 geometry as the plugin's design target for custom focus styles, and report shortfalls as advisory; report missing focus indication as a 2.4.7 (AA) failure.
- **Why:** Many people, including older users, cannot see small visual changes; 2.4.13 gives a measurable indicator size and contrast (S-01).
- **When it flips:** Exempt when the indicator is the browser default and the author has not changed the indicator or its background (S-01).
- **Values:** indicator area at least equal to a 2 CSS px thick perimeter of the unfocused component; contrast at least 3:1 between the same pixels in focused and unfocused states (S-01).
- **Support/status:** WCAG 2.2 AAA.
- **Evidence:** S-01; T1; single-source (normative text only).
- **Confidence:** high for the values; medium that a headless check can measure the changed-pixel area reliably [inference].
- **Reuse:** summarise-only.

### A11Y-005 2.5.7 Dragging Movements, AA

- **Rule:** Flag any author-built drag interaction (sortable list, kanban, slider thumb, map pan, drag carousel, drawing a selection) that has no single-pointer alternative operable by click or tap.
- **Why:** People with tremor or using head pointers, eye gaze or speech-driven mouse emulation cannot press, hold and move accurately (S-05).
- **When it flips:** Passes when dragging is essential or the drag is provided by the browser (page scroll, `overflow` scrolling, pull to refresh). A keyboard alternative alone does not satisfy 2.5.7 unless it also gives clickable controls. A text input is an acceptable alternative (S-05).
- **Values:** none.
- **Support/status:** WCAG 2.2 AA.
- **Evidence:** S-01, S-05; T1; verified. Failure F108; sufficient G219.
- **Confidence:** high for the rule; medium for automated detection, because finding drag handlers needs script inspection and interaction [inference].
- **Reuse:** adapt.
- Test outline [inference]: find elements with `draggable`, pointer or mouse move handlers, or known drag libraries in source; for each, try to reach the same outcome using only clicks or taps; record the alternative found or "none".

### A11Y-006 2.5.8 Target Size (Minimum), AA

- **Rule:** Measure each pointer target; flag it as a probable failure only when it is under 24 by 24 CSS px and none of the five exceptions applies.
- **Why:** Small, crowded targets cause wrong activations for people with tremor, limited dexterity, one-handed use or shaky environments (S-03).
- **When it flips:** Exceptions (S-01, S-03): Spacing (a 24 CSS px diameter circle centred on each undersized target's bounding box intersects no other target or circle); Equivalent (another conforming control on the page does the same thing); Inline (in a sentence or limited by line-height of surrounding text); User agent control (unstyled browser control); Essential (for example map pins, dense data visualisations, legally mandated layouts). Targets covered by a dialog, cookie banner or dropdown are not tested while covered; targets inside the new overlay are (S-03).
- **Values:** 24 by 24 CSS px; an axis-aligned 24 by 24 square must fit fully inside the target; rounded or circular targets of 24 px diameter are undersized and go to the spacing test; zoom does not help because CSS px size does not change with zoom; 44 by 44 CSS px is AAA SC 2.5.5 (S-03).
- **Support/status:** WCAG 2.2 AA.
- **Evidence:** S-01, S-03; T1; verified. Sufficient technique C42.
- **Confidence:** high.
- **Reuse:** adapt.
- Plugin note: the plugin's existing MUST (24 by 24) is stricter than 2.5.8; see Conflicts. The plugin's 44 px SHOULD matches the AAA threshold and W3C's own encouragement to use larger targets for important controls (S-03).

### A11Y-007 3.2.6 Consistent Help, A

- **Rule:** Across the pages audited, check that any help mechanism present on several pages (contact details, contact form or chat, self-help page, chatbot) keeps the same order relative to other repeated content at the same breakpoint.
- **Why:** People with cognitive disabilities find help faster when it is always in the same place (S-07).
- **When it flips:** No requirement to provide help at all; pages without help do not fail. Different sets of pages (for example marketing site vs application, or checkout with a different template) may differ. Different breakpoints, zoom levels or orientation are different variations. Visually moved but same DOM order does not fail (S-07).
- **Values:** order in serialized DOM, compared at the same viewport.
- **Support/status:** WCAG 2.2 A.
- **Evidence:** S-01, S-07; T1; verified. Sufficient G220.
- **Confidence:** high for the rule; medium for a 3-page audit, because 3 pages may not belong to one set or may not repeat the mechanism [inference].
- **Reuse:** adapt.

### A11Y-008 3.3.7 Redundant Entry, A

- **Rule:** In a multi-step process, flag fields that ask again for information the user already entered or was given in the same process and is neither pre-filled nor selectable on the page.
- **Why:** Recall from working memory is a barrier for people with cognitive disabilities and increases errors and fatigue for everyone (S-06).
- **When it flips:** Re-entry is allowed when essential (for example memory games), for security (confirming a new password), or when earlier data is no longer valid. Browser autocomplete does not count; the site must provide the data. Does not require storage across sessions (S-06).
- **Values:** none.
- **Support/status:** WCAG 2.2 A.
- **Evidence:** S-01, S-06; T1; verified. Sufficient G221.
- **Confidence:** high for the rule; low for a read-only audit, because completing a process usually means submitting data, which a read-only skill must not do [inference].
- **Reuse:** adapt.

### A11Y-009 3.3.8 Accessible Authentication (Minimum), AA

- **Rule:** Flag a login, verification or account-recovery step that requires remembering, transcribing, calculating or solving a puzzle unless an alternative method or an assisting mechanism exists.
- **Why:** Remembering passwords, retyping one-time codes and solving puzzles exclude many people with cognitive disabilities (S-04).
- **When it flips:** Passes if password managers can fill the fields (correct input purpose and names) and paste is allowed; if another method exists (email link, passkey via WebAuthn, OAuth, device confirmation); for object-recognition CAPTCHAs and recognition of the user's own images (AA only). Does not apply to account creation. Name, email and phone number are not cognitive tests (S-04).
- **Values:** none.
- **Support/status:** WCAG 2.2 AA.
- **Evidence:** S-01, S-04; T1; verified. Failure F109 (blocking paste or requiring re-entry in a different format, such as "type the 3rd and 5th characters"); sufficient G218, H100.
- **Confidence:** high.
- **Reuse:** adapt.
- Common failures (S-04): paste blocked on password or code fields; one-time code split into one input per digit so pasting fills only one box; partial-character password challenges; maths or logic CAPTCHAs with no alternative; audio CAPTCHA that still requires transcription.
- Test outline [inference]: without logging in, inspect login and code fields for `autocomplete` values, accessible names, `onpaste` or similar blocking handlers, `maxlength=1` digit boxes, and CAPTCHA type; mark "needs human check" when the flow is behind credentials.

### A11Y-010 3.3.9 Accessible Authentication (Enhanced), AAA

- **Rule:** Report object-recognition or personal-image challenges as advisory under 3.3.9.
- **Why:** Some people cannot identify objects or recall images they supplied (S-01).
- **When it flips:** Required only for AAA targets.
- **Values:** none.
- **Support/status:** WCAG 2.2 AAA.
- **Evidence:** S-01, S-04; T1; verified.
- **Confidence:** high.
- **Reuse:** summarise-only.

### A11Y-011 Informative status of Understanding and Techniques

- **Rule:** Describe a matched W3C failure technique as "probable failure of SC x" and a missing sufficient technique as "not determined", never as non-conformance by itself.
- **Why:** Only the WCAG standard is normative; techniques are informative, content can meet an SC by other means, and using a technique does not guarantee conformance (S-08).
- **When it flips:** none.
- **Values:** none.
- **Support/status:** n/a.
- **Evidence:** S-08; T1; single-source (authoritative).
- **Confidence:** high.
- **Reuse:** summarise-only.

### A11Y-012 WCAG 3 status

- **Rule:** Mention WCAG 3 only as "a W3C Working Draft that will change"; never report a WCAG 3 requirement, tier or score as a finding.
- **Why:** W3C says WCAG 3 is incomplete, expected to become a standard in a few years, and advises meeting WCAG 2.2 now (S-09).
- **When it flips:** When W3C publishes WCAG 3 as a Candidate Recommendation or later; re-check S-09.
- **Values:** latest Working Draft and Explainer updated September 2026; draft sections carry status labels Placeholder, Exploratory, Developing, Refining, Mature. The September 2026 draft proposes one conformance level ("Tier 3") with requirement tags Physical harm, Risk, Barrier, Friction (S-09). WCAG 2 will not be deprecated for several years after WCAG 3 is final (S-09). No WCAG 2.3 is planned (S-08).
- **Support/status:** Draft, not normative.
- **Evidence:** S-08, S-09; T1; verified.
- **Confidence:** high.
- **Reuse:** link.
- Safe to mention: the draft's harm-based tags as a vocabulary that resembles severity grading (see a11y-04) [inference]. Not safe: claiming any site "meets WCAG 3".

### A11Y-013 APCA status

- **Rule:** Compute contrast verdicts only with the WCAG 2 contrast ratio; if APCA values are shown at all, label them "experimental, not a WCAG requirement" and never let them override a WCAG 2 failure.
- **Why:** The WCAG 3 Editor's Draft says the WCAG 3 contrast algorithm is yet to be determined; APCA was exploratory and was removed from the July 2023 Working Draft (S-11, reporting the Editor's Draft and W3C issue). The APCA author also states it is draft guidance, not WCAG 3 (comment on S-11).
- **When it flips:** If a future WCAG 3 draft at Developing status or later names an algorithm.
- **Values:** none.
- **Support/status:** not part of any W3C standard or current Working Draft.
- **Evidence:** S-11 (T3), consistent with S-09 (T1, which does not list APCA); single-source for the removal detail.
- **Confidence:** medium; the removal history rests on one T3 source that quotes and links primary W3C material, which I did not open separately.
- **Reuse:** link.

### A11Y-014 Which WCAG 2.2 text to cite

- **Rule:** Cite "WCAG 2.2 (W3C Recommendation, 5 October 2023, updated 12 December 2024)" and note that ISO/IEC 40500:2025 is the October 2023 text.
- **Why:** The December 2024 update changed four definitions (single pointer, used in an unusual or restricted way, motion animation, programmatically determined) (S-08); the ISO edition reproduces the 2023 version (S-10).
- **When it flips:** When ISO/IEC 40500 or EN 301 549 adopt the 2024 text (W3C says it is working on this) (S-10).
- **Values:** ISO/IEC 40500:2025, approved 21 October 2025 (S-10).
- **Support/status:** normative.
- **Evidence:** S-08, S-10; T1; verified.
- **Confidence:** high.
- **Reuse:** summarise-only.

### A11Y-015 Empty alt for decorative and redundant images

- **Rule:** Use `alt=""` when the image adds nothing the page does not already say in text, or is purely visual decoration; prefer CSS backgrounds for pure decoration.
- **Why:** Screen reader users otherwise hear verbose, meaningless descriptions; an empty alt is a deliberate statement that the image can be skipped (S-12, S-14).
- **When it flips:** Never empty when the image is the only content of a link or button; never empty when the image shows information not present in nearby text (S-12, S-14). A missing `alt` attribute is not the same as an empty one.
- **Values:** none.
- **Support/status:** SC 1.1.1 Non-text Content (A).
- **Evidence:** S-12 (T1), S-14 (T2); verified.
- **Confidence:** high.
- **Reuse:** adapt.
- Review heuristic (S-14): ask "if I could not use this image, what would I put in its place?"; if nothing, the alt is empty.

### A11Y-016 Functional images

- **Rule:** When an image is a link or button, write alt text that states the destination or action, not the appearance.
- **Why:** Out of context (for example a links list), the alt text is all the screen reader has (S-14).
- **When it flips:** If visible text inside the same link already names the destination, the image becomes redundant and takes `alt=""`; an icon that adds information (such as file type) inside a text link gets only that extra word (S-14).
- **Values:** none.
- **Support/status:** SC 1.1.1 (A), 2.4.4 Link Purpose (A).
- **Evidence:** S-12, S-14; T1/T2; verified.
- **Confidence:** high.
- **Reuse:** adapt.

### A11Y-017 Informative images

- **Rule:** Give a short alt that conveys what the image means in this context, without "image of" or "photo of" unless the medium matters.
- **Why:** The same picture needs different alt text depending on the surrounding text; algorithms can say what an image depicts but not what it means on the page (S-14).
- **When it flips:** If the caption or adjacent text already conveys it, use `alt=""` (S-12, S-14).
- **Values:** WebAIM: usually a few words, rarely a short sentence or two (S-14).
- **Support/status:** SC 1.1.1 (A).
- **Evidence:** S-12, S-14; verified.
- **Confidence:** high.
- **Reuse:** adapt.

### A11Y-018 Complex images, charts and diagrams

- **Rule:** For charts, graphs, maps and diagrams, give a short alt that identifies the image and says where the long description is, plus a long description (text, list or data table) on the same page or a linked page.
- **Why:** Values, trends and relationships do not fit in an alt attribute; long descriptions also help people with low vision or learning disabilities (S-13).
- **When it flips:** Text-only long descriptions can use `aria-describedby`; structured ones (headings, tables) must be real page content, because `aria-describedby` flattens structure (S-13). `longdesc` is deprecated (S-14).
- **Values:** none.
- **Support/status:** SC 1.1.1 (A).
- **Evidence:** S-13 (T1), S-14 (T2); verified.
- **Confidence:** high.
- **Reuse:** adapt.

### A11Y-019 Images of text and screenshots

- **Rule:** When an image contains text not present elsewhere, put that text (or its essential part) in the alt; when a screenshot illustrates a step, describe what the reader needs from it, and move long content into page text.
- **Why:** The decision tree treats text in images by function: redundant or purely visual text gets empty alt; otherwise the alt carries the text (S-12).
- **When it flips:** Logos keep the organisation name as alt (S-14). Large screenshots of data or code are complex images (A11Y-018).
- **Values:** none.
- **Support/status:** SC 1.1.1 (A); SC 1.4.5 Images of Text (AA) applies when real text could be used.
- **Evidence:** S-12, S-14; screenshot handling is [inference] from those rules (neither source treats screenshots as a category).
- **Confidence:** medium.
- **Reuse:** adapt.

### A11Y-020 No invented content in alt text

- **Rule:** Never put claims, keywords, guarantees or facts in alt text that the image itself does not show.
- **Why:** WebAIM names injecting extra or search-engine-directed information into alt as a common mistake (S-14); it also breaks the plugin's "never invent content" principle.
- **When it flips:** none.
- **Values:** none.
- **Support/status:** SC 1.1.1 requires an equivalent, not an addition.
- **Evidence:** S-14; T2; single-source.
- **Confidence:** high.
- **Reuse:** adapt.

### A11Y-021 Limits of alt checks

- **Rule:** Report missing alt attributes as definite findings; report alt quality (wrong purpose, redundant, file names, "image of") as "needs review".
- **Why:** Tools can find a missing or suspicious alt but cannot judge meaning in context; that judgement depends on purpose (S-12, S-14).
- **When it flips:** File-name alts (for example ending in .jpg) are near-certain failures [inference].
- **Values:** none.
- **Support/status:** n/a.
- **Evidence:** S-12, S-14; [inference] for the split.
- **Confidence:** medium.
- **Reuse:** adapt.

## Conflicts

| Claim | Position A + sources | Position B + sources | Better supported and why |
|---|---|---|---|
| Minimum target size | Plugin: 24 by 24 CSS px is a MUST for every target | WCAG 2.2 SC 2.5.8: 24 by 24 unless Spacing, Equivalent, Inline, User agent or Essential applies (S-01, S-03) | Keep the plugin MUST for what the plugin builds, but the audit skill must apply the five exceptions before reporting a WCAG failure; otherwise it reports false failures (for example inline links). Report "below plugin standard" separately from "probable 2.5.8 failure". |
| Contrast algorithm | Some tools and posts present APCA as the WCAG 3 contrast method (described in S-11) | WCAG 3 Editor's Draft: algorithm yet to be determined; APCA removed in 2023 (S-11); WCAG 3 itself is a draft (S-09) | WCAG 2 ratio: it is the only normative method; APCA has no standing in any W3C standard. |
| Date of WCAG 2.2 | 14 December 2022 (a university web page found in search; not opened as evidence) | 5 October 2023 (S-01, S-08) | 5 October 2023; W3C primary sources. |

## Popular but unsupported

- "WCAG 2.2 requires 44 by 44 px targets." The AA requirement is 24 by 24 CSS px with exceptions; 44 by 44 is AAA SC 2.5.5 (S-03).
- "Parsing errors still fail WCAG." Removed in 2.2 and always satisfied in 2.0/2.1 for HTML (S-08).
- "APCA is the WCAG 3 contrast standard." Not in the current draft (S-11); WCAG 3 is not a standard (S-09).
- "WCAG 3 replaces WCAG 2 soon." Years away; WCAG 2 will not be deprecated for several years after WCAG 3 is final (S-09).
- "Accessible Authentication bans passwords." Passwords pass if managers can fill them and paste is allowed (S-04).
- "Every image needs a descriptive alt." Decorative and redundant images should have `alt=""` (S-12, S-14).
- "Add keywords to alt text for SEO." Extraneous information in alt is a recognised mistake (S-14).

## Open questions

- Whether a headless browser can reliably measure the 2.4.13 changed-pixel area; settle by testing pixel-diff of focused vs unfocused screenshots on sample components.
- Whether EN 301 549 v4 will reference the October 2023 or December 2024 WCAG 2.2 text; settle with ETSI work programme (covered in a11y-03).
- Primary W3C record of APCA's removal: open the July 2023 WCAG 3 Working Draft and GitHub issue w3c/silver#663 directly.
- Screenshot alt text: no T1/T2 source found that treats screenshots as their own category; search WAI tutorials changelog and GOV.UK guidance.

## Sources

| S-ID | Title | Publisher/author | Published | Updated | Accessed | Tier | Licence | URL |
|---|---|---|---|---|---|---|---|---|
| S-01 | What's New in WCAG 2.2 | W3C WAI (ed. S. L. Henry) | 2023-10-05 (pre-window, foundational: current normative version) | 2023-10-05 | 2026-12-01 | T1 | W3C permissive licence; see WAI "Permission to Use WAI Material" | https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/ |
| S-02 | Understanding SC 2.4.11 Focus Not Obscured (Minimum) | W3C AG WG | not stated | 2026-06-15 | 2026-12-01 | T1 | W3C permissive licence | https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum |
| S-03 | Understanding SC 2.5.8 Target Size (Minimum) | W3C AG WG | not stated | 2026-11-02 | 2026-12-01 | T1 | W3C permissive licence | https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html |
| S-04 | Understanding SC 3.3.8 Accessible Authentication (Minimum) | W3C AG WG | not stated | 2026-09-06 | 2026-12-01 | T1 | W3C permissive licence | https://www.w3.org/WAI/WCAG22/Understanding/accessible-authentication-minimum |
| S-05 | Understanding SC 2.5.7 Dragging Movements | W3C AG WG | not stated | 2026-08-10 | 2026-12-01 | T1 | W3C permissive licence | https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements |
| S-06 | Understanding SC 3.3.7 Redundant Entry | W3C AG WG | not stated | 2025-09-17 | 2026-12-01 | T1 | W3C permissive licence | https://www.w3.org/WAI/WCAG22/Understanding/redundant-entry |
| S-07 | Understanding SC 3.2.6 Consistent Help | W3C AG WG | not stated | 2026-03-09 | 2026-12-01 | T1 | W3C permissive licence | https://www.w3.org/WAI/WCAG22/Understanding/consistent-help |
| S-08 | WCAG 2 FAQ | W3C WAI (ed. S. L. Henry) | 2006-10 | 2026-10-13 | 2026-12-01 | T1 | W3C permissive licence | https://www.w3.org/WAI/standards-guidelines/wcag/faq/ |
| S-09 | WCAG 3 Introduction | W3C WAI (ed. S. L. Henry) | not stated | 2026-11-16 | 2026-12-01 | T1 | W3C permissive licence | https://www.w3.org/WAI/standards-guidelines/wcag/wcag3-intro/ |
| S-10 | W3C WCAG 2.2 approved as ISO/IEC international standard | W3C (press release) | 2025-10-21 | not stated | 2026-12-01 | T1 | W3C Document License | https://www.w3.org/press-releases/2025/wcag22-iso-pas/ |
| S-11 | WCAG3 Contrast as of April 2026 | Adrian Roselli | 2026-04-10 | 2026-04-13 | 2026-12-01 | T3 | not stated (all rights reserved assumed) | https://adrianroselli.com/2026/04/wcag3-contrast-as-of-april-2026.html |
| S-12 | An alt Decision Tree | W3C WAI EOWG (eds. E. Eggert, S. Abou-Zahra) | not stated | 2024-05-13 | 2026-12-01 | T1 | W3C permissive licence | https://www.w3.org/WAI/tutorials/images/decision-tree/ |
| S-13 | Complex Images (Images Tutorial) | W3C WAI EOWG | not stated | 2026-04-08 | 2026-12-01 | T1 | W3C permissive licence | https://www.w3.org/WAI/tutorials/images/complex/ |
| S-14 | Alternative Text | WebAIM | not stated | 2021-10-19 (pre-window, foundational: still the maintained WebAIM reference, consistent with S-12) | 2026-12-01 | T2 | © WebAIM; terms at webaim.org/copyright | https://webaim.org/techniques/alttext/ |
