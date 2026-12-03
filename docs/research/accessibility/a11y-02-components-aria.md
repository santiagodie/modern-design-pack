---
title: Interactive components, ARIA patterns, native HTML first, and cognitive accessibility
topic: accessibility
file: a11y-02-components-aria.md
covers: APG patterns for disclosure, accordion, tabs, menu and menubar, menu button, combobox, modal and non-modal dialogs, listbox, carousel, tooltip and alerts; why bad ARIA is worse than none; native dialog, details, popover and inert with Baseline status; W3C cognitive accessibility guidance, plain language and authentication without cognitive tests.
not_here: WCAG 2.2 criteria detail and alt text (a11y-01); law and accessibility statements (a11y-03); tools, headless test protocols, WebAIM survey data and severity grading (a11y-04).
window: 2023-12-01..2026-12-01
generated: 2026-12-01
source_count: 15
---

# Interactive components, ARIA patterns, native HTML first, and cognitive accessibility

Abbreviations used: ARIA (Accessible Rich Internet Applications), APG (ARIA Authoring Practices Guide), WCAG (Web Content Accessibility Guidelines), SC (success criterion), HTML (HyperText Markup Language), DOM (Document Object Model), AT (assistive technology), COGA (Cognitive and Learning Disabilities Accessibility Task Force), W3C (World Wide Web Consortium), WAI (Web Accessibility Initiative).

## Summary

- Prefer a native HTML element whenever one exists for the job; add ARIA only to fill a gap. An ARIA role is a promise of keyboard behaviour that the author must implement; a broken promise is worse than no role.
- APG patterns describe expected keyboard and ARIA behaviour; they are informative, written for current Chrome, Firefox and Safari, and say nothing about mobile and touch support. They are a reference for review, not proof of accessibility.
- Use `menu` and `menubar` roles only for application-style command menus; use the disclosure pattern for site navigation [inference from APG definitions].
- The APG tooltip pattern has no task force consensus; treat custom tooltips as a review risk, never as the only place information lives.
- Baseline status (web-features data, accessed 2026-12-01): `dialog` widely available; `details` widely available; `inert` widely available; `popover` newly available (2025-01-27); exclusive accordions via `details name` newly available (2024-09-03); invoker commands newly available (2025-12-12); `dialog closedby` limited.
- Cognitive accessibility guidance (W3C COGA "Making Content Usable") is supplemental to WCAG, not required for conformance; the audit reports it as advisory, except where it overlaps WCAG 2.2 A/AA (3.2.6, 3.3.7, 3.3.8).
- Plain-language checks are advisory heuristics (common words, one idea per sentence, short paragraphs, literal language), never a pass/fail score.

## Findings

### A11Y-101 Native HTML before ARIA

- **Rule:** When a native element provides the semantics and keyboard behaviour (button, link, details/summary, dialog, select, input), use it; flag custom ARIA widgets that recreate a native element as "review: native alternative exists".
- **Why:** ARIA roles do not make browsers provide keyboard behaviour or styling; a role without the scripted behaviour misleads screen reader users (S-01).
- **When it flips:** Use ARIA when no native element matches the interaction (tabs, combobox with suggestions, tree, grid), or to add state to a native element (for example `aria-expanded` on a button, `aria-pressed` on a toggle) (S-01, S-04).
- **Values:** none.
- **Support/status:** n/a.
- **Evidence:** S-01; T1; single-source (authoritative guidance).
- **Confidence:** high.
- **Reuse:** link.

### A11Y-102 ARIA that overrides semantics

- **Rule:** Flag ARIA that replaces native semantics in a way that hides content structure: a role on a `table`, `ul` or `a` that removes its native role, or `aria-label` that replaces visible link text.
- **Why:** Some ARIA "cloaks" the original semantics; APG gives `table role="log"`, `ul role="navigation"` and an `aria-label` hiding link text as examples of harm (S-01).
- **When it flips:** Overriding is intended when building a real widget whose semantics differ, with the full keyboard model implemented.
- **Values:** none.
- **Support/status:** relates to SC 1.3.1 and 4.1.2 (A).
- **Evidence:** S-01; T1; single-source.
- **Confidence:** high.
- **Reuse:** adapt.

### A11Y-103 APG is a reference, not an accessibility guarantee

- **Rule:** When a component matches an APG pattern, still mark screen reader behaviour "needs human check" and touch behaviour "not covered by APG".
- **Why:** APG intentionally does not work around browser or AT bugs, is written for recent desktop browsers, and does not state mobile or touch compatibility; some ARIA features are unsupported in any mobile browser (S-01).
- **When it flips:** none.
- **Values:** none.
- **Support/status:** APG is informative.
- **Evidence:** S-01; T1; single-source.
- **Confidence:** high.
- **Reuse:** summarise-only.

### A11Y-104 Disclosure (show/hide)

- **Rule:** Implement show/hide as a `button` with `aria-expanded` reflecting state (optionally `aria-controls`), operable with Enter and Space; prefer `details`/`summary` when no custom behaviour is needed.
- **Why:** Users must know whether content is expanded and be able to toggle it from the keyboard (S-04).
- **When it flips:** If the panel must stay open while another closes (exclusive group), see A11Y-105.
- **Values:** keys Enter and Space (S-04).
- **Support/status:** `details`: Baseline widely available (low 2020-01-15, high 2022-07-15) (S-10).
- **Evidence:** S-04, S-10; T1; verified.
- **Confidence:** high.
- **Reuse:** adapt.

### A11Y-105 Accordion

- **Rule:** Build an accordion as a stack of headings that each contain a disclosure button; for one-open-at-a-time behaviour, `details` elements sharing a `name` attribute are an option where newly available features are acceptable.
- **Why:** APG defines an accordion as vertically stacked interactive headings representing sections (S-02); headings keep page structure navigable.
- **When it flips:** Where the project must support browsers older than the Baseline newly-available date, use scripted buttons instead of `details name`.
- **Values:** `details name` Baseline newly available since 2024-09-03; widely available expected 30 months later [inference from the Baseline definition].
- **Support/status:** see Values.
- **Evidence:** S-02, S-10; T1; single-source for pattern detail (pattern page not opened; index description only).
- **Confidence:** medium.
- **Reuse:** link.

### A11Y-106 Tabs

- **Rule:** Use `tablist`/`tab`/`tabpanel` with arrow keys between tabs, one tab stop for the whole list, `aria-selected` on the active tab, and automatic activation only when panels display without noticeable delay.
- **Why:** Tab and Shift+Tab move into and out of the list; arrows move within it; automatic activation with slow panels hampers navigation (S-08).
- **When it flips:** If panels load slowly, use manual activation (Enter or Space). If content is long and users need to see several sections, an accordion or plain headings may serve better [inference].
- **Values:** Left/Right Arrow (horizontal) or Up/Down (vertical), Home/End optional; panels without focusable content get `tabindex="0"` (S-08).
- **Support/status:** n/a (ARIA).
- **Evidence:** S-08; T1; single-source.
- **Confidence:** high.
- **Reuse:** adapt.

### A11Y-107 Menu and menubar are for commands, not site navigation

- **Rule:** Flag `role="menu"`, `menubar` or `menuitem` on ordinary site navigation as "review: likely wrong pattern"; recommend a list of links with disclosure buttons for submenus.
- **Why:** APG describes menus as choices such as actions or functions that behave like operating-system menus, where Tab leaves the menu and arrow keys move inside it (S-03). Site navigation is a set of links; APG offers disclosure-based navigation examples (S-04). The judgement that menus are wrong for site navigation is [inference].
- **When it flips:** Application-like interfaces with command menus (editors, toolbars) are the intended use. APG itself includes a "Navigation Menubar Example" (S-03), so a correctly built one is not a WCAG failure by itself.
- **Values:** required keys include Enter, Escape (close and return focus to the opener), arrow keys; Tab moves focus out and closes menus (S-03).
- **Support/status:** n/a.
- **Evidence:** S-03, S-04; T1; conflicting (see Conflicts).
- **Confidence:** medium.
- **Reuse:** adapt.

### A11Y-108 Menu button

- **Rule:** When a button opens a menu of actions, follow the menu pattern for the popup (focus moves into the menu on open, Escape returns focus to the button) and do not use a menu button to show a chosen value.
- **Why:** A menu button has a name but no value and cannot be marked required, so it cannot convey a selection; combobox or listbox can (S-09). Menus opened from a menu button behave as described in the menu pattern (S-03).
- **When it flips:** For choosing a value, use a native `select` or a combobox.
- **Values:** none.
- **Support/status:** n/a.
- **Evidence:** S-03, S-09; T1; verified.
- **Confidence:** high.
- **Reuse:** adapt.

### A11Y-109 Combobox

- **Rule:** Prefer native `select` or `input` with `datalist` when they meet the need; when building a custom combobox, keep DOM focus in the input, move AT focus in the popup with `aria-activedescendant`, set `aria-expanded`, `aria-controls` and `aria-autocomplete`, and never block the browser's text-editing keys.
- **Why:** These are the APG requirements; capturing editing keys breaks standard text input (S-09).
- **When it flips:** A dialog popup takes DOM focus instead of `aria-activedescendant` (S-09).
- **Values:** Down Arrow opens or enters the popup; Escape closes it; Enter accepts; `aria-owns` from ARIA 1.0 is replaced by `aria-controls` (S-09).
- **Support/status:** n/a.
- **Evidence:** S-09; T1; single-source.
- **Confidence:** high for the spec; medium for real AT support, which the audit cannot verify headlessly.
- **Reuse:** adapt.

### A11Y-110 Listbox

- **Rule:** Use a listbox only when users pick one or more options from a visible list; note that in a single-select listbox navigation changes the value immediately and Escape does not undo it.
- **Why:** That difference makes combobox or menu button safer when users explore choices before committing (S-09).
- **When it flips:** Multi-select lists, or lists where immediate selection is expected.
- **Values:** none.
- **Support/status:** n/a.
- **Evidence:** S-02, S-09; T1; single-source for the comparison.
- **Confidence:** medium (listbox pattern page itself not opened).
- **Reuse:** link.

### A11Y-111 Modal dialog

- **Rule:** On open, move focus inside the dialog; keep Tab and Shift+Tab inside it; close on Escape; return focus to the opener on close; give it a name via a visible title; include a visible close or cancel button; mark it modal only when the page behind is both blocked and visually obscured.
- **Why:** A dialog marked modal hides outside content from some AT; if it does not behave as modal for everyone, those users are seriously affected (S-05). A correctly built modal always passes SC 2.4.11 (S-15).
- **When it flips:** Initial focus goes to a static element (with `tabindex="-1"`) when content is long or structured; to the least destructive action for irreversible steps (S-05).
- **Values:** none.
- **Support/status:** native `dialog`: Baseline widely available (low 2022-03-14, high 2024-09-14); `inert`: widely available (low 2023-04-11, high 2025-10-11); `closedby` attribute: limited (S-10).
- **Evidence:** S-05, S-10, S-15; T1; verified.
- **Confidence:** high.
- **Reuse:** adapt.

### A11Y-112 Non-modal dialog and persistent panels

- **Rule:** For non-modal panels that stay open (chat, feedback widgets, slide-out navigation), check that users can reach and leave them by keyboard and that they never fully cover the focused element without a way to reveal it (Escape, scrolling, or a key to switch layers).
- **Why:** Non-modal dialogs let focus move to the page behind; persistent overlays are the typical cause of SC 2.4.11 failures (S-05, S-15).
- **When it flips:** Content that displaces or reflows the page instead of overlaying it cannot obscure focus (S-15).
- **Values:** none.
- **Support/status:** APG lists no separate non-modal dialog pattern page (S-02).
- **Evidence:** S-02, S-05, S-15; T1; verified.
- **Confidence:** medium (no dedicated APG pattern).
- **Reuse:** adapt.

### A11Y-113 Popover attribute

- **Rule:** Use `popover` for light-dismiss overlays (menus, pickers, hint text) where newly available features are acceptable, and still supply the ARIA role and keyboard behaviour of the pattern it implements.
- **Why:** The Popover API gives top-layer rendering, light dismiss and Escape handling without script (S-11, S-12); it does not by itself make a menu a menu [inference].
- **When it flips:** For blocking interactions, use a modal `dialog`, not a popover.
- **Values:** `auto` (light dismiss, closes other auto popovers), `hint` (does not close auto popovers), `manual` (no light dismiss) (S-11).
- **Support/status:** conflicting: web-features data and web.dev say newly available since 2025-01-27 (S-10, S-12); MDN's page banner says widely available, available since April 2024 (S-11). See Conflicts.
- **Evidence:** S-10, S-11, S-12; T1; conflicting.
- **Confidence:** medium.
- **Reuse:** adapt.

### A11Y-114 Carousel

- **Rule:** Flag carousels that rotate automatically without a stop/start control placed first in the carousel's tab order, that keep rotating when keyboard focus or the mouse is inside, or that hide off-screen slides only visually.
- **Why:** Rotation that AT users are not aware of moves them into new context unexpectedly; off-screen slides that remain readable confuse screen reader users (S-07).
- **When it flips:** Carousels that never auto-rotate need only previous/next controls.
- **Values:** container role `region` or `group` with `aria-roledescription="carousel"`; slides `group` with `aria-roledescription="slide"`; optional live region `off` when rotating, `polite` when not (S-07).
- **Support/status:** relates to SC 2.2.2 Pause, Stop, Hide (A) [inference: SC not cited in the pattern].
- **Evidence:** S-07; T1; single-source.
- **Confidence:** high.
- **Reuse:** adapt.

### A11Y-115 Tooltip

- **Rule:** Treat any custom tooltip as advisory risk: it must appear on focus as well as hover, be dismissible with Escape, stay open while the pointer is over trigger or tooltip, and never contain focusable content; essential information must also be available elsewhere.
- **Why:** The APG tooltip pattern is explicitly marked as work in progress without task force consensus and has no example (S-06).
- **When it flips:** Content with links or buttons belongs in a non-modal dialog, not a tooltip (S-06).
- **Values:** role `tooltip`, referenced from the trigger by `aria-describedby` (S-06).
- **Support/status:** pattern not final.
- **Evidence:** S-06; T1; single-source.
- **Confidence:** medium (pattern itself is unsettled).
- **Reuse:** summarise-only.

### A11Y-116 Alerts, toasts and status messages

- **Rule:** Use an alert only for brief important messages that must not interrupt the task; use an alert dialog when the user must respond; give every completed action visible feedback.
- **Why:** APG separates alerts (attention without interrupting) from alert dialogs (modal, response required) (S-02). COGA asks that each step tell the user its status and whether it completed (S-13).
- **When it flips:** Toasts that disappear on a timer may conflict with timing requirements; check against SC 2.2.1 and 4.1.3 [inference; those Understanding pages were not opened in this pass].
- **Values:** none.
- **Support/status:** n/a.
- **Evidence:** S-02, S-13; T1; single-source per point.
- **Confidence:** medium.
- **Reuse:** link.

### A11Y-117 Status of cognitive accessibility guidance

- **Rule:** Report COGA patterns as advisory improvements, and only escalate when they coincide with a WCAG 2.2 A/AA criterion.
- **Why:** The COGA Note states its objectives and patterns are supplemental and not required for WCAG conformance (S-13).
- **When it flips:** Overlaps that are normative: 3.2.6 Consistent Help, 3.3.7 Redundant Entry, 3.3.8 Accessible Authentication (see a11y-01).
- **Values:** eight objectives: understand what things are; find what they need; clear content; avoid and correct mistakes; help users focus; processes not relying on memory; help and support; adaptation and personalisation (S-13).
- **Support/status:** W3C Working Group Note (2021-04-29), editor's draft maintained on GitHub.
- **Evidence:** S-13; T1; single-source.
- **Confidence:** high.
- **Reuse:** adapt (W3C Document License).

### A11Y-118 Plain language heuristics

- **Rule:** Flag, as advisory, text that uses unexplained jargon or acronyms, invented terms, metaphors without explanation, paragraphs with several topics, or very long paragraphs and sentences.
- **Why:** COGA patterns ask for common words, removing or explaining uncommon acronyms and jargon, not inventing words, one topic per paragraph, one point per sentence, short descriptive headings, and literal language (S-13).
- **When it flips:** Specialist audiences may need technical terms; then explain them within one click or event rather than removing them (S-13).
- **Values:** COGA suggests splitting English paragraphs longer than 50 words, and refers to the most common 1500 words as those people with severe language impairments are most likely to know (S-13).
- **Support/status:** advisory.
- **Evidence:** S-13; T1; single-source.
- **Confidence:** medium (heuristics, not validated thresholds).
- **Reuse:** adapt.
- Plugin note: rewriting text for plain language must not change facts or add claims (never invent content).

### A11Y-119 Authentication without cognitive tests

- **Rule:** Recommend at least one login, registration and reset path that needs no memorising, transcribing, calculating, puzzles or gesture reproduction; pasting and password managers must work.
- **Why:** COGA's login pattern covers login, registration and credential reset (S-13); WCAG 3.3.8 covers login steps only, not account creation (S-14).
- **When it flips:** Registration and reset are advisory under COGA, not WCAG AA failures [inference from S-13 vs S-14 scope].
- **Values:** none.
- **Support/status:** WCAG 2.2 AA for login (S-14); COGA advisory for the rest.
- **Evidence:** S-13, S-14; T1; verified.
- **Confidence:** high.
- **Reuse:** adapt.

### A11Y-120 Interruptions and persuasion patterns

- **Rule:** In review, flag pop-ups, timed overlays, autoplaying media and other interruptions the user did not start; never recommend adding them.
- **Why:** COGA asks to avoid interruptions or give easy control over them, because they stop people with memory or attention impairments from completing tasks (S-13).
- **When it flips:** Emergency information may interrupt (S-13).
- **Values:** none.
- **Support/status:** advisory; some overlap with SC 2.2.4 (AAA) and 2.2.2 (A) [inference].
- **Evidence:** S-13; T1; single-source.
- **Confidence:** medium.
- **Reuse:** adapt.

## Conflicts

| Claim | Position A + sources | Position B + sources | Better supported and why |
|---|---|---|---|
| Baseline status of `popover` | Newly available since 2025-01-27; April 2024 announcement was a mistake due to an iOS light-dismiss bug fixed in Safari 18.3 (S-10 web-features data, S-12 web.dev) | Widely available, available across browsers since April 2024 (S-11 MDN banner, page modified 2026-11-12) | Position A: web-features is the data source Baseline is computed from, and the web.dev post explains the correction. Report "newly available (2025-01-27)". Widely available would then be expected around July 2027 [inference]. |
| Menu roles for site navigation | APG offers a "Navigation Menubar Example" (S-03) | APG defines menus as action/function lists behaving like OS menus and offers disclosure navigation examples (S-03, S-04); practitioners argue against menu roles for site nav (not opened; see Open questions) | Disclosure navigation: simpler keyboard model that matches link lists [inference]. Do not report a well-built navigation menubar as a WCAG failure. |

## Popular but unsupported

- "Adding ARIA always improves accessibility." APG: incorrect ARIA can misrepresent the interface, with potentially devastating effects for AT users (S-01).
- "If it matches APG it works with screen readers." APG does not work around AT and browser bugs and does not cover mobile (S-01).
- "Tooltips are a settled pattern." APG marks it work in progress without consensus (S-06).
- "Plain language means a reading-grade score." COGA gives qualitative patterns, not a score threshold (S-13).
- "Popover makes components accessible automatically." It provides overlay behaviour; roles and keyboard models are still the author's job [inference from S-11].

## Open questions

- WebAIM Million (latest year) figures on pages with ARIA having more detected errors: not opened in this pass (web fetch limit reached); a Deque article quoting the 2021 figure was seen only in search results. Settle by opening webaim.org/projects/million (covered in a11y-04).
- Practitioner critiques of menu roles for site navigation (for example Adrian Roselli's posts): open and add as T3.
- APG accordion, listbox, menu button and alert pattern pages were not opened individually; only the patterns index. Open each to confirm keyboard details.
- HTML specification behaviour of `dialog.showModal()` (top layer, inert background) and `invoker commands`: confirm on MDN and the WHATWG HTML spec.
- Understanding SC 4.1.3 Status Messages and 2.2.1 Timing Adjustable for toast timing: open and add.
- COGA editor's draft last-commit date could not be read (GitHub API rate limit).

## Sources

| S-ID | Title | Publisher/author | Published | Updated | Accessed | Tier | Licence | URL |
|---|---|---|---|---|---|---|---|---|
| S-01 | Read Me First (APG) | W3C WAI, ARIA Working Group APG Task Force | not stated | not stated | 2026-12-01 | T1 | W3C permissive licence; WAI permission to use | https://www.w3.org/WAI/ARIA/apg/practices/read-me-first/ |
| S-02 | Patterns (APG index) | W3C WAI | not stated | not stated | 2026-12-01 | T1 | W3C permissive licence | https://www.w3.org/WAI/ARIA/apg/patterns/ |
| S-03 | Menu and Menubar Pattern | W3C WAI | not stated | not stated | 2026-12-01 | T1 | W3C permissive licence | https://www.w3.org/WAI/ARIA/apg/patterns/menubar/ |
| S-04 | Disclosure (Show/Hide) Pattern | W3C WAI | not stated | not stated | 2026-12-01 | T1 | W3C permissive licence | https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/ |
| S-05 | Dialog (Modal) Pattern | W3C WAI | not stated | not stated | 2026-12-01 | T1 | W3C permissive licence | https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/ |
| S-06 | Tooltip Pattern | W3C WAI | not stated | not stated | 2026-12-01 | T1 | W3C permissive licence | https://www.w3.org/WAI/ARIA/apg/patterns/tooltip/ |
| S-07 | Carousel (Slide Show or Image Rotator) Pattern | W3C WAI | not stated | not stated | 2026-12-01 | T1 | W3C permissive licence | https://www.w3.org/WAI/ARIA/apg/patterns/carousel/ |
| S-08 | Tabs Pattern | W3C WAI | not stated | not stated | 2026-12-01 | T1 | W3C permissive licence | https://www.w3.org/WAI/ARIA/apg/patterns/tabs/ |
| S-09 | Combobox Pattern | W3C WAI | not stated | not stated | 2026-12-01 | T1 | W3C permissive licence | https://www.w3.org/WAI/ARIA/apg/patterns/combobox/ |
| S-10 | web-features data: dialog, popover, inert, details, details-name, dialog-closedby, invoker-commands (`.yml.dist` files) | W3C WebDX Community Group (web-platform-dx) | continuous | main branch as of access | 2026-12-01 | T1 | Apache License 2.0 | https://github.com/web-platform-dx/web-features/tree/main/features |
| S-11 | popover HTML global attribute | MDN Web Docs (Mozilla contributors) | not stated | 2026-11-12 | 2026-12-01 | T1 | CC BY-SA 2.5 (MDN prose) | https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/popover |
| S-12 | The Popover API is now Baseline Newly available | web.dev (Google) | 2025-02-07 | 2025-02-07 | 2026-12-01 | T1 | CC BY 4.0; code Apache 2.0 | https://web.dev/blog/popover-baseline |
| S-13 | Making Content Usable for People with Cognitive and Learning Disabilities (Working Group Note) and its design-guide pattern files (clear words, succinct text, literal language, login, feedback, interruptions) | W3C COGA Task Force (AG WG and APA WG) | 2021-04-29 (pre-window, foundational: current published Note) | editor's draft, GitHub main branch | 2026-12-01 | T1 | W3C Document License | https://www.w3.org/TR/coga-usable/ ; https://github.com/w3c/coga/tree/main/design-guide |
| S-14 | Understanding SC 3.3.8 Accessible Authentication (Minimum) | W3C AG WG | not stated | 2026-09-06 | 2026-12-01 | T1 | W3C permissive licence | https://www.w3.org/WAI/WCAG22/Understanding/accessible-authentication-minimum |
| S-15 | Understanding SC 2.4.11 Focus Not Obscured (Minimum) | W3C AG WG | not stated | 2026-06-15 | 2026-12-01 | T1 | W3C permissive licence | https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum |
