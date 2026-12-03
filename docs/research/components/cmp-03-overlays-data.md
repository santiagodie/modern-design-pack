---
title: Overlays and data display
topic: Native dialogs, popovers, anchor positioning, inert; cards, lists and data tables
file: cmp-03-overlays-data.md
covers: Modal and non-modal overlays with Baseline status, focus behaviour, light dismiss, forms inside dialogs; cards versus lists versus tables, tables on small screens, sorting and filtering
not_here: Feedback channel choice and toasts (cmp-02-states-feedback.md); form validation (cmp-01-forms.md); navigation menus and mega menus (cmp-04-navigation-ia.md)
window: 2023-12-01..2026-12-01
generated: 2026-12-01
source_count: 11
---

# Overlays and data display

## Summary

- Use native `<dialog>` with `showModal()` for modal tasks; the browser provides the inert background, Escape to close and initial focus (Baseline widely available).
- Choose `closedby` deliberately; it has limited availability (no Safari), so ship a fallback for light dismiss.
- Use the Popover API for non-modal transient UI (Baseline newly available since 2025-01-27); treat anchor positioning as progressive enhancement (limited availability).
- A form inside a dialog with `method="dialog"` closes the dialog without sending anything to a server.
- Choose cards for browsing heterogeneous items; lists or tables for searching and comparing similar items.
- Keep data tables as real HTML tables on small screens; let them scroll in a keyboard-focusable container rather than reflowing them with CSS.
- Sortable columns need `aria-sort`, a real button in the header, a non-colour sort indicator, and an announcement for screen readers that do not announce sorting.

## Findings

### CMP-033 Use native `<dialog>` with `showModal()` for modal tasks

- **Rule:** Build modal overlays with `<dialog>` opened by `showModal()` (or the `command="show-modal"` invoker), with an explicit close button inside.
- **Why:** `showModal()` makes everything outside the dialog inert, exposes the dialog as `aria-modal="true"`, moves focus into it, and closes it on Escape (closing only the last-opened dialog when several are stacked). A custom implementation must replicate all of this (S-19).
- **When it flips:** Non-modal panels that must not block the page use `show()` or the Popover API (CMP-037).
- **Values:** Do not put `tabindex` on the `<dialog>` element (S-19).
- **Support/status:** `<dialog>` Baseline widely available; available across browsers since March 2022 (S-19). Invoker commands (`command`, `commandfor`): Baseline status not verified in this session.
- **Evidence:** S-19 (T1); single-source
- **Confidence:** high; MDN is normative-adjacent and current (modified 2026-11-10).
- **Reuse:** adapt (Creative Commons)

### CMP-034 Set initial focus deliberately

- **Rule:** Put `autofocus` on the element the user is expected to use first; if there is none, put it on the close button, or on the dialog itself when content is dynamic.
- **Why:** By default focus goes to the first focusable element, which may be the wrong place (S-19).
- **When it flips:** none found.
- **Values:** none
- **Support/status:** see CMP-033
- **Evidence:** S-19 (T1); single-source
- **Confidence:** high
- **Reuse:** adapt

### CMP-035 Choose how a dialog may be dismissed, with a fallback

- **Rule:** Set `closedby="any"` (click outside, Escape, or your button) only when losing the dialog's state is harmless; use `closerequest` (Escape or your button; the default for modal dialogs) or `none` (your button only) when unsaved input or a required decision is at stake.
- **Why:** Light dismiss is convenient but can discard work.
- **When it flips:** `none` traps users if your close mechanism fails; always provide a visible close or cancel button (S-19).
- **Values:** Default with no valid `closedby`: `closerequest` for `showModal()`, `none` otherwise (S-19).
- **Support/status:** Limited availability: Chrome and Edge 134 (2025-03-04/06), Firefox 141 (2025-07-22), Safari and Safari on iOS not supported (vendor position: support); blocked from Baseline since July 2025; included in Interop 2026 (S-15). Provide a script fallback for light dismiss where it matters `[inference]`.
- **Evidence:** S-15 (T1), S-19 (T1); verified
- **Confidence:** high
- **Reuse:** link (S-15); adapt (S-19)

### CMP-036 Remember that `method="dialog"` does not submit anything

- **Rule:** Use `method="dialog"` only for choices that stay on the page (confirm, cancel, pick an option); send data to a server with a normal form submission or request, and show success only after the server confirms (see CMP-018).
- **Why:** With `method="dialog"` the dialog closes and keeps the form state, but nothing is sent; `returnValue` gets the button's value (S-19). Treating that close as "sent" would be false `[inference]`.
- **When it flips:** never for claims of delivery.
- **Values:** A `required` field inside a dialog form blocks closing via submit; give the cancel button `formnovalidate` or close it with `close()` (S-19).
- **Support/status:** see CMP-033
- **Evidence:** S-19 (T1); verified for behaviour; truthfulness link is `[inference]`
- **Confidence:** high
- **Reuse:** adapt

### CMP-037 Use the Popover API for non-modal transient UI

- **Rule:** Use `popover` with `popovertarget` for menus, toggletips and other non-blocking overlays; use `popover="manual"` when outside clicks must not close it.
- **Why:** The browser handles top-layer rendering, light dismiss and Escape (S-18, S-19).
- **When it flips:** Blocking decisions need a modal `<dialog>` (S-19).
- **Values:** none
- **Support/status:** Baseline newly available since 2025-01-27 (S-18). Supersedes the April 2024 "newly available" claim, withdrawn because light dismiss did not work on iOS and iPadOS until Safari 18.3 (S-18).
- **Evidence:** S-18 (T1), S-19 (T1); verified
- **Confidence:** high
- **Reuse:** adapt

### CMP-038 Treat anchor positioning as progressive enhancement

- **Rule:** Position anchored overlays with CSS anchor positioning only with a working fallback position (for example, below the trigger in normal flow) for browsers without support.
- **Why:** One core browser lacks the feature.
- **When it flips:** When Firefox ships it and it reaches Baseline, drop the fallback.
- **Values:** none
- **Support/status:** Limited availability: Chrome and Edge 157 (2026-11-03/05; version reflects the feature's full definition in web-features), Safari 27 (2026-09-14), Firefox not supported (position: positive); blocked since November 2026 by Firefox (S-16).
- **Evidence:** S-16 (T1); single-source (data source)
- **Confidence:** high for status as of 2026-12-01; changes fast.
- **Reuse:** link

### CMP-039 Use `inert` when building non-dialog overlays

- **Rule:** When an overlay is not a `showModal()` dialog (a custom drawer or bottom sheet), make everything behind it `inert` while it is open, and remove `inert` on close.
- **Why:** Inert content leaves the tab order and the accessibility tree and does not receive clicks; `showModal()` does this automatically, custom overlays must do it themselves (S-17, S-19).
- **When it flips:** Not needed for `showModal()` dialogs.
- **Values:** none
- **Support/status:** Baseline widely available since 2025-10-11 (Chrome 102, Firefox 112 released 2023-04-11, Safari 15.5) (S-17).
- **Evidence:** S-17 (T1), S-19 (T1); verified
- **Confidence:** high
- **Reuse:** link

### CMP-040 Keep transient menus simple; put complex interaction in a dialog

- **Rule:** Put only links in menus and mega menus; move forms, text fields and multi-step interaction into a dialog or a page.
- **Why:** Menus are fleeting; dialogs have standard dismissal, stay until dismissed and support complex interaction (S-31).
- **When it flips:** A single site-search field is better permanently visible, not hidden in a menu (S-31).
- **Values:** none
- **Support/status:** n/a
- **Evidence:** S-31 (T2, pre-window foundational); single-source
- **Confidence:** medium; 2017 article, principle not superseded by anything found.
- **Reuse:** summarise-only

### CMP-041 Choose cards for browsing, lists or tables for finding and comparing

- **Rule:** Use cards when users browse a collection of heterogeneous items (mixed types and amounts of content); use a vertical list or a table when users search for a specific item or compare similar items.
- **Why:** Cards de-emphasise ranking, are less scannable because element positions vary, and take more space, which loads short-term memory; eye-tracking showed users looking back and forth between irregular cards when comparing (S-23).
- **When it flips:** Homogeneous image collections (photo galleries) are better as a plain grid than as cards (S-23).
- **Values:** none
- **Support/status:** n/a
- **Evidence:** S-23 (T2, pre-window foundational: 2016, still the canonical definition); single-source
- **Confidence:** medium
- **Reuse:** summarise-only

### CMP-042 Use tables only for data compared across rows and columns

- **Rule:** Use `<table>` with a `<caption>`, header cells with `scope="col"` or `scope="row"`, and right-aligned numbers in numeric columns; never use tables for layout.
- **Why:** Captions help users find and understand tables; `scope` lets assistive technology distinguish row and column headers (S-20).
- **When it flips:** If there is a lot of data, first try fewer columns, several tables or several pages (S-20).
- **Values:** GOV.UK reduces text size on small screens only for data-heavy tables (class `govuk-table--small-text-until-tablet`, added Feb 2024); smaller amounts of data read better at larger sizes (S-20).
- **Support/status:** HTML tables; Baseline n/a.
- **Evidence:** S-20 (T2), S-21 (T3); verified
- **Confidence:** high
- **Reuse:** adopt (S-20 OGL)

### CMP-043 On small screens, scroll the table, do not reflow it

- **Rule:** Wrap wide tables in a container with `overflow: auto` and `tabindex="0"` so keyboard users can scroll it; give the container a visible focus style and, optionally, scroll shadows as a cue.
- **Why:** The page body must not scroll in two directions (WCAG 2.2 SC 1.4.10 Reflow); a focusable container lets keyboard-only users scroll (SC 2.1.1). Reflowing tables with CSS `display` breaks table semantics in some browsers; ARIA cannot restore all of them (no equivalent of the `headers` attribute). The scrolling version performed better for all users in the author's testing (S-21).
- **When it flips:** When the content is not really tabular, a list may serve better than any table `[inference]`. The Working Group decided on 4 October 2026 that a focusable container does not need a role; adding `role="region"` plus `aria-labelledby` pointing at the caption remains an option (S-21).
- **Values:** Avoid ARIA `grid` for data tables; avoid CSS scroll snap (clips cells, hampers comparison, problems with zoom and text spacing) (S-21).
- **Support/status:** Accessibility: WCAG 2.2 SC 1.4.10 (AA), 2.1.1 (A), 4.1.2 (A) as cited by S-21.
- **Evidence:** S-21 (T3, updated 2026-10-05); single-source on the technique
- **Confidence:** medium; tested by a recognised practitioner, not by a T1/T2 body.
- **Reuse:** adapt (code CC BY-SA 4.0 per S-21)

### CMP-044 Make sortable columns explicit and announced

- **Rule:** Put a `<button>` inside each sortable `<th>`; set `aria-sort="ascending"` or `"descending"` on the one sorted column and remove the attribute from the others; show sort direction with shape (hollow versus filled arrows), not colour alone; announce the new sort with a live region if your users include screen readers that stay silent.
- **Why:** As of the author's October 2026 check, NVDA with Firefox, JAWS with Chrome, Narrator and VoiceOver on iPadOS announce a sort; VoiceOver on macOS and TalkBack do not (S-22).
- **When it flips:** If all users use screen readers that already announce sorting, a live region causes double announcements (S-22).
- **Values:** One `aria-sort` column at a time (ARIA 1.1, per S-22). Prefer a visible hint in the `<caption>` that columns are sortable; avoid `aria-label` and `aria-roledescription` for sort hints because they may not be translated (S-22).
- **Support/status:** WAI-ARIA `aria-sort`; WCAG 2.2 SC 1.4.1 (use of colour).
- **Evidence:** S-22 (T3, updated 2026-11-20); single-source
- **Confidence:** medium
- **Reuse:** summarise-only

### CMP-045 Announce result counts after filtering or searching

- **Rule:** After a filter or search updates a list or table, show the result count ("18 results returned", "No results returned") in a `role="status"` region; keep filter controls outside the table.
- **Why:** The count is a status message under WCAG 2.2 SC 4.1.3; the results themselves are not (S-11). Filters inside header cells make every column announcement longer (S-22, author reply in comments).
- **When it flips:** none found.
- **Values:** none
- **Support/status:** WCAG 2.2 SC 4.1.3 AA.
- **Evidence:** S-11 (T1), S-22 (T3); verified for the count, single-source for filter placement
- **Confidence:** high for the count; low for filter placement.
- **Reuse:** link

## Conflicts

| Claim | Position A + sources | Position B + sources | Better supported and why |
|---|---|---|---|
| Popover Baseline date | Newly available since 2025-01-27 (S-18) | Newly available since April 2024 (earlier web.dev post, withdrawn by S-18) | A: S-18 is the correction by the same publisher. |
| Tables on mobile | Scroll in a focusable container; do not reflow (S-21) | Stack rows into cards with CSS `display` (common pattern; no T1/T2 source opened) | A: S-21 documents semantic breakage and reports user testing; B lacks opened evidence. |
| Must the scroll container have a role? | Yes, `role="region"` with an accessible name (S-21 original guidance) | No role needed; Accessibility Guidelines Working Group decision of 4 Oct 2026 (reported in S-21 update) | B is the current Working Group position; A remains allowed. |

## Popular but unsupported

- "Modal dialogs need a hand-written focus trap." `showModal()` makes the rest of the page inert and handles Escape (S-19); hand-rolled traps are only needed for non-dialog overlays.
- "Cards are the modern replacement for lists." S-23 says cards suit browsing heterogeneous items, not searching or comparing.
- "Responsive tables should become stacked cards on phones." S-21's testing favoured scrolling tables.

## Open questions

- Focus return when a dialog closes: not stated in the opened MDN text. Search: HTML spec "dialog focusing steps" and "close the dialog" restore focus; WAI-ARIA Authoring Practices modal dialog pattern.
- Bottom sheets on mobile: no source opened. Search: Material 3 bottom sheets; Apple HIG sheets.
- Priority columns, row actions, bulk selection and batch actions in data tables: search Carbon data table usage; Polaris index table and bulk actions; GOV.UK / MOJ sortable table and multi-select patterns.
- Baseline status of invoker commands (`command`, `commandfor`) and `requestClose()`: check webstatus.dev.

### Unverified leads

- W3C Design System "Tables" page recommending the same scrolling wrapper (snippet only): https://design-system.w3.org/styles/tables.html
- Ministry of Justice Design System "Sortable table" component, status "To be reviewed" (snippet only).

## Sources

| S-ID | Title | Publisher/author | Published | Updated | Accessed | Tier | Licence | URL |
|---|---|---|---|---|---|---|---|---|
| S-11 | Understanding SC 4.1.3 Status Messages | W3C WAI, Accessibility Guidelines Working Group | not shown | 2026-10-04 | 2026-12-01 | T1 | W3C licence terms (page footer) | https://www.w3.org/WAI/WCAG21/Understanding/status-messages |
| S-15 | `<dialog closedby>` | Web platform features explorer (WebDX Community Group) | n/a | data as of Nov 2026 | 2026-12-01 | T1 | not stated | https://web-platform-dx.github.io/web-features-explorer/features/dialog-closedby/ |
| S-16 | Anchor positioning | Web platform features explorer | n/a | data as of Nov 2026 | 2026-12-01 | T1 | not stated | https://web-platform-dx.github.io/web-features-explorer/features/anchor-positioning/ |
| S-17 | inert | Web platform features explorer | n/a | data as of Nov 2026 | 2026-12-01 | T1 | not stated | https://web-platform-dx.github.io/web-features-explorer/features/inert/ |
| S-18 | The Popover API is now Baseline Newly available | web.dev blog | 2025-02-07 | not shown | 2026-12-01 | T1 | not shown in fetched copy | https://web.dev/blog/popover-baseline |
| S-19 | `<dialog>`: The Dialog element | MDN Web Docs | n/a | 2026-11-10 | 2026-12-01 | T1 | Creative Commons (version not shown) | https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/dialog |
| S-20 | Table | GOV.UK Design System | not shown | Feb 2024 (change log) | 2026-12-01 | T2 | OGL v3.0 | https://design-system.service.gov.uk/components/table/ |
| S-21 | Under-Engineered Responsive Tables | Adrian Roselli | 2020-11-17 | 2026-10-05 | 2026-12-01 | T3 | code CC BY-SA 4.0; text all rights reserved | https://adrianroselli.com/2020/11/under-engineered-responsive-tables.html |
| S-22 | Sortable Table Columns | Adrian Roselli | 2021-04-05 | 2026-11-20 | 2026-12-01 | T3 | all rights reserved | https://adrianroselli.com/2021/04/sortable-table-columns.html |
| S-23 | Cards: UI-Component Definition | NN/g, Page Laubheimer | 2016-11-06 | not shown | 2026-12-01 | T2, pre-window (canonical definition, not superseded) | all rights reserved | https://www.nngroup.com/articles/cards-component/ |
| S-31 | Mega Menus Work Well for Site Navigation | NN/g, Jakob Nielsen and Angie Li | 2017-03-26 | not shown | 2026-12-01 | T2, pre-window (no newer NN/g guidance found) | all rights reserved | https://www.nngroup.com/articles/mega-menus-work-well/ |
