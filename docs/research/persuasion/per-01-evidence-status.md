---
title: Evidence status of persuasion principles, design myths and the Laws of UX collection
topic: persuasion
file: per-01-evidence-status.md
covers: Replication and effect-size status of 15 persuasion effects plus the nudge debate; five design myths; the Laws of UX collection and its licence.
not_here: Dark patterns, regulation and engagement loops (per-02-dark-patterns.md); positioning, pricing pages and measurement (per-03-strategy-pricing-measurement.md).
window: 2023-12-01..2026-12-01
generated: 2026-12-01
source_count: 31
---

## Summary

- Treat every persuasion effect as context-dependent; average effects in published literature are inflated by publication bias (PER-001).
- Effects that survive bias correction and large syntheses: anchoring, loss aversion (as a coefficient near 2), the peak-end rule for retrospective judgement, default effects, and left-digit price perception (PER-002, PER-009, PER-013, PER-008, PER-004).
- Effects that are small, fragile or display-dependent: decoy/attraction, choice overload, just-below prices on purchase, social-norm messages (PER-003, PER-007, PER-004, PER-006).
- Effects with thin or no independent replication found: endowed progress, goal gradient in consumer settings (PER-011, PER-012). Reciprocity is well quantified for survey incentives (prepaid beats promised) but untested on web pages (PER-016).
- The Zeigarnik memory claim failed a 2025 meta-analysis; the resumption tendency (Ovsiankina effect) holds (PER-014).
- Five common design myths (7±2 menus, 8-second attention, 3-click rule, "users don't scroll", 400 ms as a hard rule) are unsupported in their popular form (PER-017 to PER-021).
- Laws of UX content is licensed Creative Commons Attribution-NonCommercial-NoDerivatives 4.0 (CC BY-NC-ND 4.0): link or summarise only, never adapt (PER-022).
- Method note: most papers were read at abstract or publisher-page level through the search tool; full texts behind paywalls were not read. Values below are those stated in abstracts or official pages.

## Findings

### PER-001 Nudge evidence base and publication bias
- **Rule:** Expect a persuasion technique to have a small or zero effect on a real page unless the project's own data shows otherwise; never promise a lift size from literature.
- **Why:** Published academic nudge effects are inflated by selective publication and low statistical power; at-scale trials show much smaller effects.
- **When it flips:** Some individual techniques (defaults, PER-008) show large effects even after scrutiny; heterogeneity means some nudges work in some contexts.
- **Values:** Academic journals: average 8.7 percentage points (pp) take-up effect (33.5% over control); government Nudge Unit trials: 1.4 pp (8.1%) across 126 randomised controlled trials (RCTs) and over 23 million people (S-04). Selective publication plus low power explains about 70% of the gap in the published version (S-04). Mertens et al. 2022 pooled d = 0.43 (as reported by S-06; Mertens not opened); after bias correction Maier et al. found no overall evidence for nudging, with sensitivity estimates as low as d = 0.08 (S-03). Authors later clarified the Bayes factor is undecided, not evidence against nudging, and estimated 21.5% of academic nudge effects exceed d = 0.3 after correction (S-06).
- **Support/status:** n/a.
- **Evidence:** S-03 (T2, pre-window foundational: still the reference reanalysis), S-04 (T2, pre-window foundational: canonical at-scale comparison), S-06 (T3, author rejoinder); `conflicting` (see Conflicts).
- **Confidence:** high, three independent analyses agree on inflation, differ only on how much remains.
- **Reuse:** S-03 adopt (CC BY 4.0); S-04 summarise-only; S-06 link.

### PER-002 Anchoring
- **Rule:** When a page shows a reference number (a list price, a plan price, a typical result), assume it will pull judgements toward it; show only reference numbers that are true and relevant.
- **Why:** Anchoring is one of the most robust judgement effects; the anchor need not be informative to shift estimates.
- **When it flips:** Effects shrink or vanish with incidental anchors, anchors on a different dimension, random numbers, incentives, debiasing and domain knowledge (S-12).
- **Values:** 2,601 effect sizes; high vs low anchors g = 0.825, 95% confidence interval (CI) 0.765 to 0.884, heterogeneity I² = 93.73%; remains large after extensive publication-bias adjustment (S-12, published version). Preprint version: d = 0.824 (S-12).
- **Support/status:** n/a.
- **Evidence:** S-12 (T2, Management Science); `single-source` meta-analysis, consistent with older replications not opened in this pass.
- **Confidence:** high, very large meta-analysis with bias correction and a preregistered meta-study (N = 1,968).
- **Reuse:** summarise-only.

### PER-003 Decoy (attraction) effect
- **Rule:** Do not add a dominated option to make another look better; in review, flag any plan or product that exists only to be inferior.
- **Why:** The attraction effect is real in stylised lab displays but fragile with realistic, multi-attribute presentations; as a build technique it is both unreliable and manipulative.
- **When it flips:** A genuinely useful smaller or larger option that some customers choose is not a decoy, even if it changes how others compare.
- **Values:** Frederick, Lee and Baskin found no attraction effect in several realistic studies and questioned its practical significance (S-10). A 2024 registered report found a robust attraction effect across conditions, with strength modulated by display order and format (S-11).
- **Support/status:** n/a; deliberately misleading option sets may fall under unfair commercial practice law (see per-02).
- **Evidence:** S-10 (T2, pre-window foundational), S-11 (T2); `conflicting`.
- **Confidence:** medium, existence in controlled displays is supported, real-page size is not.
- **Reuse:** summarise-only.

### PER-004 Charm pricing (just-below prices, left-digit bias)
- **Rule:** Use whatever price ending the business really charges; do not expect a just-below ending to rescue a weak offer, and never pair it with a fake reference price.
- **Why:** People partly read prices left to right and underestimate just-below prices, but the purchase effect is small and heterogeneous.
- **When it flips:** High-volume, price-sensitive field settings show large demand discontinuities at round numbers (S-17, S-18); premium or quality-signalling contexts may favour round prices [inference from S-16 moderators].
- **Values:** Preregistered meta-analysis (69 studies, 362 effects, N = 40,541): purchase g = 0.13 (CI 0.01 to 0.25); price image g = 0.28; perceived quality g = 0.00; underestimation g = 0.67; bias correction suggests smaller, sometimes non-significant true effects (S-16). Lyft field experiment with 21 million users found large demand discontinuities at whole-dollar prices (S-17). Supermarket scanner data (about 3,500 products, 25 chains) estimated substantial left-digit bias that firms underestimate (S-18).
- **Support/status:** n/a.
- **Evidence:** S-16 (T2), S-17 (T2, pre-window by one month), S-18 (T2, pre-window by two months); `verified`.
- **Confidence:** medium, lab and field evidence diverge on size.
- **Reuse:** S-16 adapt (Creative Commons licence, variant not stated on repository page; check before adapting); others summarise-only.

### PER-005 Scarcity and urgency
- **Rule:** Show stock, capacity or deadline information only when it is true, specific and verifiable at the moment shown; treat any generic or looping scarcity cue as a review signal.
- **Why:** Scarcity cues raise stated purchase intention on average, but the evidence is mostly intention, not behaviour, and fake cues are a named enforcement target (per-02).
- **When it flips:** Real constraints (a fixed-date event, limited seats) are information the user needs; hiding them would be the error.
- **Values:** Meta-analysis of 416 effect sizes from 131 studies: demand-based scarcity works best for utilitarian products, supply-based for experiences, time-based for high-involvement products (S-13). A 2023 extension meta-analysis exists (Ladeira et al., Psychology and Marketing; not opened beyond extract).
- **Support/status:** Fake countdown timers and false low-stock claims are enforcement targets in the EU (per-02, PER-104).
- **Evidence:** S-13 (T2, pre-window foundational: newest full meta-analysis opened); `single-source`.
- **Confidence:** medium, consistent direction but intention-based outcomes.
- **Reuse:** adapt with attribution, non-commercial, no derivatives (CC BY-NC-ND): summarise-only in practice.

### PER-006 Social proof (descriptive norms)
- **Rule:** Show real, attributable evidence of use (verified reviews, actual customer counts with a date) when the user faces uncertainty; never invent or inflate it.
- **Why:** Norm information helps when people do not know what is typical, but message-level effects on behaviour are small and may vanish after bias correction.
- **When it flips:** If the true number is small, showing it can backfire [inference]; omit rather than inflate.
- **Values:** Preregistered meta-analysis of 89 RCTs (n = 85,759) in health behaviour: small effect, d = 0.16 (CI 0.11 to 0.22) per author repository and article text; LSE repository abstract states d = 0.1 (CI 0.09 to 0.19); effect disappeared after robust Bayesian adjustment for publication bias (S-21).
- **Support/status:** Fake reviews and fake social proof are regulated (per-02).
- **Evidence:** S-21 (T2); `single-source` for commercial web contexts (health domain only).
- **Confidence:** low for commerce, domain transfer is untested in this pass.
- **Reuse:** adopt (CC BY 4.0).

### PER-007 Choice overload
- **Rule:** Reduce or structure options when choices are complex, preferences are unformed or users want to decide quickly; keep full assortments when users are experts or browsing.
- **Why:** The average effect of more options is near zero, but four moderators reliably produce overload.
- **When it flips:** Familiar categories, clear preferences, good filtering: more options can help.
- **Values:** 2010 meta-analysis (63 conditions, 50 experiments, N = 5,036): mean effect virtually zero, high variance (S-09). 2015 meta-analysis (99 observations, N = 7,202): significant effect once moderators are included; moderators are choice-set complexity, decision-task difficulty, preference uncertainty and an effort-minimising goal (S-08).
- **Support/status:** n/a.
- **Evidence:** S-08, S-09 (T2, pre-window foundational: no newer meta-analysis opened); `conflicting` on the average, agreeing on moderators.
- **Confidence:** medium, moderator story is consistent; no in-window synthesis found.
- **Reuse:** summarise-only.

### PER-008 Default effect
- **Rule:** Pre-select an option only when it is the choice most users in this context would make with full information and it is easy to change; never pre-select add-ons, consent or paid upgrades.
- **Why:** Defaults work through endorsement, ease and endowment, so they carry the designer's responsibility.
- **When it flips:** In consent to data processing and paid extras, a pre-selected default is legally and ethically wrong (per-02).
- **Values:** 58 studies, pooled n = 73,675: d = 0.68 (CI 0.53 to 0.83); large variation, some null or negative; stronger in consumer domains and when perceived as endorsement or endowment (S-07).
- **Support/status:** Pre-ticked consent is not valid consent under EU data protection law [inference; regulatory text not opened in this file].
- **Evidence:** S-07 (T2, pre-window foundational); `single-source` meta-analysis.
- **Confidence:** high for existence, medium for size (no bias-corrected update found).
- **Reuse:** summarise-only.

### PER-009 Loss aversion
- **Rule:** Frame consequences accurately; you may state a real cost of not acting, but do not manufacture losses (expiring "bonuses", invented penalties).
- **Why:** Losses weigh roughly twice as much as equal gains on average across disciplines.
- **When it flips:** Small stakes and routine transactions show weaker asymmetry [inference]; some critics argue loss aversion is context-specific (not opened in this pass).
- **Values:** 607 estimates from 150 articles: mean coefficient 1.955, 95% probability interval 1.820 to 2.102; few design characteristics correlate with estimates (S-02).
- **Support/status:** n/a.
- **Evidence:** S-02 (T2); `single-source` meta-analysis.
- **Confidence:** high, large interdisciplinary synthesis.
- **Reuse:** summarise-only.

### PER-010 Endowment effect
- **Rule:** Free trials and "your saved items" create a sense of ownership; use them to let users evaluate, not to trap; make ending equally easy.
- **Why:** Owners value items more than non-owners, but the effect is not a simple consequence of loss aversion and depends on context.
- **When it flips:** Effect fails to appear in some field settings (S-15 discussion; a Halloween field study found none, extract only).
- **Values:** Four incentivised representative surveys of 4,000 US adults replicated the willingness-to-accept versus willingness-to-pay gap for lotteries, but it was not correlated with loss aversion for risky prospects (S-15).
- **Support/status:** Subscription traps are regulated (per-02).
- **Evidence:** S-15 (T2, pre-window by 11 months); `single-source`.
- **Confidence:** medium, robust gap, contested mechanism.
- **Reuse:** summarise-only.

### PER-011 Endowed progress
- **Rule:** Show real progress the user has made; do not grant artificial "head-start" progress without a true reason.
- **Why:** Original studies found artificial advancement increases completion, and the effect needed a stated reason, even a specious one, which is a manipulation signal.
- **When it flips:** Progress that reflects real completed steps (profile already filled from an import) is honest.
- **Values:** Car-wash field study (300 cards) and four further studies; effect depended on offering a reason for the endowment (S-19).
- **Support/status:** n/a.
- **Evidence:** S-19 (T2 via university press release, pre-window foundational); `single-source`; a targeted search on 2026-12-01 ("endowed progress" with replication terms) returned no direct or conceptual replication.
- **Confidence:** low, single research team, no replication located.
- **Reuse:** summarise-only.

### PER-012 Goal-gradient effect
- **Rule:** Show accurate distance to a goal the user chose; avoid inventing goals to drive engagement.
- **Why:** Effort increases as a goal nears; this mechanism also powers streaks and engagement loops (per-02).
- **When it flips:** Goals the user did not choose (platform-set streaks) shift from help to pressure.
- **Values:** Café reward programme: purchase frequency rose near the free reward; a 12-stamp card with 2 bonus stamps was completed faster than a 10-stamp card (S-20).
- **Support/status:** n/a.
- **Evidence:** S-20 (T2, pre-window foundational); `single-source`; a 2024 restaurant-loyalty study proposes a nonlinear gradient (extract only).
- **Confidence:** medium, classic field data, few replications located.
- **Reuse:** summarise-only.

### PER-013 Peak-end rule
- **Rule:** Invest in the hardest moment and the final moment of a flow (error recovery, confirmation); do not use it to hide a bad middle.
- **Why:** Retrospective evaluations weight peak and end episodes heavily; duration is largely neglected.
- **When it flips:** For decisions based on itemised facts (price comparison), people use totals, not memory [inference].
- **Values:** 174 effect sizes: peak-end effect on retrospective evaluations r = 0.581 (CI 0.487 to 0.661), robust across boundary conditions, comparable to the overall average; duration effect essentially nil (S-14).
- **Support/status:** n/a.
- **Evidence:** S-14 (T2, pre-window foundational); `single-source` meta-analysis.
- **Confidence:** high, large meta-analysis.
- **Reuse:** summarise-only.

### PER-014 Zeigarnik effect
- **Rule:** Do not claim that unfinished tasks are better remembered; you may rely on the tendency to resume interrupted tasks (save progress, offer "continue where you left off").
- **Why:** A 2025 meta-analysis found no memory advantage but a general tendency to resume.
- **When it flips:** Never use open loops as artificial cliffhangers in commercial flows; that is a review signal.
- **Values:** No memory advantage for unfinished tasks; resumption (Ovsiankina effect) general; moderators include experimenter authority and task involvement (S-01).
- **Support/status:** n/a.
- **Evidence:** S-01 (T2); `verified`; contradicts the Laws of UX summary (S-30).
- **Confidence:** high, the only meta-analysis of the effect.
- **Reuse:** summarise-only (licence not stated in accessed record).

### PER-015 Curiosity gap
- **Rule:** Write headlines and calls to action that say concretely what the user gets; use partial information only when the full value cannot fit.
- **Why:** Vague headlines help only when surrounding headlines are already too concrete; question-style clickbait lowers credibility.
- **When it flips:** In a feed of very concrete items, a slightly less concrete headline can increase clicks (S-22).
- **Values:** Registered report with a meta-analysis of 8,977 headline experiments: curvilinear relationship between concreteness and clickthrough (S-22).
- **Support/status:** n/a.
- **Evidence:** S-22 (T2, Scientific Reports, year not shown in accessed page); `single-source`.
- **Confidence:** medium, large data but one team.
- **Reuse:** summarise-only.

### PER-016 Reciprocity
- **Rule:** When giving something to prompt a response, give it first and without conditions, and keep it modest; do not frame gated content or "gifts" as creating an obligation.
- **Why:** The best-quantified reciprocity evidence comes from survey incentives: unconditional prepaid incentives outperform promised (conditional) ones, consistent with a reciprocity norm.
- **When it flips:** Very large incentives may raise suspicion about the sender's intentions (S-33 discussion); conditional "free" offers that require data are not reciprocity but an exchange and must be described as such.
- **Values:** Meta-analysis of 55 experiments in 40 reports (household surveys): prepaid incentives in mail surveys had the largest per-dollar impact; promised incentives had small effects; sponsor type did not matter (S-32). Authors' presentation of the model: a 1 US dollar (2012) prepaid mail incentive predicted about +6 percentage points response, 5 US dollars about +16; promised phone incentives about +1 to +4 (S-32). A 2024 Federal Reserve working paper on the Survey of Consumer Finances found unconditional prepaid incentives particularly effective relative to conditional post-paid ones (S-33).
- **Support/status:** n/a.
- **Evidence:** S-32 (T2, pre-window foundational: main dose-response meta-analysis), S-33 (T2, in window); `verified` for surveys; no web-page or marketing-context meta-analysis found.
- **Confidence:** medium for surveys, low for transfer to web pages.
- **Reuse:** summarise-only.

### PER-017 Myth: 7±2 items in menus
- **Rule:** Size navigation by the information structure and labelling clarity, not by a count of seven.
- **Why:** Visible menus rely on recognition, not recall, so the short-term memory limit does not apply.
- **When it flips:** When users must remember items across screens (codes, steps not visible), keep the load to a few chunks.
- **Values:** Miller 1956 concerned immediate memory; Nielsen Norman Group (NN/g) states there are no usability gains from capping menus at seven (S-28).
- **Support/status:** n/a.
- **Evidence:** S-28 (T2); `single-source` in this pass.
- **Confidence:** high, mechanism argument is uncontested.
- **Reuse:** link.

### PER-018 Myth: 8-second attention span
- **Rule:** Never cite an average human attention span; design for task relevance and scanning instead.
- **Why:** The figure has no traceable research source.
- **When it flips:** n/a.
- **Values:** The 2015 Microsoft Canada marketing report attributed the 12-to-8-second figures to "Statistic Brain", which could not provide a credible source (S-27).
- **Support/status:** n/a.
- **Evidence:** S-27 (news investigation, outside tiers; read via a university course reprint); `single-source`.
- **Confidence:** medium, citation trail is clear, but source tier is low.
- **Reuse:** link.

### PER-019 Myth: 3-click rule
- **Rule:** Measure findability and path clarity; accept more clicks when each step is clearly labelled.
- **Why:** Click count did not predict success or satisfaction.
- **When it flips:** Repeated back-button use signals failure regardless of count (S-26).
- **Values:** 44 users, 620 tasks: successful and failed click streams had the same distribution; some users went up to 25 clicks (S-26). NN/g: no published data supports the rule (S-25).
- **Support/status:** n/a.
- **Evidence:** S-25 (T2), S-26 (T3); both pre-window foundational; `verified`.
- **Confidence:** medium, one primary study, old.
- **Reuse:** link.

### PER-020 Myth: users don't scroll
- **Rule:** Put the answer to "what is this and is it for me" at the top; place supporting detail below with visible cues that more content exists.
- **Why:** Users scroll, but attention drops steeply below the first screen.
- **When it flips:** False floors (layouts that look complete) suppress scrolling.
- **Values:** 2018 eyetracking: 57% of viewing time above the fold, 74% in the first two screenfuls, 81% in the first three (S-24).
- **Support/status:** n/a.
- **Evidence:** S-24 (T2, pre-window foundational: newest NN/g scrolling study opened); `single-source`.
- **Confidence:** medium, desktop-era data, no newer study opened.
- **Reuse:** link.

### PER-021 Myth: Doherty threshold as a hard 400 ms rule
- **Rule:** Give visible feedback in the next frame after an interaction and target an Interaction to Next Paint (INP) of 200 ms or less at the 75th percentile; show progress for longer operations.
- **Why:** 400 ms comes from a 1982 IBM mainframe productivity paper; the current web standard is stricter and measured differently.
- **When it flips:** Never add artificial delay to raise perceived value; Laws of UX suggests this (S-31) and it conflicts with truthfulness.
- **Values:** INP good ≤ 200 milliseconds (ms); needs improvement > 200 to ≤ 500 ms; poor > 500 ms; measure at the 75th percentile of page loads by device class (S-29). Doherty and Thadani 1982 origin as described by S-31 (original not opened).
- **Support/status:** INP is a stable Core Web Vital (S-29).
- **Evidence:** S-29 (T1), S-31 (T3); `verified`.
- **Confidence:** high for INP values.
- **Reuse:** S-29 link (licence not stated in extract); S-31 link.

### PER-022 Laws of UX as a collection
- **Rule:** Cite the original research behind any "law", not the Laws of UX card; link to lawsofux.com only as a pointer.
- **Why:** The collection mixes robust psychophysics, contested effects and engineering aphorisms under one label, and its licence forbids derivatives.
- **When it flips:** n/a.
- **Values:** 30 entries listed on 2026-12-01 (S-30). Licence: CC BY-NC-ND 4.0, © Jon Yablonski 2026 (S-30).
- **Support/status:** n/a.
- **Evidence:** S-30, S-31 (T3); `verified`.
- **Confidence:** high, read directly.
- **Reuse:** link only (no derivatives; non-commercial).

### PER-023 Laws of UX classification
- **Rule:** Use this classification to decide how much weight a "law" can carry in a design argument.
- **Why:** Evidence differs by entry.
- **When it flips:** Reclassify when a newer synthesis appears.
- **Values:**
  - Supported by syntheses opened here: Peak-End Rule (PER-013); Goal-Gradient (PER-012, limited).
  - Contested or moderator-dependent: Choice Overload (PER-007); Doherty Threshold value (PER-021).
  - Misapplied or failed: Miller's Law as a menu cap (PER-017); Zeigarnik Effect memory claim (PER-014).
  - Engineering or design aphorisms, not empirical laws [inference]: Postel's Law, Tesler's Law, Occam's Razor, Pareto Principle, Parkinson's Law, Jakob's Law, Paradox of the Active User.
  - Classic perception and motor findings widely regarded as robust [inference; originals not opened]: Fitts's Law, Hick's Law, Gestalt grouping laws, Von Restorff Effect, Serial Position Effect.
  - Not assessed: Aesthetic-Usability Effect, Flow, Cognitive Load, Mental Model, Selective Attention, Working Memory, Cognitive Bias, Chunking.
- **Support/status:** n/a.
- **Evidence:** S-30 for the list; findings cited per entry; `[inference]` where marked.
- **Confidence:** medium overall, low for inferred rows.
- **Reuse:** n/a (classification is original to this file).

## Conflicts

| Claim | Position A + sources | Position B + sources | Better supported and why |
|---|---|---|---|
| Nudges work on average | Pooled academic effect d = 0.43 (Mertens 2022, via S-06) | No overall evidence after bias correction (S-03); at-scale effect 1.4 pp vs 8.7 pp academic (S-04) | B: two independent methods find heavy inflation; A's own sensitivity analysis allowed d = 0.08 |
| Decoy effect is practically useful | Robust attraction effect across conditions in a 2024 registered report (S-11) | No effect with realistic stimuli; practical significance questioned (S-10) | Both: exists in controlled displays, unreliable on real pages; do not build on it |
| Choice overload exists | Significant once moderators are modelled (S-08) | Mean effect virtually zero (S-09) | Moderator view (S-08): explains both; average is near zero |
| Zeigarnik memory advantage | Laws of UX states unfinished tasks are remembered better (S-30) | Meta-analysis finds no memory advantage (S-01) | B: meta-analysis vs unsourced summary |
| Social-norm effect size | d = 0.16 (S-21 article text) | d = 0.1 (S-21 LSE abstract) | Unresolved reporting inconsistency; both vanish after bias correction |
| Response time threshold | 400 ms (S-31) | INP ≤ 200 ms good (S-29) | B: current measured standard |

## Popular but unsupported

- "Add a decoy plan to sell the middle one": the decoy effect is fragile outside stylised lab displays (PER-003).
- "Prices ending in 9 boost sales": average purchase effect is small (g = 0.13) and shrinks after bias correction (PER-004).
- "Scarcity always converts": evidence is mainly self-reported intention, varies by scarcity type (PER-005).
- "Unfinished tasks stick in memory, so leave loops open": no memory advantage in meta-analysis (PER-014).
- "Humans have an 8-second attention span": untraceable figure (PER-018).
- "Every page within 3 clicks": no supporting data (PER-019).
- "Keep menus to 7 items": misapplication of a memory finding (PER-017).
- "Add delay to make results feel more valuable" (Laws of UX takeaway, S-31): conflicts with the plugin's truthfulness principle; not assessed as evidence here.

## Open questions

- Reciprocity on web pages (free tools, ungated content): search "free content gating conversion field experiment", "lead magnet reciprocity experiment".
- Endowed progress: no replication found on 2026-12-01; a preregistered replication would settle it. Check the FORRT replication atlas periodically.
- Choice overload in-window synthesis: search "choice overload meta-analysis 2024 2025".
- Default effects bias-corrected: search "default effect meta-analysis publication bias RoBMA".
- Loss aversion context-dependence critiques: search "Gal Rucker loss aversion critique" and newer responses.
- Mobile scrolling attention: search "eyetracking mobile scrolling attention 2024 study".
- Laws of UX rows marked [inference]: open each original paper (Fitts 1954, Hick 1952, Kurosu and Kashimura 1995) to verify.

## Sources

| S-ID | Title | Publisher/author | Published | Updated | Accessed | Tier | Licence | URL |
|---|---|---|---|---|---|---|---|---|
| S-01 | Interruption, recall and resumption: a meta-analysis of the Zeigarnik and Ovsiankina effects | Ghibellini, Meier; Humanities and Social Sciences Communications | 2025-07-01 | not shown | 2026-12-01 | T2 | not stated | https://ideas.repec.org/a/pal/palcom/v12y2025i1d10.1057_s41599-025-05000-w.html |
| S-02 | Meta-analysis of Empirical Estimates of Loss Aversion | Brown, Imai, Vieider, Camerer; Journal of Economic Literature 62(2) | 2024-06 | not shown | 2026-12-01 | T2 | not stated | https://www.aeaweb.org/doi/10.1257/jel.20221698 |
| S-03 | No evidence for nudging after adjusting for publication bias | Maier et al.; PNAS 119(31) | 2022-07-19 | not shown | 2026-12-01 | T2 (pre-window) | CC BY 4.0 | https://pmc.ncbi.nlm.nih.gov/articles/PMC9351501 |
| S-04 | RCTs to Scale: Comprehensive Evidence from Two Nudge Units | DellaVigna, Linos; NBER WP 27594, Econometrica 90(1) 2022 | 2020 / 2022 | not shown | 2026-12-01 | T2 (pre-window) | all rights reserved (short quotes allowed) | https://www.nber.org/papers/w27594 |
| S-06 | Rejoinder: No Evidence for Nudging After Adjusting for Publication Bias | Maier, Bartoš, Stanley; Bayesian Spectacles | not shown | not shown | 2026-12-01 | T3 | not stated | https://bayesianspectacles.org/rejoinder-no-evidence-for-nudging |
| S-07 | When and why defaults influence decisions: a meta-analysis of default effects | Jachimowicz et al.; Behavioural Public Policy 3(2) | 2019-11-21 | not shown | 2026-12-01 | T2 (pre-window) | not stated | https://www.cambridge.org/core/product/A79371F48A293EFEF457CE2735A6E273 |
| S-08 | Choice overload: A conceptual review and meta-analysis | Chernev, Böckenholt, Goodman; Journal of Consumer Psychology 25(2) | 2015-04 | not shown | 2026-12-01 | T2 (pre-window) | not stated | https://www.kellogg.northwestern.edu/academics-research/research/detail/2015/when-product-assortment-leads-to-choice-overload-a-conceptual/ |
| S-09 | Can there ever be too many options? A meta-analytic review of choice overload | Scheibehenne, Greifeneder, Todd; Journal of Consumer Research 37(3) | 2010 | 2023-03-14 (record) | 2026-12-01 | T2 (pre-window) | all rights reserved | https://archive-ouverte.unige.ch/unige:76440 |
| S-10 | The Limits of Attraction | Frederick, Lee, Baskin; Journal of Marketing Research 51 | 2014-08 | not shown | 2026-12-01 | T2 (pre-window) | all rights reserved | https://web2-bschool.nus.edu.sg/wp-content/uploads/media_rp/publications/tF83O1430805722.pdf |
| S-11 | Registered report: presentation factors influence the attraction effect | Hasan, Trueblood et al. | accepted 2024-06-26 | not shown | 2026-12-01 | T2 | not stated | https://par.nsf.gov/servlets/purl/10571075 |
| S-12 | Fifty Years of Anchoring Effects: A Theoretical Reintegration and Meta-Analysis | Schley, Weingarten; Management Science | not shown (preprint 2023) | not shown | 2026-12-01 | T2 | not stated | https://pubsonline.informs.org/doi/fpi/10.1287/mnsc.2023.03238 |
| S-13 | Scarcity tactics in marketing: A meta-analysis of product scarcity effects on consumer purchase intentions | Barton, Zlatevska, Oppewal; Journal of Retailing 98(4) | 2022-12 | not shown | 2026-12-01 | T2 (pre-window) | CC BY-NC-ND | https://pure.bond.edu.au/ws/portalfiles/portal/182976505/Scarcity_tactics_in_marketing.pdf |
| S-14 | All's well that ends (and peaks) well? A meta-analysis of the peak-end rule and duration neglect | Alaybek et al.; OBHDP 170 | 2022-05 | not shown | 2026-12-01 | T2 (pre-window) | not stated | https://ideas.repec.org/a/eee/jobhdp/v170y2022ics0749597822000334.html |
| S-15 | Willingness to Accept, Willingness to Pay, and Loss Aversion | Chapman, Dean, Ortoleva, Snowberg, Camerer; NBER WP 30836 | 2023-01 | not shown | 2026-12-01 | T2 (pre-window) | all rights reserved | https://nber.org/system/files/working_papers/w30836/w30836.pdf |
| S-16 | A meta-analysis on the effects of just-below versus round prices | Troll, Frankenbach, Friese, Loschelder; Journal of Consumer Psychology 34(2) | 2024-04 | registered 2024-04-24 | 2026-12-01 | T2 | Creative Commons (variant not stated) | https://universaar.uni-saarland.de/handle/20.500.11880/37531 |
| S-17 | Left-Digit Bias at Lyft | List, Muir, Pope, Sun; Review of Economic Studies 90(6) | 2023-11-01 | not shown | 2026-12-01 | T2 (pre-window) | not stated | https://researchportalplus.anu.edu.au/en/publications/left-digit-bias-at-lyft/ |
| S-18 | More Than a Penny's Worth: Left-Digit Bias and Firm Pricing | Strulov-Shlain; Review of Economic Studies 90(5) | 2023-10 | not shown | 2026-12-01 | T2 (pre-window) | not stated | https://www.ebsco.com/articles/business-and-management/0ee1b9fb-70dc-5999-94f1-cd34356f5f13/more-than-a-penny-s-worth-left-digit-bias-and-firm-pricing |
| S-19 | The Endowed Progress Effect (press release on Journal of Consumer Research article) | Nunes, Drèze; EurekAlert | 2006-03 | not shown | 2026-12-01 | T2 (pre-window) | not stated | https://www.eurekalert.org/news-releases/904084 |
| S-20 | The Goal-Gradient Hypothesis Resurrected | Kivetz, Urminsky, Zheng; Journal of Marketing Research 43 | 2006-02 | not shown | 2026-12-01 | T2 (pre-window) | not stated | https://business.columbia.edu/faculty/research/goal-gradient-hypothesis-resurrected-purchase-acceleration-illusionary-goal |
| S-21 | A systematic review and meta-analysis of the effectiveness of social norms messaging approaches for improving health behaviours in developed countries | Papakonstantinou, Flecke, Edmunds; Nature Human Behaviour 9(12) | 2025-09-22 | 2025-11-25 (repository) | 2026-12-01 | T2 | CC BY 4.0 | https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12727529/ |
| S-22 | When curiosity gaps backfire: effects of headline concreteness on information selection decisions | Aubin Le Quéré, Matias; Scientific Reports (via SSRC MediaWell) | not shown | not shown | 2026-12-01 | T2 | not stated | https://mediawell.ssrc.org/?p=515275 |
| S-24 | Scrolling and Attention | Nielsen Norman Group | 2018 | not shown | 2026-12-01 | T2 (pre-window) | all rights reserved | https://www.nngroup.com/articles/scrolling-and-attention/ |
| S-32 | How Much Gets You How Much? Monetary Incentives and Response Rates in Household Surveys (authors' slides; Public Opinion Quarterly 79(1) 2015) | Caporaso, Mercer, Cantor, Townsend | 2015 (paper); 2016 (slides) | not shown | 2026-12-01 | T2 (pre-window) | not stated | https://www.bls.gov/cex/workshop/2016/symposium/monetary-incentives-and-response-rates.pdf |
| S-33 | FEDS working paper 2024-023 on pre-paid incentives in the Survey of Consumer Finances (exact title not shown in accessed extract) | Board of Governors of the Federal Reserve System | 2024 | not shown | 2026-12-01 | T2 | not stated | https://FederalReserve.Gov/econres/feds/files/2024023pap.pdf |
| S-25 | The 3-Click Rule for Navigation Is False | Laubheimer; Nielsen Norman Group | 2019-08-11 | not shown | 2026-12-01 | T2 (pre-window) | all rights reserved | https://www.nngroup.com/articles/3-click-rule/ |
| S-26 | Testing the Three-Click Rule | Porter; UIE / Center Centre | 2003-04-16 | not shown | 2026-12-01 | T3 (pre-window) | not stated | https://articles.centercentre.com/?p=17 |
| S-27 | Busting the attention span myth (reprinted in course material) | Maybin; BBC World Service | 2017-03-10 | not shown | 2026-12-01 | outside tiers (news) | all rights reserved | https://internet.psych.wisc.edu/wp-content/uploads/532-Master/532-UnitPages/Unit-09/Goldfish_MythBusting.pdf |
| S-28 | Chunks and Chunking | Nielsen Norman Group | not shown | not shown | 2026-12-01 | T2 | all rights reserved | https://www.nngroup.com/articles/chunking/ |
| S-29 | Interaction to Next Paint (INP) | web.dev (Google) | 2022-05-06 | 2025-09-02 | 2026-12-01 | T1 | not stated in extract | https://web.dev/articles/inp |
| S-30 | Laws of UX (home) | Yablonski | not shown | © 2026 | 2026-12-01 | T3 | CC BY-NC-ND 4.0 | https://lawsofux.com/ |
| S-31 | Doherty Threshold | Yablonski; Laws of UX | not shown | © 2026 | 2026-12-01 | T3 | CC BY-NC-ND 4.0 | https://lawsofux.com/doherty-threshold/ |
