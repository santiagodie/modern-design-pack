---
title: Forms, validation and submission
topic: Form field design, validation timing and messaging, honest submission states
file: cmp-01-forms.md
covers: Labels, placeholders, required/optional marking, autocomplete, type/inputmode, field width, iOS focus zoom, validation, error summary, submission, double submit, disabled buttons, success and failure states
not_here: Control states and feedback components (cmp-02-states-feedback.md); dialogs and data tables (cmp-03-overlays-data.md); navigation, back-button behaviour and information architecture (cmp-04-navigation-ia.md)
window: 2023-12-01..2026-12-01
generated: 2026-12-01
source_count: 17
---

# Forms, validation and submission

## Summary

- Visible labels above fields; never a placeholder in place of a label, hint or example.
- Mark optional fields with "(optional)" when most fields are required; how to mark required fields is contested (see Conflicts).
- Use `autocomplete` tokens wherever an input purpose exists; this is a Web Content Accessibility Guidelines (WCAG) 2.2 Level AA obligation (Success Criterion, SC, 1.3.5) in production.
- Pick `type` and `inputmode` per field; avoid `type="number"` for anything that is not a quantity to increment.
- Size fields to their expected content; keep touch-device field text at 16 CSS px or more (behaviour observed, not documented by Apple).
- Validate on submit by default, keep the user's data, show an error summary that takes focus, and write errors as "what happened + how to fix".
- Never disable submit to signal invalid input; protect against double submission on the server whatever the client does.
- Show success only after a confirmed server response. With no endpoint, say so plainly; never simulate "sent".

## Findings

### CMP-001 Visible label above every field

- **Rule:** Give every input a visible `<label for>` placed above it, short, in sentence case, without a trailing colon, one label per input.
- **Why:** Clicking a label focuses its input; screen readers announce the label when the label or the input gets focus; top-aligned labels survive narrow viewports.
- **When it flips:** The text input guidance says labels should be visible "in most cases"; a single-purpose control whose purpose is obvious from adjacent visible text may use a visually hidden label `[inference]`.
- **Values:** none
- **Support/status:** HTML `<label>`; Baseline status not checked in this session.
- **Evidence:** S-04 (T2), S-06 (T1); verified
- **Confidence:** high; two independent sources agree.
- **Reuse:** adopt (S-04 Open Government Licence v3.0, OGL; S-06 CC BY 4.0)

### CMP-002 No placeholder text as label, hint or example

- **Rule:** Put hints and examples in hint text linked to the field, not in `placeholder`.
- **Why:** Placeholder text disappears on typing (memory load, harder review); not all screen readers announce it; default placeholder styling often fails WCAG 2.2 SC 1.4.3 contrast.
- **When it flips:** S-06 elsewhere suggests format hints "with text or a placeholder" for year inputs; treat placeholder-only hints as a review flag, not a technique (see Conflicts).
- **Values:** none
- **Support/status:** n/a
- **Evidence:** S-04 (T2), S-06 (T1); conflicting on format hints only
- **Confidence:** high for "not instead of a label"; medium for "never for examples".
- **Reuse:** adopt

### CMP-003 Mark optional fields; decide how to mark required ones by form composition

- **Rule:** When a form mixes required and optional fields, add "(optional)" to optional labels (and to the legend for radio or checkbox groups); when every field is required, state that or mark each field, because marking nothing is ambiguous.
- **Why:** Users cannot know a site's data requirements in advance; ambiguity causes failed submissions.
- **When it flips:** Very short forms whose purpose implies all fields are required (sign-in with two fields, a single search box) need no marking (S-08). GOV.UK forbids asterisks; web.dev and other sources recommend them (see Conflicts).
- **Values:** 32% of test users made a validation error when only optional fields were marked (Baymard Institute 2018, as reported by S-08; primary not opened).
- **Support/status:** WCAG 2.2 SC 3.3.2 (Level A): marking only optional fields does not fail when fields are mixed; it fails when all fields are required and nothing says so (TPGi interpretation, S-08).
- **Evidence:** S-05 (T2), S-08 (T2), S-06 (T1); conflicting
- **Confidence:** medium; the composition rule is well supported, the marker style is contested.
- **Reuse:** S-05 adopt; S-08 summarise-only; S-06 adapt

### CMP-004 Ask only for what you will use

- **Rule:** Before adding a field, know why it is asked and how the answer is used; remove fields without a use; allow "I do not know" where that is a valid answer.
- **Why:** Fewer fields means fewer errors and less abandonment; it also reduces privacy exposure and data liability.
- **When it flips:** Legal or contractual requirements may force a field; then explain why it is asked in hint text.
- **Values:** none
- **Support/status:** n/a
- **Evidence:** S-05 (T2), S-06 (T1); verified
- **Confidence:** high
- **Reuse:** adopt

### CMP-005 Use `autocomplete` tokens wherever an input purpose exists

- **Rule:** Set `autocomplete` on every field that collects data about the user, with stable `name` and `id` values across page loads and deployments.
- **Why:** Browsers can autofill securely, which saves typing on mobile and helps people with motor or memory impairments; WCAG 2.2 SC 1.3.5 (Level AA) requires it for listed input purposes.
- **When it flips:** Prototypes tested on shared devices do not need it (S-04). Do not add fields such as `honorific-prefix` just to have a token; that token does not work in most browsers and breaks address autofill (S-06).
- **Values:** Tokens verified in opened sources: `name`, `given-name`, `family-name`, `additional-name`, `additional-name-initial`, `nickname`, `honorific-prefix`, `honorific-suffix`, `address-line1`, `address-line2`, `street-address` (for a single textarea), `postal-code`, `bday-day`, `bday-month`, `bday-year`, `cc-number`, `cc-name`, `cc-exp`, `cc-exp-month`, `cc-exp-year`, `cc-csc`; section prefixes `shipping` and `billing`. Tokens `email` and the `tel-*` family were seen only in snippets; confirm in the WHATWG autofill section.
- **Support/status:** Legal and accessibility: WCAG 2.2 SC 1.3.5 AA. Baseline status not checked.
- **Evidence:** S-04 (T2), S-05 (T2), S-06 (T1); verified
- **Confidence:** high
- **Reuse:** adopt

### CMP-006 Pick `type` and `inputmode` per kind of data

- **Rule:** Choose the input type by what the user enters, not by how it looks.
- **Why:** The right type gives the right on-screen keyboard and avoids accidental changes.
- **When it flips:** Negative numbers: some on-screen keypads cannot type a minus sign, so use `type="text"` without `inputmode` (S-04).
- **Values:**
  - Email: `type="email"` (S-06).
  - Phone: `type="tel"`, one single input, not split into parts (S-06).
  - Whole numbers, card numbers, account numbers: `type="text"` plus `inputmode="numeric"` (S-04, S-06).
  - Decimal numbers: `inputmode="decimal"` (GOV.UK guidance changed Jun 2026, S-04).
  - Names: `type="text"`, one single name input unless there is a real need to split, `spellcheck="false"`, accept Unicode letters (`\p{L}`) (S-04, S-06).
  - Address: two flexible lines or one `textarea` with `street-address`; avoid making postal code required for international audiences; label "Country/region" (S-06).
  - Free text longer than one line: `textarea` (S-04).
  - Codes and references: `spellcheck="false"`, extra letter spacing for codes users cannot memorise (S-04).
  - Avoid `type="number"` unless research shows a need: scroll can change the value and non-numeric input gets no explicit feedback (S-04, S-06).
  - Use `enterkeyhint` (`next`, `previous`, `done`, `search`) to label the mobile Enter key; it does not change behaviour (S-06).
- **Support/status:** S-06 calls `inputmode` widely supported and `enterkeyhint` supported on Android and iOS; Baseline status not verified for either.
- **Evidence:** S-04 (T2), S-06 (T1); verified
- **Confidence:** high
- **Reuse:** adopt

### CMP-007 Size fields to their expected content

- **Rule:** Give fields of known length (postcode, phone, year) a width that matches that length; give open-ended fields fluid widths.
- **Why:** Width is a hint about what to enter.
- **When it flips:** Fixed widths shrink to fit when wider than the viewport (S-04). Do not use `maxlength` to enforce length: it truncates silently, breaks formatting with spaces, and some assistive technology does not announce it. State the limit in the hint and return an error only after normalisation.
- **Values:** GOV.UK fixed widths: 20, 10, 5, 4, 3 and 2 characters; fluid widths: full, three-quarters, two-thirds, one-half, one-third, one-quarter of the container (S-04).
- **Support/status:** n/a
- **Evidence:** S-04 (T2); single-source
- **Confidence:** medium; one design system, though widely copied.
- **Reuse:** adopt

### CMP-008 Keep touch-device field text at 16 CSS px or more

- **Rule:** On touch devices set `input`, `select` and `textarea` text to at least 16 CSS px; do not suppress the effect with `maximum-scale=1` or `user-scalable=no`.
- **Why:** Safari on iOS zooms the page when a field with smaller text is focused. Blocking zoom in the viewport tag hides that zoom on iOS but can stop pinch zoom in other browsers, which harms people with low vision `[inference]`.
- **When it flips:** Desktop-only interfaces are unaffected `[inference]`.
- **Values:** 16 px no zoom; 15 px or less zooms (S-07). Apple or WebKit documentation stating the threshold: not found. GitHub issues attribute it to a constant of 16 in WebKit source (`WKWebViewIOS.mm`, `_zoomToFocusRect:`); not opened, so listed under Unverified leads.
- **Support/status:** n/a (engine behaviour, not a standard)
- **Evidence:** S-07 (T3, pre-window); single-source
- **Confidence:** medium; consistent practitioner observation, no primary vendor statement.
- **Reuse:** link

### CMP-009 Accept the user's format and normalise it

- **Rule:** Strip spaces, hyphens, brackets, dots and invisible characters from numbers and codes, trim pasted whitespace, and accept prefix or suffix symbols typed again, instead of showing an error.
- **Why:** These errors are hard to see and fix, especially when added by paste or dictation software.
- **When it flips:** Reject input when normalisation would make it ambiguous (S-01).
- **Values:** none
- **Support/status:** n/a
- **Evidence:** S-01 (T2), S-04 (T2), S-06 (T1); verified
- **Confidence:** high
- **Reuse:** adopt

### CMP-010 Validate on submit by default

- **Rule:** Validate on submit by default. For fields whose format isn't obvious, also validate when the field loses focus. Once a field has shown an error, re-check it as the user types and remove the error as soon as the value is valid.
- **Why:** Early validation interrupts people who fill in what they know first and harms slower typists.
- **When it flips:** When research shows a real benefit, for example a character limit that users would otherwise exceed after long effort (GOV.UK character count). web.dev recommends validating during entry (see Conflicts).
- **Values:** none
- **Support/status:** n/a
- **Evidence:** S-01 (T2), S-06 (T1); conflicting
- **Confidence:** medium; GOV.UK's position comes from live services, web.dev's cites no study.
- **Reuse:** S-01 adopt; S-06 adapt

### CMP-011 Always validate on the server too

- **Rule:** Treat client-side checks as a convenience; validate again on the server and keep both rule sets consistent.
- **Why:** Client checks can be bypassed and JavaScript can fail to load; user input can be malicious.
- **When it flips:** never
- **Values:** none
- **Support/status:** Security requirement (MUST).
- **Evidence:** S-01 (T2), S-06 (T1); verified
- **Confidence:** high
- **Reuse:** adopt

### CMP-012 Write errors as "what happened + how to fix"

- **Rule:** Write one specific message per failure type, reusing the words of the label, in plain language, as an instruction for empty fields and as a description for out-of-range values.
- **Why:** In live-service testing users understood what went wrong, knew how to fix it and recovered (S-02).
- **When it flips:** Do not use field errors for problems the user cannot fix (eligibility, capacity, service faults); send the user to a page that explains the problem and the next step.
- **Values:** Avoid: "An error occurred", "This field is required", "invalid", "valid", "please", "sorry", "oops", "forbidden", "illegal", "you forgot", technical codes. Templates: empty "Enter [thing]"; too long "[Thing] must be [n] characters or less"; range "[Thing] must be between [a] and [b]". Do not repeat an example already shown in the hint.
- **Support/status:** WCAG 2.2 SC 3.3.1 and 3.3.3 relate; their Understanding documents were not opened in this session.
- **Evidence:** S-02 (T2), S-04 (T2); verified
- **Confidence:** high
- **Reuse:** adopt

### CMP-013 On a failed submit: keep data, error summary first, focus to it

- **Rule:** After a failed submit, show the page again with every answer kept, prefix the page `<title>` with "Error: ", and put an error summary at the top of `main` (below breadcrumbs or back link, above the `h1`). Move keyboard focus to the summary and link each item to its field.
- **Why:** Screen readers hear the error at once; everyone sees what failed and can jump to it; nobody has to retype.
- **When it flips:** Native browser validation instead focuses the first invalid field and shows its own bubble (S-06); that is the alternative if you keep HTML validation (see Conflicts). Show a summary even for a single error (S-03).
- **Values:** Heading text "There is a problem". Summary wording identical to the inline message. Link targets: the field for single inputs; the first erroneous sub-field for multi-part inputs such as dates (the first field if unknown); the first option for radios or checkboxes.
- **Support/status:** n/a
- **Evidence:** S-01 (T2), S-02 (T2), S-03 (T2), S-06 (T1); verified
- **Confidence:** high
- **Reuse:** adopt

### CMP-014 Connect hints and errors to the field programmatically

- **Rule:** Give hint and error elements `id`s and list both in the field's (or fieldset's) `aria-describedby`; place the error after the label and hint and before the input; start the error with visually hidden "Error:" text in the page language.
- **Why:** Screen readers announce the error with the field; the hidden prefix tells users it is an error, not a hint.
- **When it flips:** none found.
- **Values:** GOV.UK markup in S-02, S-03 and S-04 uses `aria-describedby` plus an error class and red border. It does not set `aria-invalid` (observation from the opened markup); guidance on `aria-invalid` was not verified in this session.
- **Support/status:** WAI-ARIA (Web Accessibility Initiative, Accessible Rich Internet Applications) attribute; Baseline n/a.
- **Evidence:** S-02 (T2), S-03 (T2), S-04 (T2); single-publisher
- **Confidence:** medium; one publisher, though tested in live services.
- **Reuse:** adopt

### CMP-015 Use a real form and real submit buttons

- **Rule:** Wrap inputs in `<form>`, submit with `<button type="submit">`, give every other button in the form `type="button"`, and use one `<form>` per task (search and sign-up are separate forms).
- **Why:** Pressing Enter in a field triggers the first submit button; an untyped button placed earlier becomes the submit target. A real form also keeps working when scripts fail.
- **When it flips:** none
- **Values:** Default button type inside a form is `submit` (S-06).
- **Support/status:** HTML form submission; Baseline status not checked.
- **Evidence:** S-06 (T1); single-source
- **Confidence:** high; this is core HTML behaviour.
- **Reuse:** adopt

### CMP-016 Never disable submit to signal incomplete or invalid input

- **Rule:** Keep submit operable while input is incomplete; let the user submit and then explain what to fix.
- **Why:** A disabled button gives no reason; users keep tapping and assume it is broken. Disabled controls are exempt from contrast requirements, so they are often hard to see. Disabling the focused control also drops keyboard focus.
- **When it flips:** Outside forms, disabling can be the least-bad way to show a feature is temporarily unavailable, provided the reason is made clear (S-09). If something must look unavailable but stay discoverable, `aria-disabled="true"` keeps it focusable; you must then block activation in script (S-09).
- **Values:** none
- **Support/status:** n/a
- **Evidence:** S-06 (T1), S-09 (T3), S-13 Uber Base (T3), S-14 Primer (T3), S-15 USWDS (T2), S-16 Atlassian (T3), S-17 UK Parliament (T2); verified. Dissenting: S-18 Fluent 2 (T3) allows disabling submit until fields are complete.
- **Confidence:** high; the sources agree on this point, with Fluent 2 (S-18) as the only dissent.
- **Reuse:** S-06 adopt; S-09 and S-13 to S-18 summarise-only

### CMP-017 Ignore repeated clicks instead of disabling submit

- **Rule:** Make submission idempotent on the server (deduplicate repeated requests) and, on the client, ignore repeated clicks while a submission is in progress instead of using `disabled`.
- **Why:** Many users click repeatedly; duplicate orders or messages are costly. Scripts can fail, so the client alone cannot guarantee it.
- **When it flips:** No flip recorded in the sources; Fluent disables submit (S-18, see CMP-016).
- **Values:** none
- **Support/status:** n/a
- **Evidence:** S-06 (T1), S-09 (T3); conflicting on client tactic, agreeing on server protection
- **Confidence:** medium
- **Reuse:** S-06 adapt; S-09 summarise-only

### CMP-018 Show success only after a confirmed response

- **Rule:** Show success ("Message sent") only when the server confirms receipt; until then show a pending state; on failure keep the user's data and say what happened and what to do next.
- **Why:** A false success is a truthfulness failure: the user believes something happened that did not. A success message added without moving focus is a status message and must be announced (WCAG 2.2 SC 4.1.3, AA, S-11).
- **When it flips:** never (truthfulness)
- **Values:** Announce with `role="status"`. W3C cites "Your form was successfully submitted" as an example of a status message (S-11); the plugin must only produce it after confirmation `[inference]`.
- **Support/status:** WCAG 2.2 SC 4.1.3 AA.
- **Evidence:** S-11 (T1), S-02 (T2), S-12 (T3); verified for announcement; confirmation-gating is `[inference]` from the truthfulness principle
- **Confidence:** high
- **Reuse:** S-11 link; S-02 adopt; S-12 summarise-only

### CMP-019 With no endpoint, say so and give an honest alternative

- **Rule:** When a site has no backend yet, do not render a form that pretends to submit. Either omit it, or label it as not yet accepting submissions and give a working alternative channel the owner has actually provided (no invented contact details).
- **Why:** GOV.UK separates input errors from problems the user cannot fix and requires an explanation with next steps (S-01, S-02). A missing endpoint is a service problem, not a user error `[inference]`.
- **When it flips:** never (truthfulness)
- **Values:** none
- **Support/status:** n/a
- **Evidence:** S-01 (T2), S-02 (T2); principle verified, application to "no endpoint" is `[inference]`
- **Confidence:** medium; no source addresses static sites without a backend directly.
- **Reuse:** adapt

### CMP-020 Treat connection loss as a system message and keep the data

- **Rule:** When a request fails because the connection dropped, keep every entered value and show a non-blocking message that says what happened. Offer a retry the user starts, and never report success for a queued, unsent request.
- **Why:** Carbon classes network loss as a system-generated notification that must be relevant, timely and informative with next steps. GOV.UK requires keeping entered data.
- **When it flips:** Background sync that actually delivers later may say "Saved, will send when online" only if delivery is guaranteed `[inference]`.
- **Values:** none
- **Support/status:** n/a
- **Evidence:** S-12 (T3), S-02 (T2); retry pattern is `[inference]`
- **Confidence:** low; no source covers offline retry for forms specifically.
- **Reuse:** summarise-only

## Conflicts

| Claim | Position A + sources | Position B + sources | Better supported and why |
|---|---|---|---|
| When to validate | Validate on submit; not on blur or while typing (S-01) | Validate inline during entry, not just on submit (S-06) | Resolved by D1 (2026-12-03): Validate on submit by default. For fields whose format isn't obvious, also validate when the field loses focus. Once a field has shown an error, re-check it as the user types and remove the error as soon as the value is valid. |
| How to mark required fields | Mark only optional fields, never use asterisks (S-05) | Asterisk on every required field plus a note explaining it (S-06); mark required, optionally also optional (NN/g 2019 via S-08); mark both (Baymard 2018 via S-08) | Unresolved. Both are WCAG-valid for mixed forms (S-08). Baymard's 32% error figure (via S-08) favours explicit required marking for e-commerce; GOV.UK's choice is untested against it publicly. |
| Native HTML validation and `required` | Turn it off with `novalidate`; do not add `required` (S-01) | Use `required` so browsers prompt and focus missing fields (S-06); expose required state with `required` or `aria-required` (S-08) | Split: S-01 itself asks for research on whether omitting `required` harms screen reader users. A plugin can use custom messages with `novalidate` and still set `aria-required="true"` `[inference]`. |
| Disable submit after first click | Disable and relabel it (S-06) | Do not disable; use `preventDefault()` and handle duplicates on the server (S-09) | Resolved: ignore repeated clicks while submitting; Fluent (S-18) disagrees. |
| Placeholder for format hints | Hint text only; never a placeholder (S-04) | Format hints "with text or a placeholder" for numeric fields (S-06) | A: S-04 lists concrete failure mechanisms (disappearance, screen reader support, contrast), and S-06 itself warns against placeholders as labels. |
| Preventing iOS zoom | Set field text to 16 px (S-07) | `maximum-scale=1` in the viewport (reader comments on S-07) | A: the viewport workaround blocks zoom in browsers that honour it `[inference]`; S-07 comments note iOS 10+ ignores it for pinch zoom. |

## Popular but unsupported

- "Apple documents a 16 px minimum for inputs." No Apple or WebKit document was found. The behaviour is observed (S-07) and attributed to WebKit source in issue trackers (not opened).
- "Disabled submit buttons prevent errors." Both S-06 and S-09 say this hides the reason and makes users think the button is broken.
- "Real-time validation is always better." S-01 reports problems for slower typists and interruption of fill-what-you-know behaviour; S-06 recommends it without data.
- "Show a success toast as soon as the user clicks Send." No source supports success before confirmation; S-11 treats success messages as results of an action.

## Open questions

- Single-column versus multi-column layouts: no T1 or T2 source opened. GOV.UK examples use one column inside a two-thirds grid (observation from S-05). Search: Baymard "form fields multi-column"; CXL Institute form column study; NN/g "form design single column".
- Resolved by D1 (2026-12-03). Re-validating on input after an error has been shown: not covered by opened sources. A GOV.UK GitHub discussion snippet says the summary persists until resubmission (not opened). Search: GOV.UK Design System discussion 6252; Adam Silver "Form Design Patterns" live validation.
- `aria-invalid` guidance: search MDN `aria-invalid`; WAI-ARIA 1.2 spec.
- Full WHATWG autofill token list, including `email` and `tel-*`: open html.spec.whatwg.org autofill section.
- Baseline status of `inputmode`, `enterkeyhint` and `autocomplete`: check webstatus.dev.

### Unverified leads

- NN/g, "Marking Required Fields in Forms", Raluca Budiu, 2019 (fetch rate-limited).
- Baymard Institute, "E-Commerce Checkouts Need to Mark Both Required Fields and Optional Fields Explicitly", 2018 (cited by S-08; not opened).
- WebKit `Source/WebKit/UIProcess/API/ios/WKWebViewIOS.mm`, `_zoomToFocusRect:` using a standard font size of 16 (cited in GitHub issues; not opened).
- USWDS wiki "Disabled States Research Findings 2023" (snippet only).
- Smashing Magazine, "Hidden vs. Disabled In UX", 2024-05 (snippet only).

## Sources

| S-ID | Title | Publisher/author | Published | Updated | Accessed | Tier | Licence | URL |
|---|---|---|---|---|---|---|---|---|
| S-01 | Recover from validation errors | GOV.UK Design System | not shown | not shown | 2026-12-01 | T2 | OGL v3.0 | https://design-system.service.gov.uk/patterns/validation/ |
| S-02 | Error message | GOV.UK Design System | not shown | Jan 2024 (latest guidance entry) | 2026-12-01 | T2 | OGL v3.0 | https://design-system.service.gov.uk/components/error-message/ |
| S-03 | Error summary | GOV.UK Design System | not shown | Jun 2026 (change log) | 2026-12-01 | T2 | OGL v3.0 | https://design-system.service.gov.uk/components/error-summary/ |
| S-04 | Text input | GOV.UK Design System | not shown | Jun 2026 (change log) | 2026-12-01 | T2 | OGL v3.0 | https://design-system.service.gov.uk/components/text-input/ |
| S-05 | Question pages | GOV.UK Design System | not shown | not shown | 2026-12-01 | T2 | OGL v3.0 | https://design-system.service.gov.uk/patterns/question-pages/ |
| S-06 | Payment and address form best practices | web.dev, Sam Dutton | not shown | 2026-10-22 | 2026-12-01 | T1 | CC BY 4.0 (code Apache 2.0) | https://web.dev/articles/payment-and-address-form-best-practices |
| S-07 | 16px or Larger Text Prevents iOS Form Zoom | CSS-Tricks, Chris Coyier | 2021-05-04 | 2021-05-04 | 2026-12-01 | T3, pre-window (only located statement of the threshold) | not stated | https://css-tricks.com/16px-or-larger-text-prevents-ios-form-zoom/ |
| S-08 | Doing what's required: Indicating mandatory fields in an accessible way | TPGi (Vispero), David Swallow | 2024-02-06 | 2024-02-06 | 2026-12-01 | T2 | all rights reserved | https://vispero.com/resources/doing-whats-required-indicating-mandatory-fields-in-an-accessible-way/ |
| S-09 | Don't Disable Form Controls | Adrian Roselli | 2024-02-10 | 2026-07-22 | 2026-12-01 | T3 | all rights reserved | https://adrianroselli.com/2024/02/dont-disable-form-controls.html |
| S-11 | Understanding SC 4.1.3 Status Messages | W3C WAI, Accessibility Guidelines Working Group | not shown | 2026-10-04 | 2026-12-01 | T1 | W3C licence terms (page footer) | https://www.w3.org/WAI/WCAG21/Understanding/status-messages |
| S-12 | Notifications (pattern) | Carbon Design System, IBM | not shown | 2026-08-12 | 2026-12-01 | T3 | not stated (copyright IBM) | https://www.carbondesignsystem.com/building-blocks/core/patterns/notifications |
| S-13 | Button | Uber Base design system | pending | pending | 2026-12-01 | T3 | pending | https://base.uber.com/6d2425e9f/p/756216-button/b/336373 |
| S-14 | Forms overview | GitHub Primer | pending | pending | 2026-12-01 | T3 | pending | https://www.primer.style/ui-patterns/forms/overview |
| S-15 | Form | U.S. Web Design System | pending | pending | 2026-12-01 | T2 | pending | https://designsystem.digital.gov/components/form/ |
| S-16 | Forms | Atlassian Design System | pending | pending | 2026-12-01 | T3 | pending | https://atlassian.design/patterns/forms |
| S-17 | Designing forms | UK Parliament Design System | pending | pending | 2026-12-01 | T2 | pending | https://designsystem.parliament.uk/how-tos/designing-forms/ |
| S-18 | Field usage | Microsoft Fluent 2 (dissenting view on disabled submit) | pending | pending | 2026-12-01 | T3 | pending | https://fluent2.microsoft.design/components/web/react/core/field/usage |
