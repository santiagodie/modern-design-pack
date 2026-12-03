---
title: Dark patterns, regulatory sweeps, taxonomies and engagement loops
topic: persuasion
file: per-02-dark-patterns.md
covers: Latest European Commission, OECD, ICPEN/GPEN and FTC sweeps and studies; the EU Digital Fairness Act proposal; Mathur and Gray taxonomies; streaks, rewards and notification loops as review signals.
not_here: Effect sizes of persuasion principles and myths (per-01-evidence-status.md); positioning, pricing-page law and measurement (per-03-strategy-pricing-measurement.md).
window: 2023-12-01..2026-12-01
generated: 2026-12-01
source_count: 15
---

## Summary

- Use dark-pattern taxonomies as a review checklist, never as a build menu; the plugin's persuasion dial stops before any pattern listed here (PER-101, PER-102).
- Prevalence is high in every regulator sweep: about 76% of 642 subscription sites and apps showed at least one possible dark pattern in 2024 (PER-103); 148 of 399 EU online shops showed one of three targeted patterns in the 2022 sweep published January 2023 (PER-104).
- In the EU, Digital Services Act (DSA) Article 25 already bars online platforms from deceptive or manipulative interfaces; the Digital Fairness Act (DFA) proposal of 11 November 2026 would extend a ban to traders generally, add addictive-design controls and pricing transparency (PER-105, PER-106). It is a proposal, not law.
- Fake urgency, fake low-stock, hidden information, nagging, obstruction of cancellation and pre-selected choices are the recurring enforcement targets (PER-103, PER-104, PER-106).
- Streaks become goals in themselves and broken streaks drive drop-off; treat platform-set streaks, guilt notifications and variable rewards as review signals unless the user chose the goal and can switch them off (PER-108, PER-109).
- Evidence on harms of engagement loops is thinner than evidence on prevalence; do not quote harm statistics that were not verified here.

## Findings

### PER-101 Use an established taxonomy for review
- **Rule:** When reviewing a page or flow, check it against a published dark-pattern ontology and name each issue with its standard term.
- **Why:** Shared definitions make findings traceable to regulators and research; ad-hoc names lose that link.
- **When it flips:** n/a; taxonomies are for detection, never for generating designs.
- **Values:** Gray et al. harmonise ten academic and regulatory taxonomies into a three-level ontology (high, meso, low) with standardised definitions for 64 pattern types in the published CHI 2024 version; the arXiv preprint counted 65 (S-51). Low-level patterns are user-interface (UI) level and detectable; meso- and high-level patterns are strategies targeted by policy (S-51).
- **Support/status:** n/a.
- **Evidence:** S-51 (T2, ACM CHI 2024); `verified`.
- **Confidence:** high, peer-reviewed and widely cited by regulators.
- **Reuse:** summarise-only (ACM; publication rights licensed, licence of text not stated).

### PER-102 Prevalence baseline from crawl research
- **Rule:** Assume any third-party "urgency" or "social proof" widget may be a turnkey dark pattern; verify what data it actually displays before installing it.
- **Why:** Large-scale crawls found dark patterns delivered by third-party scripts, including deceptive ones.
- **When it flips:** A widget that displays verified, live, attributable data is information, not a dark pattern.
- **Values:** About 53,000 product pages from about 11,000 shopping sites: 1,818 instances on 1,254 sites (about 11.1%), 15 types in 7 categories; 234 deceptive instances on 183 sites; 22 third parties offering dark patterns as turnkey solutions (S-50).
- **Support/status:** n/a.
- **Evidence:** S-50 (T2, ACM CSCW 2019, pre-window foundational: still the canonical crawl taxonomy); `single-source`.
- **Confidence:** medium, old data and authors call it a lower bound.
- **Reuse:** summarise-only; dataset released on GitHub (licence file not read).

### PER-103 ICPEN and GPEN 2024 sweep (subscriptions and privacy)
- **Rule:** For any subscription flow, make the auto-renewal visible and switchable, show cancellation steps and deadlines before purchase, and remove nagging.
- **Why:** These were the most frequent findings in the largest coordinated international sweep in the window.
- **When it flips:** n/a; these are minimum transparency duties.
- **Values:** Sweep 29 January to 2 February 2024; 642 websites and apps offering subscriptions; nearly 76% used at least one possible dark pattern and nearly 67% used several (S-41). 27 authorities from 26 countries took part; first coordination with GPEN (S-42). Polish regulator figures: 75.7% and 66.8%, assessed against six OECD indicators (S-43). GPEN found a majority of reviewed sites used at least one potential dark pattern (S-41); figures of 97% of over 1,000 sites appear only in law-firm summaries (not verified at source).
- **Support/status:** Findings were not determinations of illegality (S-41 framing: "possible" dark patterns).
- **Evidence:** S-41 (T1), S-42 (T2), S-43 (T1); `verified`.
- **Confidence:** high for prevalence figures.
- **Reuse:** link; S-41 is a US federal work [inference: likely public domain].

### PER-104 EU Consumer Protection Cooperation (CPC) sweep on dark patterns
- **Rule:** Remove countdown timers that reset or are not tied to a real deadline, and never hide material information behind extra steps.
- **Why:** These were the three categories EU authorities checked and found on over a third of shops.
- **When it flips:** A timer tied to a real, verifiable end (an event start, a published sale end) is information.
- **Values:** 399 online shops; 148 with at least one of three targeted dark patterns; 42 used fake countdown timers; 54 used design or language to steer choices; 102 apps checked, 27 with at least one pattern (S-44). Authorities concluded at least 37% potentially violated the Unfair Commercial Practices Directive (UCPD) (S-45).
- **Support/status:** UCPD in force; national enforcement follow-up (S-44).
- **Evidence:** S-44 (T1, pre-window foundational: latest EU-wide dark-pattern sweep found), S-45 (T1); `verified`.
- **Confidence:** high, official results.
- **Reuse:** link.

### PER-105 DSA Article 25 (online platforms)
- **Rule:** When the project is an online platform under the DSA, treat any interface that deceives, manipulates or materially impairs free and informed decisions as prohibited.
- **Why:** Article 25 is the first EU provision aimed directly at interface design.
- **When it flips:** Article 25(2) does not apply to practices already covered by the UCPD or the General Data Protection Regulation (GDPR) (S-52 commentary); those laws then govern instead.
- **Values:** Applies to providers of online platforms only, not all traders (S-52).
- **Support/status:** In force; Regulation (EU) 2022/2065 of 19 October 2022. Full article text not opened on EUR-Lex; wording taken from a law-firm reproduction. National enforcement varies: on 17 December 2025 the Commission brought an action against Spain (Case C-841/25) for not adopting the enforcement powers and penalty rules required by DSA Articles 51 and 52, which Spain did not dispute (S-55). [inference] Enforcement of Article 25 against platforms established in Spain may lag until this is resolved; the obligation itself still applies.
- **Evidence:** S-52 (T3), S-55 (T1); `verified` for status, `single-source` for wording.
- **Confidence:** medium, primary text not opened.
- **Reuse:** link to EUR-Lex.

### PER-106 EU Digital Fairness Act proposal
- **Rule:** Design new projects as if the DFA's core bans were already law: no fake scarcity, transparent pricing, easy cancellation, no unwanted renewals or trial-to-subscription traps, and a way to switch off engagement-maximising features.
- **Why:** The Commission's proposal targets exactly the patterns the plugin already treats as review signals; aligning now avoids rework.
- **When it flips:** If the final text changes scope, follow the adopted text.
- **Values:** Proposal adopted 11 November 2026 (S-46). Content per Commission: ban on dark patterns such as fake almost-sold-out claims; real-time current and highest possible price in virtual queues; option to turn off addictive features such as persistent prompts; restrictions on personalised ads and prices targeting minors; easier cancellation and an end to unwanted automatic renewals (S-46). Estimated consumer savings up to EUR 13.7 billion per year (S-46). Public consultation: 1,733 responses, 72% supported binding rules on dark patterns, 70% on addictive design (S-54). Law-firm summary reports an Annex I blacklist and Commission fines up to 6% of global turnover (S-48, not verified in the proposal text).
- **Support/status:** Legislative proposal; not in force; needs Parliament and Council adoption. An EU Kids Act proposal was published in September 2026 (S-47).
- **Evidence:** S-46, S-54 (T1), S-47 (T2), S-48 (T3); `verified` for Commission claims, `single-source` for fines and annex.
- **Confidence:** high for status, medium for details.
- **Reuse:** link; Commission content reuse policy not read.

### PER-107 OECD working definition
- **Rule:** Use the OECD definition when explaining to a client why a pattern is a problem: it focuses on effect on consumer autonomy, not designer intent.
- **Why:** Regulators reference OECD indicators in sweeps (PER-103).
- **When it flips:** n/a.
- **Values:** Report dated 26 October 2022, OECD Digital Economy Paper No. 336; proposes a working definition, prevalence and harm evidence, and policy responses (S-49). It notes dark patterns usually seek more money, data or attention than the consumer wanted and are tied to business models even without malicious intent (S-49, via document extract).
- **Support/status:** Non-binding guidance.
- **Evidence:** S-49 (T2, pre-window foundational: no superseding OECD dark-pattern report found); `single-source`.
- **Confidence:** medium, read at abstract level.
- **Reuse:** summarise-only.

### PER-108 Streaks
- **Rule:** Offer a streak only for a habit the user explicitly set, let users pause or hide it, and never use loss of a streak in notifications.
- **Why:** Logged streaks become goals in themselves, independent of the underlying behaviour, and broken streaks reduce later engagement.
- **When it flips:** For self-chosen habits (practice, exercise) a visible, forgiving streak can support the user's own goal.
- **Values:** Seven studies: intact logged streaks increased subsequent engagement relative to broken ones, independent of actual past behaviour; the effect grew when users blamed themselves for the break and shrank when streaks could be repaired (S-53).
- **Support/status:** Addictive design features are within the DFA proposal's scope (PER-106).
- **Evidence:** S-53 (T2, Journal of Consumer Research April 2023, pre-window by 8 months: canonical streak study); `single-source`.
- **Confidence:** medium, mechanism shown; long-term wellbeing harm not measured.
- **Reuse:** summarise-only.

### PER-109 Variable rewards and notification triggers
- **Rule:** In review, flag unpredictable rewards, infinite feeds and re-engagement notifications that are not user-requested; send notifications only for events the user subscribed to.
- **Why:** Regulators now treat engagement-maximising design as a risk: the DFA proposal names persistent prompts (S-46), and the Commission issued DSA preliminary findings on TikTok's "rabbit hole" recommender effect on 6 November 2026 (S-46, related-news item; press release not opened).
- **When it flips:** Transactional notifications the user needs (delivery, security) are not engagement loops.
- **Values:** none verified for harm magnitude.
- **Support/status:** DSA systemic-risk enforcement ongoing; DFA proposed.
- **Evidence:** S-46 (T1); `single-source`.
- **Confidence:** low for harm size, medium for regulatory direction.
- **Reuse:** link.

### PER-110 Persuasion dial boundary
- **Rule:** Classify any technique as manipulative (review signal only) when it relies on false information, hides material facts, pre-selects for the business, adds friction to leaving, or exploits a bias the user cannot detect.
- **Why:** Every regulator source above converges on these five mechanisms [inference from S-44, S-46, S-49, S-51].
- **When it flips:** n/a.
- **Values:** none.
- **Support/status:** UCPD, DSA Art. 25 in force; DFA proposed.
- **Evidence:** synthesis `[inference]`.
- **Confidence:** medium, synthesis rather than a single source.
- **Reuse:** original to this file.

## Conflicts

| Claim | Position A + sources | Position B + sources | Better supported and why |
|---|---|---|---|
| Count of ontology types | 64 types (CHI 2024 published, S-51) | 65 types (arXiv v1, S-51) | A: published version |
| GPEN prevalence | "Majority" (FTC, S-41) | 97% of over 1,000 (law-firm summaries) | A for citation: primary source; B unverified |
| Who Art. 25 DSA covers | Online platforms only (S-52) | Popular claim that the DSA bans dark patterns everywhere | A: scope limited; DFA would extend it |

## Popular but unsupported

- "Dark patterns are only a problem if you intend to deceive": OECD frames them by effect on autonomy, not intent (PER-107).
- "Countdown timers are fine because everyone uses them": 42 of 399 EU shops were flagged for fake timers (PER-104).
- "The DFA already bans dark patterns": it is a proposal as of 2026-12-01 (PER-106).
- Specific harm figures for streak or notification addiction circulating on social media: none verified in T1/T2 sources here.

## Open questions

- Full DFA Annex I blacklist and penalty regime: read the proposal PDF (S-54) annex.
- FTC "Bringing Dark Patterns to Light" (2022) content and any 2025–2026 FTC dark-pattern actions: search ftc.gov.
- EDPB Guidelines 03/2022 on deceptive design in social media interfaces (final version): open edpb.europa.eu.
- Harm evidence for variable rewards and notifications: search "variable reward schedule app engagement harm meta-analysis", "push notification wellbeing randomised trial".
- CNIL, AEPD and ICO dark-pattern guidance updates in window.
- European Commission DSA preliminary findings against Meta on addictive design (reported 10 July 2026 in a news outlet; not verified).

## Sources

| S-ID | Title | Publisher/author | Published | Updated | Accessed | Tier | Licence | URL |
|---|---|---|---|---|---|---|---|---|
| S-41 | FTC, ICPEN, GPEN Announce Results of Review of Use of Dark Patterns Affecting Subscription Services, Privacy | US Federal Trade Commission | 2024-07-10 | not shown | 2026-12-01 | T1 | not stated | https://ftc.gov/news-events/news/press-releases/2024/07/ftc-icpen-gpen-announce-results-review-use-dark-patterns-affecting-subscription-services-privacy |
| S-42 | ICPEN Sweep finds majority of websites and mobile apps use dark patterns in the marketing of subscription services | ICPEN | 2024-07 | not shown | 2026-12-01 | T2 | not stated | https://icpen.org/news/1360 |
| S-43 | Sweep of bad practices in e-commerce | UOKiK (Polish competition and consumer authority) | 2024 | not shown | 2026-12-01 | T1 | not stated | https://uokik.gov.pl/en/wielkie-wymiatanie-zlych-praktyk-w-e-commerce |
| S-44 | Consumer protection: manipulative online practices found on 148 out of 399 online shops screened (IP/23/418) | European Commission | 2023-01-30 | not shown | 2026-12-01 | T1 (pre-window) | not stated | https://ec.europa.eu/commission/presscorner/api/files/document/print/en/ip_23_418/IP_23_418_EN.pdf |
| S-45 | Sweeps | European Commission | not shown | not shown | 2026-12-01 | T1 | not stated | https://commission.europa.eu/live-work-travel-eu/consumer-rights-and-complaints/enforcement-consumer-protection/sweeps_fi |
| S-46 | Making your online experience fairer | European Commission, DG Communication | 2026-11-11 | not shown | 2026-12-01 | T1 | not stated | https://commission.europa.eu/news-and-media/news/making-your-online-experience-fairer-2026-11-11_en |
| S-47 | Towards a digital fairness act | European Parliamentary Research Service | 2026 | not shown | 2026-12-01 | T2 | not stated | https://research.europarl.europa.eu/EPRS_BRI(2026)791529 |
| S-48 | EU Digital Fairness Act: Consumer-Focused Expansion of the Technology Regulation Landscape | Lexology (law-firm article) | 2026-11 | not shown | 2026-12-01 | T3 | all rights reserved | https://www.lexology.com/library/detail.aspx?g=a82f3e69-8756-41fe-8072-5e3918dcf416 |
| S-49 | Dark commercial patterns (Digital Economy Paper No. 336) | OECD | 2022-10-26 | not shown | 2026-12-01 | T2 (pre-window) | not stated | https://www.oecd.org/en/publications/dark-commercial-patterns_44f5e846-en.html |
| S-50 | Dark Patterns at Scale: Findings from a Crawl of 11K Shopping Websites | Mathur et al.; Proc. ACM HCI 3 CSCW | 2019-11 | 2019-09-20 (arXiv v2) | 2026-12-01 | T2 (pre-window) | not stated | https://arxiv.org/abs/1907.07032v2 |
| S-51 | An Ontology of Dark Patterns Knowledge: Foundations, Definitions, and a Pathway for Shared Knowledge-Building | Gray, Santos, Bielova, Mildner; CHI 2024 | 2024-05-11 | not shown | 2026-12-01 | T2 | not stated | https://arxiv.org/abs/2309.09640 |
| S-52 | The growing regulatory scrutiny around "dark patterns" (reproduces DSA Art. 25) | CMS law firm | not shown | not shown | 2026-12-01 | T3 | all rights reserved | https://cms.law/en/gbr/legal-updates/The-growing-regulatory-scrutiny-around-dark-patterns-and-an-update-on-consumer-law-reforms-in-the-UK |
| S-53 | On or Off Track: How (Broken) Streaks Affect Consumer Decisions | Silverman, Barasch; Journal of Consumer Research 49(6) | 2023-04 | not shown | 2026-12-01 | T2 (pre-window) | all rights reserved | https://udspace.udel.edu/handle/19716/34160 |
| S-55 | Case C-841/25: Action brought on 17 December 2025, European Commission v Kingdom of Spain | Official Journal C/2026/639 (EUR-Lex) | 2026 | not shown | 2026-12-01 | T1 | not stated | https://eur-lex.europa.eu/eli/C/2026/639/oj/eng |
| S-54 | Proposal for a Digital Fairness Act (explanatory memorandum) | European Commission | 2026-11-11 | not shown | 2026-12-01 | T1 | not stated | https://commission.europa.eu/document/download/0575d59f-554f-4a9e-b54b-e6b717175809_en?filename=Proposal+for+a+Digital+Fairness+Act.pdf |
