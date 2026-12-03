---
title: Control states and feedback
topic: Interactive states, focus appearance, notifications, status messages and loading indicators
file: cmp-02-states-feedback.md
covers: Focus visibility and appearance, disabled and loading states, selected versus focused, choice of inline/toast/banner/dialog feedback, status messages, toast behaviour, loading thresholds
not_here: Form validation and submission (cmp-01-forms.md); dialogs, popovers and data tables (cmp-03-overlays-data.md); navigation and information architecture (cmp-04-navigation-ia.md)
window: 2023-12-01..2026-12-01
generated: 2026-12-01
source_count: 7
---

# Control states and feedback

## Summary

- Never remove the focus indicator without a replacement; aim for the Web Content Accessibility Guidelines (WCAG) 2.2 Success Criterion (SC) 2.4.13 values (2 CSS px perimeter area, 3:1 change of contrast) even though the criterion is Level AAA.
- Keep focus and selection visually distinct when they can differ (tabs, lists, grids).
- Avoid disabled states inside forms; when something must be unavailable, say why.
- Choose the feedback channel by scope and urgency: inline for task feedback, toast for brief system messages, banner for system-wide state, modal only for critical decisions.
- Every status message that does not take focus must be announced (`role="status"`, or `role="alert"` for important errors) — SC 4.1.3, Level AA.
- Do not auto-dismiss critical or actionable messages.
- Show no loading indicator under about 1 s; spinner or skeleton for 2–10 s; progress with an estimate beyond 10 s.

## Findings

### CMP-021 Never remove focus without a stronger replacement

- **Rule:** Keep a visible keyboard focus indicator on every interactive element; if you restyle it, make the new indicator at least as visible as the default.
- **Why:** Keyboard, switch and voice users need to know where input will go; people with low vision need a clear indicator.
- **When it flips:** never
- **Values:** Styling outlines or borders so the indicator disappears is a documented failure (F78) of SC 1.4.11, 2.4.7 and 2.4.13; removing focus with script is failure F55 (S-10).
- **Support/status:** WCAG 2.2 SC 2.4.7 Focus Visible requires a visible indicator while a component has keyboard focus (S-10).
- **Evidence:** S-10 (T1); verified
- **Confidence:** high
- **Reuse:** link

### CMP-022 Size and contrast the focus indicator to SC 2.4.13

- **Rule:** Use a solid outline of at least 2 CSS px around the component (outset or on its edge), with at least 3:1 contrast between focused and unfocused pixels; use a two-colour indicator when the component sits on varied backgrounds.
- **Why:** SC 2.4.13 defines a minimum visibility; the simplest way to meet the area requirement is a solid 2 px perimeter.
- **When it flips:** If you change neither the browser's default indicator nor the background behind it, SC 2.4.13 does not apply; changing the page or component background voids that exception (S-10). Native `select` focus cannot be styled and is exempt.
- **Values:** Minimum area equals a 2 CSS px thick perimeter of the unfocused component (rectangle: 4h + 4w). Change-of-contrast at least 3:1. An inset indicator must be thicker; a 3 px inset example passes. Only the part meeting 3:1 counts towards the area. Example: a 90 × 30 px button needs 480 px² (S-10).
- **Support/status:** WCAG 2.2 SC 2.4.13, Level AAA; the indicator must also meet SC 1.4.11 adjacent contrast (S-10).
- **Evidence:** S-10 (T1); verified
- **Confidence:** high
- **Reuse:** link

### CMP-023 Make indicators scale with the component

- **Rule:** Use indicators that grow with both width and height (outline, border), not fixed-size marks.
- **Why:** In responsive layouts a fixed-size mark can meet the area requirement at one width and fail at another (S-10).
- **When it flips:** none
- **Values:** none
- **Support/status:** n/a
- **Evidence:** S-10 (T1); single-source
- **Confidence:** high
- **Reuse:** link

### CMP-024 Keep focus and selection visually distinct

- **Rule:** When the focused item can differ from the selected item (tabs that do not auto-activate, lists, grids), give each its own indicator; style selected state so it meets non-text contrast on its own.
- **Why:** Users must tell "where am I" from "what is chosen". Selection indicators fall under SC 1.4.11.
- **When it flips:** When selection follows focus (tabs that activate on focus), a single indicator on the whole component can suffice (S-10).
- **Values:** none
- **Support/status:** WCAG 2.2 SC 1.4.11 and 2.4.13.
- **Evidence:** S-10 (T1); single-source
- **Confidence:** medium; derived from the tab examples in the Understanding document.
- **Reuse:** link

### CMP-025 Treat disabled as a last resort and always explain it

- **Rule:** Avoid disabled controls in forms; outside forms, disable only when the reason is visible nearby; use `aria-disabled="true"` instead of `disabled` when the control must stay focusable and discoverable.
- **Why:** Disabled controls are exempt from WCAG contrast rules, so they are often illegible; disabling a focused control loses focus; `disabled` is not allowed on elements given an ARIA role, so `aria-disabled` is the only option there (S-09).
- **When it flips:** Guarding a dangerous action until a deliberate prior step is taken is a legitimate use outside data entry (S-09).
- **Values:** none
- **Support/status:** n/a
- **Evidence:** S-09 (T3), S-06 (T1); verified
- **Confidence:** medium; practitioner consensus, no controlled study opened.
- **Reuse:** summarise-only

### CMP-026 Show and announce loading states on the control that started them

- **Rule:** When an action is in progress, change the trigger's label to describe it (for example "Sending…") and announce the waiting state and its end through a status region.
- **Why:** A waiting state is a status message under SC 4.1.3; when a "busy" message simply disappears, screen reader users are not told the system is ready again unless you announce it (S-11).
- **When it flips:** Operations under about 1 s need no indicator (CMP-033).
- **Values:** Relabel example: S-06 uses "Placing order…".
- **Support/status:** WCAG 2.2 SC 4.1.3 AA.
- **Evidence:** S-06 (T1), S-11 (T1); verified
- **Confidence:** high
- **Reuse:** S-06 adopt; S-11 link

### CMP-027 Choose the feedback channel by scope and urgency

- **Rule:** Use inline messages for feedback on the user's current task, placed next to what they refer to; toasts for brief, non-blocking system messages not tied to one region; banners for system- or product-wide states; modal dialogs only for critical information that needs action now.
- **Why:** Interruption should match urgency; frequent interruptions lower productivity and cause alert fatigue (S-12).
- **When it flips:** Form validation errors are never toasts or banners: they go inline next to the field plus an error summary (S-02). Problems the user cannot fix go on a dedicated page, not in a field error (S-02).
- **Values:** Carbon durations: inline persists until resolved or dismissed; toast without actions may auto-dismiss; toast with an action persists until dismissed; banner persists until dismissed, one at a time, scrolls with the page (not sticky); modal persists and blocks until dismissed (S-12).
- **Support/status:** n/a
- **Evidence:** S-12 (T3), S-02 (T2); verified
- **Confidence:** medium; one large design system plus one government system.
- **Reuse:** summarise-only (S-12); adopt (S-02)

### CMP-028 Announce status messages without moving focus

- **Rule:** Give messages about results, success, waiting or progress `role="status"`; give important error or warning messages that do not take focus `role="alert"` or an assertive live region; mark the whole string, not just the changing number, as the message.
- **Why:** Sighted users see peripheral updates; screen reader users need them spoken (SC 4.1.3, Level AA). Announcing only "3" instead of "3 items" loses context.
- **When it flips:** Messages delivered in a dialog or by moving focus are changes of context and are out of scope. Expanding menus, accordions or switching tabs are not status messages. Using `role="alert"` or `aria-live="assertive"` for unimportant, non-urgent content is listed as a failure (S-11).
- **Values:** Examples of status messages in S-11: result counts after search ("5 results returned"), cart counts, "busy" indicators, progress bars, "5 errors on page", "Saved in album" pop-ups.
- **Support/status:** WCAG 2.2 SC 4.1.3 AA; techniques ARIA22 (`role="status"`), ARIA19 (`role="alert"`), ARIA23 (`role="log"`), ARIA25 and ARIA27 (progress) (S-11).
- **Evidence:** S-11 (T1); verified
- **Confidence:** high
- **Reuse:** link

### CMP-029 Do not time out critical or actionable messages

- **Rule:** Keep toasts that contain an action on screen until the user dismisses them; never use a timed toast for critical or emergency information; let users manage or limit non-critical notifications.
- **Why:** Some users need more time to read or act; timed messages may vanish first (S-12, referencing WCAG 2.1 SC 2.2.4 and 2.2.3, both Level AAA).
- **When it flips:** Short confirmations with no action and nothing to lose may auto-dismiss (S-12).
- **Values:** One action per notification, action label two words or fewer; toasts at most three lines, fixed width, newest stacked on top (S-12). Specific auto-dismiss durations: not verified (see Open questions).
- **Support/status:** WCAG SC 2.2.3 and 2.2.4 (AAA) as cited by S-12; SC 2.2.1 (Level A) not opened in this session.
- **Evidence:** S-12 (T3); single-source
- **Confidence:** medium
- **Reuse:** summarise-only

### CMP-030 Write notifications that say what happened and what to do next

- **Rule:** Give each notification enough context for the situation (less for task-generated, more for system-generated), plain language and a clear next step.
- **Why:** Notifications should be relevant, timely and informative; leaving users without next steps is a listed anti-pattern (S-12).
- **When it flips:** none
- **Values:** Avoid technical jargon (S-12); GOV.UK bans "oops", "sorry", "please" and error codes in user-facing messages (S-02).
- **Support/status:** n/a
- **Evidence:** S-12 (T3), S-02 (T2); verified
- **Confidence:** high
- **Reuse:** summarise-only / adopt

### CMP-031 Size loading feedback to the expected wait

- **Rule:** Show nothing for waits under about 1 s; use a spinner for one module (a card, a video) or a skeleton screen for a full-page load when the wait is roughly 2–10 s; use a progress bar with an explicit estimate when the wait exceeds 10 s or the process is not a page load (uploads, conversions).
- **Why:** Indicators on very fast loads flash and annoy; indeterminate indicators give no sense of duration on long waits; skeletons reduce perceived wait and cognitive load by previewing structure (S-13).
- **When it flips:** Do not use a "frame-only" skeleton (header and footer with an empty body): it is equivalent to a spinner and looks broken on long waits (S-13).
- **Values:** Under 1 s: none. 2–10 s: spinner or skeleton. Over 10 s: progress bar with estimated duration (S-13).
- **Support/status:** n/a
- **Evidence:** S-13 (T2); single-source (cites Mejtoft et al. 2018, ECCE, not opened)
- **Confidence:** medium; one T2 source, thresholds trace back to older response-time work.
- **Reuse:** summarise-only

### CMP-032 Keep skeletons honest to the real layout

- **Rule:** Draw skeleton blocks that match the real page structure and replace them as soon as content arrives; keep any shimmer subtle.
- **Why:** The benefit comes from previewing structure; animated skeletons can distract and create accessibility problems for some users (S-13).
- **When it flips:** When structure is unknown, use a spinner instead `[inference]`.
- **Values:** none
- **Support/status:** n/a
- **Evidence:** S-13 (T2); single-source
- **Confidence:** medium
- **Reuse:** summarise-only

## Conflicts

| Claim | Position A + sources | Position B + sources | Better supported and why |
|---|---|---|---|
| Toast auto-dismiss | Toasts without actions may auto-dismiss; no fixed duration in current guidance (S-12, updated 2026-08) | Older Carbon v10 page states 5 s auto-dismiss; Material snackbar states 4–10 s (both snippet only, not opened) | A: current, opened source; older figures are superseded or unverified. |
| Skeleton for any wait | Skeletons only for full-page loads under 10 s (S-13) | Common practice uses skeletons for every async region (no T1/T2 source found) | A: only opened evidence. |
| Disabled as a design-system state | Avoid in forms; explain whenever used (S-09) | Design systems routinely ship a disabled style for every component (observation; no opened source argues for it) | A for forms; outside forms it is context-dependent. |

## Popular but unsupported

- "Every success needs a toast." S-12 places task feedback inline near the action; S-11 only requires that the message be announced, not that it be a toast.
- "Use `aria-live="assertive"` so nothing is missed." S-11 lists assertive or alert use for non-urgent content as a failure.
- "Skeletons always make pages feel faster." S-13 says they are unnecessary under 1 s and wrong for non-page processes.
- "WCAG requires a 2 px outline." SC 2.4.13 sets a minimum area, not a literal outline, and is Level AAA (S-10).

## Open questions

- Hover, active (pressed) and success state conventions with evidence: no T1/T2 source opened. Search: Material 3 "states" overview; Fluent 2 interaction states; GOV.UK button component.
- Destructive actions (placement, confirmation dialog versus undo): not verified. Search: NN/g "confirmation dialogs" and "undo"; GOV.UK "warning button"; Polaris destructive actions.
- Toast duration values and pause-on-hover/focus: search Material 3 snackbar guidelines (needs JavaScript rendering); WCAG 2.2 SC 2.2.1 Understanding; Polaris toast.
- Empty states that teach: search Carbon empty states pattern; Polaris empty state; NN/g "empty state design".
- WCAG level of 2.4.7 in WCAG 2.2: confirm on the 2.4.7 Understanding page.

### Unverified leads

- Material Design snackbar page (4–10 s auto-dismiss), m2.material.io (requires JavaScript).
- Carbon v10 notification usage (5 s toast auto-dismiss), v10.carbondesignsystem.com (snippet only; superseded by current Carbon).
- NN/g "Progress Indicators Make a Slow System Less Insufferable" (snippet only).

## Sources

| S-ID | Title | Publisher/author | Published | Updated | Accessed | Tier | Licence | URL |
|---|---|---|---|---|---|---|---|---|
| S-02 | Error message | GOV.UK Design System | not shown | Jan 2024 (latest guidance entry) | 2026-12-01 | T2 | OGL v3.0 | https://design-system.service.gov.uk/components/error-message/ |
| S-06 | Payment and address form best practices | web.dev, Sam Dutton | not shown | 2026-10-22 | 2026-12-01 | T1 | CC BY 4.0 | https://web.dev/articles/payment-and-address-form-best-practices |
| S-09 | Don't Disable Form Controls | Adrian Roselli | 2024-02-10 | 2026-07-22 | 2026-12-01 | T3 | all rights reserved | https://adrianroselli.com/2024/02/dont-disable-form-controls.html |
| S-10 | Understanding SC 2.4.13 Focus Appearance | W3C WAI, Accessibility Guidelines Working Group | not shown | 2026-10-04 | 2026-12-01 | T1 | W3C licence terms (page footer) | https://www.w3.org/WAI/WCAG22/Understanding/focus-appearance |
| S-11 | Understanding SC 4.1.3 Status Messages | W3C WAI, Accessibility Guidelines Working Group | not shown | 2026-10-04 | 2026-12-01 | T1 | W3C licence terms (page footer) | https://www.w3.org/WAI/WCAG21/Understanding/status-messages |
| S-12 | Notifications (pattern) | Carbon Design System, IBM | not shown | 2026-08-12 | 2026-12-01 | T3 | not stated (copyright IBM) | https://www.carbondesignsystem.com/building-blocks/core/patterns/notifications |
| S-13 | Skeleton Screens 101 | Nielsen Norman Group (NN/g), Samhita Tankala | 2023-06-04 | reviewed 2026-09-02 | 2026-12-01 | T2 | all rights reserved | https://www.nngroup.com/articles/skeleton-screens/ |
