# Motion: source decisions (phase A)

Working document for the `motion-md` branch (phase A). It proposes the values of the seven motion tokens reserved in `tokens.md` §3, lists the conflicts left for the user to decide, separates the accessibility rules by level, and outlines `skills/modern-design/references/ui/motion.md` for phase B. Nothing here is skill content: rows are rewritten before they reach `skills/`.

Prepared on 2026-12-04 from `motion-01-timing-easing.md`, `motion-02-patterns.md`, `motion-03-platform-a11y-perf.md` (MOT-0xx, MOT-1xx and MOT-2xx IDs), `tokens.md` §3 and §5, `implementation.md` §7, decision D9 in `docs/research/README.md`, rows T26-T29 of `tokens-sources.md`, and the motion, toast, loader and spinner rules of `social/social-intake-02-verification.md` and `-03-`.

**Rules applied:**

- No rule is proposed as MUST unless its source was opened on 2026-12-04 (decision 39). Table 2 lists what was opened. A rule whose source did not open stays SHOULD, marked "pending source".
- Figures come from the T1 and T2 sources the motion files cite. T3 figures (Carbon, Emil Kowalski, Sonner) appear only in the "range" column, labelled T3, as corroboration. Social-media figures are not used.
- Baseline statuses come from the `web-features` package, version 3.49.0 (`data.json`, downloaded from the npm registry on 2026-12-04). The motion files used the explorer's November 2026 release; no status changed between the two.
- Examples are abstract UI (a menu, a sheet, a list row), never a business.

**Licences that shape the decisions** (same scheme as `tokens-sources.md`: adopt keeps wording and is only for MIT and Apache-2.0 text; adapt rewrites in our form with credit; reject records why; link goes to `resources.md`):

- Emil Kowalski's skills repo (`emilkowalski/skills`, commit `f2a50de`, `STANDARDS.md` and `animate/SKILL.md`) is MIT ("Copyright (c) 2026 Emil Kowalski"). His blog articles (`emilkowal.ski/ui/...`) state no licence: summarise only.
- Material Design 3: summarise only. The curve values are facts read from Flutter's `motion.dart` (BSD-3-Clause, last changed 2024-12-19).
- Laws of UX: link only.
- MDN prose is CC BY-SA 2.5: summarise only (as in `geom-01`).
- web.dev text is CC BY 4.0: adapt with credit.
- W3C pages (WCAG, Understanding, Techniques): W3C Document License; cite and summarise.
- NN/g, Apple HIG, Fluent 2, IxDF text: all rights reserved: summarise only.
- Carbon's site states no licence: summarise only; values are facts.

## 1. The seven reserved tokens

Names as reserved in `tokens.md` §3; no new names in this table. Proposed values rest on T1/T2 sources; T3 figures are corroboration only.

| Token | Proposed value | Range in the sources | Finding | Source and tier | With reduced motion |
|---|---|---|---|---|---|
| `--duration-feedback` | 100ms | 50-100 ms (M3 short1-short2, T1); 83 ms (WinUI `ControlFasterAnimationDuration`, T1); about 100 ms (NN/g, T2); T3: 70-110 ms (Carbon), 100-160 ms (Emil) | MOT-001, MOT-002 | S-01 Flutter `motion.dart` (T1), S-08 Microsoft Learn (T1), S-10 NN/g (T2); all opened 2026-12-04 | 100ms, colour and opacity only; the press scale goes to 1 (see proposed `--scale-press`) |
| `--duration-small` | 150ms | 100-200 ms (M3 short2-short4, T1); 83-167 ms (WinUI faster and fast, T1); about 100 ms for a checkbox or toggle (NN/g, T2); T3: 70-150 ms (Carbon), 125-200 ms tooltips (Emil) | MOT-003, MOT-004 | S-01, S-08 (T1), S-10 (T2) | 150ms, opacity only: no scale, no offset |
| `--duration-overlay` | 200ms | 150-300 ms (M3 short3-medium2, T1); 250 ms (WinUI normal, T1); 200-300 ms for a modal (NN/g, T2); T3: 150-250 ms menus (Emil), 150-240 ms (Carbon) | MOT-005, MOT-006 | S-01, S-08 (T1), S-10 (T2) | 150ms crossfade in place: no scale, no travel |
| `--duration-sheet` | 350ms | 250-400 ms (M3 medium1-medium4, T1); 100-400 ms, with 400 ms "very slow" for big movements across large screens (NN/g, T2); T3: 400 ms (Carbon), 200-500 ms (Emil) | MOT-007, MOT-010 | S-01 (T1), S-10 (T2) | 200ms crossfade in place; the sheet appears at its final position |
| `--ease-enter` | `cubic-bezier(0, 0, 0, 1)` | Decelerate family. Same curve in M3 `standardDecelerate` and WinUI (two T1); M3 `emphasizedDecelerate` `cubic-bezier(0.05, 0.7, 0.1, 1)` for large surfaces (T1); T3: Carbon `(0, 0, 0.38, 0.9)`, Emil `(0.23, 1, 0.32, 1)` | MOT-014, MOT-018 | S-01, S-08 (T1) | Same curve; only opacity animates |
| `--ease-exit` | `cubic-bezier(0.3, 0, 1, 1)`, for elements that leave for good; elements that can come back use `--ease-move` (D9) | Accelerate family. M3 `standardAccelerate` `(0.3, 0, 1, 1)`, `emphasizedAccelerate` `(0.3, 0, 0.8, 0.15)` (T1); WinUI exit `(1, 0, 1, 1)` (T1); T3: Carbon `(0.2, 0, 1, 0.9)` | MOT-016, MOT-011 | S-01, S-08 (T1); Carbon rule (T3, opened 2026-12-04) | Same curve; only opacity animates |
| `--ease-move` | `cubic-bezier(0.2, 0, 0, 1)` | Standard, eased at both ends. M3 `standard` (T1); T3: Carbon `(0.2, 0, 0.38, 0.9)`, Emil `(0.77, 0, 0.175, 1)` | MOT-015 | S-01 (T1) | Not used: nothing moves; a moved element jumps or crossfades |

Notes on the table:

- **One value per token, chosen by us.** The proposed values are [inference]: points inside the T1/T2 ranges, not values any source prescribes as the single answer. `--duration-overlay` takes 200ms so that both menus (lower end) and dialogs (NN/g 200-300 ms) fit; `--duration-sheet` keeps the 350ms start point from `motion-01`.
- **Exits are shorter than entrances** (MOT-011, NN/g). Rather than a new token, an exit uses the next shorter duration token: an overlay closes in `--duration-small`, a sheet in `--duration-overlay`.
- **No overshoot in any curve.** Spatial overshoot (springs, bounce) is not a token; see conflict 3.
- **Reduced motion keeps short fades** (MOT-218): WCAG's definition of motion animation excludes colour and opacity changes. The reduced-motion values are shorter, as `tokens.md` §5 says, and remove distance and scale.

### Proposed additions (not reserved yet)

| Proposed name | Value | Why it is needed | Source |
|---|---|---|---|
| `--scale-press` | 0.97 (see conflict 1) | `tokens.md` §5 handles reduced motion in one place, by redefining tokens. A press scale written inside each component can't be turned off there; as a token, reduced motion sets it to 1. | MOT-120 (press scale 0.95-0.98, T3); Emil `STANDARDS.md` (MIT, opened 2026-12-04) |
| `--scale-enter` | 0.95 (see conflict 1) | Same reason for the starting scale of entering overlays. Reduced motion sets it to 1. | MOT-101 (0.9-0.97, T3); Emil `STANDARDS.md` and `animate/SKILL.md` (MIT) |

Both are optional for phase B. Without them, phase B has to tell components to read the reduced-motion query themselves, which `tokens.md` §5 advises against.

## 2. Conflicts (for the user to decide)

### Conflict 1. Starting scale: 0.97 or 0.95

- **Position A, 0.97:** Emil Kowalski's `STANDARDS.md` sets press feedback at `scale(0.97)` on `:active` ("subtle (0.95-0.98)") and gives tooltips 0.97 (S-11, T3, MIT; opened 2026-12-04).
- **Position B, 0.95:** the same author's `animate/SKILL.md` replaces a `scale(0)` entrance with `scale(0.95)` and `opacity: 0`; `STANDARDS.md` gives 0.9-0.97 for entrances (T3, MIT). IxDF accepts subtle press scale without a number (S-33, T3).
- **What the evidence supports:** no T1 or T2 source gives a number. Both values come from one practitioner, for two different moments (press and entrance). What every source agrees on is the principle: never start from scale 0, keep it subtle, and drop it under reduced motion.
- **Recommendation:** both, one per moment: 0.97 for press (`--scale-press`) and 0.95 for entrances (`--scale-enter`). Write them as starting values to tune, credited to Emil Kowalski (MIT), never as research figures. If you prefer no T3 numbers at all, phase B states only the principle.

### Conflict 2. "Never ease-in" or an accelerating exit (D9)

- **Position A, never ease-in:** "Never `ease-in` on UI": it starts slow and delays the moment the user is watching; use ease-out for entering and exiting (Emil `STANDARDS.md`, S-11, T3; opened 2026-12-04). Also `motion-02` MOT-016 "When it flips": an interruptible exit should not start slow.
- **Position B, accelerate when leaving for good:** Carbon: "Use exit-easing when removing elements from view, such as closing a modal or toaster … implying that its departure from the screen is permanent"; an element that stays nearby, like a side panel, uses standard easing (T3; opened 2026-12-04, page updated 2026-08-12). M3 publishes `standardAccelerate` and `emphasizedAccelerate` (T1, values from Flutter `motion.dart`). WinUI publishes an exit curve `(1, 0, 1, 1)` (T1, opened). NN/g accepts ease-in for exits (T2, as reported in `motion-01`; that sentence wasn't re-found on 2026-12-04).
- **The inherited Material pair:** M3's emphasized accelerate is `cubic-bezier(0.3, 0, 0.8, 0.15)` (Flutter, T1). Its pairing with a 200 ms duration couldn't be checked: the M3 pages render only with JavaScript, and Flutter publishes curves and durations without pairing them. Pending source.
- **What the evidence supports:** two T1 systems and one T3 system publish accelerating exit curves, so "never" isn't supported as an absolute. No empirical study compares the two. Both camps agree exits are short.
- **Recommendation:** keep D9 as decided on 2026-12-03. `--ease-exit` accelerates only for permanent removal (a dismissed toast, a closed dialog). A recallable element (a side panel, a popover the user may reopen) leaves with `--ease-move`. Exits always use the shorter duration. An exit the user can interrupt never uses `--ease-exit`. Take M3's standard accelerate `(0.3, 0, 1, 1)` as the value rather than the emphasized one: its pairing isn't verified.

### Conflict 3. Material 3 springs: spring-like curves, `linear()` or neither

- **Position A, M3 moved to springs:** `motion-01` MOT-019 reports that M3 calls its easing-and-duration tokens legacy and that a physics (spring) system replaces them, with published spring-to-curve conversions that overshoot (`cubic-bezier(0.42, 1.67, 0.21, 0.90)` over 350 ms, for example). Read as a search-index extract. On 2026-12-04 the M3 specs pages returned only their title (JavaScript-only), so the claim is **pending source**. Flutter's `motion.dart` still ships the easing and duration tokens with no deprecation note; its `legacy*` curves are the Material 2 ones, which is a different thing.
- **Position B1, spring-like cubic-beziers:** a `cubic-bezier()` with y above 1 overshoots once. It can't settle like a spring or carry velocity (MOT-024, MOT-023).
- **Position B2, `linear()`:** samples a duration-based spring into linear segments (MOT-024, MOT-206). Baseline widely available since 2026-06-11 (newly 2023-12-11; Chrome and Edge 113, Firefox 112, Safari 17.2), web-features 3.49.0. It can't take velocity either.
- **Position B3, JS springs:** needed for drag, swipe and anything interrupted mid-flight (MOT-020, MOT-023; Motion and SwiftUI docs, T1).
- **What the evidence supports:** springs are better supported for gesture-driven and interruptible motion; curves for fire-and-forget CSS transitions (`motion-01` conflicts table). `linear()` needs no fallback now that it is widely available.
- **Recommendation:** the seven tokens stay cubic-bezier with no overshoot. Phase B adds one optional rule: when a direction wants spring-like settling on a spatial entrance, express it with `linear()` from a duration-and-bounce spring (bounce 0.1-0.3 is T3; SwiftUI's default bounce is 0, T1), never on opacity or colour (MOT-022). Gestures use a JS spring. Don't cite M3's "legacy" status in the skill until the page is read rendered.

### Other conflicts found in motion-01 to 03

| # | Claim | Position A and sources | Position B and sources | Better supported | Recommendation |
|---|---|---|---|---|---|
| 4 | Toast entrance duration | 240 ms (Carbon `duration-moderate-02`, T3, opened) | 400 ms `ease` (Sonner, S-14, T3) | Neither: no T1/T2 figure | Toasts use `--duration-overlay` and `--ease-enter`; the dismissal uses `--ease-exit` (permanent) |
| 5 | Duration ceiling | UI animation under 300 ms (Emil, T3); `design-review` MO3 flags feedback over about 300 ms | 400 ms for big movements on large screens (NN/g, T2); M3 to 400 ms and beyond (T1) | Not a contradiction: the ceiling is per class | Keep MO3 as "feedback and state changes"; sheets and large surfaces may reach `--duration-sheet` |
| 6 | Scope of reduced motion | Remove all non-essential movement (web.dev, S-27, T1) | Fewer and gentler, not zero (Emil, T3) | Both: WCAG's definition excludes opacity and colour (opened 2026-12-04) | Remove movement, scale, parallax and blur; keep short fades; never hide content |
| 7 | Blur during a crossfade | 2 px blur masks two overlapping states (Emil, T3) | WCAG 2.2 erratum of 2025-06-27: the motion-animation definition no longer excludes blurring (opened) | WCAG for reduced motion | Blur only as a Finish detail, removed under reduced motion |
| 8 | Toast pause on focus | Pause on hover and hidden tab (Sonner, T3) | Stopping only while focused is not a pause mechanism (Understanding 2.2.2, opened) | WCAG | Pause on hover, focus and hidden tab, plus a way to read the message again |
| 9 | Entrance from scale 0 | 0.9-0.97, never 0 (Emil, T3) | Radix docs example scales from 0 over 0.5 s (S-28) | A: the Radix example shows the origin variable, not a recommendation | Never from 0 (conflict 1 gives the value) |
| 10 | `will-change` in the stylesheet | Fine for elements always about to change (web.dev, S-23) | Last resort, toggled from script (MDN, S-22) | Both agree on sparing use | Measured problem only; stylesheet only for elements that change on every input |
| 11 | Hover anticipation | Hover movement signals interactivity (IxDF, T3) | Gate to fine pointers; reduce on surfaces used tens of times a day (Emil, T3) | B for product UI | Hover motion only under `(hover: hover)`, colour or shadow rather than movement (MO2) |
| 12 | Loader thresholds | Nothing under about 1 s, looped indicator for fast actions, estimate past 10 s (NN/g, T2, opened) | No loader under about 300 ms, at least about 500 ms on screen once shown (SOC-202, unsourced) | NN/g | NN/g thresholds only; the social figures aren't used |
| 13 | Exit duration for recallable panels | Exits shorter than entrances (NN/g, T2) | A side panel that can come back may mirror its entrance (MOT-011 "When it flips") | Both, by case | Shorter by default; mirroring is a "When it flips" |

## 3. Accessibility, by level

### Floor (MUST)

| Rule | Level and basis | Source opened | Notes |
|---|---|---|---|
| Honour `prefers-reduced-motion: reduce` for every kind of motion (CSS, JS, smooth scrolling, scroll-driven animation, view transitions), handled in the token file; never hide content | Plugin MUST (`implementation.md` §7, `tokens.md` §5). WCAG technique C39 is sufficient for 2.3.3 | C39, opened 2026-12-04; media feature Baseline widely available since 2022-07-15 (web-features 3.49.0) | The WCAG criterion it serves (2.3.3) is AAA; the MUST is the plugin's own accessibility rule, not a claim that WCAG AA requires it |
| Any moving, blinking or scrolling content that starts automatically, lasts more than 5 s and runs alongside other content has a pause, stop or hide mechanism | WCAG 2.2.2, Level A | WCAG 2.2 Recommendation and Understanding 2.2.2 (updated 2026-11-16), opened 2026-12-04 | Starting on hover, focus or scroll-into-view counts as starting automatically. Stopping only while focused is not a pause mechanism. Auto-updating content (which "updates or disappears based on a preset time interval") has no 5 s exception. A loading animation that is the only content on the page needs no control. One page-wide control is recommended, not required |
| Nothing flashes more than three times in any one second, unless below the general and red flash thresholds | WCAG 2.3.1, Level A | WCAG 2.2 Recommendation and Understanding 2.3.1 (updated 2025-09-17), opened 2026-12-04 | The Understanding page gives a 341 × 256 CSS px block (87,296 CSS px) as the 10-degree field for the area threshold |

### AAA (never presented as AA)

| Rule | Level | Source opened | Notes |
|---|---|---|---|
| Motion animation triggered by interaction can be disabled, unless essential | WCAG 2.3.3, Level AAA | WCAG 2.2 Recommendation; Understanding 2.3.3 (updated 2025-09-16); WCAG 2.2 errata (last modified 2026-12-03); all opened 2026-12-04 | The errata entry of 2025-06-27, listed as editorial, amends the definition of motion animation so it no longer excludes blurring. The Recommendation text still shows the old wording; cite the erratum with its date. Under reduced motion, blur goes with movement and scale. Opacity and colour changes that don't change perceived size, shape or position stay outside the definition |

### SHOULD (pending or derived)

- Never convey state by motion alone; pair it with a static change and, for dynamic content, a live region (MOT-221; Apple and Fluent, summarise only). SHOULD.
- Avoid large-area and peripheral motion and sustained oscillation (MOT-222; the 0.2 Hz figure is visionOS-only and stays out). SHOULD.
- Under reduced motion, JS animations stop through `matchMedia`, and animated images get a static source through `<picture>` (MOT-219, web.dev, not re-opened today). SHOULD, pending source.
- Whether WCAG 2.2.1 Timing Adjustable applies to auto-dismissing toasts stays an open question (`motion-03`). Not opened.

## 4. Patterns

Each is a SHOULD unless it repeats a Floor rule above. "Finish" means the plugin's polish level: optional, never needed to understand or use the page.

| Pattern | Rule | When it flips | Source |
|---|---|---|---|
| Press and hover feedback | Press feedback on `:active` within `--duration-feedback`; hover transitions only inside `@media (hover: hover)`, as a colour or shadow change rather than movement | Touch-first products have no hover state to design; surfaces used tens of times a day reduce or remove hover motion (MOT-012) | MOT-001, MOT-002 (Emil gate, T3); `interaction` media features (`hover`, `pointer`) Baseline widely available since 2021-06-11 (web-features 3.49.0); tokens-color C51 |
| Toasts | Enter from the edge they are dismissed towards; pause the timer on hover, on focus and while the tab is hidden; stack with a small depth offset; allow swipe to dismiss; keep each message retrievable afterwards | Errors and toasts with an action don't auto-dismiss [inference]; frequent confirmations become inline status | MOT-009, MOT-112, MOT-113; Understanding 2.2.2 (opened). Whether 2.2.2 makes the retrievable message a MUST is our reading, not W3C's: decide in phase B |
| Interruptible motion | Animate anything that can flip back (toggles, overlays, stacked items) with transitions or springs, not keyframes | One-shot effects that never reverse (a success mark) may use keyframes | MOT-110 (CSS Transitions Level 2 Editor's Draft, not re-opened: SHOULD), MOT-111, MOT-203 (`@starting-style` newly available 2024-08-06) |
| Button to spinner | On submit, change the button at once (pressed, then busy), keep its size, ignore repeat presses; restore it and explain on failure | Actions that finish in under about 1 s need only the pressed state | MOT-115; NN/g progress indicators (T2, opened 2026-12-04); SOC-203; `cmp-01` CMP-016/017. The morph itself is Finish, with no source |
| Skeleton or spinner | Show nothing for waits under about 1 s; a looped indicator only for fast actions; past 10 s, a percent-done indicator with an estimate and a way to cancel. Choose a skeleton when the final layout is known before the data arrives, a spinner when the response decides the layout | Batch work with a known count shows percent-done even under 10 s | MOT-114 (NN/g, T2, opened: thresholds); SOC-201 for the layout criterion (heuristic: principle only, no figures); SOC-202's 300 ms and 500 ms are not used |
| Menus and drawers that transform | Focus moves inside when it opens, Esc closes it and focus returns to the trigger; the background is inert behind a modal drawer; under reduced motion it appears in place with no morph | A menu opened from the keyboard or many times an hour opens instantly (MOT-106) | `implementation.md` §5 and §7 (focus MUSTs already there); MOT-102 (origin from the trigger); SOC-122 (icon morph, Finish, unverified) |
| Shared element and view transitions | Keep one continuous element when an item becomes a larger view; same-document view transitions where available, an instant swap otherwise; gate them behind `prefers-reduced-motion: no-preference` | Top-level navigation crossfades instead (MOT-119) | MOT-117, MOT-201, MOT-202. web-features 3.49.0: same-document `view-transitions` newly available since 2025-10-14 (Chrome 111, Firefox 144, Safari 18); `view-transition-class` newly 2025-10-14; `:active-view-transition` newly 2026-01-13; cross-document limited (Chrome 126, Safari 18.2, no Firefox); element-scoped limited (Chromium 147) |
| Scroll-linked animation | Use scroll-driven animations for scroll-linked indicators (reading progress, a header state), not for decorative parallax or reveals; under reduced motion keep only non-moving changes | — | MOT-207; `scroll-driven-animations` newly available since 2026-10-27 (Chrome 115, Safari 26, Firefox 159), web-features 3.49.0; Understanding 2.3.3 names parallax as a trigger |
| Hero intros and loaders | Never hide or delay the hero's content behind an intro; at most a Finish detail that runs once, starts with the content already visible, stays under 5 s or has a pause control, and is skipped under reduced motion | A loading screen that is the only content on the page needs no pause control (Understanding 2.2.2) | web.dev LCP (opened 2026-12-04, updated 2025-09-04): Chromium excludes elements with opacity 0 from LCP candidates, so a hero kept at opacity 0 until an intro ends delays LCP; web.dev optimise LCP (updated 2025-03-31): hidden content adds element render delay; WCAG 2.2.2 (A); MO1 in `design-review` |

### Social intake, unverified (principle only, decision 36)

Classified like the rest, with no figures.

| Pattern | Classification | Conditions |
|---|---|---|
| Rows that unfold or stack as you scroll | Finish | Starts on scroll-into-view, so it counts as starting automatically (2.2.2) and falls under 2.3.3; off under reduced motion; content readable with no motion; not on every section (MO1) |
| An image that follows the cursor | Finish | Only under `(hover: hover) and (pointer: fine)`; decorative, never carries information; off under reduced motion; the target under it stays usable |
| Menus that transform (icon to close, panel to page) | Finish for the morph; the focus and Esc rules above are the Floor | No morph under reduced motion; SOC-122 |
| A long title that scrolls (marquee) | SHOULD, with the 2.2.2 Floor | Scroll once and rest; continuous movement past 5 s needs a pause control (SOC-121) |

## 5. Performance

| Rule | Level | Source |
|---|---|---|
| Animate `transform` (and `translate`, `scale`, `rotate`) and `opacity`; measure anything that triggers layout or paint | SHOULD | MOT-210 (web.dev S-23, not re-opened today); individual transforms widely available since 2025-02-05 (web-features 3.49.0) |
| List transitioned properties; never `transition: all` | SHOULD | MOT-211 (CSS Transitions Level 2); MO6 in `design-review` |
| `will-change` only for a measured problem: set it shortly before the change, remove it after, on the smallest element | SHOULD | MOT-209 (MDN S-22, CC BY-SA 2.5: summarise only); widely available since 2022-07-15 |
| Changing an inherited custom property recalculates the styles of every descendant; drive per-frame values on the element that moves, not through a variable on its parent | SHOULD | T29; Emil `STANDARDS.md` "Don't drive child transforms via a CSS variable on the parent" (MIT, opened 2026-12-04) |
| Paint the first frame of feedback before heavy animation setup; keep long tasks out of input handlers | SHOULD | MOT-212, MOT-108; INP good at 200 ms or less (`implementation.md` §6) |
| Prefer CSS or WAAPI for predetermined motion; JS libraries for gestures, with their layout animations on the main thread | SHOULD | MOT-214 (T3, single-source; the Motion 14.2 claim stays out) |

## 6. Proposed outline of `motion.md`

Estimated at about 305 lines in one file, above the ~280 limit, so the proposal is a split.

**`references/ui/motion.md`** (about 185 lines):

| Section | Content | IDs | Lines |
|---|---|---|---|
| Header | Covers, Read when, Not here, Owner, Sources, order of authority | — | 12 |
| How the rules are written | Pointer to `tokens.md` (Rule, Why, When it flips, Source); MUST only for accessibility | — | 5 |
| 1. When to animate | The motion budget by dial (`tokens.md` §3); frequency removes motion; keyboard actions don't animate; motion never delays the first response | MOT-012, MOT-106, MOT-107, MOT-108, MOT-109 | 25 |
| 2. Token values | The seven tokens (table 1), exits one step shorter, `--scale-press` and `--scale-enter` if approved, the reduced-motion block in the token file | MOT-001-007, MOT-011, MOT-014-016, T26, T27; conflicts 1 and 2 | 35 |
| 3. Choosing easing and duration | Class first, then distance and size; enter decelerates, move eases both ends, exit accelerates only for good (D9); linear only for constant rate; springs for gestures, `linear()` for CSS springs | MOT-010, MOT-013, MOT-017-024; conflict 3 | 25 |
| 4. Accessibility | Floor: reduced motion, 2.2.2, 2.3.1; AAA 2.3.3 with the blur erratum; reduce, don't remove; never by motion alone | MOT-215-222, T27, T28 | 35 |
| 5. Performance | Section 5 above | MOT-209-214, T29 | 20 |
| 6. Platform features | Dated Baseline table (web-features 3.49.0): view transitions, `@starting-style`, `transition-behavior`, display animation, `interpolate-size`, `linear()`, scroll-driven animations | MOT-201-208 | 18 |
| Hand-off and Done when | To `design-review` (MO1-MO6); checks | — | 10 |

**`references/ui/motion-patterns.md`** (about 120 lines):

| Section | Content | IDs | Lines |
|---|---|---|---|
| Header | As above | — | 10 |
| 1. Entrances | Starting scale, origin from the trigger, stagger, blur as Finish | MOT-101-105 | 20 |
| 2. Feedback and interruptibility | Press and hover, transitions over keyframes, gestures keep velocity | MOT-001, MOT-002, MOT-110, MOT-111, MOT-025, MOT-026 | 20 |
| 3. Overlays | Tooltips, menus and drawers that transform, toasts | MOT-004, MOT-009, MOT-103, MOT-112, MOT-113 | 25 |
| 4. Loading | Button to spinner, skeleton or spinner, hero intros and loaders | MOT-114, MOT-115; SOC-201, SOC-203 | 20 |
| 5. Navigation and continuity | Shared element, view transitions, top-level fades, change blindness, scroll-linked | MOT-117-119, MOT-201, MOT-207 | 15 |
| 6. Finish-level patterns | The social intake rows, the 12 principles table and its review flag | MOT-120; section 4 social rows | 10 |

`tokens.md` §3 already says "Step 4 sets their values in `motion.md`", so the values stay in `motion.md`. Its "Not here" line will point to `motion-patterns.md`, and `SKILL.md` step 4 will need the new file named (phase B).

## 7. Decision table

| ID | Idea or rule | Source | Licence | Decision | Reason | Target |
|---|---|---|---|---|---|---|
| M1 | Duration by class: feedback, small, overlay, sheet | MOT-001-007; Flutter `motion.dart`, Microsoft Learn, NN/g | BSD-3 (facts); not stated; all rights reserved | adapt | Values are facts; our own wording and table | motion.md |
| M2 | Longer duration for longer travel and larger size | MOT-010; NN/g, Fluent, Carbon | All rights reserved; not stated | adapt | Direction only; no formula exists | motion.md |
| M3 | Exits shorter than entrances | MOT-011; NN/g | All rights reserved | adapt | Expressed as "one token shorter" | motion.md |
| M4 | Frequency lowers or removes motion; thresholds by uses per day | MOT-012, MOT-106; Emil `STANDARDS.md` | MIT | adopt | Clear, conditional | motion.md |
| M5 | Enter decelerates, move eases both ends | MOT-014, MOT-015; M3 via Flutter, WinUI | BSD-3 (facts); not stated | adapt | Values from T1 | motion.md |
| M6 | Exit accelerates only for good, otherwise standard (D9) | MOT-016; Carbon | Not stated | adapt | Decided 2026-12-03; conflict 2 | motion.md |
| M7 | "Never ease-in on UI" | Emil `STANDARDS.md` | MIT | reject | Absolute; contradicted by two T1 systems; its useful part (interruptible exits) goes into M6 | none |
| M8 | Linear only for constant rate | MOT-017 | Several | adapt | Short rule | motion.md |
| M9 | Custom curves over CSS keywords | MOT-018; Emil | MIT | adapt | Covered by the tokens | motion.md |
| M10 | M3 easing is legacy; springs replace it | MOT-019; M3 specs | Summarise only | link, deferred | Page didn't render (2026-12-04); pending source | resources.md (later) |
| M11 | Springs for gestures and interruptions; duration and bounce; velocity handed over | MOT-020-023; Motion, SwiftUI | Not stated; all rights reserved | adapt | Summarise; no library recommended by name in the rule | motion.md |
| M12 | CSS springs through `linear()` | MOT-024, MOT-206; web-features | Facts | adapt | Optional rule (conflict 3) | motion.md |
| M13 | Bounce 0 by default, 0.1-0.3 when it fits, never on opacity or colour | MOT-022; Emil; SwiftUI | MIT; all rights reserved | adapt | T3 range as a starting value | motion.md |
| M14 | Rubber-band at edges; dismiss on velocity | MOT-025, MOT-026; Motion, Sonner | Not stated | adapt, deferred | Gesture detail; Sonner's 0.11 px/ms is T3 and stays out | motion-patterns.md (later) |
| M15 | Press scale and entrance scale; never from scale 0 | MOT-101, MOT-120; Emil | MIT | adopt | Values as starting points (conflict 1) | motion.md, motion-patterns.md |
| M16 | Transform origin from the trigger | MOT-102; Radix | Library MIT; docs not stated | adapt | Summarise; name the mechanism, not one library's variable | motion-patterns.md |
| M17 | Tooltip delay, instant follow-ups | MOT-004, MOT-103; Radix | MIT (library) | adapt | Radix's 700 ms and 300 ms are library defaults (T1 code, single-source): "for example" | motion-patterns.md |
| M18 | Stagger briefly, never block interaction | MOT-104; Emil, Fluent | MIT; all rights reserved | adapt | Emil's 30-80 ms is T3: "start from" | motion-patterns.md |
| M19 | Blur only to mask a crossfade, removed under reduced motion | MOT-105; Emil; WCAG erratum | MIT; W3C | adapt | Finish only | motion-patterns.md |
| M20 | Motion never delays the first response; let people act during motion | MOT-108, MOT-109; NN/g, Apple | All rights reserved | adapt | Summarise | motion.md |
| M21 | Transitions, not keyframes, for state that can flip back | MOT-110; CSS Transitions 2; Emil | W3C; MIT | adapt | Core pattern | motion-patterns.md |
| M22 | Toast timing, pausing and stacking | MOT-112, MOT-113; Sonner; Understanding 2.2.2 | Not stated; W3C | adapt | No T3 figures (4 s, 14 px, 0.05) | motion-patterns.md |
| M23 | Loader thresholds and percent-done | MOT-114; NN/g | All rights reserved | adapt | Opened 2026-12-04 | motion-patterns.md |
| M24 | Skeleton by layout knowledge | SOC-201 | Social, unverified | adapt | Principle only, decision 36 | motion-patterns.md |
| M25 | No loader under 300 ms, at least 500 ms once shown | SOC-202 | Social, unsourced | reject | No primary source; NN/g thresholds instead | none |
| M26 | Button to spinner | MOT-115; SOC-203 | All rights reserved; social | adapt | Morph as Finish | motion-patterns.md |
| M27 | Accordion height with `interpolate-size` or `::details-content` | MOT-116, MOT-205 | Facts | adapt | `interpolate-size` limited (Chromium 129); `::details-content` newly available 2025-09-16 | motion-patterns.md |
| M28 | Shared element, view transitions, top-level fades | MOT-117, MOT-119, MOT-201, MOT-202 | Facts; all rights reserved | adapt | Dated statuses | motion-patterns.md |
| M29 | Change blindness: animate changes near the focus, one at a time | MOT-118; NN/g | All rights reserved | adapt | Summarise | motion-patterns.md |
| M30 | Which animation principles transfer, with the persuasion review flag | MOT-120; IxDF | Text all rights reserved | adapt | Summarise; the pay-button squash stays a review flag | motion-patterns.md, design-review (later) |
| M31 | `@starting-style`, `transition-behavior`, display animation | MOT-203, MOT-204 | Facts | adapt | Dated; display animation limited (no Firefox) | motion.md |
| M32 | Scroll-driven animation for indicators only | MOT-207 | Facts; W3C | adapt | Newly available 2026-10-27 | motion.md |
| M33 | Compositor properties, explicit transitions, INP | MOT-210-213; web.dev | CC BY 4.0 | adapt | Credit web.dev | motion.md |
| M34 | `will-change` as last resort | MOT-209; MDN | CC BY-SA 2.5 | adapt (summarise only) | No MDN wording | motion.md |
| M35 | Inherited custom property recalculation | T29; Emil | MIT | adopt | Leaves "deferred" | motion.md |
| M36 | Motion library main-thread note, Motion 14.2 | MOT-214; Emil | MIT | adapt | Keep the CSS-first rule; drop the version claim (unverified) | motion.md |
| M37 | WCAG 2.2.2, 2.3.1 as Floor; 2.3.3 as AAA with the erratum | MOT-215-217; WCAG 2.2, Understanding, errata | W3C | link | Opened 2026-12-04 | motion.md |
| M38 | Reduce, don't remove; reduced motion in JS and media; autoplay | MOT-218-220; web.dev; Emil | CC BY 4.0; MIT | adapt | Ties to `tokens.md` §5 | motion.md |
| M39 | Never rely on motion alone; large-area and oscillating motion | MOT-221, MOT-222; Apple, Fluent, Carbon | All rights reserved | adapt | Summarise; the 0.2 Hz figure stays out | motion.md |
| M40 | Hero intros and loaders as Finish, never blocking content | web.dev LCP; WCAG 2.2.2; MO1 | CC BY 4.0; W3C | adapt | New rule; sources opened 2026-12-04 | motion-patterns.md |
| M41 | Social: unfolding rows, cursor-following image, morphing menus, marquee | SOC-121, SOC-122; decision 36 | Social, unverified | adapt | Principle only, no figures | motion-patterns.md |
| M42 | Laws of UX (Doherty threshold and related) | Laws of UX | Link only | link | Doherty's 400 ms isn't verified (`motion-02`); the anchors are 0.1 s, 1 s, 10 s and INP | resources.md |
| M43 | Sites listed in the current skeleton (gsap.com, kawai-text-animation, kinetics.colorion.co, scrolltide.co, getlayers.ai, motionsites.ai) | `motion.md` skeleton | Not audited | link, deferred | Licence audited only when one is used | resources.md (later) |
| M44 | Global `0.001ms !important` reduced-motion override | T28 | MIT | reject | Kept rejected: abrupt changes can be harder to follow | none |

Counts: 44 rows: 3 adopt, 34 adapt (M14 deferred), 3 reject, 4 link (M10 and M43 deferred). T26 and T27 are already in `tokens.md`; T29 becomes M35.

## 8. Sources opened on 2026-12-04

| Source | URL | Used for | Status |
|---|---|---|---|
| WCAG 2.2 (Recommendation) | https://www.w3.org/TR/WCAG22/ | 2.2.2, 2.3.1, 2.3.3 text; motion-animation definition | verified |
| WCAG 2.2 errata (last modified 2026-12-03) | https://www.w3.org/WAI/WCAG22/errata/ | 2025-06-27 entry: definition no longer excludes blurring (editorial errata) | verified |
| Understanding 2.2.2 (updated 2026-11-16) | https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html | Focus-only stop, indirect start, loading-screen example, page-wide control | verified |
| Understanding 2.3.1 (updated 2025-09-17) | https://www.w3.org/WAI/WCAG22/Understanding/three-flashes-or-below-threshold.html | 341 × 256 CSS px field | verified |
| Understanding 2.3.3 (updated 2025-09-16) | https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html | AAA; erratum shown on the page | verified |
| Technique C39 | https://www.w3.org/WAI/WCAG22/Techniques/css/C39 | `prefers-reduced-motion` as sufficient technique | verified |
| web-features 3.49.0 | https://registry.npmjs.org/web-features/latest (`data.json`) | Every Baseline status in this file | verified |
| Flutter `motion.dart` (last change 2024-12-19) | https://github.com/flutter/flutter/blob/main/packages/flutter/lib/src/material/motion.dart | M3 durations short1-medium4 and curves | verified |
| Microsoft Learn, Timing and easing | https://learn.microsoft.com/en-us/windows/apps/design/motion/timing-and-easing | 83, 167, 250 ms; `(0, 0, 0, 1)`, `(1, 0, 1, 1)` | verified |
| NN/g, animation duration | https://www.nngroup.com/articles/animation-duration/ | 100 ms feedback, 100-500 ms, 200-300 ms modal, 400 ms very slow | verified |
| NN/g, progress indicators | https://www.nngroup.com/articles/progress-indicators/ | Looped indicators for fast actions; estimate past 10 s | verified |
| Carbon motion overview (updated 2026-08-12) | https://carbondesignsystem.com/elements/motion/overview/ | Exit rule and side-panel exception; 70, 110, 150, 240, 400, 700 ms | verified (T3) |
| Emil Kowalski `STANDARDS.md`, `animate/SKILL.md`, LICENSE (commit `f2a50de`) | https://github.com/emilkowalski/skills | Press 0.97, entrance 0.9-0.97 and 0.95, "never ease-in", CSS-variable recalculation | verified (T3, MIT) |
| web.dev LCP (updated 2025-09-04) and Optimize LCP (updated 2025-03-31) | https://web.dev/articles/lcp · https://web.dev/articles/optimize-lcp | Opacity 0 excluded from LCP candidates; element render delay | verified |
| M3 motion specs and easing-and-duration | https://m3.material.io/styles/motion/overview/specs | Legacy status, spring conversions, emphasized-accelerate pairing | **did not render** (JavaScript-only): pending source |

**Not verified: not written as facts.** M3's "legacy" label and spring-to-curve values; the 200 ms pairing of emphasized accelerate; NN/g's ease-in-for-exits sentence; Motion 14.2 hardware acceleration; SOC-202's 300 ms and 500 ms; Radix's 700 ms and 300 ms beyond the source code read as an extract.
