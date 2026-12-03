---
title: Page strategy, pricing pages and consent-compatible measurement
topic: persuasion
file: per-03-strategy-pricing-measurement.md
covers: Positioning against the real alternative, traffic temperature and page structure, honest dated comparisons; pricing-page presentation and price law; minimal privacy-friendly measurement and when A/B testing is meaningful.
not_here: Effect sizes of persuasion principles (per-01-evidence-status.md); dark-pattern taxonomies and sweeps (per-02-dark-patterns.md).
window: 2023-12-01..2026-12-01
generated: 2026-12-01
source_count: 27
---

## Summary

- Position the offer against what the user would actually do otherwise, including doing nothing or a manual workaround; that alternative, not a logo list, sets the comparison (PER-201).
- Structure a page by what the visitor already knows; put the "what is it, is it for me" answer at the top because most attention stays there (PER-203).
- A comparison page is honest only when it compares like with like on material, verifiable, representative features, and shows when each fact was checked (PER-204, PER-205).
- Show the total price including mandatory fees wherever a price appears; this is law in the US (live events, lodging), the UK (all consumer prices) and EU price-reduction rules, and proposed more broadly in the EU (PER-206, PER-207).
- Plan matrices are where users struggle most; highlight a plan only when it is the real best fit for a stated user type (PER-208, PER-209).
- Per-day or per-month framing shifts choices and reverses for large amounts (pre-window evidence; nothing SaaS-specific found); show what is billed, when, with equal prominence to any per-period equivalent (PER-210).
- In Spain, the AEPD exemption covers a closed list of aggregate measurements and does not list A/B testing (PER-211, PER-214).
- Default measurement: first-party, aggregate, no cross-site identifiers, configured to an audience-measurement consent exemption where the jurisdiction allows it (PER-211 to PER-213).
- A/B test only when traffic can detect an effect worth acting on; otherwise apply known good practice and qualitative testing (PER-214 to PER-216).

## Findings

### PER-201 Position against the real alternative
- **Rule:** Before writing a headline, list what the target user would do if this product did not exist (a competitor, a spreadsheet or manual process, hiring someone, or nothing) and write the core claim as a difference from that alternative.
- **Why:** Buyers judge value relative to their current option; the status quo is often the main rival.
- **When it flips:** In a mature category where users already shortlist named competitors, position against that shortlist as well.
- **Values:** Practitioner estimates of deals lost to the status quo vary across the same author's own material (one in four; about 40%; about half; over 80% at some companies) (S-61, S-62). Treat as anecdote, not data.
- **Support/status:** n/a.
- **Evidence:** S-61, S-62 (T3); `single-source` practitioner framework; no T1/T2 study found.
- **Confidence:** medium for the method, low for any number.
- **Reuse:** link.

### PER-202 Never invent the alternative's weaknesses
- **Rule:** State only differences you can show (feature present or absent, measured time, published price) and date them.
- **Why:** Positioning claims about a competitor become comparative advertising and must be verifiable (PER-204).
- **When it flips:** n/a.
- **Values:** none.
- **Support/status:** EU comparative-advertising conditions apply (PER-204).
- **Evidence:** S-63 (T1); `verified`.
- **Confidence:** high.
- **Reuse:** link.

### PER-203 Traffic temperature and page structure
- **Rule:** For visitors who already know the problem and the offer (returning, referred, branded search), lead with the action and the price; for visitors who do not, lead with the problem in their words, then the alternative, then the offer.
- **Why:** Attention is concentrated at the top of the page, so the opening must match what the visitor needs first.
- **When it flips:** When a page must serve both groups, use a short top section that answers both "what is it" and "what do I do next", with depth below.
- **Values:** 57% of viewing time above the fold, 74% in two screenfuls (S-24).
- **Support/status:** n/a.
- **Evidence:** S-24 (T2, pre-window foundational); the "awareness levels" or "traffic temperature" model itself has no T1/T2 source found; `[inference]` for the mapping.
- **Confidence:** low for the temperature model, medium for top-of-page priority.
- **Reuse:** link.

### PER-204 When a comparison page is honest
- **Rule:** Publish a comparison only when the products meet the same need, the compared features are material and verifiable, the selection of features is representative (not only your wins), and nothing is misleading.
- **Why:** These are the cumulative EU conditions for permitted comparative advertising.
- **When it flips:** If a fair feature set shows the competitor ahead on important points, show that too or do not publish.
- **Values:** Directive 2006/114/EC Article 4: not misleading; same needs or purpose; objective comparison of one or more material, relevant, verifiable and representative features, which may include price; conditions are cumulative (S-63).
- **Support/status:** In force since 12 December 2007 (S-63).
- **Evidence:** S-63 (T1, pre-window foundational: current normative text); `verified`.
- **Confidence:** high.
- **Reuse:** adopt (EU legislation; reuse policy not read, [inference] free reuse with source).

### PER-205 Keep comparisons dated
- **Rule:** Attach a "checked on" date and source link to every competitor fact; schedule re-checks and remove facts you cannot re-verify.
- **Why:** Verifiability (PER-204) decays as competitors change prices and features [inference].
- **When it flips:** Facts about your own product still need dates when they change often (price, limits).
- **Values:** none.
- **Support/status:** n/a.
- **Evidence:** `[inference]` from S-63.
- **Confidence:** medium.
- **Reuse:** original to this file.

### PER-206 Show the total price
- **Rule:** Wherever a price appears, show the total the user must pay including all mandatory fees; show optional extras separately and unselected.
- **Why:** Drip and partitioned pricing are prohibited or targeted in the US, UK and EU.
- **When it flips:** Where a component truly cannot be calculated in advance (for example variable delivery), state how it is calculated and show it before commitment.
- **Values:** US Federal Trade Commission (FTC) Rule on Unfair or Deceptive Fees, 16 CFR Part 464: published 10 January 2025, effective 12 May 2025; covers live-event tickets and short-term lodging; total price must be disclosed clearly, conspicuously and prominently (S-66). UK Digital Markets, Competition and Consumers Act 2024 (DMCCA): unfair-commercial-practice provisions apply from 6 April 2025; drip and partitioned pricing prohibited unless the total cannot reasonably be calculated (S-68); Competition and Markets Authority (CMA) price-transparency guidance CMA209, responses summary 18 November 2025 (S-67). EU DFA proposal: real-time current and highest possible price in virtual queues (S-46).
- **Support/status:** US and UK in force; EU DFA proposed.
- **Evidence:** S-66 (T1), S-67 (T1), S-68 (T3), S-46 (T1); `verified`.
- **Confidence:** high.
- **Reuse:** link.

### PER-207 Price reductions and reference prices
- **Rule:** Show a "was" price or percentage off only when the reference is the lowest price you charged in the previous 30 days (EU).
- **Why:** Article 6a of the Price Indication Directive requires this, and the Court of Justice confirmed the reduction must be calculated from that prior price.
- **When it flips:** Member States may set different rules for perishable goods and progressive reductions (S-64).
- **Values:** Prior price = lowest price applied in a period not shorter than 30 days before the reduction; applies from 28 May 2022 (S-64). CJEU Case C-330/23 (Aldi Süd): percentage must be based on that prior price (S-65).
- **Support/status:** In force (EU).
- **Evidence:** S-64 (T1, pre-window foundational: current consolidated text), S-65 (T3 summary of CJEU ruling); `verified`.
- **Confidence:** high.
- **Reuse:** link.

### PER-208 Plan presentation
- **Rule:** Present plans in a comparison matrix with identical row labels, units next to each price, real limits instead of "unlimited", and links from features to explanations.
- **Why:** Users rely on the plan matrix to choose and struggle with it more than with any other part of software-as-a-service (SaaS) sites.
- **When it flips:** With one plan, skip the matrix and explain what is included.
- **Values:** Baymard SaaS benchmark: 44% of sites performed mediocre or worse on plan-matrix usability; 93% did not always link matrix features to feature pages (S-69). Users scan comparison tables row by row and perform multiple comparison passes (S-70).
- **Support/status:** n/a.
- **Evidence:** S-69 (T2), S-70 (T3, pre-window); `verified`.
- **Confidence:** medium, benchmark data, method details not read.
- **Reuse:** link.

### PER-209 Highlighting a plan
- **Rule:** Mark a plan as recommended only with the reason ("for teams of 2 to 10") and only when it is the best fit for that stated group; never highlight a plan because it has the highest margin.
- **Why:** A highlight acts like an endorsing default, which is the channel through which defaults are most effective (PER-008 in per-01); using it for business benefit alone shifts it toward manipulation.
- **When it flips:** If the user has given information (team size, usage), recommend based on it instead of a static badge.
- **Values:** Defaults stronger when perceived as endorsement (S-07). Decoy-style framing of neighbouring plans is fragile and should not be relied on (S-10, S-11).
- **Support/status:** n/a.
- **Evidence:** S-07, S-10, S-11 (T2); `[inference]` linking defaults research to plan badges.
- **Confidence:** medium.
- **Reuse:** summarise-only.

### PER-210 Monthly versus annual framing
- **Rule:** Show the amount billed, the billing interval and the renewal date; if showing an annual plan as a monthly equivalent, show the annual charge with equal prominence.
- **Why:** Temporal framing of the same total measurably shifts choices, and the direction depends on the amount, so a display that shows only the more flattering frame steers rather than informs.
- **When it flips:** A per-unit breakdown is honest and useful when the billed amount and interval are equally visible; it becomes a review signal when the billed amount is hidden or smaller than the per-period figure.
- **Values:** Less aggregated framings (per day, per month) are generally preferred to per year for small amounts, but the preference reverses as magnitude grows: "$1 per day" beat "$365 per year", while "$4,200 per year" beat "$11.50 per day" (S-79). The pennies-a-day account predicts periodic pricing backfires for larger amounts (S-80). Field experiment with thousands of new fintech-app users: daily rather than monthly framing of the same deposit increased take-up, and a large income-bracket gap in participation under "$150 per month" disappeared under "$5 per day" (S-81). No study specific to SaaS monthly-versus-annual toggles was found.
- **Support/status:** Subscription transparency is an enforcement focus (per-02, PER-103, PER-106); total-price duties apply (PER-206).
- **Evidence:** S-79 (T2, pre-window foundational), S-80 (T2, pre-window), S-81 (T2 working paper, pre-window); `verified` at abstract level; none in window.
- **Confidence:** medium for the framing effect, low for SaaS transfer.
- **Reuse:** summarise-only.

### PER-211 Minimal consent-compatible measurement plan
- **Rule:** Measure, by default, only page views, entry source, the page's one primary action and errors, with first-party aggregate analytics; collect anything more only with consent.
- **Why:** Audience measurement limited to the site's own statistics can be exempt from consent in France when strict conditions are met.
- **When it flips:** Any cross-site use, data sharing with the vendor for its own purposes, or individual journey reconstruction requires consent.
- **Values:** CNIL exemption conditions include: purpose strictly limited to audience measurement of the site (performance, navigation problems, technical or ergonomic optimisation); no cross-referencing with other processing; no transfer of non-anonymous data to third parties; users informed and able to object (S-71, S-72). The 2020 CNIL sheet lists A/B testing among exempt purposes (S-72). Most large audience-measurement offerings do not qualify (S-72).
- **Values (Spain):** AEPD guide on audience-measurement cookies, version January 2024, under Article 22.2 of Ley 34/2002 (LSSI): exempt only when the purpose is exclusively the site's own audience measurement, on the publisher's sole behalf, producing anonymous statistics; no matching with other processing, no transfer to third parties, no cross-site tracking or shared identifiers (S-78). Only these measurements are considered strictly necessary: page-by-page audience; referrers per page aggregated daily; device type, browser and screen size per page daily; page load time per page hourly; time on page, bounce rate and scroll depth per page daily; user actions (clicks, selections) per page daily; geographic origin per page daily (S-78). Minimum safeguards: inform users (for example in the privacy policy); cookie lifetime limited to allow meaningful comparison, such as 13 months, not extended automatically on new visits; data kept at most 25 months; periodic review (S-78). With an external provider: a GDPR Article 28 contract forbidding reuse, per-publisher separation, compliant transfers outside the EU, and a documented assessment that the tool is so configured (S-78).
- **Support/status:** CNIL guidance updated 4 July 2025 with a self-assessment tool (S-71). AEPD guide dated January 2024 (S-78); secondary sources say it complements the AEPD general cookie guide of July 2023 (not opened).
- **Evidence:** S-71, S-78 (T1), S-72 (T1, pre-window); `verified`.
- **Confidence:** high for France and Spain, medium elsewhere.
- **Reuse:** link.

### PER-212 What counts as tracking
- **Rule:** Treat pixels, tracking links, local storage and fingerprinting the same as cookies for consent purposes.
- **Why:** The EDPB interprets the ePrivacy cookie rule as covering storage and access beyond cookies.
- **When it flips:** n/a.
- **Values:** EDPB Guidelines 2/2023 version 2.0 adopted 7 October 2024; covers URL and pixel tracking, local processing, IP-only tracking and unique identifiers; addresses scope only, not exemptions (S-73).
- **Support/status:** Adopted guidelines.
- **Evidence:** S-73 (T1); `verified`.
- **Confidence:** high.
- **Reuse:** link.

### PER-213 Pending EU change: Digital Omnibus
- **Rule:** Keep the measurement plan inside today's exemption; do not rely on the proposed Article 88a GDPR exemption until it is adopted.
- **Why:** The Digital Omnibus would move cookie rules into the GDPR with a first-party aggregate audience-measurement exemption, but the text is still in negotiation.
- **When it flips:** On adoption and entry into application.
- **Values:** As of October 2026, a law-firm analysis reports the Council's text would extend the exemption to commissioned third parties when data is aggregated and anonymised, and that the browser-signal provision is unlikely to survive (S-74).
- **Support/status:** Proposal under negotiation.
- **Evidence:** S-74 (T3); `single-source`.
- **Confidence:** low, fast-moving.
- **Reuse:** link.

### PER-214 When A/B testing is meaningful
- **Rule:** Before running a test, compute the sample size for the smallest effect you would act on; run it only if the page reaches that sample within about four weeks.
- **Why:** Required sample grows with the inverse square of the effect; small sites cannot detect realistic effects.
- **When it flips:** High-traffic pages with a frequent primary action can test small changes. Consent changes the arithmetic: in Spain the AEPD list of exempt measurements does not include A/B testing (S-78), unlike the 2020 CNIL sheet (S-72) [inference: assigning variants with a persistent identifier needs consent in Spain], so only consenting visitors count toward the sample.
- **Values:** Rule of thumb per arm: n ≈ 16σ²/δ² for two-sided α = 0.05 and power 0.8; for conversion rates σ² = p(1 − p) (S-75, S-76, S-77). Worked example [inference, calculation]: baseline 3% conversion, detect +0.6 percentage points: n ≈ 16 × 0.0291 / 0.000036 ≈ 12,900 visitors per arm, about 25,900 in total.
- **Support/status:** n/a.
- **Evidence:** S-75 (T2, CIKM 2023, pre-window by 2 months), S-76 (T3), S-77 (T3); `verified`.
- **Confidence:** high, standard statistics.
- **Reuse:** summarise-only.

### PER-215 Underpowered tests exaggerate
- **Rule:** Do not ship or report a "winning" variant from an underpowered test; fix the sample size in advance and do not stop on peeking.
- **Why:** Low power inflates detected effects and stopping early invalidates significance.
- **When it flips:** Sequential testing methods designed for monitoring allow early stopping (not reviewed here).
- **Values:** Academic nudge trials: median minimum detectable effect 6.3 pp vs 0.8 pp in at-scale trials with median arm size 10,006 (S-04). With power below 50%, effects are likely exaggerated (S-76, citing Gelman and Carlin 2014). Committing to a sample size in advance removes the peeking problem (S-77).
- **Support/status:** n/a.
- **Evidence:** S-04 (T2), S-76, S-77 (T3); `verified`.
- **Confidence:** high.
- **Reuse:** summarise-only.

### PER-216 Apply known good practice when testing is not possible
- **Rule:** Below the traffic needed for PER-214, ship changes supported by usability evidence and law (clear total price, top-of-page clarity, honest comparison), and check them with a handful of moderated usability sessions instead of split tests.
- **Why:** Qualitative testing finds comprehension problems that small A/B tests cannot detect [inference].
- **When it flips:** When traffic grows enough for PER-214.
- **Values:** none.
- **Support/status:** n/a.
- **Evidence:** `[inference]`.
- **Confidence:** medium.
- **Reuse:** original to this file.

## Conflicts

| Claim | Position A + sources | Position B + sources | Better supported and why |
|---|---|---|---|
| Share of deals lost to status quo | About one in four (S-61) | About half; over 80% at some firms (S-62) | Neither: same author, no data; treat as anecdote |
| UK drip-pricing guidance completeness | April 2025 guidance largely removed detailed drip-pricing section (S-68) | Full price-transparency guidance CMA209 followed in November 2025 (S-67) | B is the current state |
| A/B testing without consent | CNIL 2020 sheet lists A/B testing among exempt audience-measurement purposes (S-72) | AEPD 2024 closed list of strictly necessary measurements omits A/B testing (S-78) | Both valid in their jurisdiction; follow the target market's authority, and the stricter one for pan-EU sites |
| Audience measurement without consent across EU | France allows a defined exemption (S-71) | Omnibus exemption not yet law; other authorities not checked | Apply the strictest verified rule for the target market |

## Popular but unsupported

- "Three plans always convert best" and "a 3-plan page raised conversions 37%": single vendor anecdote reported in practitioner blogs; not verified.
- "Put the most expensive plan first to anchor": anchoring is robust (per-01) but its use to frame plans is untested here, and invented reference plans conflict with the plugin's honesty principle.
- "Add statistics to rank better": conflicts with the no-invented-content principle; no evidence reviewed.
- "Always show annual price as monthly": no T1/T2 evidence found; may obscure the billed amount (PER-210).
- "Run A/B tests on everything": small sites cannot detect realistic effects (PER-214).

## Open questions

- Whether the AEPD has updated its January 2024 audience-measurement guide or issued a position on A/B testing: check aepd.es guides page.
- SaaS-specific monthly-versus-annual toggle experiments: search "subscription billing frequency framing field experiment 2024", ACM CHI or Marketing Science.
- Whether the "$150 per month" vs "$5 per day" effect (S-81) was published in a peer-reviewed journal and in which year.
- Peer-reviewed pricing-page studies: search ACM CHI "pricing page" or "plan comparison" usability.
- Google Search Central guidance relevant to comparison and review pages: open developers.google.com/search reviews documentation.
- EU Consumer Rights Directive total-price duties for digital services (not opened).
- Final text and date of the Digital Omnibus cookie provisions.

## Sources

| S-ID | Title | Publisher/author | Published | Updated | Accessed | Tier | Licence | URL |
|---|---|---|---|---|---|---|---|---|
| S-04 | RCTs to Scale: Comprehensive Evidence from Two Nudge Units | DellaVigna, Linos; NBER WP 27594 | 2020 | not shown | 2026-12-01 | T2 (pre-window) | all rights reserved | https://www.nber.org/papers/w27594 |
| S-07 | When and why defaults influence decisions | Jachimowicz et al.; Behavioural Public Policy | 2019-11-21 | not shown | 2026-12-01 | T2 (pre-window) | not stated | https://www.cambridge.org/core/product/A79371F48A293EFEF457CE2735A6E273 |
| S-10 | The Limits of Attraction | Frederick, Lee, Baskin; Journal of Marketing Research | 2014-08 | not shown | 2026-12-01 | T2 (pre-window) | all rights reserved | https://web2-bschool.nus.edu.sg/wp-content/uploads/media_rp/publications/tF83O1430805722.pdf |
| S-11 | Registered report: presentation factors influence the attraction effect | Hasan, Trueblood et al. | accepted 2024-06-26 | not shown | 2026-12-01 | T2 | not stated | https://par.nsf.gov/servlets/purl/10571075 |
| S-24 | Scrolling and Attention | Nielsen Norman Group | 2018 | not shown | 2026-12-01 | T2 (pre-window) | all rights reserved | https://www.nngroup.com/articles/scrolling-and-attention/ |
| S-46 | Making your online experience fairer | European Commission | 2026-11-11 | not shown | 2026-12-01 | T1 | not stated | https://commission.europa.eu/news-and-media/news/making-your-online-experience-fairer-2026-11-11_en |
| S-61 | Positioning and Competition | Dunford (Substack) | not shown | not shown | 2026-12-01 | T3 | all rights reserved | https://aprildunford.substack.com/p/positioning-and-competition |
| S-62 | A guide to advanced B2B positioning | Dunford; Lenny's Newsletter (partly paywalled) | 2026-03-10 | not shown | 2026-12-01 | T3 | all rights reserved | https://lennysnewsletter.com/p/a-guide-to-advanced-b2b-positioning |
| S-63 | Directive 2006/114/EC concerning misleading and comparative advertising, Article 4 | European Parliament and Council (legislation.gov.uk copy) | 2006-12-12 | 2023-09-24 (document generated) | 2026-12-01 | T1 (pre-window) | not stated | https://legislation.gov.uk/eudr/2006/114/article/4/data.pdf |
| S-64 | Directive 98/6/EC consolidated text (incl. Article 6a) | EUR-Lex | 1998-02-16 | 2022-05-28 (consolidation) | 2026-12-01 | T1 (pre-window) | not stated | https://eur-lex.europa.eu/eli/dir/1998/6/2022-05-28 |
| S-65 | CJEU ruling in Aldi Süd (C-330/23) summary | Deloitte Legal (Cyprus) | not shown | not shown | 2026-12-01 | T3 | all rights reserved | https://www.deloitte.com/cy/en/services/tax/blogs/cjeu.html |
| S-66 | Trade Regulation Rule on Unfair or Deceptive Fees; Final Rule (90 FR 2066) | US Federal Trade Commission, Federal Register | 2025-01-10 | not shown | 2026-12-01 | T1 | not stated | https://www.govinfo.gov/content/pkg/FR-2025-01-10/html/2024-30293.htm |
| S-67 | Unfair commercial practices: price transparency (CMA209), summary of responses | UK Competition and Markets Authority | 2025-11-18 | not shown | 2026-12-01 | T1 | Crown copyright (OGL not stated in extract) | https://assets.publishing.service.gov.uk/media/691b20bd84a267da57d705f7/Summary_of_responses_18.11.25_1.pdf |
| S-68 | DMCC Act drip and partitioned pricing | Womble Bond Dickinson | not shown | not shown | 2026-12-01 | T3 | all rights reserved | https://www.womblebonddickinson.com/uk/node/15959 |
| S-69 | SaaS benchmark key takeaways (plan matrix) | Baymard Institute | not shown | not shown | 2026-12-01 | T2 | all rights reserved | https://baymard.com/blog/g7aaEAkotMyquRdw |
| S-70 | Designing Effective Pricing Plans UX | Friedman; Smashing Magazine | 2022-07 | not shown | 2026-12-01 | T3 (pre-window) | all rights reserved | https://Smashingmagazine.Com/2022/07/designing-better-pricing-page/ |
| S-71 | Cookies : solutions pour les outils de mesure d'audience | CNIL | not shown | 2025-07-04 | 2026-12-01 | T1 | not stated | https://www.cnil.fr/fr/solutions-pour-la-mesure-daudience |
| S-72 | Sheet n°16: Use analytics on your websites and applications | CNIL | 2020-06-11 | not shown | 2026-12-01 | T1 (pre-window) | not stated | https://cnil.fr/en/node/677 |
| S-73 | Guidelines 2/2023 on Technical Scope of Art. 5(3) of ePrivacy Directive, v2.0 | European Data Protection Board | 2024-10-07 | not shown | 2026-12-01 | T1 | not stated | https://edpb.europa.eu:443/system/files/2024-10/edpb_guidelines_202302_technical_scope_art_53_eprivacydirective_v2_en_0.pdf |
| S-74 | Cookie Consent under the Digital Omnibus: Planned Changes and Technical Implementation | Heuking Kühn Lüer Wojtek | 2026-10-23 | not shown | 2026-12-01 | T3 | all rights reserved | https://www.heuking.de/en/news-events/newsletter-articles/detail/cookie-consent-under-the-digital-omnibus-planned-changes-and-technical-implementation.html |
| S-75 | All about sample-size calculations for A/B testing: Novel extensions and practical guide | CIKM 2023 (arXiv 2305.16459) | 2023-08-17 (v2) | not shown | 2026-12-01 | T2 (pre-window) | not stated | https://arxiv.org/abs/2305.16459 |
| S-76 | Raise the Bar on Shared A/B Tests: Make Them Trustworthy | Kohavi | 2022-04-13 | not shown | 2026-12-01 | T3 (pre-window) | not stated | https://docs.google.com/document/d/1sRKParLv0UdOsdAJDTKxPRJstkEDP2Rg/export?format=pdf |
| S-78 | Guía: Uso de cookies para herramientas de medición de audiencia (v. enero de 2024) | Agencia Española de Protección de Datos (AEPD) | 2024-01-11 | not shown | 2026-12-01 | T1 | not stated | https://www.aepd.es/guias/guia-cookies-analiticas-externas.pdf |
| S-79 | The Effects of Monetary Magnitude and Level of Aggregation on the Temporal Framing of Price | Gourville; Marketing Letters 14 | 2003 | not shown | 2026-12-01 | T2 (pre-window) | all rights reserved | https://link.springer.com/article/10.1023/A:1025467002310 |
| S-80 | Atlas and Bartels, Journal of Consumer Research 2018 (periodic pricing; author PDF, title not shown in extract) | Atlas, Bartels | 2018 | not shown | 2026-12-01 | T2 (pre-window) | all rights reserved | https://home.uchicago.edu/~bartels/papers/Atlas-Bartels-2018-JCR.pdf |
| S-81 | Temporal Reframing and Savings: A Field Experiment | Hershfield, Shu, Benartzi; SSRN 3097468 | 2018 | not shown | 2026-12-01 | T2 (pre-window, working paper) | not stated | https://anderson-review.ucla.edu/wp-content/uploads/2021/03/Hershfield_Shu_Benartzi_2018_SSRN-id3097468.pdf |
| S-77 | How Not To Run an A/B Test | Miller | not shown | 2013-05 (update note) | 2026-12-01 | T3 (pre-window) | not stated | https://oreil.ly/Ybhmu |
