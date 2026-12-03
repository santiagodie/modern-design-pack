---
title: Motion patterns, entrance details and restraint
topic: motion
file: motion-02-patterns.md
covers: Entrance scale and origin, tooltip delays, stagger, blur, when not to animate, perceived speed, interruptibility, toast, loading, accordion, shared-element and change-blindness patterns, and which animation principles transfer to product UI.
not_here: Duration, easing and spring values live in motion-01-timing-easing.md. Browser support, performance and accessibility rules live in motion-03-platform-a11y-perf.md.
window: 2023-12-01..2026-12-01
generated: 2026-12-01
source_count: 23
---

# Motion patterns, entrance details and restraint

Abbreviations used once and then short: user interface (UI), milliseconds (ms), Cascading Style Sheets (CSS), JavaScript (JS), Web Animations API (WAAPI), Nielsen Norman Group (NN/g), Interaction Design Foundation (IxDF), Web Content Accessibility Guidelines (WCAG).

## Summary

- Entrances start from scale 0.9–0.97 with opacity 0, never from scale 0, and scale from the trigger (popovers, menus) or from the centre (modals).
- Tooltips wait before the first one appears, then open instantly while the user moves between triggers.
- Stagger groups by 30–80 ms and never block interaction while the stagger plays.
- Do not animate keyboard-driven actions or anything triggered tens to hundreds of times a day.
- Animation must never delay the first visual response; the 0.1 s, 1 s and 10 s limits decide whether to show nothing, a looped indicator or a percent-done indicator.
- Use CSS transitions (not keyframes) or springs for anything that can be interrupted; transitions reverse quickly by design.
- Toasts pause their timer while hovered and while the tab is hidden; pausing only while focused does not satisfy WCAG 2.2.2.
- Animate changes near the user's focus, one at a time, to beat change blindness.
- From the animation principles, slow in and out, arcs, staging, timing and overlap transfer; squash and stretch survives only as press scale; exaggeration and secondary action are for rare moments, and attention-pulling uses are review flags.

## Findings

### Entrance details

#### MOT-101 Starting scale for entrances

- **Rule:** Start entering overlays at scale 0.9–0.97 together with opacity 0; never animate from scale 0.
- **Why:** Scale 0 makes an element appear out of nothing and exaggerates the motion; a near-1 scale reads as the element settling in.
- **When it flips:** Elements that genuinely grow from a point (a ripple, a badge count appearing) may start smaller [inference].
- **Values:** Emil Kowalski: start at 0.9–0.97; his demo uses 0.93; tooltips use 0.97. Radix's own documentation example animates from `scale(0)` over 0.5 s (see Conflicts).
- **Support/status:** n/a
- **Evidence:** S-11, S-12 (T3) versus S-28 (T1); conflicting.
- **Confidence:** medium; practitioner consensus, no study.
- **Reuse:** adopt.

#### MOT-102 Transform origin follows the trigger

- **Rule:** Scale popovers, menus and tooltips from the edge nearest their trigger, using the library's computed origin variable; keep modals centred.
- **Why:** The element appears to come from the control that opened it, which explains cause and effect.
- **When it flips:** Modals and full-screen sheets have no trigger relationship worth showing.
- **Values:** Radix exposes `--radix-dropdown-menu-content-transform-origin` (and equivalents for popover, tooltip, select, context menu), computed from side, offsets and collisions. Base UI exposes `--transform-origin` (reported by Emil; Base UI docs not opened).
- **Support/status:** n/a
- **Evidence:** S-28 (T1), S-11, S-12 (T3); verified for Radix, single-source for Base UI.
- **Confidence:** high.
- **Reuse:** adopt.

#### MOT-103 Tooltip delay with instant follow-ups

- **Rule:** Delay the first tooltip; while one is open or was just closed, open the next with no delay and no animation.
- **Why:** The delay avoids accidental tooltips; after the first, the user is scanning and waiting is pure cost.
- **When it flips:** Keyboard focus should show the tooltip without the hover delay [inference].
- **Values:** Radix `delayDuration` 700 ms, `skipDelayDuration` 300 ms. Base UI marks follow-ups with `data-instant`, styled to `transition-duration: 0ms` (via Emil).
- **Support/status:** n/a
- **Evidence:** S-29 (T1, search-index extract), S-12 (T3); single-source each.
- **Confidence:** medium.
- **Reuse:** adopt.

#### MOT-104 Stagger groups briefly and never block

- **Rule:** Stagger the entrance of a group by 30–80 ms per item, cap the total, and keep every item interactive from the start.
- **Why:** Stagger directs the eye; long delays make the group feel slow.
- **When it flips:** Very large groups appear together (Fluent); content seen repeatedly (dashboards reloading) should not re-stagger.
- **Values:** Emil 30–80 ms; Fluent recommends short offsets, starting larger and shortening, and no stagger for very large groups.
- **Support/status:** n/a
- **Evidence:** S-11 (T3), S-07 (T3); verified.
- **Confidence:** medium; no numeric value from T1 or T2.
- **Reuse:** adopt.

#### MOT-105 Blur only to mask a crossfade

- **Rule:** Add a small blur (about 2 px) during a crossfade only when two overlapping states still read as two objects; remove it under reduced motion.
- **Why:** Blur bridges the states visually; WCAG now counts blurring as motion animation.
- **When it flips:** Large blurs are expensive to paint (especially Safari, per Emil); keep under 20 px.
- **Values:** 2 px typical, under 20 px.
- **Support/status:** WCAG 2.3.3 erratum: blurring is no longer excluded from motion animation.
- **Evidence:** S-11, S-12 (T3), S-25 (T1); verified.
- **Confidence:** medium.
- **Reuse:** adopt.

### When not to animate

#### MOT-106 Keyboard-driven and very frequent actions

- **Rule:** Do not animate actions triggered from the keyboard or used 100 or more times a day (command palettes, list navigation highlights, shortcut toggles).
- **Why:** Animation makes repeated actions feel delayed and disconnected from the key press.
- **When it flips:** The same component opened by a rare mouse action may keep a short entrance.
- **Values:** Emil frequency table (see motion-01 MOT-012).
- **Support/status:** n/a
- **Evidence:** S-11, S-13 (T3), S-04 (T1), S-10 (T2); verified.
- **Confidence:** high.
- **Reuse:** adopt.

#### MOT-107 Data-dense and task-focused screens

- **Rule:** In data-dense or productivity screens, use the fast "productive" end of each range and remove any motion users frequently notice.
- **Why:** Motion should stay out of the way while people focus on a task.
- **When it flips:** System alerts and rare, significant moments may use expressive motion.
- **Values:** Carbon productive versus expressive curves; Carbon checklist asks whether average users frequently notice the motion and, if so, to remove or minimise it.
- **Support/status:** n/a
- **Evidence:** S-09 (T3), S-04 (T1); verified.
- **Confidence:** medium.
- **Reuse:** summarise-only.

#### MOT-108 Animation never delays the first response

- **Rule:** Show the first visual change of an interaction within 0.1 s; animation may decorate the change but must not postpone it.
- **Why:** 0.1 s is the limit for feeling of direct manipulation, 1 s for uninterrupted flow, 10 s for keeping attention.
- **When it flips:** none.
- **Values:** 0.1 s, 1 s, 10 s (Nielsen, after Miller 1968 and Card et al. 1991). Interaction to Next Paint is good at 200 ms or less (motion-03).
- **Support/status:** n/a
- **Evidence:** S-31 (T2, pre-window foundational: the limits are unchanged), S-24 (T1); verified.
- **Confidence:** high.
- **Reuse:** summarise-only.

#### MOT-109 Let people act during and cancel motion

- **Rule:** Never make people wait for an animation to finish before they can act.
- **Why:** Waiting repeats every time the animation is seen.
- **When it flips:** Essential sequences (a short onboarding demonstration) may run, but still need skip.
- **Values:** none
- **Support/status:** n/a
- **Evidence:** S-04 (T1), S-11 (T3); verified.
- **Confidence:** high.
- **Reuse:** summarise-only.

### Interruptibility

#### MOT-110 Use transitions, not keyframes, for state that can flip back

- **Rule:** Animate toggles, overlays and stacked items with CSS transitions or springs, not keyframe animations.
- **Why:** A transition retargets from its current value; when reversed mid-way the spec shortens the reverse duration (reversing shortening factor). Keyframes restart from the beginning, so rapid input makes elements jump.
- **When it flips:** One-shot effects that never reverse (a success check) can use keyframes.
- **Values:** Sonner moved from keyframes to a 400 ms `transform` transition for this reason.
- **Support/status:** CSS Transitions Level 2 Editor's Draft (2026-04-22) defines reversing behaviour and its interaction with WAAPI.
- **Evidence:** S-34 (T1), S-14, S-11 (T3); verified.
- **Confidence:** high.
- **Reuse:** adopt.

#### MOT-111 Gesture-driven motion keeps velocity

- **Rule:** For drag, swipe and anything users reverse mid-motion, use a spring that inherits current velocity (see motion-01 MOT-023).
- **Why:** Duration curves restart from rest and cause a visible jolt.
- **When it flips:** Simple hover states.
- **Values:** Motion `visualDuration` and physics springs inherit velocity; SwiftUI `spring()` preserves velocity between animations.
- **Support/status:** n/a
- **Evidence:** S-15 (T1), S-05 (T1); verified.
- **Confidence:** high.
- **Reuse:** adopt.

### Patterns

#### MOT-112 Toast timing and stacking

- **Rule:** Auto-dismiss toasts after a few seconds, pause the timer while hovered and while the tab is hidden, stack them with slight depth, and allow swipe to dismiss.
- **Why:** A toast that expires in a background tab is never seen; stacking keeps several toasts readable without covering content.
- **When it flips:** Errors and toasts with actions should not auto-dismiss [inference].
- **Values:** Sonner: 4 s default; pause on hover and when `document.hidden`; stacked toasts scale down by 0.05 per index and lift by a fixed gap (example 14 px); swipe dismissal by distance or velocity above 0.11 px per ms; 400 ms `ease` transitions.
- **Support/status:** n/a
- **Evidence:** S-14 (T3); single-source.
- **Confidence:** medium; widely used library defaults, not research.
- **Reuse:** adopt with attribution.

#### MOT-113 Toast pausing and WCAG

- **Rule:** Give every auto-dismissing toast a way to be read again (a persistent log or a non-expiring variant), in addition to pausing on hover, focus and hidden tab.
- **Why:** WCAG 2.2.2 states that stopping only while focused is not a pause mechanism; content that disappears on a preset interval counts as auto-updating.
- **When it flips:** Purely decorative confirmations whose information is visible elsewhere [inference].
- **Values:** none
- **Support/status:** WCAG 2.2.2 Level A.
- **Evidence:** S-26 (T1); verified for the WCAG text, [inference] for applying it to toasts.
- **Confidence:** medium.
- **Reuse:** link.

#### MOT-114 Skeleton, spinner or progress

- **Rule:** Show nothing for waits under about 1 s, a looped indicator or skeleton for 2–10 s, and a percent-done indicator with a cancel option for 10 s or more; lower the cut-off when wait times vary a lot.
- **Why:** A spinner that flashes for under a second causes anxiety; an endless spinner past 10 s looks frozen.
- **When it flips:** Batch operations with a known count may show percent-done even under 10 s.
- **Values:** NN/g: indicator for actions longer than about 1 s; looped 2–10 s (2–9 s in the conclusion); percent-done 10 s or more; start a percent-done bar slower and let it speed up near the end. Skeleton screens for full-page loads under 10 s (NN/g skeleton article read only as search-index extract).
- **Support/status:** n/a
- **Evidence:** S-30, S-31 (T2, pre-window foundational); verified; skeleton guidance single-source.
- **Confidence:** high for thresholds, low for skeleton versus spinner choice.
- **Reuse:** summarise-only.

#### MOT-115 Button-to-spinner feedback

- **Rule:** On submit, change the button's state immediately (pressed, then loading) without changing its size, and keep it disabled against double submission.
- **Why:** Without immediate feedback users click again and create duplicate actions.
- **When it flips:** Actions that finish under about 1 s need only the pressed state (MOT-114).
- **Values:** none
- **Support/status:** n/a
- **Evidence:** S-30 (T2), S-12 (T3); [inference] for the morph and fixed size.
- **Confidence:** low; no source specifies a morph.
- **Reuse:** summarise-only.

#### MOT-116 Accordion height

- **Rule:** Animate accordion height with `interpolate-size: allow-keywords` or `::details-content` as progressive enhancement, falling back to instant open; prefer showing content immediately over a slow height animation.
- **Why:** Height to `auto` animates natively only in Chromium; measured-height JS animation runs layout every frame.
- **When it flips:** Accordions opened many times a session should open instantly.
- **Values:** `interpolate-size` limited availability (Chromium 129+). `::details-content` Baseline newly available 2025-09-16.
- **Support/status:** see motion-03 MOT-205.
- **Evidence:** S-19, S-17 (T1), S-11 (T3); verified.
- **Confidence:** high on support, medium on recommendation.
- **Reuse:** adopt.

#### MOT-117 Shared-element and container transitions

- **Rule:** When an element becomes a larger view (card to detail), keep a continuous element between the two states; use same-document view transitions where available and an instant swap otherwise.
- **Why:** Continuity explains where the new view came from.
- **When it flips:** Top-level navigation uses a fade instead (MOT-119).
- **Values:** Same-document view transitions Baseline newly available 2025-10-14; cross-document limited. Carbon checklist asks for continuous elements in large or full-screen transitions; Fluent lists container transform as a core transition.
- **Support/status:** see motion-03.
- **Evidence:** S-17, S-18 (T1), S-09, S-07 (T3); verified.
- **Confidence:** medium.
- **Reuse:** summarise-only.

#### MOT-118 Change blindness

- **Rule:** Place new or changed information near where the user is looking, give it enough emphasis, avoid full-page reloads for small changes, and animate the change rather than swapping it instantly.
- **Why:** People miss changes far from their focus, especially after a visual interruption; interruptions as short as 67 ms can hide a change.
- **When it flips:** Multiple simultaneous animations compete; make one change at a time.
- **Values:** blink 300–400 ms; change blindness observed with 67 ms interruptions.
- **Support/status:** n/a
- **Evidence:** S-32 (T2, pre-window foundational), S-10 (T2); verified.
- **Confidence:** high.
- **Reuse:** summarise-only.

#### MOT-119 Top-level navigation fades

- **Rule:** Crossfade between top-level destinations instead of sliding whole screens.
- **Why:** Large sliding surfaces imply hierarchy that does not exist and can disorient.
- **When it flips:** Linear processes (step 2 of 4) may slide to express direction.
- **Values:** none published.
- **Support/status:** n/a
- **Evidence:** S-07 (T3); single-source.
- **Confidence:** medium.
- **Reuse:** summarise-only.

### Animation principles in product UI

#### MOT-120 Which of the 12 principles transfer

- **Rule:** Apply slow in and slow out, arcs for long travel, staging, timing and overlapping action; use squash and stretch only as subtle press scale; keep anticipation, exaggeration and secondary action for rare moments; treat attention-pulling uses as review flags.
- **Why:** Product UI serves tasks; the principles that make motion legible transfer, the ones that add performance or delay do not.
- **When it flips:** Marketing and explanatory animations may use more of the set.
- **Values:** see the table below.
- **Support/status:** n/a
- **Evidence:** S-33 (T3), S-10 (T2), S-11 (T3), S-07 (T3), S-04 (T1); conflicting on anticipation and squash.
- **Confidence:** medium.
- **Reuse:** summarise-only (S-33 text all rights reserved; its figures are CC BY-SA 4.0).

| Principle | Transfers to product UI? | Basis |
|---|---|---|
| Slow in and slow out | Yes, as easing (motion-01) | S-33, S-10, S-09 |
| Arcs | Yes for long diagonal travel; NN/g finds arcs look more natural | S-10, S-33 |
| Staging | Yes: one focus at a time, minimal competing motion | S-33, S-32, S-07 |
| Follow-through and overlapping action | Yes, as short stagger and lead element (image, then title, then text) | S-33, S-07, S-11 |
| Timing | Yes; IxDF suggests timing can encode size or effort (larger upload, slower) | S-33 |
| Squash and stretch | Only as press scale 0.95–0.98; no shape distortion | S-11, S-33 |
| Anticipation | Limited: hover affordances for fine pointers; no wind-up delay before a response | S-33, S-11, S-31 |
| Exaggeration | Rare moments only; IxDF itself warns it can annoy | S-33, S-11 |
| Secondary action | Rare, celebratory moments only (completion of a long task) | S-33, S-13 |
| Straight-ahead and pose-to-pose | Pose-to-pose is how UI states work; not a design decision | S-33 |
| Solid drawing, appeal | Visual design concerns, not motion rules | S-33 |

Review flag: IxDF suggests squash and stretch on a pay button to draw attention and entice the press. Under the plugin's principles this is an attention-pulling persuasion use; document it as something to detect in review, not to build.

## Conflicts

| Claim | Position A and sources | Position B and sources | Better supported and why |
|---|---|---|---|
| Entrance starting scale | Never from scale(0); 0.9–0.97 (S-11, S-12) | Radix documentation example scales from 0 over 0.5 s (S-28) | Position A. The Radix example demonstrates the origin variable, not a recommended scale; no source argues for scale 0. |
| Anticipation on hover | Hover movement signals interactivity (S-33) | Remove or reduce hover motion seen tens of times a day; gate to fine pointers (S-11, S-13) | Position B for product UI; A only for rarely visited marketing surfaces. |
| Squash and stretch for persuasion | Use it to entice a purchase (S-33) | Plugin principle: persuasion is a review item | Plugin principle governs; flag in review. |
| Toast pause on focus | Pause timers on hover, focus and hidden tab (practice, S-14 for hover and hidden) | WCAG: focus-only stop is not a pause mechanism (S-26) | Both: pause on focus as a courtesy, plus a real way to retrieve the message. |

## Popular but unsupported

- "Fade in every section on scroll." No source supports it as a default; WCAG 2.2.2 treats motion started by scrolling into view as starting automatically, and NN/g warns against scroll-triggered animation (S-26, S-10).
- "Skeletons always feel faster than spinners." Only found in secondary sources with mixed results; NN/g limits skeletons to full-page loads under 10 s (S-30 and search extracts).
- "The Doherty threshold says responses must be under 400 ms." The 1982 IBM paper was not opened here; the verified anchors are 0.1 s, 1 s and 10 s (S-31) and INP's 200 ms (motion-03).
- "Animations make interfaces feel faster." Only true when they do not delay feedback; a faster spinner feeling faster is a single practitioner observation (S-12).

## Open questions

- Number rolling (odometer) and tabular figures: no source opened. Settle with MDN `font-variant-numeric` (`tabular-nums`) and any study on animated numeric changes.
- Theme switching without transition flashes: no source opened. Settle with MDN or web.dev on disabling transitions during a colour-scheme change.
- Carousel cut-off item affordance: no source opened. Settle with NN/g articles on carousels and horizontal scrolling.
- Base UI `--transform-origin` and `data-instant`: confirm in the Base UI documentation.
- Skeleton versus spinner: open the NN/g skeleton screens article (server error on access) and any peer-reviewed comparison.

## Sources

| S-ID | Title | Publisher or author | Published | Updated | Accessed | Tier | Licence | URL |
|---|---|---|---|---|---|---|---|---|
| S-04 | Motion | Apple Human Interface Guidelines | 2023-06-21 | 2025-09-09 | 2026-12-01 | T1 | all rights reserved | https://developer.apple.com/design/human-interface-guidelines/motion.md |
| S-05 | Spring | Apple SwiftUI documentation | not stated | not stated | 2026-12-01 | T1 | all rights reserved | https://developer.apple.com/documentation/swiftui/spring.md |
| S-07 | Motion | Fluent 2 Design System / Microsoft | not stated | not stated | 2026-12-01 | T3 | all rights reserved | https://fluent2.microsoft.design/motion |
| S-09 | Motion overview | IBM Carbon Design System | not stated | 2026-08-12 | 2026-12-01 | T3 | not stated | https://carbondesignsystem.com/elements/motion/overview |
| S-10 | Executing UX Animations: Duration and Motion Characteristics | Page Laubheimer, NN/g | 2020-02-09 | not stated | 2026-12-01 | T2 | all rights reserved | https://www.nngroup.com/articles/animation-duration/ |
| S-11 | Animation Standards Reference | Emil Kowalski | not stated | not stated | 2026-12-01 | T3 | MIT | https://raw.githubusercontent.com/emilkowalski/skills/main/skills/review-animations/STANDARDS.md |
| S-12 | 7 Practical Animation Tips | Emil Kowalski | not stated | not stated | 2026-12-01 | T3 | not stated | https://emilkowal.ski/ui/7-practical-animation-tips |
| S-13 | You Don't Need Animations | Emil Kowalski | not stated | not stated | 2026-12-01 | T3 | not stated | https://emilkowal.ski/ui/you-dont-need-animations |
| S-14 | Building a toast component | Emil Kowalski | not stated | not stated | 2026-12-01 | T3 | not stated | https://emilkowal.ski/ui/building-a-toast-component |
| S-15 | Transitions (React) | Motion (motion.dev) | not stated | not stated | 2026-12-01 | T1 | not stated | https://motion.dev/docs/react-transitions |
| S-17 | Newly available features | web-features explorer | not stated | 2026-11 release | 2026-12-01 | T1 | not stated on page | https://web-platform-dx.github.io/web-features-explorer/newly-available |
| S-18 | Features missing only in Firefox | web-features explorer | not stated | 2026-11 release | 2026-12-01 | T1 | not stated on page | https://web-platform-dx.github.io/web-features-explorer/missing-only-in/firefox/ |
| S-19 | interpolate-size | web-features explorer | not stated | 2026-11 release | 2026-12-01 | T1 | not stated on page | https://web-platform-dx.github.io/web-features-explorer/features/interpolate-size |
| S-24 | Interaction to Next Paint (INP) | Jeremy Wagner, Barry Pollard, web.dev | 2022-05-06 | 2025-09-02 | 2026-12-01 | T1 | CC BY 4.0 | https://web.dev/articles/inp |
| S-25 | Understanding SC 2.3.3 Animation from Interactions | W3C WAI | not stated | 2025-09-16 | 2026-12-01 | T1 | W3C Document License | https://www.w3.org/WAI/WCAG21/Understanding/animation-from-interactions |
| S-26 | Understanding SC 2.2.2 Pause, Stop, Hide | W3C WAI | not stated | 2026-10-04 | 2026-12-01 | T1 | W3C Document License | https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide |
| S-28 | Dropdown Menu | Radix UI | not stated | not stated | 2026-12-01 | T1 | not stated (library MIT) | https://www.radix-ui.com/primitives/docs/components/dropdown-menu.md |
| S-29 | Tooltip.tsx source and Tooltip docs | Radix UI | not stated | not stated | 2026-12-01 | T1 | MIT (library) | https://github.com/radix-ui/primitives/blob/main/packages/react/tooltip/src/Tooltip.tsx |
| S-30 | Progress Indicators Make a Slow System Less Insufferable (pre-window foundational) | Katie Sherwin, NN/g | 2014-10-26 | not stated | 2026-12-01 | T2 | all rights reserved | https://nngroup.com/articles/progress-indicators/ |
| S-31 | Response Times: The 3 Important Limits (pre-window foundational) | Jakob Nielsen, NN/g | 1993-01-01 | 2014 (Q&A added) | 2026-12-01 | T2 | all rights reserved | https://www.nngroup.com/articles/response-times-3-important-limits/ |
| S-32 | Change Blindness Causes People to Ignore What Designers Expect Them to See (pre-window foundational) | Kathryn Whitenton, NN/g | 2015-03-29 | not stated | 2026-12-01 | T2 | all rights reserved | https://www.nngroup.com/articles/change-blindness/ |
| S-33 | UI Animation: How to Apply Disney's 12 Principles of Animation to UI Design | Laia Tremosa, IxDF | not stated | 2026-04-12 | 2026-12-01 | T3 | text not stated; figures CC BY-SA 4.0 | https://ixdf.org/literature/article/ui-animation-how-to-apply-disney-s-12-principles-of-animation-to-ui-design |
| S-34 | CSS Transitions Module Level 2 (Editor's Draft) | W3C CSS Working Group | 2023-09-05 (FPWD) | 2026-04-22 | 2026-12-01 | T1 | W3C Software and Document License | https://drafts.csswg.org/css-transitions-2/ |
