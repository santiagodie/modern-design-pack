---
title: Measuring design convergence across builds and detecting the AI-generated look
topic: How an AI model should review web design and UX reliably, and how to measure that reliability
file: rev-03-convergence-ai-markers.md
covers: Colour distance, typeface reuse, layout similarity and embedding-based diversity for convergence across builds (Q7); evidence on visual and copy markers of AI-generated sites (Q8)
not_here: Judge evidence, biases and vision limits (rev-01-llm-judge-biases.md); calibration, heuristic evaluation and regression diffing (rev-02-calibration-heuristics.md)
window: 2023-12-01..2026-12-01
generated: 2026-12-01
source_count: 9
---

## Summary

- No published method measures convergence of generated websites across builds. The pieces exist separately and can be combined: perceptual colour difference (deltaE in OKLab per CSS Color 4, or CIEDE2000), Design2Code-style block and position matching for layout, image embeddings of text-masked screenshots, and set-level diversity scores (mean pairwise cosine similarity, Vendi score).
- Fix the metric, the embedding model and the extraction method once, and compare builds only within that fixed setup. Diversity scores depend on the embedding model, and the OKLab difference formula is itself under discussion at W3C.
- Homogenization of LLM outputs is well documented for text and ideas, within and across models. Switching model is not a reliable way to get diversity.
- The only primary source found that names the visual markers of AI-generated frontends is a vendor post (Anthropic, November 2025): Inter typeface, purple gradients on white, minimal animation, attributed to "distributional convergence". No peer-reviewed empirical study of AI-site markers, visual or copy, was found.
- The plugin should therefore detect "unreasoned defaults" (a choice the model made with no project reason) as Reflex findings, not maintain a ban list of fonts or colours.

## Findings

### REV-027 Measure palette distance in OKLab with one fixed formula
- **Rule:** Extract each build's used colours from computed styles and compare palettes with the CSS Color 4 OKLab difference (deltaE OK). Record the formula version in the report, and compare builds only under the same formula.
- **Why:** CSS Color 4 defines a colour-difference formula in OKLab. In March 2024 the CSS Working Group discussed changing it. OKLab's author said the scale of the a and b axes relative to L was not carefully chosen, and the thread concluded OKLab itself could no longer be changed, only the distance formula. The color.js library ships an alternative (deltaEOK2) that scales a and b by 2. So two tools can report different values for the same pair.
- **When it flips:** For comparison with published research that used CIEDE2000 (for example Design2Code's colour score), use CIEDE2000 so results are comparable.
- **Values:** color.js deltaEOK2 scale factor for a and b: 2. The just-noticeable-difference value for deltaE OK was not verified in an opened source.
- **Support/status:** CSS Color 4 is a W3C specification in progress. The difference formula is not a browser-exposed feature, so Baseline status is n/a.
- **Evidence:** S-25 (T1, extract), S-26 (T1, extract), S-27 (T3, library source, extract). `conflicting` (formula scaling)
- **Confidence:** medium. The direction is clear; thresholds are not settled.
- **Reuse:** link (W3C Document License for the spec; MIT for color.js [inference, not verified])

### REV-028 Score layout similarity with matched blocks and positions, not with whole-image similarity alone
- **Rule:** To compare two builds' layouts, detect text and image blocks per viewport and match them (optimal assignment). Score the share of area matched and the mean positional offset of matched blocks. Use whole-screenshot image-embedding similarity only as a secondary signal, computed on screenshots with text masked.
- **Why:** Design2Code combines a block-match score (matched block area over all block area, penalising missing and extra blocks), a position score based on the largest normalised centre offset, a CIEDE2000 colour score, and CLIP similarity on text-inpainted screenshots. Block-match and position had the strongest positive association with human pairwise judgements, CLIP a moderate one. Whole-image similarity alone cannot say what moved.
- **When it flips:** For a deliberate redesign, low similarity is the goal; the same metrics then quantify how far the new build moved from the old one or from other builds.
- **Values:** logistic-regression coefficients: block-match 0.743, position 0.761, colour 0.346, CLIP 0.493, text −0.354; 79.9% accuracy predicting human pairwise preference.
- **Support/status:** n/a
- **Evidence:** S-03 (T2, full text). `single-source`
- **Confidence:** medium. Validated for similarity to a reference, not for convergence across independent builds [inference].
- **Reuse:** summarise-only (method description); dataset ODC-By

### REV-029 Measure set-level diversity with a fixed embedding model and report it with that model's name
- **Rule:** When checking whether many builds converge, embed each build's text-masked screenshot (or design token set) with one fixed model, and report mean pairwise cosine similarity and the Vendi score. Never compare scores computed with different embedding models.
- **Why:** HCI work has quantified homogenization by embedding the outputs of different users and comparing mean cosine similarity. The Vendi score uses the eigenvalues of the similarity matrix and can be read as the effective number of distinct items. It is sensitive to correlations that a mean pairwise score hides, but it depends on the embedding model chosen.
- **When it flips:** With very few builds, the Vendi score is unstable. Report raw pairwise similarities instead [inference].
- **Values:** none
- **Support/status:** n/a
- **Evidence:** S-28 (T2, extract), S-31 (T2 preprint, extract; describes Vendi score from Friedman and Dieng 2023, which was not opened). `verified` for the methods; applying them to web screenshots is [inference].
- **Confidence:** medium.
- **Reuse:** summarise-only

### REV-030 Do not rely on switching models to escape convergence
- **Rule:** Treat convergence as a property to measure per project, and steer it with project material (real content, brand assets, stated audience) rather than by changing the generating model.
- **Why:** A 2025 study found that creative outputs from different LLMs are more similar to each other than human outputs are. That points to cross-model homogeneity, not just single-model homogeneity. Earlier work documents homogenization in LLM-assisted essays, ideation and research ideas.
- **When it flips:** n/a
- **Values:** none recorded.
- **Support/status:** n/a
- **Evidence:** S-29 (T2 preprint, extract), S-28 (T2, extract). `verified` for text and ideas; extension to visual design is [inference].
- **Confidence:** medium.
- **Reuse:** summarise-only

### REV-031 Track typeface reuse as a simple count, and label it as an unvalidated metric
- **Rule:** Record the computed font families (display and body) of each build and report how many builds share them. Present this as a descriptive count, not a validated score.
- **Why:** No published method for measuring typeface reuse across generated sites was found. Computed font-family values are exact and cheap to extract [inference]. The vendor analysis (S-32) names typeface choice as a key convergence point, so the count is useful context.
- **When it flips:** When the project has a brand typeface, reuse across that project's builds is intended and should not be flagged.
- **Values:** none
- **Support/status:** n/a
- **Evidence:** none for a method; S-32 (vendor, extract) for relevance. `single-source`
- **Confidence:** low. No validation exists.
- **Reuse:** n/a

### REV-032 Flag unreasoned defaults as Reflex findings, not banned items
- **Rule:** When the review finds a choice that matches a known model default (for example a typeface, a gradient or a card grid), and the project material gives no reason for it, raise a Reflex finding asking for the reason. Accept the choice if a project reason exists.
- **Why:** Anthropic describes unguided LLM landing pages as converging on Inter, purple gradients on white backgrounds and minimal animation. It explains this as "distributional convergence", meaning sampling from the high-probability centre of the training data. The mechanism is about choices made without context, not about the items themselves being wrong. [inference] A ban list would create a new default, and it would conflict with the plugin principle of reasoning from each project's own material.
- **When it flips:** If a default fails a Floor check (for example low contrast in a gradient), it is Floor regardless of origin.
- **Values:** none
- **Support/status:** n/a
- **Evidence:** S-32 (vendor primary for its own model, extract). `single-source`
- **Confidence:** medium for the mechanism; low for the specific list's generality.
- **Reuse:** link

### REV-033 Check copy for invented facts as Floor; do not score "AI-sounding" style
- **Rule:** In review, flag any statistic, testimonial, review, price, year, client name or claim that does not appear in the project material as a Floor (truthfulness) finding. Do not issue findings based on supposed stylistic markers of AI-written copy.
- **Why:** No empirical study of copy markers on AI-generated websites was found in the window. Design2Code shows that generation models hallucinate text content, and its block-match metric exists to catch that. Truthfulness is one of the plugin's absolute requirements, and it is checkable against the source material. Style markers circulate only in excluded sources (see Popular but unsupported).
- **When it flips:** n/a
- **Values:** none
- **Support/status:** truthfulness is a plugin principle; for marketing claims, consumer-protection law may also apply (not researched in this file).
- **Evidence:** S-03 (T2, full text). `single-source` for hallucinated text; absence of copy-marker studies is a search result, not a finding.
- **Confidence:** medium.
- **Reuse:** n/a

### REV-034 Do not use crowd or judge preference as a proxy for "does not look AI-generated"
- **Rule:** Evaluate distinctiveness with the convergence metrics above and with the project brief, not with which version raters or judges prefer.
- **Why:** In Design2Code, crowd raters preferred GPT-4V-generated pages over real originals in 64% of cases, which the authors attribute to popular modern design conventions. [inference] Preference judges reward the converged look the plugin is trying to avoid.
- **When it flips:** Preference is still valid for usability-oriented comparisons where convention is a benefit (for example familiar navigation).
- **Values:** 64% preference for generated pages.
- **Support/status:** n/a
- **Evidence:** S-03 (T2, full text). `single-source`
- **Confidence:** medium.
- **Reuse:** summarise-only

## Conflicts

| Claim | Position A + sources | Position B + sources | Better supported and why |
|---|---|---|---|
| Correct OKLab difference formula | CSS Color 4 deltaE OK, plain Euclidean in OKLab (S-25, S-26) | Scale a and b by 2 (deltaEOK2 in color.js), after OKLab's author called the axis scaling a mistake (S-26, S-27) | Unsettled as of the opened thread (2024). Use the spec formula for interoperability and record the version. |
| Avoid specific fonts to avoid the AI look | Vendor guidance names Inter and Arial as generic fonts to avoid (S-32) | Plugin principle: no font lists, reason from project material | Plugin principle better fits the evidence. The vendor's own explanation is a mechanism (unguided defaults), which a reasoned-default check addresses without a ban list. Reported as a conflict with a source, not resolved silently. |
| Converged look is a problem | Vendor and practitioners treat it as "slop" (S-32) | Raters prefer it in pairwise comparisons (S-03) | Both are true for different goals. Distinctiveness is a project goal, not a universal quality measure. |

## Popular but unsupported

- "95.4% of AI-generated UI colours are blue-purple." Seen only in a DEV Community post (excluded tier). The sampling method could not be verified.
- "AI-generated sites have 15 identifiable elements (pill badges above headlines, glass cards, purple CTA buttons)." Reported by a news aggregator (Gigazine, 2026-04-23) from an analysis of Show HN pages by Adrian Krebs. The primary post could not be opened, so it is listed as an unverified lead, not evidence. That report itself notes the patterns do not prove AI generation.
- "Placeholder names such as John Doe or Sarah Johnson, or em dashes, prove AI authorship." Only in excluded sources (GitHub wiki, Hacker News comments). Truthfulness checks (REV-033) cover the harmful case regardless of authorship.
- "Use font X instead of Inter." Practitioner posts recommend specific replacements. This conflicts with the plugin's no-font-list principle and is unsupported by any study.

## Open questions

- No peer-reviewed study of visual or copy markers of AI-generated websites was found. A search of CHI 2025 and 2026 and CSCW for "AI-generated website detection" or "vibe-coded interface aesthetics" would settle whether one exists.
- The just-noticeable-difference threshold for deltaE OK used in CSS Color 4 gamut mapping was not verified; open drafts.csswg.org/css-color-4 at the colour-difference and gamut-mapping sections.
- The Vendi score primary paper (Friedman and Dieng, 2023, TMLR, pre-window) was not opened.
- The exact title, venue and author list of the homogenization paper at S-28 were not confirmed beyond its PDF and author site.
- Adrian Krebs's primary analysis (adriankrebs.ch/blog/design-slop) should be opened directly before any of its numbers are used.

## Sources

Read level: "full" means the whole document was fetched; "extract" means text was read from the primary page as returned by the search tool.

| S-ID | Title | Publisher/author | Published | Updated | Accessed | Tier | Licence | URL |
|---|---|---|---|---|---|---|---|---|
| S-03 | Design2Code: Benchmarking Multimodal Code Generation for Automated Front-End Engineering (full) | Si et al.; NAACL 2025 | 2024-03-05 | 2025-02-09 | 2026-12-01 | T2 | not stated (dataset ODC-By) | https://arxiv.org/pdf/2403.03163 |
| S-25 | CSS Color Module Level 4, Editor's Draft source (extract) | W3C CSS Working Group; editors Atkins, Lilley | not shown | not shown | 2026-12-01 | T1 | W3C Document License [inference] | https://drafts.csswg.org/css-color/Overview.bs |
| S-26 | [css-color-4] Update deltaE OK to be even more perceptually uniform, PR 10063 (extract) | public-css-archive mailing list, W3C | 2024-03-12 | 2024-03-20 | 2026-12-01 | T1 | not stated | https://lists.w3.org/Archives/Public/public-css-archive/2024Mar/0390.html |
| S-27 | deltaEOK2.js (extract) | color.js project on GitHub | not shown | not shown | 2026-12-01 | T3 | not verified | https://www.github.com/color-js/color.js/blob/c3315bcb2dae9e99c758bb178903ce6e6cd9a55a/src/deltaE/deltaEOK2.js |
| S-28 | Homogenization analysis of creativity support tools, file Homogenization_CHI2024.pdf (extract) | Kreminski et al. (full author list not confirmed) | 2024 | not shown | 2026-12-01 | T2 | not stated | https://mkremins.github.io/publications/Homogenization_CHI2024.pdf |
| S-29 | We're Different, We're the Same: Creative Homogeneity Across LLMs (extract) | authors not recorded; arXiv | 2025-01 | not shown | 2026-12-01 | T2 (preprint) | not stated | https://arxiv.org/html/2501.19361v1 |
| S-31 | Creative Generation via Multi-Agent Debate: Does Debate Suppress Diversity? (extract) | authors not recorded; arXiv | 2026-09 | not shown | 2026-12-01 | T2 (preprint) | not stated | https://arxiv.org/pdf/2609.00683 |
| S-32 | Improving frontend design through Skills (extract) | Anthropic (Claude blog) | 2025-11-12 | not shown | 2026-12-01 | vendor primary (own product) | all rights reserved [inference] | https://claude.com/blog/improving-frontend-design-through-skills |
| S-33 | Unverified lead: Show HN submissions tripled and now mostly share the same vibe-coded look (secondary report) | Gigazine, reporting Adrian Krebs | 2026-04-23 | not shown | 2026-12-01 | excluded (aggregator) | not stated | https://www.gigazine.net/gsc_news/en/20260423-design-slop |
