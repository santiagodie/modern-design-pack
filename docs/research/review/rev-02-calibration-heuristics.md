---
title: Calibrating an AI design reviewer, heuristic evaluation, and redesign regression checks
topic: How an AI model should review web design and UX reliably, and how to measure that reliability
file: rev-02-calibration-heuristics.md
covers: Building a labelled reference set and measuring agreement and run-to-run consistency (Q3), heuristic evaluation practice and severity scales (Q4), screenshot diffing and inventory diffing for redesigns (Q6)
not_here: Evidence on LLM/VLM judges, judge biases, vision limits (rev-01-llm-judge-biases.md); convergence metrics and AI-design markers (rev-03-convergence-ai-markers.md)
window: 2023-12-01..2026-12-01
generated: 2026-12-01
source_count: 12
---

## Summary

- Calibrate the reviewer against a small labelled reference set built with a fixed protocol: state the page task first, then critiques in standard, gap and fix form, then a rubric rating.
- Report chance-corrected agreement (Cohen's kappa, Scott's pi or Krippendorff's alpha), never raw percent agreement. Judges with high percent agreement can still score very differently.
- Set the target relative to how well experts agree with each other on the same items. For open-ended UI critique, expert agreement itself was only "slight" to "fair" (Fleiss' kappa 0.10 to 0.31).
- A reviewer at temperature 0 is not deterministic. Measure run-to-run agreement over repeated runs, and treat findings that appear in only some runs as lower confidence.
- Heuristic evaluation works by aggregating independent evaluators. Single evaluators find a minority of problems, and severity should be rated separately from discovery on Nielsen's 0 to 4 scale. This maps cleanly onto Floor, Reflex and Finish.
- For redesigns, combine three diffs: an accessibility-tree inventory diff (structure and content), a tolerance-based screenshot diff (visual change), and the blind pairwise review (quality). None of them alone answers "is it better".

## Findings

### REV-016 Build the reference set with a fixed annotation protocol
- **Rule:** Label each reference screen by first writing the main task the page supports. Then record each issue in three parts: the expected standard, the gap, and how to close it. Attach an element reference and a severity, and finish with rubric ratings broken into sub-dimensions.
- **Why:** UICrit collected 3,059 critiques on 983 screens with this protocol. It asks annotators to record the task first to force understanding before judging. It uses Sadler's standard, gap and fix format, and a rubric that splits quality into aesthetics and usability (learnability, efficiency) before an overall score. The same format made model feedback usable in a separate tool study.
- **When it flips:** For pure regression checks (did anything change), a full rubric is unnecessary; an inventory and screenshot baseline is enough.
- **Values:** 983 screens; 3,059 critiques; 7 annotators with 1 to 16 years of experience; aesthetics and usability ratings correlated at Pearson r = 0.875.
- **Support/status:** n/a
- **Evidence:** S-01 (T2, full text), S-02 (T2, full text). `verified`
- **Confidence:** high for the protocol; the dataset is mobile-only.
- **Reuse:** adapt the protocol (method description), summarise-only for dataset text; dataset itself on GitHub under its own licence (not checked).

### REV-017 Report chance-corrected agreement, not percent agreement
- **Rule:** When comparing the reviewer's labels with the reference set, report Cohen's kappa (two raters), Scott's pi, or Krippendorff's alpha (any number of raters, missing data, ordinal scales), and never percent agreement alone.
- **Why:** In a controlled judging study, judges with 80% or more percent agreement with humans still assigned scores 10 to 20 points apart. Chance-corrected coefficients separated the judges where percent agreement could not. Krippendorff's alpha generalises across any number of coders, any level of measurement (nominal, ordinal, interval and more), and incomplete data. This fits severity ratings on an ordinal scale with several reviewer runs.
- **When it flips:** Percent agreement is acceptable as a secondary, human-readable figure next to the coefficient.
- **Values:** GPT-4 Turbo kappa 84 and Llama-3 70B kappa 79 (scaled to 100) against human-human 96 in a clean task (version 2 of the paper); later versions report Scott's pi with the same conclusion.
- **Support/status:** n/a
- **Evidence:** S-14 (T2, GEM 2025, extract), S-15 (T2, Krippendorff's own method note, full text). `verified`
- **Confidence:** high.
- **Reuse:** summarise-only

### REV-018 Set the acceptance target relative to expert-expert agreement on the same items
- **Rule:** Measure agreement between two or more human experts on the reference set first, and accept the reviewer when its agreement with experts is close to the experts' agreement with each other, not when it hits a fixed number.
- **Why:** Open-ended UI critique is subjective. Three experts rating GPT-4 suggestions reached Fleiss' kappa 0.112 (accuracy) and 0.100 (helpfulness). Six experts rating critiques in UICrit reached 0.29, and annotators of model critiques 0.30 to 0.31. A generic threshold such as 0.8 would be unattainable even for humans on these items. In a clean factual task, by contrast, human-human agreement was 0.96, and the best judges still fell short.
- **When it flips:** For objective Floor items (contrast below threshold, missing alt text, overflow at 375 px), agreement should be near-perfect, and any disagreement is a defect in the checker or the labels.
- **Values:** Fleiss' kappa 0.100 to 0.31 among experts (open-ended UI critique); 0.46 among crowd raters in pairwise screenshot-to-code similarity; human-human 0.96 in a clean factual task.
- **Support/status:** n/a
- **Evidence:** S-01, S-02, S-03 (T2, full text), S-14 (T2, extract). `verified`
- **Confidence:** high that expert agreement is low; medium on the exact policy, which is [inference].
- **Reuse:** summarise-only

### REV-019 Measure run-to-run consistency and treat unstable findings as lower confidence
- **Rule:** Run the reviewer on each reference item several times with identical inputs. Report the share of items where all runs agree on the parsed finding and severity. Keep a finding as Floor only if it appears in every run or is backed by a measurement.
- **Why:** Five LLMs configured for determinism (temperature 0) showed accuracy variations of up to 15% across 10 identical runs, and best-to-worst gaps up to 70%. Raw outputs were rarely identical. Parsed answers were more stable but rarely 100% stable. The authors propose total agreement rate at N runs (TARa@N for parsed answers, TARr@N for raw text).
- **When it flips:** Measurement-backed findings (contrast ratio, overflow) do not need repetition; their stability comes from the tool.
- **Values:** accuracy variation up to 15%; best-worst gap up to 70%; 10 runs, 8 tasks, 5 models.
- **Support/status:** n/a
- **Evidence:** S-16 (T2 preprint, extract; revised 2025-04-02). `single-source`
- **Confidence:** medium. Measured on benchmark multiple-choice tasks, not design review; the direction transfers [inference].
- **Reuse:** summarise-only

### REV-020 Map severity onto Floor, Reflex and Finish with Nielsen's 0 to 4 scale
- **Rule:** Rate each confirmed issue on 0 to 4 and map 4 (catastrophe, fix before release) and any legal, accessibility, security or truthfulness failure to Floor. Map 3 (major) and 2 (minor) to Reflex or Finish depending on whether the issue is a model default the author may keep with a reason. Map 1 (cosmetic) to Finish. Drop 0 (not a problem).
- **Why:** NN/g's 0 to 4 scale runs from "not a usability problem" through cosmetic, minor and major to "usability catastrophe: imperative to fix before release". Severity ratings exist to allocate fixing effort and to signal whether release is advisable. [inference] The Floor, Reflex and Finish tiers need the same separation, plus the plugin's non-negotiable categories, which are not usability-severity questions.
- **When it flips:** A legal or accessibility failure is Floor even when its usability severity for most users is low.
- **Values:** 0 to 4 scale.
- **Support/status:** pre-window (foundational): the NN/g severity scale is the canonical version still in use and has not been replaced.
- **Evidence:** S-17 (T2, extract). `single-source`
- **Confidence:** high for the scale; the tier mapping is [inference].
- **Reuse:** link

### REV-021 Rate severity in a separate pass, after discovery, independently
- **Rule:** First collect all candidate findings, then rate severity in a separate pass over the complete merged list. When using several reviewer runs or models, have each rate independently and use the mean.
- **Why:** NN/g notes that evaluators give poor severity estimates while focused on finding problems. Each evaluator sees only a subset of problems, so ratings should be collected afterwards on the complete list, independently. A single evaluator's severity ratings are too unreliable to trust. The mean of three evaluators is satisfactory for many practical purposes.
- **When it flips:** For measured Floor items, severity is fixed by the rule, not by rating.
- **Values:** 3 evaluators' mean satisfactory; about 30 minutes for a human severity pass.
- **Support/status:** pre-window (foundational).
- **Evidence:** S-17 (T2, extract), S-19 (T2, extract). `verified`
- **Confidence:** high for human evaluators; applying it to model runs is [inference].
- **Reuse:** link

### REV-022 Aggregate several independent review passes; never rely on one
- **Rule:** Run several independent passes with different focuses or instances, merge them, and deduplicate. Do not let passes see each other's output before they finish.
- **Why:** In the original heuristic evaluation experiments, individual evaluators found only 20% to 51% of known problems. Aggregates of three to five evaluators did "rather well". NN/g stresses that the point of multiple evaluators is independent observations, so they should not influence each other. The model-vs-expert comparison (rev-01, REV-003) shows the same complementarity between model and human passes.
- **When it flips:** n/a
- **Values:** single-evaluator yield 20% to 51%; aggregate of 3 to 5 evaluators recommended.
- **Support/status:** pre-window (foundational).
- **Evidence:** S-18 (T2, CHI 1990, extract), S-19 (T2, extract). `verified`
- **Confidence:** high for humans; diversity between model passes is likely lower than between people [inference].
- **Reuse:** summarise-only

### REV-023 Run automated checks first and pass their results as facts
- **Rule:** Run an accessibility engine and layout measurements before the model review. Report definite engine failures directly as Floor, and send only "incomplete" or "needs review" items to the model or human review.
- **Why:** Deque describes axe-core as returning no false-positive errors. That is a vendor claim, not independently verified here. It marks uncertain cases (gradients, pseudo-element backgrounds, overlaps, text moved off-screen) for manual review rather than guessing. The CHI 2024 study found model feedback strongest on checks computable from layout data. That suggests computing them is cheaper and more reliable than asking.
- **When it flips:** When the project cannot run a browser (static mockup only), the model must review visually, and findings cannot be Floor without measurement.
- **Values:** none
- **Support/status:** n/a
- **Evidence:** S-21 (T2, extract), S-02 (T2, full text). `verified`
- **Confidence:** medium. The "no false positives" claim is the vendor's.
- **Reuse:** link

### REV-024 Use screenshot diffs to detect change, with explicit tolerances per viewport
- **Rule:** Capture baseline screenshots at each review viewport (375, 768, 1024, 1440 px), compare later builds with a pixel-diff tool that has a per-pixel threshold and a maximum count or ratio of differing pixels, and report diffs as "changed regions", not as defects.
- **Why:** Playwright Test generates reference screenshots on first run and compares later runs. It uses the pixelmatch library, with a per-pixel threshold and an acceptable count of differing pixels (maxDiffPixels). It can apply a stylesheet during capture (stylePath) to hide volatile regions, and the docs move the mouse out of view before capture to avoid hover states.
- **When it flips:** For an intentional redesign, nearly everything changes; the pixel diff then only locates changes, and the inventory diff (REV-025) carries the regression signal.
- **Values:** defaults: maxDiffPixels unset; per-pixel threshold value not confirmed from the T1 docs extract (see Open questions).
- **Support/status:** Playwright Test feature, documented at playwright.dev.
- **Evidence:** S-23 (T1, extract). `single-source`
- **Confidence:** high for capability; medium for defaults.
- **Reuse:** link

### REV-025 Diff accessibility-tree inventories to catch dropped or renamed content and controls
- **Rule:** Record a structural inventory of each page before and after (roles, accessible names, heading levels, links and their targets, form controls). Diff it, and treat a removed or renamed element as a finding unless the brief says it was intended.
- **Why:** Playwright's ARIA snapshots serialise the accessibility tree as YAML (role, name, attributes such as level or pressed). Templates can be generated from the page and stored. Comparison is order-sensitive, and matching can be partial or exact (children set to "equal"). This gives a structural diff that pixel comparison cannot. A heading that changes level, or a link that loses its URL, can look identical.
- **When it flips:** Content that is meant to change (prices, dates, user names) should be matched with regular expressions or excluded.
- **Values:** none
- **Support/status:** Playwright Test feature, documented at playwright.dev.
- **Evidence:** S-24 (T1, extract). `single-source`
- **Confidence:** high.
- **Reuse:** link

### REV-026 Never let a regression diff or a pairwise win stand in for the review
- **Rule:** Report the three signals separately for redesigns: what changed (pixel diff), what was added or lost (inventory diff), and which version is better on stated criteria (blind, order-swapped pairwise review).
- **Why:** Pixel diffs measure change, not quality. Pairwise judges are subject to position and refinement-aware bias (rev-01, REV-008 and REV-009). Human raters in Design2Code weighted layout and colour while ignoring text errors, so a version can "win" while dropping content.
- **When it flips:** n/a
- **Values:** none
- **Support/status:** n/a
- **Evidence:** S-03 (T2, full text), S-23, S-24 (T1, extract). `verified` for the components; the combined protocol is [inference].
- **Confidence:** medium.
- **Reuse:** summarise-only

## Conflicts

| Claim | Position A + sources | Position B + sources | Better supported and why |
|---|---|---|---|
| Which coefficient to report | Cohen's kappa preferred over percent agreement (S-14 versions 1 to 5) | Scott's pi used in the final version (S-14 v6); Krippendorff's alpha generalises both (S-15) | All reject percent agreement. Use Krippendorff's alpha when there are more than two raters, ordinal severities or missing data. |
| A fixed agreement threshold (for example 0.8) is the bar | Commonly cited convention for alpha (not verified at T1, see Open questions) | Expert agreement on UI critique is 0.10 to 0.31 (S-01, S-02) | B. For subjective UI critique, benchmark against expert-expert agreement; reserve high fixed bars for objective Floor checks. |
| Number of evaluators | 3 to 5 evaluators recommended (S-18) | Later meta-analytic work argues the "magic number" is not general (CACM article, not opened in full, listed as lead) | A for planning; B is a caution that the count depends on interface complexity and evaluator expertise. |

## Popular but unsupported

- "Five evaluators find 75% (or 80%) of problems." These exact figures circulate in course slides and blogs. The opened primary (S-18) supports only that single evaluators find 20% to 51% and that aggregates of 3 to 5 do well. The 80% figure comes from usability testing (Virzi), not heuristic evaluation.
- "Kappa above 0.8 is the industry standard for LLM judges." No T1 or T2 source found that sets this for design review.
- "A clean pixel diff means no regression." Pixel tolerance hides small text and colour changes, and structural changes such as heading level can be invisible (S-24).

## Open questions

- Krippendorff's thresholds (rely on alpha at or above 0.800, tentative conclusions from 0.667) are widely attributed to Krippendorff (2004, 2013). The opened method note (S-15) does not contain them. Opening Krippendorff (2004), "Reliability in Content Analysis", Human Communication Research 30(3), would settle the exact wording.
- Landis and Koch (1977) kappa bands were not opened; they are pre-window and should be cited only after opening.
- The default per-pixel threshold that Playwright applies to pixelmatch is reported as 0.2 by third-party guides but was not visible in the T1 extract; open playwright.dev "Visual comparisons" and the API reference to confirm.
- No study found measuring run-to-run stability of LLM design critiques specifically (as opposed to multiple-choice answers).
- The CACM meta-analysis "Number of people required for usability evaluation" (cacm.acm.org) was seen only as an extract that did not include its conclusion.

## Sources

Read level: "full" means the whole document was fetched; "extract" means text was read from the primary page as returned by the search tool.

| S-ID | Title | Publisher/author | Published | Updated | Accessed | Tier | Licence | URL |
|---|---|---|---|---|---|---|---|---|
| S-01 | UICrit: Enhancing Automated Design Evaluation with a UI Critique Dataset (full) | Duan et al.; ACM UIST 2024 | 2024-07-11 | 2024-08-13 | 2026-12-01 | T2 | arXiv perpetual non-exclusive | https://arxiv.org/html/2407.08850v3 |
| S-02 | Generating Automatic Feedback on UI Mockups with Large Language Models (full) | Duan, Warner, Li, Hartmann; ACM CHI 2024 | 2024-03-19 | not shown | 2026-12-01 | T2 | CC BY 4.0 | https://arxiv.org/html/2403.13139v1 |
| S-03 | Design2Code: Benchmarking Multimodal Code Generation for Automated Front-End Engineering (full) | Si et al.; NAACL 2025 | 2024-03-05 | 2025-02-09 | 2026-12-01 | T2 | not stated | https://arxiv.org/pdf/2403.03163 |
| S-14 | Judging the Judges: Evaluating Alignment and Vulnerabilities in LLMs-as-Judges (extract) | Thakur, Choudhary, Ramayapally, Vaidyanathan, Hupkes; GEM 2025 | 2024-06-18 | 2025-08-18 (v6) | 2026-12-01 | T2 | not stated | https://arxiv.org/abs/2406.12624v6 |
| S-15 | Computing Krippendorff's Alpha-Reliability (full) | Klaus Krippendorff, University of Pennsylvania | 2011-01-25 (pre-window, foundational) | 2013-09-13 | 2026-12-01 | T2 | not stated | https://www.asc.upenn.edu/sites/default/files/2021-03/Computing%20Krippendorff%27s%20Alpha-Reliability.pdf |
| S-16 | Non-Determinism of "Deterministic" LLM Settings (extract) | Atil et al. | 2024-08-06 | 2025-04-02 (v5) | 2026-12-01 | T2 (preprint) | not stated | https://arxiv.org/abs/2408.04667v5 |
| S-17 | Severity Ratings for Usability Problems (extract) | Jakob Nielsen, Nielsen Norman Group | not shown (pre-window, foundational) | not shown | 2026-12-01 | T2 | all rights reserved [inference] | https://www.nngroup.com/papers/heuristic/severityrating.html |
| S-18 | Heuristic Evaluation of User Interfaces (abstract via DOI landing page) (extract) | Nielsen, Molich; ACM CHI 1990 | 1990-04 (pre-window, foundational) | n/a | 2026-12-01 | T2 | not stated | https://dx.doi.org/10.1145%2F97243.97281 |
| S-19 | How to Conduct a Heuristic Evaluation (extract) | Nielsen Norman Group | not shown | not shown | 2026-12-01 | T2 | all rights reserved [inference] | https://www.nngroup.com/articles/how-to-conduct-a-heuristic-evaluation/ |
| S-21 | Elements must meet minimum color contrast ratio thresholds (axe 4.8) (extract) | Deque University | not shown | not shown | 2026-12-01 | T2 | all rights reserved [inference] | https://dequeuniversity.com/rules/axe/4.8/color-contrast |
| S-23 | Visual comparisons (extract) | Playwright (Microsoft) | not shown | not shown | 2026-12-01 | T1 | not stated | https://playwright.dev/docs/test-snapshots |
| S-24 | Snapshot testing (ARIA snapshots) (extract) | Playwright (Microsoft) | not shown | not shown | 2026-12-01 | T1 | not stated | https://playwright.dev/docs/aria-snapshots |
