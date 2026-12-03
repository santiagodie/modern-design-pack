---
title: Verification of the second social-media rule batch
topic: social-intake
file: social-intake-02-verification.md
covers: claim-by-claim verification of ~45 Instagram posts (UI, UX, motion, dark patterns, UX laws) received 2026-12-01
not_here: the first batch of 27 screenshots (analysed in chat, not yet written to a file); motion values and token ranges (research prompt 1); legal obligations (research prompt 4)
window: 2023-12-01..2026-12-01
generated: 2026-12-01
source_count: 24
---

# Verification of the second social-media rule batch

## Summary

- Most numbers in these posts come from the creator's own mock-up ("0.66 s vs 0.28 s", "203x bigger", "12 fps"). They illustrate a principle and prove nothing. Keep the principle, never the number (section 5).
- Seven research claims were checked against primary sources:
  - correct: default effect 42% vs 82%; endowed progress 19% vs 34%; choice overload 3% vs 30%; working memory about 4 chunks; Gmail undo send 5 s;
  - correct but outdated: loss aversion 2.25 (current meta-analysis: about 1.96);
  - correct as a citation, weak as evidence: the Doherty threshold (400 ms, an IBM technical report).
- Three laws are mislabelled:
  - "goal gradient 19% vs 34%" is the endowed progress effect;
  - "Parkinson's law: fill in what you know" is redundant entry or autofill;
  - "choice overload: 3% vs 30% bought" omits that the mean effect in meta-analyses is close to zero.
- Real conflicts that matter to the plugin:
  - "never pure black" in dark mode against Apple, whose system background in dark mode is pure black;
  - "validate on blur, not on submit" and "an error summary makes them hunt" against GOV.UK and CMS, which validate on submit and require the summary;
  - floating labels against "label above";
  - "no underlines" against links that must be distinguishable;
  - "fix 200% zoom" against WCAG, where reflow is tested at 400% (320 CSS px);
  - "focus ring 3:1 against its backdrop": 2.4.13 measures contrast against the unfocused state, and the adjacent-colour requirement belongs to 1.4.11.
- About 25 items are useful and not yet in the repository. They are listed in section 6 with their owner file. Most are component and state patterns (pagination, filters, upload, settings, search, tables, modals, loading), which feed the empty component batch and `navigation.md`.
- Every dark pattern in these posts is already in `dark-patterns-checklist.md` except **nagging** and **the fake close button**. **The decoy** is a conflict: the repository's `principles.md` P22 treats anchoring and decoys as a principle.

## 1. Research claims checked against the source

| ID | Claim in the post | Verdict | What the source says | Evidence |
|---|---|---|---|---|
| SOC-001 | Default effect: opt-out 82% vs opt-in 42% | **Verified, with a caveat** | Johnson and Goldstein's online experiment: 82% with an opt-out default, 42% with opt-in, 79% with neutral active choice. The study was hypothetical. Later work with real registration decisions finds the effect smaller or absent, and some policy defaults did not increase donation. Note that neutral active choice (79%) nearly matched the default, which is the honest alternative. | S1, S2, S3 · pre-window (foundational) + 2025 |
| SOC-002 | Goal gradient: never start progress at zero (19% vs 34%) | **Numbers right, law wrong** | 19% vs 34% is Nunes and Drèze's car-wash field experiment, which demonstrates the **endowed progress effect**, not the goal gradient. The progress was artificial. The repository already allows endowed progress only "with real steps" (P26). Faking progress is DP9. | S4, S5 · pre-window (foundational) |
| SOC-003 | Choice overload: show fewer options (3% vs 30% bought) | **Numbers right, conclusion overstated** | 30% vs 3% is the purchase rate among people who stopped at the jam table. The unconditional rates were about 12% vs 2%. One meta-analysis (50 experiments, N = 5,036) finds a mean effect of virtually zero. A later one finds a significant effect only under four moderators: choice set complexity, task difficulty, preference uncertainty and an effort-minimising goal. Rule: reduce options when those moderators are present, not by default. | S6, S7, S8 · pre-window (foundational) + 2024 |
| SOC-004 | Chunking: memory holds about four chunks, not seven | **Verified** | Cowan (2001) argues for a capacity limit averaging about four chunks, and treats Miller's seven as a rough estimate and rhetorical device. | S9 · pre-window (foundational) |
| SOC-005 | Losses feel 2.25x stronger (as the explanation for the Duolingo streak) | **Outdated value, unsupported attribution** | 2.25 is the 1992 Tversky–Kahneman estimate. A 2024 meta-analysis of 607 estimates puts the mean at 1.955 (95% interval 1.82–2.10). Nothing public shows that the streak works *because of* that ratio. Streak-loss mechanics are DP9. | S10 · in window |
| SOC-006 | Doherty threshold: respond within 400 ms | **Real citation, weak evidence** | It comes from a 1982 IBM technical report on mainframe terminal productivity, not a peer-reviewed perceptual constant. Nielsen's 0.1 s / 1 s / 10 s limits are the better-grounded frame. Use it as "feedback within roughly 100 ms, result or progress within about 1 s". | S11, S12 · pre-window |
| SOC-007 | Gmail undo works because it waits 5 s before sending | **Verified** | The default cancellation period is 5 s, adjustable to 10, 20 or 30 s on the web. This is the "delay the commit and offer undo" pattern. | S13 · 2023 (vendor primary) |
| SOC-008 | Cheating progress bar: slow start, fast finish feels faster | **Partly supported, ethically limited** | Harrison et al. (2007, 2010) found accelerating progress and backward-moving decelerating ribbing perceived as faster (about 11% shorter perceived duration in 2010). Later studies are mixed: one finds fast-to-slow perceived shorter; a 2022 study finds constant and speed-up both perceived faster. A bar must still reflect real progress; inventing progress is DP9. | S14, S15 · pre-window |
| SOC-009 | Banner blindness: don't make important things look like ads | **Verified** | NN/g eyetracking (1997, 2007, revisited 2018): people ignore elements with ad-like placement (top of page, right rail), ad-like treatment (animation, boxed colour, text in an image) and proximity to ads. Legitimate content with these traits is ignored too. | S16 · pre-window (still the latest NN/g study found) |

## 2. Normative claims checked (WCAG, platform)

| ID | Claim in the post | Verdict | Correction |
|---|---|---|---|
| SOC-010 | Focus: `:focus-visible`, 2 px, 3:1 against its backdrop | **Partly correct** | 2.4.13 Focus Appearance (AAA) requires an indicator area of at least a 2 CSS px perimeter **and 3:1 between the focused and unfocused states** (S17). 3:1 against adjacent colours is 1.4.11 Non-text Contrast (AA) (S18). Neither is AA in the sense of 2.4.11, which is "not entirely hidden". The plugin's MUST stays 2.4.7 plus 1.4.11, and the SHOULD target is 2.4.13. |
| SOC-011 | Contrast: 4.5:1 is the floor, not the target | **Correct** | 1.4.3 AA requires 4.5:1 for normal text. The "target" part is advice, not normative. [WCAG text not re-fetched this session.] |
| SOC-012 | Fixed-height box at 200% zoom: let the layout reflow | **Mixed up** | 200% is 1.4.4 Resize Text. Reflow (1.4.10) is tested at a 320 CSS px wide viewport, which is 400% on a 1280 px screen. Both apply to fixed-height boxes. [Not re-fetched this session.] |
| SOC-013 | Dark mode: deep grey, never pure black; text white at 87% | **Platform conflict** | #121212 and the 87% / 60% / 38% opacities are Material Design **2** (2019) guidance (S19, S20). Apple's system background in dark mode is **pure black**, with lighter "elevated" backgrounds for layered content (S21). Rule: pure black is a valid choice on OLED and for media, and grey makes elevation easier to see. Decide in context; never an absolute ban. |
| SOC-014 | Dark mode: raised surfaces get lighter, not shadowed | **Verified (Material 2)** | Material 2 applies a semi-transparent white overlay that lightens surfaces with elevation (S20). Apple uses "base" and "elevated" background sets (S21). Both support the principle. |
| SOC-015 | Dark mode: lighten and desaturate the accent | **Verified (Material 2)** | Material 2 desaturates primary colours to pass 4.5:1 at every elevation and to avoid optical vibration (S20). |
| SOC-016 | Interface motion in the 150–250 ms band; 600 ms reads as broken | **Narrower than the source** | NN/g: most UI animations are 100–500 ms, most cases 100–400 ms, about 100 ms for simple feedback, 200–300 ms for modals, and 400 ms only for big moves across large screens (S22). SAP Fiori uses similar classes, including faster closing than opening (S23). 600 ms is outside every range found. |
| SOC-017 | Search: arrow keys, Enter and Esc with `aria-activedescendant` | **Consistent with APG** | This is the ARIA Authoring Practices combobox pattern. [Not re-fetched this session; research prompt 2 covers it.] |

## 3. Conflicts

| Claim | Position A | Position B | Better supported |
|---|---|---|---|
| When to validate | Reel: "validate on blur, not on submit; a summary at the top makes them hunt" | GOV.UK and CMS: validate on submit by default; always show an error summary at the top **plus** an inline message per field; never disable submit; use instant validation only for hard or non-obvious fields (S24, S25) | B. The repository's `forms.md` already says "blur or submit", plus a summary for long forms. Keep it, and add the CMS rule: instant validation only when answers aren't obvious. |
| Positive inline validation ("a green check removes doubt") | Reel | GOV.UK does not show success states. No primary source was opened this session for the success-tick claim. | Open. Research prompt 3 covers it. |
| Floating labels (placeholder floats up into the label) | Reel "micro-interactions"; Material text fields | The same creators' "label above, placeholder is a hint"; GOV.UK labels above | Label above is the safer default. Floating labels are a Reflex choice that needs a reason. Not verified this session. |
| "No caps, italics or underlines" | Weather-app reel | Links must be distinguishable by more than colour (1.4.1); underline is the default way to do that | B for links; A is fine for headings and body text. |
| Button press scale | 95% (reel "premium") | 97% (other reels and practitioner guidance) | Open. Research prompt 1. |
| Bounce | "Save the bounce for the celebration" (reel) | Map pin "bounces twice", unlock "34% overshoot" (other reels) | The first reel, consistent with "one visible spring at most". |
| Decoy pricing | Reel: a dark pattern | Repository `principles.md` P22 lists anchoring and decoys as a principle | Needs a decision. The plugin's ethics favour treating a decoy that exists only to steer as a review signal. |
| Card radius formula | Login reel: "24 outside, 12 inside" | Card reel: "inner = outer − padding (16 = 24 − 8)"; button reel: "radius = height + 2" | Inner = outer − padding is consistent and already in LA4. "Height + 2" is almost certainly a transcription error for "height ÷ 2" (a pill). |

## 4. Mislabelled or unsupported

- "Parkinson's law: fill in what you already know (30 keys → 7)": this is not Parkinson's law. The principle is WCAG 3.3.7 Redundant Entry plus autofill (`autocomplete`) and smart defaults.
- "Closure: let the next card peek (0% vs 33% visible)": the principle (a cut-off item signals more content) is sound. The percentages come from the mock-up.
- "Figure-ground: dim what's behind (17.4:1 → 2.5:1)": the principle is the scrim, already in the repository. The ratios come from the mock-up.
- "Duolingo: losses feel 2.25x stronger, so the streak sticks": see SOC-005.
- "Instagram double tap: a target 203x bigger": the principle is "make the whole object the target". The number is arithmetic on the mock-up.
- "Busy search (412 sites)": the source of 412 could not be identified.

## 5. Mock-up numbers (keep the principle, discard the number)

These come from the creator's own demonstrations, not from any study. Nothing in the plugin should cite them:
- laws: Fitts "0.66 s vs 0.28 s"; steering law "48 px rows, zero slips"; Prägnanz "10 of 12 details vanish at 24 px"; Tesler "31 keys"; working memory "27 keys";
- contrast and colour: "1.9:1 → 6.7:1"; "14.7:1"; "8.3:1"; dark-mode accent "2.9:1 → 8.6:1"; photos dimmed "to 82%";
- motion: rubber band "200 px stretches 86 px"; momentum "1000 px"; spring "damping 0.8, 1.5% overshoot"; bell swing "760 ms"; card flip "lifts 8%"; side menu "86%, 150 px"; all the stagger values (70 ms, 100 ms); "width runs at 12 fps";
- other: "date picker: 390 presses".

The principles behind them are standard and safe, for example animate `transform`, not `width`. Motion values are settled by research prompt 1, not here.

## 6. Candidate findings not yet in the repository

Owner files follow the repository's layout. Everything here is a candidate for phase B, after no-invention 3.

| ID | Rule (do X when Y) | Owner | Status |
|---|---|---|---|
| SOC-101 | When results are paginated, show position and total ("26–50 of 1,284"), keep page, sort and filters in the URL, restore scroll position and mark the item visited on Back, and end with an explicit "end of results". | `ux/pages/content-navigation.md` (already 284 lines: put it in the split) | Practitioner consensus, unverified |
| SOC-102 | When infinite scroll is used, keep the footer reachable, or use "load more". | same | NN/g-consistent, not fetched |
| SOC-103 | When filters refresh, keep the previous results visible and marked stale; show active filters as removable chips; put counts on options; name the filter that emptied the list; show the result total on Apply. | `components/` (batch D) or the content-navigation split | Unverified |
| SOC-104 | When a request fails, change something on screen, keep what the user typed, scope the error to the failing region, offer retry of that one call, and distinguish offline from broken (queue and resume). | `ux/pages/states-system.md` | Consistent with repo SF3 and SF9 |
| SOC-105 | When files are uploaded, accept drop, click and paste on the whole zone; state the limits before the error; validate type and size on drop; show per-file progress with cancel; let one file fail without the others; never block the app with a modal. | `components/` | Unverified |
| SOC-106 | When a setting changes, confirm the save, state its scope (me, workspace, everyone) and when it takes effect, state the consequence in the user's words, and allow resetting a row to default. | `ux/pages/user-account.md` / `management-admin.md` | Unverified |
| SOC-107 | When a list exceeds about 10 items, add type-to-filter; with fewer than about 5 choices, prefer radios or a segmented control over a menu; position menus so they flip on collision; explain why an option is unavailable instead of only greying it out. | `components/` | Heuristic; thresholds unverified |
| SOC-108 | When asking for a memorable date (birth date), use a typed date input, not a calendar that opens on today. | `ui/sections/forms.md` | GOV.UK pattern, not fetched |
| SOC-109 | When search is offered: debounce and cancel stale requests; tolerate typos; show recent items on focus; highlight the match; never end on "no results" without a way out; support keyboard per the APG combobox. | `components/` | Partly APG; the rest is heuristic |
| SOC-110 | When a data table is shown: sticky header, sort state visible and in `aria-sort`, numbers right-aligned with tabular figures, row count visible, undo rather than confirm for reversible deletes, and stacked rows on narrow screens. | `components/` (table) | APG and WCAG-consistent; repo has tabular figures |
| SOC-111 | When a dialog opens: give it three exits (close button, Esc, backdrop), move focus in and return it on close, name the object and the cost in confirmations, never stack dialogs, and guard unsaved input against an accidental backdrop click. | `components/` (dialog) | APG-consistent |
| SOC-112 | When loading: acknowledge the click within about 100 ms and prevent double submit; reserve space so late content does not shift targets; show real progress (percent, step) for long work; render the shell first; time out with an error and retry. | `ux/pages/states-system.md` | Consistent with NN/g limits; repo has partial coverage |
| SOC-113 | When an empty state appears: one line of context and one action; distinguish first-run, no-results, error and all-done states. | `ux/pages/states-system.md` (P29 exists) | Repo-consistent; adds the four-way split |
| SOC-114 | When onboarding: ask for permissions at the moment of need with a reason; teach in context instead of a slide tour; let people act before sign-up; show real step progress; always allow skip and back. | `ux/pages/authentication.md` / `interaction-creation.md` | Partly in repo (P21) |
| SOC-115 | When designing navigation: no icon-only rails without labels; show the current location; avoid deep flyouts; Back must not destroy typed input; limit bottom tabs to what a thumb can hit. | `navigation.md` (to create) | Heuristic |
| SOC-116 | When a code is sent by SMS or email, use `autocomplete="one-time-code"` and allow paste (WCAG 3.3.8). | `ui/sections/forms.md` | Not fetched this session |
| SOC-117 | When showing a password-strength meter, never use colour alone (1.4.1); state the rule being met. | same | WCAG-consistent |
| SOC-118 | When an action is reversible, prefer delayed commit with undo (the Gmail pattern) to a confirmation dialog; keep confirmation for irreversible actions. | `ux/pages/management-admin.md` | SOC-007 verified |
| SOC-119 | When a checkout exists: fastest payment first, guest checkout by default with the account offered after payment, a delivery date instead of a range of days, the total on the final button, and trust cues next to the card field. | `ux/pages/commerce-purchase.md` | Baymard-consistent; not fetched |
| SOC-120 | When showing money or time: relative dates for recent items and full dates for old ones; never show a pending charge as final; translate system codes into human words; time left as a range. | `ui/sections` or the commerce pages | Heuristic |
| SOC-121 | When a long title must scroll (marquee), scroll once and rest; continuous movement over 5 s needs a pause control (WCAG 2.2.2). | `ui/motion.md` | WCAG-consistent |
| SOC-122 | When icons change state (play/pause, menu/close, theme), morph rather than swap, within the duration band and with a reduced-motion fallback. | `ui/motion.md` | Finish level |
| SOC-123 | When a dark-pattern review runs, add **nagging** (repeated prompts with only "not now") and **fake close** (a close icon that is part of an ad). | `dark-patterns-checklist.md` | Gray et al. taxonomy includes nagging; not fetched |
| SOC-124 | When something must be noticed, keep it away from ad positions and ad-like styling. | `strategy/principles.md` or `ux/pages/entry-marketing.md` | SOC-009 verified |
| SOC-125 | When a page offers many options, reduce them only if complexity, task difficulty, preference uncertainty or an effort-minimising goal is present. | `principles.md` P10 | SOC-003 verified |

## 7. Rejected or out of scope

- App-native gestures and chrome with no web equivalent worth a rule: large title collapse, speed dial, page dots stretching, side menu scaling, long-press lift, card flip, notification bell swing. At most they become Finish-level motion examples.
- Product anecdotes, not rules: YouTube's replay heatmap, Spotify's shuffle, the Google Maps accuracy circle, TikTok preloading, Netflix's skip-intro timing, Amazon's 1-tap. They were not verified because they would not enter the plugin as facts.
- "Add a delay to make a process seem more valuable" (on the Laws of UX Doherty page, S11): it conflicts with the plugin's ethics unless the delay is real work.

## 8. Unverified leads (for the research sessions)

- iOS keyboard dynamic hit targets (claimed to enlarge the probable next key): no primary source opened.
- SwiftUI spring defaults (damping about 0.8) and the iOS rubber-band formula: research prompt 1.
- `corner-shape` (continuous corners) support status: research prompt 5.
- Positive inline validation (a success tick) and floating labels: research prompt 3.
- Typo tolerance ("two edits"): search-engine documentation, not fetched.
- Whether Material 3 still uses opacity-based text emphasis or colour roles only: research prompt 7.

## Sources

| S-ID | Title | Publisher / author | Published | Accessed | Tier | Licence | URL |
|---|---|---|---|---|---|---|---|
| S1 | Does how we ask for organs determine whether people decide to donate? (summary of Johnson and Goldstein) | AMA Journal of Ethics | 2005-09 | 2026-12-01 | T2 | all rights reserved | https://journalofethics.ama-assn.org/article/does-how-we-ask-organs-determine-whether-people-decide-donate/2005-09 |
| S2 | Kessler and Roth, organ donor registration frames | NBER / authors | 2025 | 2026-12-01 | T2 | all rights reserved | https://users.nber.org/~kesslerj/papers/KesslerRoth_2025.pdf |
| S3 | Review of action defaults (PMC article) | PMC | 2025 | 2026-12-01 | T2 | see article | https://pmc.ncbi.nlm.nih.gov/articles/PMC12478545 |
| S4 | The Endowed Progress Effect (Nunes and Drèze), abstract | Journal of Consumer Research via EconPapers | 2006 | 2026-12-01 | T2 | all rights reserved | https://econpapers.repec.org/RePEc:oup:jconrs:v:32:y:2006:i:4:p:504-512 |
| S5 | Car-wash field experiment details | Silicon Canals (secondary, matches the abstract) | 2025 | 2026-12-01 | T3 | all rights reserved | https://siliconcanals.com/?p=108707 |
| S6 | Can there ever be too many options? (Scheibehenne, Greifeneder and Todd) | Journal of Consumer Research via UNIGE archive | 2010 | 2026-12-01 | T2 | see repository | https://archive-ouverte.unige.ch/unige:76440 |
| S7 | When product assortment leads to choice overload (Chernev, Böckenholt and Goodman) | Journal of Consumer Psychology via Kellogg | 2015 | 2026-12-01 | T2 | all rights reserved | https://www.kellogg.northwestern.edu/academics-research/research/detail/2015/when-product-assortment-leads-to-choice-overload-a-conceptual/ |
| S8 | A Better Test of Choice Overload (Dean, Ravindran and Stoye) | arXiv | 2024-07 | 2026-12-01 | T2 | arXiv licence | https://www.arxiv.org/pdf/2212.03931v2 |
| S9 | The magical number 4 in short-term memory (Cowan) | Behavioral and Brain Sciences | 2001 | 2026-12-01 | T2 | all rights reserved | https://pubmed.ncbi.nlm.nih.gov/11515286/ |
| S10 | Meta-analysis of empirical estimates of loss aversion (Brown, Imai, Vieider and Camerer) | Journal of Economic Literature | 2024-06 | 2026-12-01 | T2 | all rights reserved | https://www.aeaweb.org/doi/10.1257/jel.20221698 |
| S11 | Doherty Threshold | Laws of UX (Jon Yablonski) | n.d. | 2026-12-01 | T3 | not stated | https://lawsofux.com/doherty-threshold/index.md |
| S12 | The Economic Value of Rapid Response Time (Doherty and Thadani) | IBM | 1982 | 2026-12-01 | T3 (vendor report) | © IBM | https://www.vm.ibm.com/devpages/jelliott/evrrt1.html?lnk=hmhm |
| S13 | How to undo send in Gmail for up to 30 seconds | Google blog | 2023-02-07 | 2026-12-01 | T1 (vendor primary) | all rights reserved | https://blog.google/products-and-platforms/products/gmail/how-to-unsend-email-gmail/ |
| S14 | Faster Progress Bars (Harrison, Yeo and Hudson) | CHI 2010 / author site | 2010 | 2026-12-01 | T2 | ACM | https://www.chrisharrison.net/index.php/Research/ProgressBars2 |
| S15 | Evaluating time perception of progress bars | arXiv | 2022 | 2026-12-01 | T2 | arXiv licence | https://web3.arxiv.org/pdf/2211.13909 |
| S16 | Banner Blindness Revisited | Nielsen Norman Group | 2018 | 2026-12-01 | T2 | all rights reserved | https://www.nngroup.com/articles/banner-blindness-old-and-new-findings/?hl=nb-NO |
| S17 | Understanding SC 2.4.13 Focus Appearance | W3C WAI | 2023 | 2026-12-01 | T1 | W3C Document License | https://www.w3.org/WAI/WCAG22/Understanding/focus-appearance |
| S18 | A guide to designing accessible focus indicators | Sara Soueidan | n.d. | 2026-12-01 | T3 | all rights reserved | https://www.sarasoueidan.com/blog/focus-indicators/ |
| S19 | Design a dark theme with Material and Figma | Google Codelabs | 2019 | 2026-12-01 | T1 | CC BY 4.0 (Google developers content) | https://codelabs.developers.google.com/codelabs/design-material-darktheme/index.html |
| S20 | Dark theme | Material Design 2 | 2019 | 2026-12-01 | T1 | see site | https://m2.material.io/design/color/dark-theme |
| S21 | Implementing Dark Mode on iOS (WWDC19 session 214) | Apple | 2019 | 2026-12-01 | T1 | © Apple | https://developer.apple.com/videos/play/wwdc2019/214/?time=176 |
| S22 | Executing UX Animations: Duration and Motion Characteristics | Nielsen Norman Group | n.d. | 2026-12-01 | T2 | all rights reserved | https://nngroup.com/articles/animation-duration |
| S23 | Motion design | SAP Fiori design system | v1.71 | 2026-12-01 | T3 | © SAP | https://www.sap.com/design-system/fiori-design-web/v1-71/foundations/visual/motion-design |
| S24 | Error summary | GOV.UK Design System | current | 2026-12-01 | T2 | OGL v3.0 | https://design-system.service.gov.uk/components/error-summary |
| S25 | Error validation | CMS Design System | current | 2026-12-01 | T2 | US government work | https://design.cms.gov/patterns/Forms/error-validation/ |
