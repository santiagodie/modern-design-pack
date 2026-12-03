---
title: Motion timing, easing and springs for web interfaces
topic: motion
file: motion-01-timing-easing.md
covers: Duration ranges per interaction class, distance and size scaling, easing for enter/exit/move with published cubic-bezier values, springs and gesture velocity, mapping to the plugin's reserved motion tokens.
not_here: Entrance details, when not to animate, interruptibility and UI patterns live in motion-02-patterns.md. Browser support, performance and accessibility live in motion-03-platform-a11y-perf.md.
window: 2023-12-01..2026-12-01
generated: 2026-12-01
source_count: 17
---

# Motion timing, easing and springs

Abbreviations used once and then short: Material Design 3 (M3), Apple Human Interface Guidelines (HIG), Nielsen Norman Group (NN/g), user interface (UI), milliseconds (ms), Cascading Style Sheets (CSS), JavaScript (JS).

## Summary

- Pick duration from the interaction class first, then lengthen for distance travelled and element size; never pick one global duration.
- Feedback and small state changes sit around 70–160 ms; menus and popovers 150–250 ms; modals 200–300 ms; sheets and drawers 250–500 ms. Above 400 ms is reserved for large travel on large screens.
- Entrances decelerate. Movement of an element that stays on screen uses an eased-both-ends standard curve. Exits are the contested case: accelerate only for permanent removal, otherwise ease out or use the standard curve, always shorter than the entrance.
- Linear easing only for constant-rate motion (spinners, marquees, progress fill).
- Use springs when motion is driven by a gesture or can be interrupted and re-targeted; pass the gesture velocity in. Keep bounce at 0 by default and never apply overshoot to opacity or colour.
- M3 now labels its easing-and-duration tokens as legacy and moves to springs; the legacy values are still the best published cubic-bezier references.
- No primary source publishes different numeric durations for touch and pointer; differences are qualitative (emphasis, hover gating).
- The token table at the end gives a recommended range and the evidence behind each reserved token.

## Findings

### Durations

#### MOT-001 Press feedback

- **Rule:** Show press feedback on pointer-down or `:active` within the first frame and finish it in 100–160 ms.
- **Why:** Below about 100 ms people feel they are manipulating the object directly; feedback that lags reads as an unresponsive control.
- **When it flips:** Hold-to-confirm controls deliberately run slow on press and fast on release (asymmetric timing); destructive long-press can take seconds.
- **Values:** Carbon `duration-fast-01` 70 ms for button and toggle; NN/g about 100 ms for simple feedback; Emil Kowalski 100–160 ms for press feedback; M3 short1–short2 50–100 ms.
- **Support/status:** n/a
- **Evidence:** S-09 (T3), S-10 (T2), S-11 (T3), S-01 (T1); verified.
- **Confidence:** high; four independent systems agree within 50–160 ms.
- **Reuse:** adopt values (facts); summarise-only for S-10 wording.

#### MOT-002 Hover and colour state changes

- **Rule:** Transition hover and colour changes in roughly 100–150 ms, and only where a fine pointer can hover.
- **Why:** Hover is high-frequency; touch fires synthetic hover on tap, which leaves stuck states.
- **When it flips:** Lists or toolbars seen tens of times per hour: reduce further or remove (see MOT-012).
- **Values:** Carbon `duration-fast-02` 110 ms (fade), `duration-moderate-01` 150 ms; WinUI `ControlFasterAnimationDuration` 83 ms; Emil gates hover motion behind `(hover: hover) and (pointer: fine)`.
- **Support/status:** n/a
- **Evidence:** S-09 (T3), S-08 (T1), S-11 (T3); verified for values, single-source (S-11) for the media-query gate.
- **Confidence:** medium; the ranges agree, the touch gate is practitioner advice.
- **Reuse:** adopt.

#### MOT-003 Small state change (checkbox, toggle, small expand)

- **Rule:** Use about 100–150 ms for a component changing state in place.
- **Why:** The change is small in distance and must feel immediate.
- **When it flips:** If the state change moves content around it (an expanding row pushing siblings), treat it as a move and use the overlay range.
- **Values:** NN/g about 100 ms for checkbox or toggle; Carbon 70–150 ms micro-interactions and a 90–120 ms checklist target; WinUI 83 and 167 ms.
- **Support/status:** n/a
- **Evidence:** S-10 (T2), S-09 (T3), S-08 (T1); verified.
- **Confidence:** high.
- **Reuse:** adopt.

#### MOT-004 Tooltip

- **Rule:** Delay the first tooltip, animate it in 125–200 ms, and show subsequent tooltips in the same group with no delay and no animation.
- **Why:** The delay prevents accidental activation; once the user is reading tooltips, delay only slows them.
- **When it flips:** Keyboard focus should not wait for the hover delay [inference: focus is intentional]; touch has no hover, so tooltips need another trigger.
- **Values:** Radix default open delay 700 ms and skip-delay window 300 ms; Emil tooltip animation 125 ms, range 125–200 ms.
- **Support/status:** n/a
- **Evidence:** S-29 (T1, read as search-index extract of source code and docs), S-11, S-12 (T3); verified for Emil, single-source for Radix values.
- **Confidence:** medium; library defaults, not research.
- **Reuse:** adopt values; link to library docs.

#### MOT-005 Popover, menu, dropdown

- **Rule:** Open menus and popovers in 150–250 ms and close them faster.
- **Why:** These are opened frequently and the user is waiting to choose; a 180 ms menu reads as more responsive than a 400 ms one.
- **When it flips:** Menus opened from the keyboard or used dozens of times per hour: open instantly (see motion-02 MOT-106).
- **Values:** Emil 150–250 ms; Carbon `duration-moderate-01` 150 ms; M3 short4–medium1 200–250 ms.
- **Support/status:** n/a
- **Evidence:** S-11, S-13 (T3), S-09 (T3), S-01 (T1); verified.
- **Confidence:** high.
- **Reuse:** adopt.

#### MOT-006 Modal and dialog

- **Rule:** Enter modals in 200–300 ms and exit in about 150–250 ms.
- **Why:** A modal is a substantial screen change that needs to be followed, but it blocks the task.
- **When it flips:** Confirmation dialogs inside repeated workflows: cut to a fade of the short range.
- **Values:** NN/g 200–300 ms for a modal, and example of 300 ms in versus 200–250 ms out; Emil 200–500 ms for modals and drawers.
- **Support/status:** n/a
- **Evidence:** S-10 (T2), S-11 (T3); verified.
- **Confidence:** high.
- **Reuse:** adopt.

#### MOT-007 Sheet and drawer

- **Rule:** Use 250–500 ms for sheets and drawers, scaled with the distance they travel.
- **Why:** They move a large surface a long way; too short reads as a jump, too long as a delay.
- **When it flips:** Drag-driven sheets should follow the finger and settle with a spring, not a fixed duration (see MOT-020).
- **Values:** Emil 200–500 ms; Carbon `duration-slow-01` 400 ms for large expansion; NN/g 400 ms as a very slow ceiling for big movements; M3 medium4–long2 400–500 ms.
- **Support/status:** n/a
- **Evidence:** S-11 (T3), S-09 (T3), S-10 (T2), S-01 (T1); verified.
- **Confidence:** high.
- **Reuse:** adopt.

#### MOT-008 Page or view transition

- **Rule:** For top-level navigation, use a short fade rather than sliding large surfaces; keep total time within the overlay to sheet range.
- **Why:** Large moving surfaces create false hierarchy and disorientation.
- **When it flips:** Forward and back in a linear process (checkout steps) can use a short lateral slide to express direction.
- **Values:** No published numeric value found for web page transitions; Fluent gives the fade guidance without numbers.
- **Support/status:** See motion-03 for view-transition support.
- **Evidence:** S-07 (T3); single-source.
- **Confidence:** low; no numbers in any primary source.
- **Reuse:** summarise-only.

#### MOT-009 Toast

- **Rule:** Enter toasts in 240–400 ms with a soft curve, from the edge they will be dismissed towards.
- **Why:** Toasts arrive while the user works; spatial consistency makes swipe-to-dismiss predictable.
- **When it flips:** High-frequency toasts (every save) should be replaced by inline status.
- **Values:** Carbon `duration-moderate-02` 240 ms for toast; Sonner transitions `transform` over 400 ms with `ease`.
- **Support/status:** n/a
- **Evidence:** S-09 (T3), S-14 (T3); conflicting on value, see Conflicts.
- **Confidence:** medium.
- **Reuse:** adopt values.

#### MOT-010 Duration scales with distance and size

- **Rule:** Lengthen duration as travel distance or size change grows, non-linearly, instead of one fixed duration per component.
- **Why:** Equal durations make long moves look fast and short moves sluggish.
- **When it flips:** Repeated small moves in a list keep the short duration regardless of index.
- **Values:** Carbon calls its scale non-linear and offers a Motion Generator; Fluent gives larger elements more time; NN/g ties duration to complexity and distance.
- **Support/status:** n/a
- **Evidence:** S-09, S-07 (T3), S-10 (T2); verified.
- **Confidence:** high on direction, low on formula; no system publishes the curve.
- **Reuse:** summarise-only.

#### MOT-011 Exits are shorter than entrances

- **Rule:** Make the exit of an element shorter than its entrance.
- **Why:** The user has already moved on when something leaves; arrival needs attention, departure does not.
- **When it flips:** Elements that stay nearby and can be recalled (side panel) may mirror the entrance.
- **Values:** NN/g example 300 ms in, 200–250 ms out.
- **Support/status:** n/a
- **Evidence:** S-10 (T2); single-source but consistent with S-09 exit guidance.
- **Confidence:** medium.
- **Reuse:** summarise-only.

#### MOT-012 Frequency lowers or removes duration

- **Rule:** The more often a user triggers an animation, the shorter and subtler it is, down to none.
- **Why:** Repetition turns delight into delay.
- **When it flips:** Rare, first-time or celebratory moments may run longer.
- **Values:** Emil: 100 or more times per day no animation; tens per day remove or reduce; occasional standard; rare can add delight. NN/g and Apple HIG make the same directional point.
- **Support/status:** n/a
- **Evidence:** S-11, S-13 (T3), S-10 (T2), S-04 (T1); verified.
- **Confidence:** high.
- **Reuse:** adopt thresholds with attribution (MIT).

#### MOT-013 Touch versus pointer

- **Rule:** Keep the same duration tokens for touch and pointer; differ in emphasis and triggers, not in time.
- **Why:** No primary source publishes different numeric durations by input type.
- **When it flips:** Gesture-driven motion on touch should use springs with velocity (MOT-020); hover-only motion is skipped on touch (MOT-002).
- **Values:** Apple HIG: system motion responds to direct touch with more emphasis and is more subdued with a trackpad. Carbon: subtle motion may be missed on phones; consider simplified motion on phone and tablet.
- **Support/status:** n/a
- **Evidence:** S-04 (T1), S-09 (T3), S-11 (T3); verified, qualitative only.
- **Confidence:** low for any numeric difference; none found.
- **Reuse:** summarise-only.

### Easing

#### MOT-014 Entering elements decelerate

- **Rule:** Use a decelerating curve for anything entering the screen.
- **Why:** Fast start gives immediate response; slow arrival lets the eye land where the element stops.
- **When it flips:** Never use ease-in to enter; for very large surfaces use the emphasised decelerate rather than a stronger curve.
- **Values:** M3 standardDecelerate `cubic-bezier(0, 0, 0, 1)`, emphasizedDecelerate `cubic-bezier(0.05, 0.7, 0.1, 1)`; Carbon entrance productive `cubic-bezier(0, 0, 0.38, 0.9)`, expressive `cubic-bezier(0, 0, 0.3, 1)`; WinUI `cubic-bezier(0, 0, 0, 1)`; Emil `cubic-bezier(0.23, 1, 0.32, 1)`.
- **Support/status:** `cubic-bezier()` widely supported.
- **Evidence:** S-01 (T1), S-09 (T3), S-08 (T1), S-11 (T3), S-10 (T2); verified.
- **Confidence:** high.
- **Reuse:** adopt values.

#### MOT-015 Elements moving on screen ease both ends

- **Rule:** Use a standard curve (accelerate then decelerate) for elements visible at both start and end of the motion.
- **Why:** The object is already in view, so a natural start and stop reads as physical.
- **When it flips:** If the move is user-triggered and must feel instant (reorder after drag), use the deceleration curve.
- **Values:** M3 standard `cubic-bezier(0.2, 0, 0, 1)`; Carbon standard productive `cubic-bezier(0.2, 0, 0.38, 0.9)`, expressive `cubic-bezier(0.4, 0.14, 0.3, 1)`; Emil ease-in-out `cubic-bezier(0.77, 0, 0.175, 1)`.
- **Support/status:** n/a
- **Evidence:** S-01 (T1), S-09 (T3), S-11 (T3); verified.
- **Confidence:** high.
- **Reuse:** adopt.

#### MOT-016 Exit easing depends on whether the element is gone for good

- **Rule:** Accelerate an exit only when the element leaves permanently; when it can be recalled or the user may reverse the action, ease out or use the standard curve.
- **Why:** Acceleration implies departure; deceleration implies the element rests just off screen, ready to return. A slow start on exit delays visible response.
- **When it flips:** Interruptible exits (a popover the user may re-open mid-close) should not use a curve that starts slow.
- **Values:** M3 standardAccelerate `cubic-bezier(0.3, 0, 1, 1)`, emphasizedAccelerate `cubic-bezier(0.3, 0, 0.8, 0.15)`; Carbon exit productive `cubic-bezier(0.2, 0, 1, 0.9)`, expressive `cubic-bezier(0.4, 0.14, 1, 1)`; WinUI exit `cubic-bezier(1, 0, 1, 1)`. Carbon names side panels as the exception that use standard easing.
- **Support/status:** n/a
- **Evidence:** S-09 (T3), S-01 (T1), S-08 (T1), S-10 (T2) versus S-11, S-12 (T3); conflicting.
- **Confidence:** medium; no empirical study found, resolution follows Carbon's explicit rule.
- **Reuse:** adopt values.

#### MOT-017 Linear only for constant rate

- **Rule:** Reserve linear easing for motion that should run at a constant rate (rotation of spinners, marquees, scroll-linked progress).
- **Why:** Linear movement of objects looks mechanical.
- **When it flips:** Scroll-driven animations are tied to the user's scroll and often use linear mapping by design.
- **Values:** none
- **Support/status:** n/a
- **Evidence:** S-07, S-09 (T3), S-10 (T2), S-11 (T3); verified.
- **Confidence:** high.
- **Reuse:** summarise-only.

#### MOT-018 Prefer custom curves over CSS keywords

- **Rule:** Use the token curves rather than `ease`, `ease-in-out` or `ease-out` keywords.
- **Why:** The built-in curves are mild; every system above publishes stronger custom curves.
- **When it flips:** Hover and colour changes may use the gentle `ease` (Emil).
- **Values:** none beyond the system curves in MOT-014 to MOT-016.
- **Support/status:** n/a
- **Evidence:** S-11, S-12 (T3); single-source for the claim, consistent with all system curves differing from keywords [inference].
- **Confidence:** medium.
- **Reuse:** adopt.

#### MOT-019 M3 easing is now legacy

- **Rule:** When citing M3, use its spring system for new motion and its legacy easing values only as cubic-bezier fallbacks.
- **Why:** M3 states that its physics system replaces easing and duration; transitions still use the legacy system for now.
- **When it flips:** Plain CSS transitions cannot run springs; the legacy curves or the published spring-to-curve conversions apply.
- **Values:** M3 publishes curve equivalents, for example expressive fast spatial `cubic-bezier(0.42, 1.67, 0.21, 0.90)` over 350 ms, standard fast spatial `cubic-bezier(0.27, 1.06, 0.18, 1.00)` over 350 ms, expressive default effects `cubic-bezier(0.34, 0.80, 0.34, 1.00)` over 200 ms.
- **Support/status:** n/a
- **Evidence:** S-02, S-03 (T1, read as search-index extracts because the pages render only with JavaScript); single-source.
- **Confidence:** medium; values need a check against the rendered page.
- **Reuse:** link.

### Springs

#### MOT-020 When a spring beats a duration curve

- **Rule:** Use a spring when motion is driven by a gesture, can be interrupted mid-flight, or tracks a moving target; use duration curves for fire-and-forget state changes.
- **Why:** Springs carry velocity across interruptions and settle from physical parameters instead of a fixed clock.
- **When it flips:** Simple, non-interruptible entrances in plain CSS are cheaper and predictable with a curve.
- **Values:** none
- **Support/status:** n/a
- **Evidence:** S-11 (T3), S-15 (T1), S-05 (T1); verified.
- **Confidence:** high.
- **Reuse:** summarise-only.

#### MOT-021 Parameterise springs by duration and bounce

- **Rule:** Define springs by perceptual duration and bounce, converting to mass, stiffness and damping only when a library needs them.
- **Why:** Duration and bounce are easier to reason about and align with other durations.
- **When it flips:** Fine-tuning drag physics may need direct stiffness and damping.
- **Values:** SwiftUI defaults duration 0.5 s and bounce 0; bounce ranges −1 to 1 (0 is critically damped). `Spring(duration: 0.5, bounce: 0.3)` equals mass 1, stiffness 157.9, damping 17.6. SwiftUI `snappy` base bounce 0.15, `bouncy` base bounce 0.3. Motion default bounce 0.25; physics defaults damping 10, mass 1.
- **Support/status:** n/a
- **Evidence:** S-05, S-06 (T1), S-15 (T1); verified (S-06 as search-index extract).
- **Confidence:** high.
- **Reuse:** adopt values.

#### MOT-022 Keep bounce low and never on opacity or colour

- **Rule:** Default to bounce 0; when overshoot fits the product, keep it at 0.1–0.3 and apply it only to spatial properties.
- **Why:** Overshoot on opacity or colour produces flicker; M3 splits spring tokens into spatial and effects for this reason [inference from the split].
- **When it flips:** Playful, rarely seen moments; drag-to-dismiss releases.
- **Values:** Emil 0.1–0.3; M3 effects curves stay at or below y = 1.00 while spatial curves exceed it.
- **Support/status:** n/a
- **Evidence:** S-11 (T3), S-02 (T1, search-index extract); single-source for the range.
- **Confidence:** medium.
- **Reuse:** adopt.

#### MOT-023 Hand gesture velocity to the spring

- **Rule:** When a gesture ends, start the spring with the gesture's release velocity, using physics parameters or a velocity-aware duration spring.
- **Why:** Discarding velocity makes the element jerk at release.
- **When it flips:** none for gesture-driven motion.
- **Values:** Motion: physics springs and `visualDuration` springs incorporate the velocity of the interrupted animation or gesture; a spring set with plain `duration` starts from rest and ignores velocity. SwiftUI `spring()` preserves velocity when one animation replaces another; `interpolatingSpring` accepts `initialVelocity`.
- **Support/status:** n/a
- **Evidence:** S-15 (T1), S-05, S-06 (T1); verified.
- **Confidence:** high.
- **Reuse:** adopt.

#### MOT-024 Ship springs to CSS with linear()

- **Rule:** For CSS-only springs, sample a duration-based spring into a `linear()` easing; accept that it cannot take velocity.
- **Why:** Avoids shipping a JS library for simple entrances.
- **When it flips:** Gesture-driven or interruptible motion needs a JS spring (MOT-023).
- **Values:** Motion can generate duration-based springs as CSS. `linear()` Baseline widely available since 2026-06-11.
- **Support/status:** Baseline widely available (2026-06-11).
- **Evidence:** S-15 (T1), S-16 (T1); verified.
- **Confidence:** high.
- **Reuse:** adopt.

#### MOT-025 Rubber-band at edges instead of hard stops

- **Rule:** Let content move past a scroll or carousel boundary with rising resistance, then spring back.
- **Why:** A hard stop feels like a broken control; resistance communicates the edge.
- **When it flips:** Native scrolling already provides overscroll on most touch platforms; do not add a second layer [inference].
- **Values:** Motion drag/inertia boundary spring defaults `bounceStiffness` 500 and `bounceDamping` 10; Emil: dragging past a natural edge moves less the further you go.
- **Support/status:** n/a
- **Evidence:** S-15 (T1), S-11, S-14 (T3); verified.
- **Confidence:** medium.
- **Reuse:** adopt.

#### MOT-026 Dismiss on velocity, not only distance

- **Rule:** Accept a quick flick as dismissal even if the distance threshold is not met.
- **Why:** Users expect flicks to work; distance-only thresholds force long drags.
- **When it flips:** Destructive dismissal may require distance plus confirmation.
- **Values:** Sonner dismisses when velocity exceeds 0.11, computed as absolute drag distance divided by elapsed milliseconds (so px per ms), chosen by trial and error.
- **Support/status:** n/a
- **Evidence:** S-14, S-11 (T3); single-source.
- **Confidence:** low; empirically tuned for one component.
- **Reuse:** adopt with attribution.

### Reserved token mapping

| Token | Recommended range | Default to start from | Touch versus pointer | Sources |
|---|---|---|---|---|
| --duration-feedback | 70–160 ms | 100 ms | Same value; trigger on pointer-down for both; hover feedback only for fine pointers | S-09, S-10, S-11, S-01 |
| --duration-small | 100–200 ms | 150 ms | Same value | S-09, S-08, S-11, S-01 |
| --duration-overlay | 150–300 ms (menus 150–250, modals 200–300) | 200 ms | Same value | S-11, S-10, S-09 |
| --duration-sheet | 250–500 ms, scaled by travel | 350 ms | Drag-driven sheets use a spring instead | S-11, S-09, S-10, S-01 |
| --ease-enter | Decelerate | `cubic-bezier(0, 0, 0, 1)` or emphasised `cubic-bezier(0.05, 0.7, 0.1, 1)` | Same | S-01, S-08, S-09, S-11 |
| --ease-exit | Accelerate for permanent removal; ease-out or standard otherwise | permanent: `cubic-bezier(0.3, 0, 1, 1)`; recallable: same as --ease-move | Same | S-01, S-09, S-10, S-11 |
| --ease-move | Standard, eased both ends | `cubic-bezier(0.2, 0, 0, 1)` | Same | S-01, S-09, S-11 |

The defaults in the third column are [inference]: midpoints chosen from the ranges, not values any source prescribes as a single answer.

## Conflicts

| Claim | Position A and sources | Position B and sources | Better supported and why |
|---|---|---|---|
| Easing for exits | Never ease-in on UI, ease-out for enter and exit (S-11, S-12) | Accelerate on exit (S-01, S-08, S-09); NN/g accepts ease-in for exits (S-10) | Carbon's split is best supported: accelerate for permanent removal, standard easing for elements that remain nearby. Both camps agree exits must be short. No empirical study found. |
| Duration ceiling | UI animation under 300 ms (S-11, S-13) | Tokens up to 1000 ms (S-01), 700 ms background dimming (S-09), 400 ms large movements (S-10) | Not a true contradiction; S-11 itself excepts modals and drawers up to 500 ms. Long tokens are for large-surface or ambient changes. |
| Toast entrance duration | 240 ms (S-09) | 400 ms with `ease` (S-14) | Unresolved; both are published defaults. Choose within 240–400 ms according to how often toasts appear. |
| Spring parameters as truth | M3 springs replace easing (S-02) | Most web components and transitions still use curves (S-02 itself, S-09) | Use springs for interruptible and gesture motion; curves for CSS transitions. |

## Popular but unsupported

- "All animations should be 300 ms." No system uses a single value; every system scales by class and distance (S-01, S-09, S-10).
- "Ease-in is always wrong." Three systems publish accelerate curves specifically for exits (S-01, S-08, S-09).
- "Optimal UI animation is 200–500 ms per NN/g research." NN/g's article gives 100–500 ms with most in 100–400 ms and calls 500 ms a drag (S-10); the 200–500 ms figure circulates in social posts without a primary study.
- "Touch needs longer animations than mouse." No primary source found that publishes this.

## Open questions

- Fluent 2 web duration and curve token values (reported elsewhere as 50/100/150/200/250/300/400/500 ms) were not found in a primary source. Settle by opening the `@fluentui/tokens` package source for `durations` and `curves`.
- M3 spring token values and spring-to-curve conversions were read from a search index, not the rendered page. Settle by reading the rendered m3.material.io motion specs page.
- Is there controlled research comparing accelerate versus decelerate exits for perceived responsiveness? Search ACM Digital Library (CHI, UIST) for exit easing studies.
- Is there a published formula for duration as a function of distance? Settle by inspecting IBM's Motion Generator source.

## Sources

| S-ID | Title | Publisher or author | Published | Updated | Accessed | Tier | Licence | URL |
|---|---|---|---|---|---|---|---|---|
| S-01 | motion.dart (generated M3 duration and easing tokens) | Flutter / Google | not stated | not stated | 2026-12-01 | T1 | BSD-3-Clause | https://github.com/flutter/flutter/blob/main/packages/flutter/lib/src/material/motion.dart |
| S-02 | Motion, specs (physics system and spring-to-curve table) | Material Design 3 / Google | not stated | not stated | 2026-12-01 | T1 | not stated | https://m3.material.io/styles/motion/overview/specs |
| S-03 | Transitions, applying transitions | Material Design 3 / Google | not stated | not stated | 2026-12-01 | T1 | not stated | https://m3.material.io/styles/motion/transitions/applying-transitions |
| S-04 | Motion | Apple Human Interface Guidelines | 2023-06-21 (first visionOS entry) | 2025-09-09 | 2026-12-01 | T1 | all rights reserved | https://developer.apple.com/design/human-interface-guidelines/motion.md |
| S-05 | Spring | Apple SwiftUI documentation | not stated | not stated | 2026-12-01 | T1 | all rights reserved | https://developer.apple.com/documentation/swiftui/spring.md |
| S-06 | spring(duration:bounce:blendDuration:), snappy, bouncy | Apple SwiftUI documentation | not stated | not stated | 2026-12-01 | T1 | all rights reserved | https://developer.apple.com/documentation/swiftui/animation/spring(duration:bounce:blendduration:).md |
| S-07 | Motion | Fluent 2 Design System / Microsoft | not stated | not stated | 2026-12-01 | T3 | all rights reserved | https://fluent2.microsoft.design/motion |
| S-08 | Timing and easing | Microsoft Learn (Windows apps) | 2024-09-18 | 2026-02-28 | 2026-12-01 | T1 | not stated on page | https://learn.microsoft.com/en-us/windows/apps/design/motion/timing-and-easing |
| S-09 | Motion overview | IBM Carbon Design System | not stated | 2026-08-12 | 2026-12-01 | T3 | not stated | https://carbondesignsystem.com/elements/motion/overview |
| S-10 | Executing UX Animations: Duration and Motion Characteristics (pre-window foundational: still the current NN/g guidance) | Page Laubheimer, NN/g | 2020-02-09 | not stated | 2026-12-01 | T2 | all rights reserved | https://www.nngroup.com/articles/animation-duration/ |
| S-11 | Animation Standards Reference (review-animations skill) | Emil Kowalski | not stated | not stated | 2026-12-01 | T3 | MIT | https://raw.githubusercontent.com/emilkowalski/skills/main/skills/review-animations/STANDARDS.md |
| S-12 | 7 Practical Animation Tips | Emil Kowalski | not stated | not stated | 2026-12-01 | T3 | not stated | https://emilkowal.ski/ui/7-practical-animation-tips |
| S-13 | You Don't Need Animations | Emil Kowalski | not stated | not stated | 2026-12-01 | T3 | not stated | https://emilkowal.ski/ui/you-dont-need-animations |
| S-14 | Building a toast component | Emil Kowalski | not stated | not stated | 2026-12-01 | T3 | not stated | https://emilkowal.ski/ui/building-a-toast-component |
| S-15 | Transitions (React) | Motion (motion.dev) | not stated | not stated | 2026-12-01 | T1 | not stated | https://motion.dev/docs/react-transitions |
| S-16 | linear() easing | web-features explorer (W3C WebDX Community Group) | not stated | 2026-11 release | 2026-12-01 | T1 | not stated on page | https://web-platform-dx.github.io/web-features-explorer/features/linear-easing |
| S-29 | Tooltip.tsx source and Tooltip docs (defaults) | Radix UI | not stated | not stated | 2026-12-01 | T1 | MIT (library) | https://github.com/radix-ui/primitives/blob/main/packages/react/tooltip/src/Tooltip.tsx |
