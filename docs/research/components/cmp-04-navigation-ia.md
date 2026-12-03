---
title: Navigation and information architecture
topic: Global and in-page navigation, back behaviour, search scope, card sorting, tree testing, labelling, multilingual structure
file: cmp-04-navigation-ia.md
covers: When to show navigation, visible versus hidden menus, current-page marking, tabs, mega menus, breadcrumbs, primary action position, back/forward state, progress indicators, search scope, card sorting, tree testing, labels, language navigation
not_here: Overlay mechanics for menus (cmp-03-overlays-data.md); status message rules (cmp-02-states-feedback.md); form questions and validation (cmp-01-forms.md)
window: 2023-12-01..2026-12-01
generated: 2026-12-01
source_count: 14
---

# Navigation and information architecture

## Summary

- Add navigation links only when users repeat tasks in no fixed order; give linear journeys a task list and a back link instead.
- On desktop show top-level navigation; on phones show up to 4 links and hide the rest with in-page support (2016 data, still the only quantitative study found).
- Use tabs to switch related sections inside a page, never as page navigation; use breadcrumbs only for multi-level hierarchies.
- Keep the browser back button working and returning to the state the user left; make pages eligible for the back/forward cache and refresh stale or sensitive data on restore.
- Keep the primary action in one predictable place across steps.
- Discover groupings with open card sorting; evaluate the resulting tree with tree testing before any visual design.
- Label categories with users' words, not internal or technical terms; localise labels, formats and hidden accessibility text.

## Findings

### CMP-046 Add navigation links only when the service needs them

- **Rule:** Add global navigation links when the product is used repeatedly, involves several tasks and has no fixed order; for a clear end-to-end journey use a task list and back links instead.
- **Why:** Navigation is not a site map; simplifying the journey may remove the need for it. Links should go to the most useful top-level sections (S-26).
- **When it flips:** Content sites with many sections need global navigation by nature `[inference]`.
- **Values:** External links: group them after internal links (S-26).
- **Support/status:** n/a
- **Evidence:** S-26 (T2); single-source
- **Confidence:** medium
- **Reuse:** adopt (OGL v3.0)

### CMP-047 Keep top-level navigation visible on desktop

- **Rule:** On desktop, show top-level navigation links across the top or down the left; do not hide them behind a menu icon.
- **Why:** Hidden navigation was used less and later, lowered content discoverability by more than 20%, and increased task time and perceived difficulty (S-14).
- **When it flips:** none on desktop.
- **Values:** Desktop use of navigation: hidden 27%, visible 48%, combination 50%. Desktop task time at least 39% slower with hidden navigation. Difficulty rating 21% higher than visible. Study: 179 participants, 6 live sites (S-14).
- **Support/status:** n/a
- **Evidence:** S-14 (T2, pre-window foundational: 2016, no replacement study found); single-source
- **Confidence:** medium; robust design but 10 years old.
- **Reuse:** summarise-only

### CMP-048 On phones, show up to four top-level links

- **Rule:** On phones, show the top-level links when there are 4 or fewer; with more, hide some behind a labelled menu and support it with in-page links to key content.
- **Why:** Combination (partly visible) navigation was used 1.5 times more than hidden navigation on mobile, and hidden navigation made tasks 15% slower (S-14).
- **When it flips:** Visible-only navigation was not tested on phones in S-14, so "visible beats combination" on mobile is unproven.
- **Values:** Mobile use of navigation: hidden 57%, combination 86% (S-14).
- **Support/status:** n/a
- **Evidence:** S-14 (T2, pre-window foundational); single-source
- **Confidence:** medium
- **Reuse:** summarise-only

### CMP-049 Mark the current location in code and visually

- **Rule:** Mark the current navigation item with `aria-current` plus a visual cue that is not colour alone.
- **Why:** Screen reader users hear which item is current; the GOV.UK markup also wraps the current item in `strong` as a fallback (observation from S-25 markup).
- **When it flips:** none
- **Values:** none
- **Support/status:** WAI-ARIA `aria-current`.
- **Evidence:** S-25 (T2); single-source (markup observation)
- **Confidence:** medium
- **Reuse:** adopt

### CMP-050 Use tabs only to switch related sections within a page

- **Rule:** Use tabs when content splits into clearly labelled sections, the first section matters most to most users, and users do not need to see sections at once; put the most-needed tab first and a heading inside each panel.
- **Why:** Tabs hide content and not everyone notices them; comparing across tabs taxes memory (S-28).
- **When it flips:** Do not use tabs as page navigation, for content read in order, or for content users compare. Do not disable a tab: remove it or explain the empty state. Avoid tab rows that wrap to a second line (S-28).
- **Values:** Store the current tab in the URL fragment so the back button returns to the previous tab (S-28).
- **Support/status:** n/a. GOV.UK states this component has not yet been tried in research with users (S-28).
- **Evidence:** S-28 (T2); single-source
- **Confidence:** medium
- **Reuse:** adopt

### CMP-051 Use mega menus for large sites, with careful timing

- **Rule:** Use a mega menu when a site has many sections; group options using card-sort findings, label groups concisely, show each choice once, and make each top-level item a link to a page listing the same options.
- **Why:** Mega menus show everything at once without scrolling and support grouping; the linked page is the simple accessible fallback (S-31).
- **When it flips:** Small sites do not need them. On touch and with screen magnifiers, parts of the menu can be missed; give the menu a strong border (S-31).
- **Values:** Hover-opened: wait 0.5 s before opening, open within 0.1 s, close after the pointer has been outside for 0.5 s, and handle the diagonal path from trigger to panel (S-31).
- **Support/status:** n/a
- **Evidence:** S-31 (T2, pre-window foundational: 2017); single-source
- **Confidence:** medium
- **Reuse:** summarise-only

### CMP-052 Use breadcrumbs only for multi-level hierarchies

- **Rule:** Show breadcrumbs on sites with several levels, starting at home and ending at the parent of the current page, placed before `main` inside a `nav` with an accessible name.
- **Why:** Breadcrumbs help users see where they are and move between levels; placing them before `main` lets the skip link bypass them (S-24).
- **When it flips:** Not on flat sites, and not to show progress through a linear journey or transaction (S-24). With a sidebar, check users actually need both.
- **Values:** On mobile, long trails may collapse to the first and last items (S-24).
- **Support/status:** n/a
- **Evidence:** S-24 (T2); single-source
- **Confidence:** medium
- **Reuse:** adopt

### CMP-053 Keep the primary action in one predictable place

- **Rule:** Place the step's primary action in the same position on every step (GOV.UK: at the bottom of the form, left-aligned) and remove unrelated exits (promotions, global navigation, search) from task flows such as checkout.
- **Why:** Left alignment keeps the button from being missed (S-05); removing distractions keeps users on task (S-06); services should not add site-wide topic menus to task flows (S-26).
- **When it flips:** Button wording is contested: GOV.UK uses "Continue" (not "Next"); web.dev recommends labels that name the next step, such as "Proceed to Payment" (see Conflicts).
- **Values:** none
- **Support/status:** n/a
- **Evidence:** S-05 (T2), S-06 (T1), S-26 (T2); verified for position, conflicting on label
- **Confidence:** medium
- **Reuse:** adopt / adapt

### CMP-054 Keep the back button working and state intact

- **Rule:** Make the browser back button return users to the previous page in the state they last saw it. After a one-time action (payment, submission), let back work but show a sensible message instead of letting the action repeat. Add a visible back link on question pages.
- **Why:** Some users do not trust the browser back button while entering data; breaking it strands users (S-05).
- **When it flips:** none
- **Values:** Chrome data: 1 in 10 desktop and 1 in 5 mobile navigations are back or forward (S-32).
- **Support/status:** The back/forward cache (bfcache) exists in all major browsers, in Chrome since version 96 (S-32).
- **Evidence:** S-05 (T2), S-32 (T1); verified
- **Confidence:** high
- **Reuse:** adopt / adapt

### CMP-055 Keep pages eligible for the back/forward cache, and refresh what may be stale

- **Rule:** Never add `unload` listeners (use `pagehide`); add `beforeunload` only while there are unsaved changes; use `Cache-Control: no-store` only for sensitive pages; on `pageshow` with `event.persisted` true, refresh stale data or reload when the user has signed out.
- **Why:** bfcache restores are near-instant but skip revalidation, so stale carts or signed-out sessions can reappear (S-32).
- **When it flips:** Soft navigations inside a single-page app do not use bfcache; such apps must restore scroll and state themselves (S-32 on scope; restoration technique `[inference]`).
- **Values:** Open IndexedDB connections, in-progress `fetch()` and, in some browsers, open WebSockets can block caching; close them on `pagehide` (S-32).
- **Support/status:** see CMP-054; `freeze`/`resume` events are Chromium-only (S-32).
- **Evidence:** S-32 (T1, updated 2026-10-16); single-source
- **Confidence:** high
- **Reuse:** adapt (CC BY 4.0)

### CMP-056 Add progress indicators only when testing shows a need

- **Rule:** Test a multi-step form without a progress indicator first; if needed, use a simple "Question 3 of 9" caption that updates, and only show a total you can state reliably.
- **Why:** Step bars that show all steps are often unnoticed, take space, do not scale to small screens, and handle conditional sections poorly; a service removed a 12-step indicator with no effect on completion (S-05).
- **When it flips:** none found.
- **Values:** none
- **Support/status:** n/a
- **Evidence:** S-05 (T2); single-source
- **Confidence:** medium
- **Reuse:** adopt

### CMP-057 Make search scope explicit and keep the box visible

- **Rule:** Keep the search field permanently visible (not inside a menu); if it searches only part of a site or service, say so ("Search [service name]"); announce the result count as a status message.
- **Why:** Hidden search makes it a heavyweight interaction (S-31). Stating scope tells users what will be covered (S-26). Result counts are status messages (S-11).
- **When it flips:** GOV.UK puts the scope text in placeholder text, which conflicts with its own text-input guidance; a visible label or button text can carry the scope instead (see Conflicts).
- **Values:** none
- **Support/status:** WCAG 2.2 SC 4.1.3 AA for the count.
- **Evidence:** S-26 (T2), S-31 (T2), S-11 (T1); verified
- **Confidence:** medium
- **Reuse:** adopt / link

### CMP-058 Discover groupings with an open card sort

- **Rule:** Before structuring navigation, run an open card sort in which users group and then name representative content items.
- **Why:** It reveals users' mental models of what belongs together (S-29).
- **When it flips:** To validate an existing structure, use a tree test instead of a closed card sort; avoid hybrid sorts unless you are confident about one or two categories (S-29).
- **Values:** 30–50 cards. At least 15 participants for a qualitative sort; 30–50 for a quantitative one. Avoid identical words across cards, which drive surface groupings. Participants' group names are not final labels (S-29).
- **Support/status:** n/a
- **Evidence:** S-29 (T2, 2024-02-02); single-source
- **Confidence:** medium
- **Reuse:** summarise-only

### CMP-059 Evaluate the proposed tree before designing pages

- **Rule:** After a card sort, run a tree test on a text-only version of the hierarchy, with tasks that do not reuse the category labels; compare alternative trees with different participants for each tree.
- **Why:** Card sorts give ideas, not a single correct structure; tree tests measure whether users find items (success, directness, time) before any design or content exists (S-30).
- **When it flips:** Tree tools accept only leaf nodes as answers, and mega menus behave differently from a text tree; analyse top-level choices in that case (S-30).
- **Values:** Pilot with a few moderated sessions before a quantitative run; add a post-test question listing labels users found confusing (S-30).
- **Support/status:** n/a
- **Evidence:** S-30 (T2, reviewed 2026-08-19), S-29 (T2); verified
- **Confidence:** high
- **Reuse:** summarise-only

### CMP-060 Label with the words users use

- **Rule:** Name categories and fields with the words your users use for them, frontload the most informative word, make sibling labels clearly different, and avoid catch-all groups such as "Other".
- **Why:** Technical category names confuse users (S-29). Users avoid vague labels because they expect to sift through content (S-30). Similar, non-frontloaded labels are hard to scan (S-31).
- **When it flips:** Specialist audiences may share the technical vocabulary; confirm with a card sort or tree test `[inference]`.
- **Values:** Locale-specific names for the same concept differ (ZIP code, postcode, Eircode, PIN); prefer inclusive labels such as "Country/region" (S-06).
- **Support/status:** n/a
- **Evidence:** S-29 (T2), S-30 (T2), S-31 (T2), S-06 (T1); verified
- **Confidence:** high
- **Reuse:** summarise-only / adapt

### CMP-061 Offer a language switch only for real equivalents, and keep the user's place

- **Rule:** Show a language switch only when the same key information exists in the other language. Name each language in that language, put the switch in one consistent place, keep any entered data when the user switches, and translate the landmark label and hidden link text into the right language.
- **Why:** Contributed research shows users want an easy-to-find switch, data that persists so they can move between languages, consistency across services, and the choice of a whole journey or a single page (S-27).
- **When it flips:** If only some pages are translated, place the switch after the `h1` of those pages; if the whole service is translated, place it in the service navigation (S-27).
- **Values:** Links to other languages carry `lang`, `hreflang` and `rel="alternate"`; the current language carries `aria-current="true"` (S-27 markup). Right-to-left scripts need component and layout changes (S-27).
- **Support/status:** Component in trial status since Aug 2026 (S-27).
- **Evidence:** S-27 (T2), S-25 (T2); verified within one publisher
- **Confidence:** medium
- **Reuse:** adopt

## Conflicts

| Claim | Position A + sources | Position B + sources | Better supported and why |
|---|---|---|---|
| Primary button label in multi-step flows | "Continue", not "Next" (S-05) | Name the next step, for example "Proceed to Payment" (S-06) | Unresolved: GOV.UK values consistency across many services; web.dev values momentum in checkout. Neither cites a comparative test in the opened pages. |
| Placeholder text for search scope | "Search [your service]" as placeholder (S-26) | No placeholder text for hints (S-04) | B on mechanism (placeholder disappears, low contrast); the scope can go in a visible label or button. |
| Hamburger menus on mobile | Hide extra links; 4 or fewer visible (S-14, 2016) | Common practice hides all navigation on phones (no T1/T2 source opened) | A: only quantitative evidence found, though dated. |
| Validating a structure | Closed card sort (common practice) | Tree test instead (S-29, S-30) | B: NN/g recommends tree testing for evaluation and explains why. |

## Popular but unsupported

- "Everyone recognises the hamburger icon." S-14 found hidden navigation used less and later on both desktop and mobile, with low information scent.
- "Breadcrumbs should end with the current page." GOV.UK removed that guidance in June 2020; trails end at the parent (S-24).
- "Users' card-sort group names make good menu labels." S-29 says they are not final labels.
- "Tabs are a tidy way to split a long site into pages." S-28 rules out tabs as page navigation.

## Open questions

- Tabs versus sidebar versus top navigation in apps: no comparative study opened. Search: NN/g "vertical navigation" and "left-side navigation"; Fluent 2 nav; Material 3 navigation rail and navigation bar.
- Scroll restoration in single-page apps: search MDN `history.scrollRestoration`; Navigation API scroll handling.
- Command palettes and when they pay off: no source opened. Search: NN/g "command palette"; Primer command palette; Microsoft Fluent.
- Multilingual URL structure and `hreflang`: Google Search Central page blocks automated fetching. Search: Google Search Central "Managing multi-regional and multilingual sites"; W3C Internationalization "language negotiation".
- Site search results design: search NN/g "search results page"; GOV.UK site search research.

### Unverified leads

- NN/g, "Tabs, Used Right" (cited by S-28; not opened).
- NN/g, "Card Sorting vs. Tree Testing" (rate-limited; S-29 and S-30 cover it).
- Google Search Central, "Managing multi-regional and multilingual sites" (robots disallowed; snippets only).
- GOV.UK Design Notes blog post on the Carer's Allowance progress indicator (cited by S-05; not opened).

## Sources

| S-ID | Title | Publisher/author | Published | Updated | Accessed | Tier | Licence | URL |
|---|---|---|---|---|---|---|---|---|
| S-04 | Text input | GOV.UK Design System | not shown | Jun 2026 (change log) | 2026-12-01 | T2 | OGL v3.0 | https://design-system.service.gov.uk/components/text-input/ |
| S-05 | Question pages | GOV.UK Design System | not shown | not shown | 2026-12-01 | T2 | OGL v3.0 | https://design-system.service.gov.uk/patterns/question-pages/ |
| S-06 | Payment and address form best practices | web.dev, Sam Dutton | not shown | 2026-10-22 | 2026-12-01 | T1 | CC BY 4.0 | https://web.dev/articles/payment-and-address-form-best-practices |
| S-11 | Understanding SC 4.1.3 Status Messages | W3C WAI, Accessibility Guidelines Working Group | not shown | 2026-10-04 | 2026-12-01 | T1 | W3C licence terms (page footer) | https://www.w3.org/WAI/WCAG21/Understanding/status-messages |
| S-14 | Hamburger Menus and Hidden Navigation Hurt UX Metrics | NN/g, Kara Pernice and Raluca Budiu | 2016-06-26 | not shown | 2026-12-01 | T2, pre-window (only quantitative study found) | all rights reserved | https://www.nngroup.com/articles/hamburger-menus/ |
| S-24 | Breadcrumbs | GOV.UK Design System | not shown | Jul 2024 (change log) | 2026-12-01 | T2 | OGL v3.0 | https://design-system.service.gov.uk/components/breadcrumbs/ |
| S-25 | Service navigation | GOV.UK Design System | not shown | Aug 2026 (change log) | 2026-12-01 | T2 | OGL v3.0 | https://design-system.service.gov.uk/components/service-navigation/ |
| S-26 | Help users to navigate a service | GOV.UK Design System | Aug 2024 (pattern introduced) | not shown | 2026-12-01 | T2 | OGL v3.0 | https://design-system.service.gov.uk/patterns/navigate-a-service/ |
| S-27 | Language navigation | GOV.UK Design System | Aug 2026 | Aug 2026 | 2026-12-01 | T2 | OGL v3.0 | https://design-system.service.gov.uk/components/language-navigation/ |
| S-28 | Tabs | GOV.UK Design System | not shown | Aug 2024 (change log) | 2026-12-01 | T2 | OGL v3.0 | https://design-system.service.gov.uk/components/tabs/ |
| S-29 | Card Sorting: Uncover Users' Mental Models for Better Information Architecture | NN/g, Samhita Tankala and Katie Sherwin | 2024-02-02 | not shown | 2026-12-01 | T2 | all rights reserved | https://www.nngroup.com/articles/card-sorting-definition/ |
| S-30 | Tree Testing: Evaluate Menu Labels and Categories | NN/g, Page Laubheimer | 2023-08-06 | reviewed 2026-08-19 | 2026-12-01 | T2 | all rights reserved | https://www.nngroup.com/articles/tree-testing/ |
| S-31 | Mega Menus Work Well for Site Navigation | NN/g, Jakob Nielsen and Angie Li | 2017-03-26 | not shown | 2026-12-01 | T2, pre-window (no newer NN/g guidance found) | all rights reserved | https://www.nngroup.com/articles/mega-menus-work-well/ |
| S-32 | Back/forward cache | web.dev, Philip Walton and Barry Pollard | 2023-05-25 | 2026-10-16 | 2026-12-01 | T1 | not shown in fetched copy | https://web.dev/articles/bfcache |
