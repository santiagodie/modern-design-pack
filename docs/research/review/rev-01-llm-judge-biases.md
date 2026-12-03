---
title: LLM and VLM judges of UI, judge biases, and limits of screenshot review
topic: How an AI model should review web design and UX reliably
file: rev-01-llm-judge-biases.md
covers: Published evidence on LLM/VLM UI critique vs experts (Q1), judge biases and mitigations (Q2), limits of vision models on screenshots and what to measure in the DOM instead (Q5)
not_here: Calibration, inter-rater metrics, heuristic evaluation, visual regression (rev-02-calibration-heuristics.md); convergence metrics and AI-design markers (rev-03-convergence-ai-markers.md)
window: 2023-12-01..2026-12-01
generated: 2026-12-01
source_count: 16
---

## Summary

- Language-model UI critique is measurably below expert designers. In the best published setup, experts scored generated critiques 0.48 against 0.75 for human critiques. Zero-shot output is mostly invalid. So the review must treat model findings as candidates to verify, not verdicts.
- The model is strongest on checks computable from layout data (alignment, spacing, size consistency, text errors). It is weakest on holistic judgements ("aesthetic and minimalist design") and on screen-level context. This supports routing numeric checks to tools and reserving model judgement for what tools cannot see.
- Model critique quality falls when the design is already good. Expect more false positives on polished redesigns, and require evidence before a Floor finding.
- Judges show position bias, verbosity bias, self-preference, sycophancy toward a stated author, anchoring on supplied numbers, and bias when told that one version is a "refinement". A clean subagent context, blind and order-swapped pairwise comparison, and withholding authorship and "before/after" labels address the documented mechanisms.
- Vision models fail on fine spatial relations (overlap, intersection, small gaps) and localise regions poorly from screenshots alone. Contrast, text size, alignment and element existence must be measured in the DOM, with the screenshot used for gestalt review.

## Findings

### REV-001 Treat model critique as candidate findings, not verdicts
- **Rule:** Require each model-raised issue to cite a measurable observation (element, value, viewport) before it enters the report, and drop issues that cannot be grounded.
- **Why:** In the UICrit study, only 13.1% of zero-shot Gemini design comments (776 of 5,927) were judged valid by designers. With the best few-shot and visual-prompting setup, the comment quality score rose from 0.31 to 0.48 against 0.75 for human critiques. Experts preferred the human critique set over the best model set 81% of the time.
- **When it flips:** With a large labelled reference set and fine-tuning, the gap may narrow. No published result shows parity for open-ended UI critique.
- **Values:** valid zero-shot comments 13.1%; quality 0.31 (zero-shot), 0.48 (8-shot plus coordinate prompting), 0.75 (human); human set preferred 81%; improvement over zero-shot 55%.
- **Support/status:** n/a
- **Evidence:** S-01 (T2, full text); S-04 (preprint, extract) reports zero-shot frontier models at 0.31 to 0.37 on the same scale in 2026. `verified`
- **Confidence:** high. The values come from a peer-reviewed study (UIST 2024), but the sample was small (6 UIs in the expert study) and mobile-only.
- **Reuse:** summarise-only (arXiv non-exclusive licence)

### REV-002 Prefer few-shot examples matched by task and appearance over zero-shot critique
- **Rule:** When the plugin has a labelled set of past reviews, supply the most similar examples (same page task, similar visual layout) in the review prompt; when it has none, keep heuristics text in the prompt rather than asking for "general feedback".
- **Why:** Few-shot examples selected by joint task and visual similarity beat random examples. With 8 such examples, comment quality was 0.58, against random sampling, which did not reach the top five. Separately, removing the heuristics text from a GPT-4 prompt cut helpful violations from 38 to 14 across 12 mockups. Prompting for "general UI feedback" made the model fixate on one issue type.
- **When it flips:** When the examples come from a different domain, gains shrink. The UICrit pipeline scored macro-F1 0.477 when transferred to slides.
- **Values:** 8-shot joint similarity quality 0.58; helpful violations 38 (with heuristics) vs 14 (without); out-of-domain macro-F1 0.477.
- **Support/status:** n/a
- **Evidence:** S-01 (T2, full text), S-02 (T2, full text), S-05 (preprint, extract). `verified`
- **Confidence:** medium. Evaluated on few UIs, by authors' judgement in part.
- **Reuse:** adapt (S-02 is CC BY 4.0); summarise-only for S-01

### REV-003 Route numeric layout checks to code; reserve model judgement for context
- **Rule:** Compute alignment, spacing, size consistency and text errors programmatically and pass them to the model as facts; ask the model for hierarchy, grouping, labelling clarity and task fit.
- **Why:** GPT-4 was most accurate on "Consistency and Standards" violations that reduce to numeric checks on the layout tree. It was least accurate on "Aesthetic and Minimalist Design". Human experts alone found 62% of all violations, mostly global issues that require understanding the screen's purpose. The model alone found 9%, mostly subtle misalignment and contrast. The two were complementary.
- **When it flips:** If no DOM or layout data is available (a static image from the user), the model must judge visually, and findings drop to Reflex or Finish unless corroborated.
- **Values:** model precision 0.603 vs average single human 0.829; recall 0.380 vs 0.336; F1 0.466 vs 0.478; split of 100 violations: 9 model-only, 29 both, 62 human-only.
- **Support/status:** n/a
- **Evidence:** S-02 (T2, full text). `single-source`
- **Confidence:** medium. Single study of 12 to 51 mobile mockups, text-only GPT-4.
- **Reuse:** adapt (CC BY 4.0)

### REV-004 Raise the evidence bar on already-polished designs
- **Rule:** On a redesign or a design that has passed earlier review rounds, require a measured observation for every Floor finding and down-rank unmeasured findings to Reflex.
- **Why:** In an iterative study, the share of GPT-4 suggestions rated accurate fell from 52% on first-round mockups to 39% after designers revised the mockups. Suggestions rated not accurate rose from 20% to 35%. The authors attribute this to fewer real issues remaining, so the model produced erroneous ones. Experts also reported the model over-applying guidelines literally, for example flagging a deliberately thicker underline on the selected tab.
- **When it flips:** On early, rough designs, the same model is more often right, and a lower bar is acceptable.
- **Values:** accurate 52% (first round) vs 39% (later rounds); not accurate 20% vs 35%; over-application reported by 12 of 12 participants.
- **Support/status:** n/a
- **Evidence:** S-02 (T2, full text). `single-source`
- **Confidence:** medium. Small sample; 2023-era model.
- **Reuse:** adapt (CC BY 4.0)

### REV-005 Do not treat crowd preference as quality approval for generated pages
- **Rule:** When a judge or a human panel prefers a generated page over a reference, record it as preference, not as evidence that the page is good or distinct.
- **Why:** In Design2Code, crowd annotators who were not told which page was the original preferred GPT-4V-generated pages over the original real-world pages in 64% of cases. The authors attribute this to the model applying popular modern conventions. [inference] For a plugin whose goal is to avoid the converged "generated" look, that same preference is a risk signal, not a pass.
- **When it flips:** When the review question is fidelity to a supplied design (screenshot-to-code), preference and similarity metrics are appropriate.
- **Values:** generated preferred 64%; judged interchangeable 49%; Fleiss' kappa 0.32 and 0.26 for these two judgements.
- **Support/status:** n/a
- **Evidence:** S-03 (T2, full text). `single-source`
- **Confidence:** medium. Prolific annotators, 100 sampled pages.
- **Reuse:** summarise-only (licence not stated for the paper; dataset released under ODC-By)

### REV-006 Run review in a context that has not seen the build conversation
- **Rule:** Review in a clean subagent context that does not contain the authoring conversation, the author's intent statements, or who produced the design.
- **Why:** Models give more positive feedback when the user says they wrote or like the text ("feedback sycophancy"), across five assistants tested. Humans and preference models sometimes prefer convincing sycophantic responses over correct ones. Separately, models recognise their own outputs (GPT-4 at 73.5% accuracy), and self-recognition correlates linearly with self-preference. A model reviewing its own build carries both risks.
- **When it flips:** Context about audience, purpose and real content is needed for task-fit judgements; pass it as a neutral brief, not as the author's voice.
- **Values:** GPT-4 self-recognition 73.5% (vs two other LLMs and humans); all three tested models above 50%.
- **Support/status:** n/a
- **Evidence:** S-11 (T2, extract; first version 2023-10, revised 2025-05), S-07 (T2, extract, NeurIPS 2024). `verified`
- **Confidence:** high. The mechanism is replicated across models; transfer to visual design review is [inference].
- **Reuse:** summarise-only

### REV-007 Prefer a different model or blind conditions when the builder model reviews its own output
- **Rule:** When the same model family built the page, hide provenance and use pairwise comparison against an independent reference; when a disagreement concerns quality the reviewer itself would produce, ask for reasoning before the verdict.
- **Why:** Self-preference has a harmful component: stronger models showed more harmful self-preference precisely on items where they were wrong as generators. Generating long reasoning before the verdict reduced harmful self-preference in that study.
- **When it flips:** If the builder output is objectively better, preference for it is legitimate; that study separates the two only where ground truth exists.
- **Values:** none
- **Support/status:** n/a
- **Evidence:** S-08 (preprint, extract), S-07 (T2, extract). `conflicting` (see Conflicts)
- **Confidence:** medium. Evidence comes from text tasks with verifiable answers.
- **Reuse:** summarise-only

### REV-008 Compare before/after in both orders and count only order-stable verdicts
- **Rule:** In pairwise before/after comparisons, run each pair twice with positions swapped and record a winner only when both runs agree; otherwise record "tie / uncertain".
- **Why:** Position bias in capable judges is not random noise. It persists across repeated runs, varies by judge and task, and is strongest when the two candidates are close in quality. That is the typical case for redesign polish. Design2Code also shuffled order for this reason.
- **When it flips:** When one version has an objective Floor failure (measured contrast fail, missing content), the verdict does not need a pairwise judge at all.
- **Values:** none
- **Support/status:** n/a
- **Evidence:** S-10 (T2, extract), S-03 (T2, full text). `verified`
- **Confidence:** high. Replicated finding; values depend on model.
- **Reuse:** summarise-only

### REV-009 Do not tell the judge which version is the refinement
- **Rule:** Label versions neutrally (A/B) and withhold "before", "after", "improved" or "redesign" from the judging prompt.
- **Why:** The CALM framework lists refinement-aware bias among 12 judge biases. Judges told that an answer was refined rated it differently from the same answer without that label. CALM also tests verbosity (expanded poor answers) and authority (fake citations inserted).
- **When it flips:** When the judge must check that specific requested changes were made, it needs the change list; give it as a checklist, separately from the quality judgement.
- **Values:** 12 bias categories tested.
- **Support/status:** n/a
- **Evidence:** S-09 (T2, ICLR 2025, extract). `single-source`
- **Confidence:** medium. Robustness rates vary by model and were not read in full.
- **Reuse:** summarise-only

### REV-010 Keep findings short and evidence-led; do not reward length
- **Rule:** Score or compare findings on evidence and severity, never on length or detail of the write-up, and cap repeated findings of the same type into one entry with a count.
- **Why:** Verbosity bias (preferring longer answers that are not better) is a documented judge bias. GPT-4 critique also repeated the same issue for every element of a type, which 6 of 12 experts found annoying, especially when wrong. Zero-shot models produced more comments of lower quality.
- **When it flips:** n/a
- **Values:** zero-shot produced 29 comments vs 14 for the best setup on the same 6 UIs.
- **Support/status:** n/a
- **Evidence:** S-09 (T2, extract), S-02 (T2, full text), S-01 (T2, full text). `verified`
- **Confidence:** high.
- **Reuse:** summarise-only

### REV-011 Do not feed prior scores, reports or ratings to the reviewer before it judges
- **Rule:** Give the reviewer the artefact and the brief, and let it produce its findings before it sees any earlier report, score or checker output that is not a hard fact.
- **Why:** Anchoring is robust in LLMs: irrelevant numeric or semantic primes shift judgements. Chain-of-thought, instructions to ignore the anchor, and reflection were not sufficient mitigations in one study. Another found reasoning gives some mitigation. Hard measurements (contrast ratio, overflow) are facts, not anchors, and should be passed.
- **When it flips:** When the task is verifying that earlier findings were fixed, the earlier list is the input; run a separate, blind pass for new issues.
- **Values:** none
- **Support/status:** n/a
- **Evidence:** S-12 (preprint, extract), S-13 (preprint, extract). `conflicting`
- **Confidence:** medium. No study tests anchoring on UI review reports specifically.
- **Reuse:** summarise-only (S-13 is CC BY 4.0, adapt allowed)

### REV-012 Measure, do not eyeball, fine spatial facts
- **Rule:** Determine overlap, clipping, touching edges, alignment and gaps from computed geometry (element bounding boxes per viewport), not from the screenshot.
- **Why:** On BlindTest, frontier vision-language models could not reliably tell whether two lines intersect or two circles overlap when close together. Line-intersection accuracy ranged from about 41% to 76%, against 33% chance. Linear probes show the vision encoders hold the information, so the failure is in decoding it to words. Reasoning models also struggled.
- **When it flips:** Gestalt questions (visual weight, density, hierarchy) are not measurable this way and remain visual judgements.
- **Values:** intersection accuracy about 41% to 76%; probe accuracy at or above 99.47%.
- **Support/status:** n/a
- **Evidence:** S-20 (T2, ACCV 2024, extract). `single-source`
- **Confidence:** high for the failure mode; exact rates are model-version specific.
- **Reuse:** summarise-only

### REV-013 Do not ask the model to point at regions; supply the coordinates
- **Rule:** Attach DOM-derived element identifiers and boxes to each finding instead of asking the vision model to localise issues on the screenshot.
- **Why:** Screenshot-only bounding boxes from Gemini Pro Vision had mean IoU 0.004 against ground truth. Coordinate rulers raised it to 0.186 and numbered patches to 0.222, still poor. Doing generation and localisation in one call degraded critique quality.
- **When it flips:** n/a
- **Values:** mean IoU 0.004 (screenshot only), 1.1e-5 (grid overlay), 0.186 (coordinates), 0.222 (patches).
- **Support/status:** n/a
- **Evidence:** S-01 (T2, full text). `single-source`
- **Confidence:** medium. One model generation; newer models may localise better.
- **Reuse:** summarise-only

### REV-014 Measure contrast and text size in the DOM; sample pixels only where the DOM cannot decide
- **Rule:** Compute text contrast and size from computed styles with an accessibility engine. Then resolve "needs review" cases (text over images, gradients, pseudo-element backgrounds, overlaps) by sampling rendered pixels. Never accept a visual contrast verdict from the model as a Floor finding.
- **Why:** The thresholds are numeric (4.5:1 normal text, 3:1 large text in WCAG 2 AA as implemented by axe). The engine cannot always resolve the background: axe does not report text with a background image, obscured text or images of text, and marks 1:1 results "incomplete". Its contrast logic assumes a single background colour, and screenshot-based contrast checking was added to the paid DevTools extension.
- **When it flips:** Images of text and text in raster graphics need visual or pixel review because there is no DOM text.
- **Values:** 4.5:1 (normal text), 3:1 (large text); large text per Deque: 18 pt (24 CSS px) or 14 pt bold (19 CSS px as stated by Deque).
- **Support/status:** WCAG 2.2 AA requirement (legal relevance through EN 301 549 is listed by Deque); exact large-text pixel equivalence should be checked against WCAG 2.2 itself (see Open questions).
- **Evidence:** S-21 (T2, extract), S-22 (T1 vendor repository, extract). `verified`
- **Confidence:** high.
- **Reuse:** link

### REV-015 Diff element inventories to catch hallucinated or dropped content
- **Rule:** Before visual judgement, compare the list of rendered text blocks and controls against the source content and the previous build; flag added blocks with no source as possible invented content and missing blocks as dropped content.
- **Why:** Design2Code found models mostly lag in recalling visual elements and in layout. Its block-match metric penalises both missing and hallucinated blocks by size. The finetuned WebSight model hallucinated text content while scoring well on colour. Human raters relied on high-level layout and colour and gave text similarity a negative weight. Humans miss text errors that an inventory diff catches.
- **When it flips:** n/a
- **Values:** logistic model on metric differences predicted human pairwise preference with 79.9% accuracy; text-similarity coefficient −0.354.
- **Support/status:** n/a
- **Evidence:** S-03 (T2, full text). `single-source`
- **Confidence:** medium.
- **Reuse:** summarise-only

## Conflicts

| Claim | Position A + sources | Position B + sources | Better supported and why |
|---|---|---|---|
| LLMs judge UI about as well as people | Design2Code: automatic metrics predict human pairwise preference (79.9%), and generated pages were preferred 64% (S-03) | UICrit and CHI 2024: model critique far below experts; 13.1% of zero-shot comments valid (S-01, S-02) | B for critique. A measures preference for fidelity or polish, not the ability to find problems. The tasks differ. |
| Iteration improves model critique | Iterative refinement of comments and boxes improved output for GPT-4o and Gemini 1.5 Pro (S-06) | Re-reviewing revised designs lowered accuracy round by round (S-02) | Both hold. A is self-refinement of one critique. B is re-review of an improved design. The plugin needs B's caution for redesign rounds. |
| Self-revision helps screenshot-to-code | Minor or no improvement for most models (S-03, main set) | GPT-4o improved steadily with self-revision on the hard set (S-03, hard set) | Model-dependent. Do not assume self-revision helps without measuring. |
| Self-preference is a harmful bias | LLMs favour their own outputs where humans see equal quality (S-07) | Part of self-preference is legitimate when the model's output is better; the harmful part grows when strong models err (S-08) | B refines A. Both imply blind review, since the plugin cannot tell which case applies. |
| Reasoning removes anchoring | CoT, ignore-anchor hints and reflection insufficient (S-12) | Reasoning offers some mitigation (S-13) | Neither eliminates it; withholding anchors is the only clean mitigation. |

## Popular but unsupported

- "Vision models can check WCAG contrast from a screenshot." No source found that validates this. Evidence on fine visual discrimination (S-20) and engine limits (S-21) points the other way. Contrast is a computed ratio.
- "Temperature 0 makes the reviewer deterministic." Contradicted. See rev-02 (REV-019).
- "Asking the model to think step by step removes bias." Partly supported for self-preference (S-08), not for anchoring (S-12).
- "Few-shot always helps." Out-of-domain transfer was weak (S-05), and random examples underperformed matched ones (S-01).

## Open questions

- No published study measures UI critique quality for current frontier models on desktop web pages at multiple viewports; all expert-graded studies found use mobile screens. A search on CHI 2026 and UIST 2026 proceedings for "web UI critique LLM" would settle it.
- Whether supplying DOM measurements plus screenshot outperforms either alone for critique has not been tested directly. S-02 used layout JSON only; S-01 used screenshot only.
- Exact WCAG 2.2 definition of large text in CSS pixels should be confirmed from the W3C Recommendation (w3.org/TR/WCAG22), not from Deque's summary.
- Sycophancy toward an author has been measured on text feedback, not on visual design review.

## Sources

Read level: "full" means the whole document was fetched; "extract" means text was read from the primary page as returned by the search tool, not a third-party summary. A tool rate limit prevented full fetches for later sources.

| S-ID | Title | Publisher/author | Published | Updated | Accessed | Tier | Licence | URL |
|---|---|---|---|---|---|---|---|---|
| S-01 | UICrit: Enhancing Automated Design Evaluation with a UI Critique Dataset (full) | Duan, Cheng, Li, Hartmann, Li; ACM UIST 2024 | 2024-07-11 | 2024-08-13 (v3) | 2026-12-01 | T2 | arXiv perpetual non-exclusive | https://arxiv.org/html/2407.08850v3 |
| S-02 | Generating Automatic Feedback on UI Mockups with Large Language Models (full) | Duan, Warner, Li, Hartmann; ACM CHI 2024 | 2024-03-19 | not shown | 2026-12-01 | T2 | CC BY 4.0 | https://arxiv.org/html/2403.13139v1 |
| S-03 | Design2Code: Benchmarking Multimodal Code Generation for Automated Front-End Engineering (full) | Si, Zhang, Li, Yang, Liu, Yang; NAACL 2025 | 2024-03-05 | 2025-02-09 (v3) | 2026-12-01 | T2 | not stated (dataset ODC-By) | https://arxiv.org/pdf/2403.03163 |
| S-04 | PerceptUI: LLM Agents as Human-Aligned Synthetic Users for UI/UX Evaluation (extract) | authors not recorded; arXiv preprint | 2026 (month not shown) | not shown | 2026-12-01 | T2 (preprint) | not stated | https://arxiv.org/pdf/2606.05697 |
| S-05 | SlideAudit: A Dataset and Taxonomy for Automated Evaluation of Presentation Slides (extract) | authors not recorded; arXiv preprint | 2025-08 | not shown | 2026-12-01 | T2 (preprint) | not stated | https://arxiv.org/pdf/2508.03630 |
| S-06 | Visual Prompting with Iterative Refinement for Design Critique Generation (extract) | Duan, Cheng, Hartmann et al.; arXiv | 2024-12 | v2, date not shown | 2026-12-01 | T2 (preprint) | not stated | https://arxiv.org/html/2412.16829v2 |
| S-07 | LLM Evaluators Recognize and Favor Their Own Generations (extract) | Panickssery, Bowman, Feng; NeurIPS 2024 | 2024-04-15 | not shown | 2026-12-01 | T2 | not stated | https://arxiv.org/html/2404.13076v1 |
| S-08 | Do LLM Evaluators Prefer Themselves for a Reason? (extract) | Chen, Wei, Zhu, Feng, Meng | 2025-04 | v3, date not shown | 2026-12-01 | T2 (preprint) | not stated | https://arxiv.org/html/2504.03846v3 |
| S-09 | Justice or Prejudice? Quantifying Biases in LLM-as-a-Judge (extract) | Ye, Wang, Huang et al.; ICLR 2025 | 2024-10-03 | 2024-10-04 (v2) | 2026-12-01 | T2 | not stated | https://proceedings.iclr.cc/paper_files/paper/2025/file/fdca08d371e4b6c031397909e20043bd-Paper-Conference.pdf |
| S-10 | Judging the Judges: A Systematic Study of Position Bias in LLM-as-a-Judge (extract) | Shi, Ma, Liang, Diao, Ma, Vosoughi | 2024-06 | v9, date not shown | 2026-12-01 | T2 | not stated | https://arxiv.org/html/2406.07791v9 |
| S-11 | Towards Understanding Sycophancy in Language Models (extract) | Sharma, Tong et al.; ICLR 2024 | 2023-10-20 (pre-window, revised in window) | 2025-05-10 (v4) | 2026-12-01 | T2 | not stated | https://arxiv.org/abs/2310.13548v4 |
| S-12 | Anchoring Bias in Large Language Models: An Experimental Study (extract) | Lou, Sun | 2024-12-09 | 2024-12-18 (v2) | 2026-12-01 | T2 (preprint) | not stated | https://arxiv.org/abs/2412.06593v2 |
| S-13 | An Empirical Study of the Anchoring Effect in LLMs: Existence, Mechanism, and Potential Mitigations (extract) | Huang et al. | 2025-05-21 | v2, date not shown | 2026-12-01 | T2 (preprint) | CC BY 4.0 | https://arxiv.org/abs/2505.15392 |
| S-20 | Vision language models are blind (extract) | Rahmanzadehgervi, Bolton, Taesiri, Nguyen; ACCV 2024 | 2024-07-09 | 2025-03-27 (v6) | 2026-12-01 | T2 | not stated | https://arxiv.org/abs/2407.06581v6 |
| S-21 | Elements must meet minimum color contrast ratio thresholds (axe 4.8 rule) (extract) | Deque University | not shown | not shown | 2026-12-01 | T2 | all rights reserved [inference] | https://dequeuniversity.com/rules/axe/4.8/color-contrast |
| S-22 | Test color-contrast of gradients and background with alpha values, issue 708 (extract) | dequelabs/axe-core on GitHub | 2018-02-01 | 2023-04-07 (comment) | 2026-12-01 | T1 (vendor repository) | MPL-2.0 repository [inference, not verified] | https://github.com/dequelabs/axe-core/issues/708 |
