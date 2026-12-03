---
title: Motion platform mechanics, performance and accessibility
topic: motion
file: motion-03-platform-a11y-perf.md
covers: Baseline status and usage rules for view transitions, @starting-style, transition-behavior, interpolate-size, calc-size(), linear(), scroll-driven animations, individual transforms and will-change; compositor-friendly properties; effect of animation on INP and what to measure; WCAG 2.3.3, 2.2.2 and 2.3.1, vestibular disorders, reduced-motion strategies and autoplay.
not_here: Duration, easing and spring values live in motion-01-timing-easing.md. Patterns such as toasts, tooltips, loading and accordions live in motion-02-patterns.md.
window: 2023-12-01..2026-12-01
generated: 2026-12-01
source_count: 18
---

# Motion platform mechanics, performance and accessibility

Abbreviations used once and then short: Cascading Style Sheets (CSS), JavaScript (JS), Web Animations API (WAAPI), Interaction to Next Paint (INP), real-user monitoring (RUM), Web Content Accessibility Guidelines (WCAG), user interface (UI), milliseconds (ms).

Baseline statuses are from the web-features explorer data as published in its November 2026 release and read on 2026-12-01.

## Summary

- Safe to rely on: `linear()`, individual `translate`/`scale`/`rotate`, `will-change` (widely available); same-document view transitions, `@starting-style`, `transition-behavior` and scroll-driven animations (newly available).
- Progressive enhancement only: cross-document view transitions, animating `display`, `interpolate-size`, `calc-size()` (limited availability). Designs must work with an instant change where these are missing.
- `transition-behavior` being Baseline does not make `display` animation Baseline; Firefox still lacks the latter, so exit animations of overlays may be instant there.
- Animate `transform` and `opacity`; anything that triggers layout or paint needs a reason and a measurement. `will-change` is a last resort.
- Animation affects INP when work before the next frame grows (JS that starts animations, layout-triggering properties). Measure INP in the field and frames in DevTools.
- WCAG 2.2.2 (Level A) and 2.3.1 (Level A) are hard requirements; 2.3.3 (Level AAA) is the reduced-motion target the plugin already implements.
- Reduce, do not remove: keep opacity and colour changes under reduced motion, drop movement, scaling, parallax and blur.

## Findings

### CSS and browser mechanics

#### MOT-201 Same-document view transitions

- **Rule:** Use same-document view transitions for in-page state changes and single-page navigation, with the plain state change as the fallback.
- **Why:** The browser snapshots old and new states and animates between them, giving continuity without manual layout animation.
- **When it flips:** High-frequency or keyboard-driven view changes should switch instantly (motion-02 MOT-106).
- **Values:** none
- **Support/status:** Baseline newly available since 2025-10-14 (Chrome 111, Firefox 144, Safari 18). `view-transition-class` newly available 2025-10-14; `:active-view-transition` newly available 2026-01-13.
- **Evidence:** S-17 (T1); verified.
- **Confidence:** high.
- **Reuse:** adopt (facts).

#### MOT-202 Cross-document view transitions

- **Rule:** Treat cross-document view transitions as an optional enhancement; both pages must opt in, and navigation must work without them.
- **Why:** Not supported in Firefox.
- **When it flips:** Re-check when the status changes; it is blocked only by Firefox.
- **Values:** none
- **Support/status:** Limited availability: Chrome 126, Safari 18.2; Firefox not supported.
- **Evidence:** S-18 (T1); verified.
- **Confidence:** high.
- **Reuse:** adopt.

#### MOT-203 @starting-style for entry transitions

- **Rule:** Use `@starting-style` to give newly inserted or newly displayed elements a starting value, so entrances run as interruptible transitions instead of keyframes.
- **Why:** Transitions need a before-change style; `@starting-style` supplies one for elements that were not rendered.
- **When it flips:** Rules inside `@starting-style` do not automatically win the cascade; check specificity.
- **Values:** none
- **Support/status:** Baseline newly available since 2024-08-06 (Chrome 117, Firefox 129, Safari 17.5).
- **Evidence:** S-17, S-34 (T1); verified.
- **Confidence:** high.
- **Reuse:** adopt.

#### MOT-204 transition-behavior and display animation

- **Rule:** Use `transition-behavior: allow-discrete` to keep an element visible while it fades out to `display: none`, but design the exit so an instant hide is acceptable.
- **Why:** The property is Baseline, yet animating `display` itself is not supported in Firefox, so exits may be instant there.
- **When it flips:** Elements in the top layer (popover, dialog) follow the same rule [inference].
- **Values:** Discrete properties flip at 50 % progress when transitioned.
- **Support/status:** `transition-behavior` Baseline newly available since 2024-08-06. Display animation limited availability (Chrome 117, Safari 18; Firefox not supported).
- **Evidence:** S-17, S-18, S-34 (T1); verified.
- **Confidence:** high.
- **Reuse:** adopt.

#### MOT-205 interpolate-size and calc-size()

- **Rule:** Use `interpolate-size: allow-keywords` (scoped to a container) to animate to `auto` only as enhancement; prefer it over `calc-size()` unless a calculation is needed.
- **Why:** Both are Chromium-only; `interpolate-size` is inherited and simpler.
- **When it flips:** If the animation is essential to understanding, use a JS measured-height animation instead and accept its layout cost.
- **Values:** none
- **Support/status:** `interpolate-size` limited (Chrome and Edge 129; Firefox position positive; Safari position support). `calc-size()` limited (same engines).
- **Evidence:** S-19, S-20 (T1); verified.
- **Confidence:** high.
- **Reuse:** adopt.

#### MOT-206 linear() easing

- **Rule:** Use `linear()` to express spring-like or multi-stop easing in CSS.
- **Why:** It approximates any curve with linear segments.
- **When it flips:** Very long point lists bloat CSS; sample sparsely [inference].
- **Values:** none
- **Support/status:** Baseline widely available since 2026-06-11 (newly available 2023-12-11).
- **Evidence:** S-16 (T1); verified.
- **Confidence:** high.
- **Reuse:** adopt.

#### MOT-207 Scroll-driven animations

- **Rule:** Use scroll-driven animations for scroll-linked indicators (reading progress, sticky header state), not for decorative parallax or reveals.
- **Why:** They run off the user's scroll, but parallax and non-essential movement on scroll are named vestibular triggers in WCAG 2.3.3.
- **When it flips:** Under reduced motion, keep only non-moving changes (opacity, colour).
- **Values:** none
- **Support/status:** Baseline newly available since 2026-10-27 (Chrome 115, Safari 26, Firefox 159).
- **Evidence:** S-17, S-25 (T1); verified.
- **Confidence:** high.
- **Reuse:** adopt.

#### MOT-208 Individual transform properties

- **Rule:** Use `translate`, `scale` and `rotate` as separate properties so press scale, hover lift and entrance offsets compose without overwriting each other.
- **Why:** Each property can transition independently; they are applied in a fixed order (translate, rotate, scale, then `transform`).
- **When it flips:** none.
- **Values:** none
- **Support/status:** Baseline widely available since 2025-02-05.
- **Evidence:** S-21 (T1); verified (order and compositor note from web.dev search extract).
- **Confidence:** high.
- **Reuse:** adopt.

#### MOT-209 will-change as last resort

- **Rule:** Add `will-change` only to fix a measured problem, set it shortly before the change and remove it afterwards, on the smallest element possible.
- **Why:** Overuse costs memory and can slow rendering; values such as `opacity` create a stacking context up front.
- **When it flips:** Elements that change constantly on input (a slide deck flipping on key presses) may keep it in the stylesheet.
- **Values:** none
- **Support/status:** Baseline widely available (MDN: available across browsers since January 2020).
- **Evidence:** S-22, S-23 (T1); verified.
- **Confidence:** high.
- **Reuse:** adapt (MDN is CC BY-SA 2.5).

### Performance

#### MOT-210 Animate transform and opacity

- **Rule:** Restrict animated properties to `transform` (and the individual transform properties) and `opacity`; justify and measure anything that triggers layout or paint.
- **Why:** These can stay on the compositing stage; `top`/`left` animation in the web.dev example dropped about 50 % of frames against about 1 % with `transform`.
- **When it flips:** `clip-path` and measured height are accepted exceptions when they communicate better (Emil), but they cost paint or layout.
- **Values:** web.dev demo: 50 % versus 1 % dropped frames.
- **Support/status:** n/a
- **Evidence:** S-23 (T1, pre-window foundational: still the current guidance), S-11 (T3); verified.
- **Confidence:** high.
- **Reuse:** adopt.

#### MOT-211 "transition: all" is a defect

- **Rule:** List transitioned properties explicitly.
- **Why:** `all` generates a separate transition for every transitionable longhand that changes, including layout properties the author never meant to animate.
- **When it flips:** none.
- **Values:** none
- **Support/status:** n/a
- **Evidence:** S-34 (T1) for the per-longhand behaviour; S-11 (T3); verified; the cost consequence is [inference].
- **Confidence:** high.
- **Reuse:** adopt.

#### MOT-212 Keep animation out of the critical path to the next paint

- **Rule:** Render the first frame of feedback before starting heavy JS animation setup; never let animation code run long tasks inside the input handler.
- **Why:** INP measures from input to the next painted frame, including input delay, processing and presentation delay.
- **When it flips:** Hover and scroll are not counted by INP, but they still affect smoothness.
- **Values:** INP good at 200 ms or less, needs improvement up to 500 ms, poor above 500 ms, at the 75th percentile.
- **Support/status:** Event Timing (the API behind INP) Baseline newly available since 2025-12-12 (Safari 26.2).
- **Evidence:** S-24, S-17 (T1); verified; the rule is [inference] from the metric definition.
- **Confidence:** medium.
- **Reuse:** adopt.

#### MOT-213 What to measure

- **Rule:** Measure INP from real users (web-vitals `onINP`) and check animations in DevTools: Performance panel for layout and paint, the frames-per-second meter for dropped frames, paint flashing for repaint areas.
- **Why:** Lab tools may not reproduce interactions; dropped frames are invisible in code review.
- **When it flips:** Without field data, use Total Blocking Time only as a proxy.
- **Values:** Target close to 99 % frames delivered in the web.dev example.
- **Support/status:** n/a
- **Evidence:** S-24, S-23 (T1); verified.
- **Confidence:** high.
- **Reuse:** adopt.

#### MOT-214 JS animation libraries and the main thread

- **Rule:** Prefer CSS or WAAPI for predetermined motion; for Motion, use version 14.2 or later or full transform strings, and remember layout animations run on the main thread.
- **Why:** Main-thread animations stutter while the page loads or runs scripts.
- **When it flips:** Gesture-driven and interruptible motion needs JS springs; keep their work small.
- **Values:** Motion shorthands hardware-accelerated from 14.2.
- **Support/status:** n/a
- **Evidence:** S-11 (T3); single-source.
- **Confidence:** low; not confirmed in Motion's changelog.
- **Reuse:** adopt with attribution.

### Accessibility

#### MOT-215 WCAG 2.3.3 Animation from Interactions (AAA)

- **Rule:** Let users disable motion triggered by their interactions unless the motion is essential; honouring `prefers-reduced-motion` is a sufficient technique.
- **Why:** Non-essential motion triggers vestibular reactions: dizziness, nausea, migraine, sometimes bed rest.
- **When it flips:** Essential motion (previewing an animation you are authoring) is allowed.
- **Values:** Motion animation means steps creating an illusion of movement or a smooth transition; colour and opacity changes that do not change perceived size, shape or position are excluded; an erratum removed the exclusion for blurring.
- **Support/status:** WCAG 2.3.3, Level AAA; sufficient techniques C39 (CSS media query) and SCR40 (JS media query).
- **Evidence:** S-25 (T1); verified.
- **Confidence:** high.
- **Reuse:** link (W3C Document License).

#### MOT-216 WCAG 2.2.2 Pause, Stop, Hide (A)

- **Rule:** Give a pause, stop or hide control for any moving, blinking or scrolling content that starts automatically, lasts more than 5 s and runs alongside other content; for auto-updating content there is no 5 s exception.
- **Why:** Continuous movement blocks reading and attention, especially for people with attention or cognitive disabilities.
- **When it flips:** Loading animations that are the only content on screen during a mandatory wait.
- **Values:** 5 s. Starting on hover, focus or scroll-into-view counts as starting automatically. Stopping only while focused is not a valid pause mechanism. A single page-wide control is recommended.
- **Support/status:** WCAG 2.2.2, Level A (MUST for conformance).
- **Evidence:** S-26 (T1); verified.
- **Confidence:** high.
- **Reuse:** link.

#### MOT-217 WCAG 2.3.1 Three Flashes or Below Threshold (A)

- **Rule:** Never flash more than three times in any one second unless the flashing area is below the threshold.
- **Why:** Flashing can trigger seizures before a user can stop it.
- **When it flips:** none.
- **Values:** At most three general or red flashes per second, or combined flashing area at most 0.006 steradians (25 % of any 10-degree field); a 341 × 256 px rectangle at 1024 × 768 approximates the 10-degree field. General flash: opposing relative-luminance changes of 10 % or more where the darker state is below 0.80.
- **Support/status:** WCAG 2.3.1, Level A.
- **Evidence:** S-26 (T1, definitions shared across WCAG 2.2 Understanding pages); verified. The 2.3.1 Understanding page itself was not opened.
- **Confidence:** high.
- **Reuse:** link.

#### MOT-218 Reduce, do not remove

- **Rule:** Under reduced motion, keep opacity and colour transitions that aid comprehension and remove movement, scaling, parallax, blur and autoplaying motion.
- **Why:** WCAG's definition excludes opacity and colour; abrupt changes without any transition can themselves be harder to follow.
- **When it flips:** If a fade still communicates movement (a large surface crossfade with blur), drop the blur and shorten it.
- **Values:** Emil: reduced motion means fewer and gentler animations, not zero. web.dev: the preference asks to minimise motion, preferably removing all non-essential movement.
- **Support/status:** `prefers-reduced-motion` media feature, supported since Chrome 74, Firefox 63, Safari 10.1 (per web.dev compatibility widget).
- **Evidence:** S-25, S-27 (T1), S-11 (T3); conflicting in emphasis, consistent in substance.
- **Confidence:** high.
- **Reuse:** adopt.

#### MOT-219 Reduced motion in JS and media

- **Rule:** Listen for changes to the reduced-motion preference in JS and stop running animations; serve static versions of animated images through `<picture>` with `media="(prefers-reduced-motion: no-preference)"`.
- **Why:** CSS reacts automatically, JS and WAAPI animations do not.
- **When it flips:** none.
- **Values:** `window.matchMedia('(prefers-reduced-motion: reduce)')` requires the parentheses. `Sec-CH-Prefers-Reduced-Motion` client hint lets the server choose CSS.
- **Support/status:** n/a
- **Evidence:** S-27 (T1); verified.
- **Confidence:** high.
- **Reuse:** adopt (CC BY 4.0; code Apache 2.0).

#### MOT-220 Autoplay

- **Rule:** Do not autoplay decorative motion; if anything autoplays for more than 5 s alongside content, provide a pause control, and default it to paused under reduced motion.
- **Why:** WCAG 2.2.2 and vestibular safety.
- **When it flips:** Essential, user-started media.
- **Values:** 5 s.
- **Support/status:** WCAG 2.2.2 Level A.
- **Evidence:** S-26, S-27 (T1); verified.
- **Confidence:** high.
- **Reuse:** link.

#### MOT-221 Never rely on motion alone

- **Rule:** Convey any state that motion shows through a static change as well, and announce dynamic content to assistive technology.
- **Why:** Motion may be disabled or unperceivable.
- **When it flips:** none.
- **Values:** Apple suggests haptics and audio; Fluent suggests ARIA live regions; Carbon asks for a static way to communicate the same message.
- **Support/status:** `ariaNotify()` Baseline newly available since 2026-09-14.
- **Evidence:** S-04 (T1), S-07, S-09 (T3), S-17 (T1); verified.
- **Confidence:** high.
- **Reuse:** summarise-only.

#### MOT-222 Large-area and oscillating motion

- **Rule:** Avoid motion over large areas of the screen, at the edges of the field of view, and sustained oscillation.
- **Why:** Peripheral and large-field motion makes people feel that they are moving.
- **When it flips:** none.
- **Values:** Apple (visionOS) names oscillation near 0.2 Hz as especially sensitive; applicability to flat screens is [inference].
- **Support/status:** n/a
- **Evidence:** S-04 (T1), S-25 (T1); single-source for the frequency.
- **Confidence:** medium.
- **Reuse:** summarise-only.

## Conflicts

| Claim | Position A and sources | Position B and sources | Better supported and why |
|---|---|---|---|
| Scope of reduced motion | Minimise, preferably remove all non-essential movement (S-27) | Fewer and gentler, not zero (S-11) | Both: WCAG excludes opacity and colour (S-25), so keeping fades while removing movement satisfies A and B. |
| Blur under reduced motion | Blur is a cheap way to mask crossfades (S-11, S-12) | WCAG erratum counts blur as motion animation (S-25) | WCAG; drop blur when reduced motion is requested. |
| will-change in stylesheets | Acceptable for elements always about to change, e.g. a sliding sidebar (S-23) | Last resort, prefer toggling from script (S-22) | Both agree on sparing use; MDN is newer (2026) and stricter. |

## Popular but unsupported

- "`prefers-reduced-motion` means set every duration to zero." web.dev's forced-override snippet is for users' own style sheets, not a site pattern; WCAG allows opacity and colour changes (S-27, S-25).
- "`translateZ(0)` makes any animation fast." web.dev documents it only as a layer-forcing fallback and warns layer creation can cause other performance problems (S-23).
- "CSS animations always run off the main thread." Only compositor-friendly properties can; layout and paint properties still need the main thread (S-23).

## Open questions

- View transitions and reduced motion: confirm the recommended pattern for disabling or shortening view-transition animations in the MDN or Chrome for Developers view-transition guides (not opened).
- WCAG 2.2.1 Timing Adjustable and auto-dismissing toasts: open the Understanding 2.2.1 page to settle whether a 4 s toast needs an adjustable timer.
- Motion 14.2 hardware acceleration: confirm in Motion's changelog.
- Does INP attribute presentation delay caused by large view-transition snapshots? Search web.dev or Chrome for Developers for view transitions and INP.

## Sources

| S-ID | Title | Publisher or author | Published | Updated | Accessed | Tier | Licence | URL |
|---|---|---|---|---|---|---|---|---|
| S-04 | Motion | Apple Human Interface Guidelines | 2023-06-21 | 2025-09-09 | 2026-12-01 | T1 | all rights reserved | https://developer.apple.com/design/human-interface-guidelines/motion.md |
| S-07 | Motion | Fluent 2 Design System / Microsoft | not stated | not stated | 2026-12-01 | T3 | all rights reserved | https://fluent2.microsoft.design/motion |
| S-09 | Motion overview | IBM Carbon Design System | not stated | 2026-08-12 | 2026-12-01 | T3 | not stated | https://carbondesignsystem.com/elements/motion/overview |
| S-11 | Animation Standards Reference | Emil Kowalski | not stated | not stated | 2026-12-01 | T3 | MIT | https://raw.githubusercontent.com/emilkowalski/skills/main/skills/review-animations/STANDARDS.md |
| S-12 | 7 Practical Animation Tips | Emil Kowalski | not stated | not stated | 2026-12-01 | T3 | not stated | https://emilkowal.ski/ui/7-practical-animation-tips |
| S-16 | linear() easing | web-features explorer | not stated | 2026-11 release | 2026-12-01 | T1 | not stated on page | https://web-platform-dx.github.io/web-features-explorer/features/linear-easing |
| S-17 | Newly available features | web-features explorer | not stated | 2026-11 release | 2026-12-01 | T1 | not stated on page | https://web-platform-dx.github.io/web-features-explorer/newly-available |
| S-18 | Features missing only in Firefox | web-features explorer | not stated | 2026-11 release | 2026-12-01 | T1 | not stated on page | https://web-platform-dx.github.io/web-features-explorer/missing-only-in/firefox/ |
| S-19 | interpolate-size | web-features explorer | not stated | 2026-11 release | 2026-12-01 | T1 | not stated on page | https://web-platform-dx.github.io/web-features-explorer/features/interpolate-size |
| S-20 | calc-size() | web-features explorer | not stated | 2026-11 release | 2026-12-01 | T1 | not stated on page | https://web-platform-dx.github.io/web-features-explorer/features/calc-size |
| S-21 | Individual transform properties | web-features explorer | not stated | 2026-11 release | 2026-12-01 | T1 | not stated on page | https://web-platform-dx.github.io/web-features-explorer/features/individual-transforms |
| S-22 | will-change | MDN Web Docs | not stated | 2026-10-07 | 2026-12-01 | T1 | CC BY-SA 2.5 | https://developer.mozilla.org/docs/Web/CSS/will-change |
| S-23 | How to create high-performance CSS animations (pre-window foundational: still current web.dev guidance) | Kayce Basques, Rachel Andrew, web.dev | not stated | 2020-10-06 | 2026-12-01 | T1 | CC BY 4.0 (text), Apache 2.0 (code) | https://web.dev/articles/animations-guide |
| S-24 | Interaction to Next Paint (INP) | Jeremy Wagner, Barry Pollard, web.dev | 2022-05-06 | 2025-09-02 | 2026-12-01 | T1 | CC BY 4.0 | https://web.dev/articles/inp |
| S-25 | Understanding SC 2.3.3 Animation from Interactions | W3C WAI | not stated | 2025-09-16 | 2026-12-01 | T1 | W3C Document License | https://www.w3.org/WAI/WCAG21/Understanding/animation-from-interactions |
| S-26 | Understanding SC 2.2.2 Pause, Stop, Hide | W3C WAI | not stated | 2026-10-04 | 2026-12-01 | T1 | W3C Document License | https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide |
| S-27 | prefers-reduced-motion: Sometimes less movement is more | Thomas Steiner, web.dev | not stated | not stated | 2026-12-01 | T1 | CC BY 4.0 (text), Apache 2.0 (code) | https://web.dev/articles/prefers-reduced-motion |
| S-34 | CSS Transitions Module Level 2 (Editor's Draft) | W3C CSS Working Group | 2023-09-05 (FPWD) | 2026-04-22 | 2026-12-01 | T1 | W3C Software and Document License | https://drafts.csswg.org/css-transitions-2/ |
