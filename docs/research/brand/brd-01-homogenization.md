---
title: Homogenization of AI-generated design and how to counter it; distinctive assets versus category codes
topic: brand identity derivation (BRD)
file: brd-01-homogenization.md
covers: why generated identities converge (mode collapse, typicality bias, fixation) and which methods raise diversity; distinctive brand assets versus category conventions
not_here: reading guidelines, owner interviews, logos, favicons, photography and icon licences (brd-02-reading-brand-assets.md); typography, colour construction, style versus identity (brd-03-type-colour-style.md)
window: 2023-12-01..2026-12-01
generated: 2026-12-01
source_count: 19
---

# Homogenization and distinctiveness

## Summary

- The bakery failure (three sites converging on a flour-coloured background and a sign-painter typeface) matches a documented pattern. Language models repeat themselves within one model and converge across models on open-ended requests (S-02, S-03). Preference training rewards typical outputs (S-05). The model vendor confirms the same "distributional convergence" for front-end design (S-13).
- Separate sessions with the same kind of prompt produce the least diverse outputs in the one study that measured it (S-11). That is exactly how the plugin works across projects, so variety cannot be left to chance.
- Picking an identity element because of what it "means" for the category (flour means cream, bakery means hand lettering) is the brand-research version of the same failure. Competitors drawing on the same meaning end up with the same weak, shared asset (S-14).
- Methods with evidence:
  - Generate several explicitly different concepts before choosing (S-01, S-07).
  - Ask the model to state several candidates together with how typical each one is (S-05).
  - Anchor on human or owner material before showing AI output (S-08, S-09).
  - Keep early concepts low-fidelity (S-06, S-12).
- Methods without support, or that backfire:
  - Raising sampling temperature as the main lever: small gains, and output degrades above 1.0 (GPT-4o scale, 0–2) (S-10, S-11).
  - Iterative "make it bolder" refinement (S-11).
  - Blocklists of default fonts, which only shift convergence to a new default (S-13).
- Category conventions still help users orient. Highly prototypical websites are judged more appealing (S-18). The supported split is to follow conventions for structure and interaction and to differentiate in assets taken from the owner's real material `[inference]`.
- Most homogenization evidence comes from text and ideation tasks. Direct evidence for visual web identity is thin (see Open questions).

## Findings

### BRD-001 Treat convergence as the default outcome

- **Rule:** Assume that, without project-specific inputs, any model produces near-identical identities for businesses in the same category. Before accepting an identity, check it against that predictable default.
- **Why:**
  - A study of more than 70 models found two effects: one model repeats itself across runs, and different models give strikingly similar answers to open-ended prompts (S-02, S-03).
  - Annotators systematically prefer familiar text. Training on their preferences sharpens the output distribution towards typical answers, even with a perfect reward model (S-05).
  - Anthropic describes front-end output as converging on safe, high-probability design choices when no direction is given (S-13).
- **When it flips:** When the owner explicitly wants a category-typical look, or when the project has to blend into an existing system (an institutional template, for example). Convergence is then the goal, and it should be stated as a decision.
- **Values:**
  - Infinity-Chat dataset: 26,000 open-ended queries and 31,250 human annotations, 25 per example (S-02).
  - More than 70 models tested (S-03).
  - Across 23 models and 13 languages, homogeneity was lowest where a model is most competent in the language (S-04).
- **Support/status:** n/a
- **Evidence:** S-02 (T2, NeurIPS 2025 Datasets and Benchmarks, oral, best paper per S-03), S-03 (T2), S-04 (T2, abstract only), S-05 (T2, ICML 2026), S-13 (T1 vendor, own product). `verified`
- **Confidence:** High. Several independent groups agree, and the vendor confirms the effect for design specifically.
- **Reuse:** summarise-only (S-02, S-05: licence not stated); link (S-13).

### BRD-002 Separate sessions do not create variety

- **Rule:** When the plugin builds several projects in the same category, assume that independent sessions will produce similar identities. Compare each new identity against the plugin's earlier outputs for that category, or against a description of the category default, before presenting it.
- **Why:**
  - In a 2026 peer-reviewed study on product ideas, GPT-4o run in independent sessions had the lowest diversity of all conditions tested, clearly below the same model generating many ideas within one session (S-11).
  - Each new bakery project is effectively an independent session `[inference]`.
- **When it flips:** When the inputs differ substantially between projects (different owner photos, signage, voice). Diversity then comes from the inputs, not from sampling `[inference]`.
- **Values:** Diversity measured as 1 minus mean pairwise cosine similarity (S-11, Study 3b):
  - GPT-4o, independent sessions: 0.452 (95% confidence interval 0.442 to 0.461).
  - GPT-4o, zero-shot within one session: 0.679.
  - GPT-4o with chain-of-thought prompting: 0.698.
- **Support/status:** n/a
- **Evidence:** S-11 (T2, peer-reviewed). `single-source`
  - Diversity = 1 − mean pairwise cosine similarity of text product ideas (GPT-4o). Independent sessions 0.452 (lowest); humans 0.773. Study 3b: random personas 0.757, random functional constraints 0.735, random Shakespeare sonnets 0.686 (small effect: the heterogeneity has to relate to the task); iterative "make it bolder" refinement 0.575 (reduced diversity). Text ideas, not visual design: applying it to design output is an analogy.
- **Confidence:** High. One peer-reviewed study with a text task, and the mechanism agrees with BRD-001.
- **Reuse:** summarise-only (licence not stated).

### BRD-003 The first association is the mode, not the identity

- **Rule:** When an identity element can be justified only by the business category or by the literal meaning of the name, mark it as a default candidate and require a project-specific reason before keeping it. Examples: a cream "flour" background for a bakery, a hand-lettered face because the name sounds traditional.
- **Why:**
  - Romaniuk (Ehrenberg-Bass Institute) argues that selecting an asset for its prior meaning reduces distinctiveness. Several brands drawing on the same meaning pick the same asset, and an asset shared across competitors is weak (S-14).
  - Prior meaning also makes it harder to attach the brand to the asset in memory, limits where the asset can be used, and makes it harder to protect legally (S-14).
  - Typicality bias predicts that the model will reach for exactly these meaning-led choices (S-05) `[inference]`.
- **When it flips:** When the meaning-led element is already the owner's own documented asset, for example the shop sign really is hand-painted in that style. Then it is evidence from real material, not a default, and it should be kept (see BRD-006).
- **Values:** none
- **Support/status:** n/a
- **Evidence:** S-14 (T3, named Ehrenberg-Bass researcher, edited trade publication), S-05 (T2). `verified` for the brand mechanism; the link to model behaviour is an inference.
- **Confidence:** Medium. The column is argument grounded in the institute's research programme, not a new dataset.
- **Reuse:** summarise-only (all rights reserved).

### BRD-004 Generate several explicitly different concepts before selecting

- **Rule:** Before committing to an identity direction, produce at least three concepts that differ on stated dimensions (palette logic, type role, image treatment). Ask explicitly for them to differ from each other, then select against the owner's material.
- **Why:**
  - In a preregistered experiment, writers who could see up to five AI ideas produced stories rated 8.1% more novel and 9.0% more useful than human-only stories. One idea gave smaller gains (S-01).
  - With GPT-4, chain-of-thought prompting (draft ideas, then revise them to be more distinct) gave the most diverse idea pools of all prompts tested, close to groups of humans (S-07).
  - The Wharton authors recommend asking for several ideas and explicitly asking that they differ (S-08, S-09).
- **When it flips:** When strict brand guidelines already fix the non-negotiable elements. Exploration then covers only the interpretable elements (see brd-02).
- **Values:**
  - Novelty: +5.4% with one AI idea, +8.1% with five; usefulness: +3.7% and +9.0% (S-01).
  - Pool cosine similarity: groups of humans about 0.243 against 0.255 to 0.432 for GPT-4 pools (S-07).
- **Support/status:** n/a
- **Evidence:** S-01 (T2, Science Advances), S-07 (T2 working paper), S-08 and S-09 (T2 institutional summaries of a Nature Human Behaviour paper). `verified`
- **Confidence:** Medium. Strong designs, but all three tasks are textual ideation, not visual identity.
- **Reuse:** adapt (S-01 is CC BY 4.0 with attribution); summarise-only for the others.

### BRD-005 Multiple concepts raise quality but do not by themselves restore collective diversity

- **Rule:** Do not treat "we generated several options" as proof of distinctiveness. Also compare the chosen option against the category default (BRD-001) and against earlier projects (BRD-002).
- **Why:**
  - In the same experiment, stories written with AI ideas were measurably more similar to each other than human-only stories. Writers anchored on the AI idea (S-01).
  - In five brainstorming experiments, ChatGPT-assisted idea sets were significantly narrower in 37 of 45 comparisons. In one task, 94% of AI-assisted ideas shared overlapping concepts and nine participants gave their toy the same name (S-08).
  - Individual quality and collective diversity move in opposite directions (S-01, S-08).
- **When it flips:** n/a for a plugin that serves many owners. The collective effect is what produced the bakery failure.
- **Values:**
  - Story similarity to the AI idea rose by 5.2% (one idea) and 5.0% (five ideas) (S-01).
  - Story similarity to other stories in the same condition rose by an amount equal to 10.7% and 8.9% of the human-only range (S-01).
  - 6% of AI-assisted ideas were unique, against 100% in the human-only group, in the toy task (S-09).
- **Support/status:** n/a
- **Evidence:** S-01 (T2), S-08 (T2), S-09 (T2). `verified`
- **Confidence:** High for text ideation; medium when transferred to visual identity.
- **Reuse:** adapt (S-01); summarise-only (S-08, S-09).

### BRD-006 Anchor on the owner's real material before showing model ideas

- **Rule:** Extract cues from what the owner actually has before generating any directions: photos of the premises, signage, packaging, printed menus, how they write and speak. Use model suggestions only after that inventory exists.
- **Why:**
  - Participants who used their own ideas plus web search produced the most unique concepts. ChatGPT users converged (S-08).
  - The Wharton researchers suggest starting with human ideas before bringing in AI. They also note that part of the convergence came from users writing similar prompts (S-09).
  - Owner material differs between businesses in a way that prompts in the same category do not `[inference]`.
- **When it flips:** When the owner has no material at all (a new business). Use the owner interview in brd-02 to produce material, and fall back on explicit multi-concept generation (BRD-004).
- **Values:** none
- **Support/status:** n/a
- **Evidence:** S-08 (T2), S-09 (T2). `verified` for "human input first raises diversity"; transfer to owner material is `[inference]`.
- **Confidence:** Medium.
- **Reuse:** summarise-only.

### BRD-007 Show early concepts at low and equal fidelity

- **Rule:** When presenting candidate directions, show them at comparable, deliberately low fidelity: swatches, type specimens, a rough layout. Do not polish one option and show the others as rough sketches.
- **Why:**
  - In a CHI 2024 experiment with 60 participants, support from an AI image generator during ideation led to higher fixation on an initial example. Fluency, variety and originality were lower than in the baseline condition (S-06).
  - Fixation arose both while writing prompts and while reacting to the generated images (S-06).
  - A 2025 system paper proposes lowering the fidelity of generated images to reduce this fixation (S-12).
- **When it flips:** When the owner has already chosen a direction and is reviewing finish details.
- **Values:** N=60, between-participants design (S-06).
- **Support/status:** n/a
- **Evidence:** S-06 (T2, CHI 2024). `verified`. S-12 (T2 preprint) is `single-source` on the low-fidelity remedy.
- **Confidence:** Medium. The fixation finding is solid; the remedy is less tested.
- **Reuse:** adapt (S-06 arXiv version is CC BY 4.0); summarise-only (S-12).

### BRD-008 Ask for a spread of candidates with their typicality, not a single answer

- **Rule:** When asking a model for identity directions, request several candidates and an estimate of how typical each is for the category. Then deliberately evaluate the less typical candidates that still fit the owner's evidence.
- **Why:**
  - Verbalized sampling asks the model to output a set of responses with stated probabilities. It recovers much of the diversity lost in alignment without any retraining, and quality holds (S-05).
  - Different prompts collapse to different modes, so a prompt asking for a distribution reaches past the single most typical answer (S-05).
- **When it flips:** When the decision is constrained by guidelines (non-negotiable elements). Sample only within the interpretable space.
- **Values:** In the paper's example, the averaged verbalized distribution matched a reference pretraining distribution with a Kullback-Leibler divergence of 0.12, while direct prompting kept returning a few modes (S-05).
- **Support/status:** n/a
- **Evidence:** S-05 (T2, Proceedings of the 43rd International Conference on Machine Learning, 2026). `single-source` for design use.
- **Confidence:** Medium. Peer-reviewed, but not tested on visual design tasks.
- **Reuse:** summarise-only.

### BRD-009 Do not solve convergence with a blocklist

- **Rule:** When a default (a font, a gradient) is identified as convergent, do not simply ban it. Require each replacement to be derived from project evidence, otherwise the model moves to the next most common choice.
- **Why:**
  - Anthropic reports that even with explicit instructions to avoid certain fonts, Claude converged on other common choices, naming Space Grotesk. Its published prompt therefore adds a further instruction to vary (S-13).
  - The same published prompt lists recommended fonts by aesthetic. This is exactly the kind of starter list the plugin rejects (see Conflicts).
- **When it flips:** Blocklists remain useful as a review check that flags defaults, as long as they are not the generation method `[inference]`.
- **Values:**
  - Named first-order defaults: Inter, Roboto, Open Sans, Lato, Arial, system fonts, purple gradients on white (S-13).
  - Named second-order default: Space Grotesk (S-13).
- **Support/status:** n/a
- **Evidence:** S-13 (T1 for the vendor's own model behaviour). `single-source` (vendor observation, no published metric).
- **Confidence:** Medium. This is a direct observation by the vendor, but it is not quantified.
- **Reuse:** link.

### BRD-010 Diversify by changing inputs before raising randomness

- **Rule:** To diversify identities, change the inputs first, and tie them to the task: the owner's material, explicit difference constraints and several concepts. Raising sampling temperature is a secondary step with small gains, on providers that allow it (not current Claude models; S-19). Do not run loops of "make it more distinctive" refinement.
- **Why:**
  - Temperature does raise diversity, but only a little. In S-11, Study 3a, raising GPT-4o's temperature from 0 to 1 moved diversity from 0.618 to 0.679, and above 1.0 (GPT-4o scale, 0–2) the output often stopped making sense. A 2026 preprint summarising earlier experiments reports the same pattern (S-10).
  - Task-related changes to the inputs gave the highest machine diversity in S-11, Study 3b: random personas 0.757 and random functional constraints 0.735, against 0.773 for humans.
  - In the same Study 3b, an agent asked to make ideas "bolder" reached only 0.575, and independent sessions gave the lowest value of all, 0.452 (see BRD-002).
  - More eccentric personas and constraints did not raise diversity monotonically (S-11), so the inputs have to relate to the task, not just be unusual.
- **When it flips:** When the inputs are already varied (the owner's material gathered, difference constraints set, several concepts produced) and the candidates are still too close, the next step is another change of input, such as random constraints or clearly different concepts, not temperature. Current Claude models do not let you adjust temperature: on Claude 4.7 and later, earlier API versions reject a non-default value with a 400 error, and API version 2026-10-21 removes the parameter. Anthropic recommends omitting it and guiding the model with the prompt (S-19). With other providers, the temperature scale depends on the provider, and S-11 covers only GPT-4o (scale 0–2).
- **Values:** Diversity is 1 − mean pairwise cosine similarity (S-11). The two studies are separate experiments: do not compare a Study 3a figure with a Study 3b figure.
  - S-11, Study 3a (GPT-4o, temperature 0 → 1): 0.618 → 0.679. Above 1.0 (GPT-4o scale, 0–2), output often nonsensical.
  - S-11, Study 3b (GPT-4o): random constraints 0.735; random personas 0.757; "bolder" agent 0.575; independent sessions 0.452 (lowest); humans 0.773.
- **Support/status:** n/a
- **Evidence:** S-11 (T2, peer-reviewed) for every figure, the temperature effect (Study 3a), the input conditions and the non-monotonic effect (Study 3b). S-10 (T2 preprint) agrees on temperature. S-19 (T1, vendor documentation) for the status of temperature in Claude. `single-source` for the figures.
- **Confidence:** Medium. Limit: S-11 measured text product ideas generated with GPT-4o. Applying it to visual design generated with Opus is an analogy. Temperature scales depend on the provider, so "above 1.0" on the GPT-4o scale does not carry over to Claude (S-19).
- **Reuse:** summarise-only.

### BRD-011 Judge identity elements by fame and uniqueness

- **Rule:** Assess each candidate identity element on two questions. Will it be seen often and consistently enough to be linked to this business (fame)? Could it belong only to this business, not to its competitors (uniqueness)?
- **Why:**
  - Ehrenberg-Bass defines distinctive assets as non-name elements that trigger the brand. They are measured on fame and uniqueness, and plotted on a grid of the two (S-17, S-16).
  - Romaniuk warns that measuring fame with prompts inflates scores by up to about 20 percentage points. For an asset to replace the brand name, its fame score needs to be close to 100% (S-15).
- **When it flips:** For a new business no asset has fame yet. Choose for future uniqueness and plan consistent use (BRD-012).
- **Values:**
  - Prompted measurement inflates fame by up to about 20 percentage points (S-15).
  - Target fame for use as a name substitute: as close to 100% as possible (S-15).
- **Support/status:** n/a
- **Evidence:** S-15 (T3 trade report of a talk), S-16 (T3 trade report of a peer-reviewed study), S-17 (T2 book, pre-window foundational: still the reference text for the framework). `verified`
- **Confidence:** Medium. The framework is well established; the figures come from secondary reports of the research.
- **Reuse:** summarise-only.

### BRD-012 Build an asset before using it alone

- **Rule:** Present a chosen asset (symbol, colour, pattern) together with the business name consistently across all pages. Do not use it alone in place of the name until it has had time to build a link with the name.
- **Why:**
  - Romaniuk separates building an asset, which needs co-presentation with the brand name, from using an asset as a stand-in for the name. Using weak assets alone gives weaker branding (S-15).
  - A strong asset is one that is used often, not only on special occasions (S-14).
- **When it flips:** Where a platform forces a name-less mark, such as a favicon or app icon. Choose the most established element there (see brd-02).
- **Values:** none
- **Support/status:** n/a
- **Evidence:** S-14 (T3), S-15 (T3). `verified`
- **Confidence:** Medium.
- **Reuse:** summarise-only.

### BRD-013 Do not trust intuition about distinctiveness

- **Rule:** Before claiming that an element is distinctive, compare it against real competitor sites (named by the owner or found by search) and record what was compared. Do not rely on the model's or the owner's sense that it "feels unique".
- **Why:**
  - Ehrenberg-Bass-affiliated researchers tested more than 400 brand elements. Marketers' judgements of asset strength were rarely accurate: they overestimated fame and underestimated uniqueness, and were more accurate only for strong assets (S-16).
  - Category familiarity biases judgement. Both the model and the owner are highly category-familiar `[inference]`.
- **When it flips:** n/a
- **Values:** More than 400 brand elements tested (S-16).
- **Support/status:** n/a
- **Evidence:** S-16 (T3 report of a peer-reviewed study; the paper itself was not opened). `single-source`
- **Confidence:** Medium-low.
- **Reuse:** summarise-only.

### BRD-014 Follow category codes for orientation, differentiate in assets

- **Rule:** Follow category and web conventions in layout, navigation, controls and the information users expect to find (opening hours, location, menu). Put distinctiveness into assets derived from the owner's material: colour logic, typographic voice, imagery.
- **Why:**
  - Websites low in visual complexity and high in prototypicality were judged most appealing. Prototypicality affected judgements within very short exposures, and its effect grew with exposure time (S-18).
  - The current WCAG 3 draft includes requirements for consistent interactions and conventional patterns (see brd-03, S-28).
  - Distinctive-asset research locates brand recognition in non-name assets, not in unusual structure (S-17) `[inference: the split between structure and assets is a synthesis, not a tested rule]`.
- **When it flips:**
  - When the owner's brand already owns an unconventional structural element that customers recognise.
  - When the category's dominant visual code is itself what makes the business invisible. In that case differentiate in assets, never in usability-critical patterns.
- **Values:** Prototypicality and complexity effects on aesthetic ratings at exposures of 17 to 50 milliseconds (S-18).
- **Support/status:** n/a
- **Evidence:** S-18 (T2, pre-window foundational: a canonical study on web prototypicality, not superseded), S-17 (T2). `verified` for each part; the split is `[inference]`.
- **Confidence:** Medium.
- **Reuse:** summarise-only.

## Conflicts

| Claim | Position A and sources | Position B and sources | Better supported and why |
|---|---|---|---|
| Generative AI makes creative output better | Individual outputs are rated more novel, useful and enjoyable (S-01, S-08) | Collective output becomes more similar (S-01, S-08, S-02) | Both hold at different levels. For a plugin serving many owners the collective level decides, so treat individual gains as insufficient (BRD-005). |
| Persona prompting increases diversity | A famous-founder persona slightly raised GPT-4 diversity (cosine 0.368 against a 0.377 baseline) (S-07) | More eccentric personas and constraints did not raise diversity in a straight line and pushed ideas away from human ones (S-11) | Chain-of-thought prompting with explicit difference is more consistently supported (S-07, S-11). Persona effects are small and unstable. |
| Fixing AI-default design | Ban default fonts and supply a list of better fonts by aesthetic (S-13) | The plugin forbids starter font lists; S-13 itself reports convergence on a new default | Derivation from project evidence is better supported. The vendor's own observation shows that blocklists only move the mode (BRD-009). Conflicts with the plugin principle "no starter palettes or font lists". |
| Choose brand elements for their meaning | Common practice picks colours or shapes that express category values (described in S-14 as the usual tactic) | Meaning-led selection lowers uniqueness and makes building and protecting the asset harder (S-14) | Position B has the stronger research grounding, but S-14 is argument, not new data. Medium confidence. |
| Conventional versus distinctive design | Prototypical sites are judged more appealing (S-18) | Assets shared across competitors are weak (S-14) | Not a real contradiction once structure and assets are separated (BRD-014, `[inference]`). |

## Popular but unsupported

- **"Turn the temperature up to get more creative designs."** Temperature does add some diversity, but its gains are smaller than those from changing the inputs, and above 1.0 (GPT-4o scale, 0–2) the output degrades (S-11, Study 3a; S-10). Change the inputs first (BRD-010).
- **"AI is more creative than humans, so let it lead."** Access to AI ideas did not raise the ceiling for the most creative writers. It mostly lifted less creative writers to the same level (S-01).
- **"Tell the model to be bold and it will be original."** Iterative "bolder" refinement greatly reduced diversity in S-11.
- **"Pick colours that express what you sell, for example green for organic."** Meaning-led selection produces shared, weak assets (S-14).
- **"Avoid Inter and purple gradients and the AI look is gone."** The vendor reports a second-order default (S-13). The look comes from the sampling process, not from one font.

## Open questions

- **No peer-reviewed study measures homogenization in generated web identities.** That means palettes, typefaces and layouts generated for many businesses in the same category. Search to run: ACM Digital Library and arXiv, 2024 to 2026, for "LLM website generation diversity", "design token diversity", "generative UI homogenization", and the CHI 2025 and 2026 and UIST 2025 proceedings.
- **Verbalized sampling (S-05) is untested on structured design decisions.** These include colour roles and type pairs. A small replication on the plugin's own outputs would settle this.
- **The independent-sessions result (S-11) is a single study.** Look for replications, or run three to five same-category projects and measure pairwise similarity of the resulting design tokens.
- **Distinctive-asset research is mostly about large consumer brands.** Evidence on small local businesses with low media weight was not found. Search Ehrenberg-Bass publications, the Journal of Advertising Research and the European Journal of Marketing for "small business distinctive assets".
- **The Nature Human Behaviour paper behind S-08 and S-09 was not opened directly.** Its figures here come from its authors' institutional summaries. Open DOI 10.1038/s41562-025-02173-x to confirm.
- **The study behind S-16 was not opened.** Find the original paper by Brus, Hartnett, Faulkner and Driesener.

## Sources

| S-ID | Title | Publisher / author | Published | Updated | Accessed | Tier | Licence | URL |
|---|---|---|---|---|---|---|---|---|
| S-01 | Generative AI enhances individual creativity but reduces the collective diversity of novel content | Science Advances; Doshi, Hauser | 2024-07-12 | not shown | 2026-12-01 | T2 | CC BY 4.0 | https://pmc.ncbi.nlm.nih.gov/articles/PMC11244532/ |
| S-02 | Artificial Hivemind: The Open-Ended Homogeneity of Language Models (and Beyond) | arXiv and NeurIPS 2025 Datasets and Benchmarks; Jiang et al. | 2025-10-27 | not shown | 2026-12-01 | T2 | not stated | https://arxiv.org/abs/2510.22954 |
| S-03 | Allen School researchers earn NeurIPS Best Paper Award for revealing the Artificial Hivemind effect | University of Washington Allen School News | not shown (refers to December 2025 as last month) | not shown | 2026-12-01 | T2 | not stated | https://news.cs.washington.edu/?p=40103 |
| S-04 | The Multilingual Artificial Hivemind: Do All LLMs Think Alike in Every Language? | NeurIPS 2026 virtual site (abstract) | 2026 | not shown | 2026-12-01 | T2 | not stated | https://neurips.cc/virtual/2026/164689 |
| S-05 | Verbalized Sampling: How to Mitigate Mode Collapse and Unlock LLM Diversity | PMLR volume 306 (ICML 2026); Zhang, Yu, Chong, Sicilia, Tomz, Manning, Shi | 2026 (arXiv v1 2025-10) | arXiv v3 2025-10-10 | 2026-12-01 | T2 | not stated | https://proceedings.mlr.press/v306/zhang26hy.html |
| S-06 | The Effects of Generative AI on Design Fixation and Divergent Thinking | CHI 2024; Wadinambiarachchi, Kelly, Pareek, Zhou, Velloso | 2024-05-11 | not shown | 2026-12-01 | T2 | CC BY 4.0 (arXiv version) | https://arxiv.org/html/2403.11164v1 |
| S-07 | Prompting Diverse Ideas: Increasing AI Idea Variance | Wharton working paper; Meincke, Mollick, Terwiesch | 2024-01-27 | not shown | 2026-12-01 | T2 | not stated | https://arxiv.org/pdf/2402.01727 |
| S-08 | New in Nature: ChatGPT Decreases Idea Diversity in Brainstorming | Mack Institute, Wharton (summary of Meincke, Nave, Terwiesch, Nature Human Behaviour 2025) | 2025 | not shown | 2026-12-01 | T2 | not stated | https://mackinstitute.wharton.upenn.edu/2025/new-in-nature-chatgpt-decreases-idea-diversity-in-brainstorming/ |
| S-09 | Knowledge at Wharton article on the same study | Knowledge at Wharton | not shown | not shown | 2026-12-01 | T2 | not stated | https://knowledge.wharton.upenn.edu/?p=37034 |
| S-10 | Preprint on mechanisms of LLM idea homogeneity and prompting interventions | arXiv 2602.20408 (authors not captured) | 2026-02 | not shown | 2026-12-01 | T2 (preprint) | not stated | https://arxiv.org/pdf/2602.20408 |
| S-11 | AI and Its Impact on Creativity and Diversity: An Empirical Study of LLM-Generated Product Ideas | Production and Operations Management; Terwiesch, Meincke, Girotra, Mollick, Nave, Ulrich; arXiv 2607.27553 | 2026 (accepted 2026-07, peer-reviewed) | not shown | 2026-12-01 | T2 | not stated | https://arxiv.org/pdf/2607.27553 |
| S-12 | Inkspire: Supporting Design Exploration with Generative AI through Analogical Sketching | arXiv 2501.18588 | 2025-01 | not shown | 2026-12-01 | T2 (preprint) | not stated | https://arxiv.org/pdf/2501.18588 |
| S-13 | Improving frontend design through Skills | Anthropic (Claude blog); Rajasekaran, Wei, Bricken | 2025-11-12 | not shown | 2026-12-01 | T1 (vendor, own product) | not stated | https://claude.com/blog/improving-frontend-design-through-skills |
| S-14 | Leaning on meaning could undermine your distinctive assets | Marketing Week; Jenni Romaniuk | 2025-09 (inferred from asset paths) | not shown | 2026-12-01 | T3 | all rights reserved | https://www.marketingweek.com/jenni-romaniuk-meaning-distinctive-assets/ |
| S-15 | Mumbrella360: Ehrenberg-Bass Professor says you are poorly branding if you focus on assets over your brand | Mumbrella | 2024-05 (inferred from asset paths) | not shown | 2026-12-01 | T3 | all rights reserved | https://mumbrella.com.au/mumbrella360-ehrenberg-bass-professor-says-youre-poorly-branding-if-youre-focusing-on-assets-over-your-brand-832843 |
| S-16 | Marketers' judgement of brand asset strength rarely accurate, study finds | Marketing Week | not shown | not shown | 2026-12-01 | T3 | all rights reserved | https://www.marketingweek.com/marketers-judgement-strength-brand-assets-rarely-accurate/ |
| S-17 | Building Distinctive Brand Assets (catalogue page and contents) | Oxford University Press; Jenni Romaniuk | 2018-03-16 (pre-window, foundational) | ebook 2021-07-09 | 2026-12-01 | T2 | all rights reserved | https://www.oup.com.au/books/higher-education/business-marketing/9780190337148 |
| S-18 | The role of visual complexity and prototypicality regarding first impression of websites | International Journal of Human-Computer Studies 70(11); Tuch et al. | 2012 (pre-window, foundational) | not shown | 2026-12-01 | T2 | not stated | https://research.google/pubs/the-role-of-visual-complexity-and-prototypicality-regarding-first-impression-of-websites-working-towards-understanding-aesthetic-judgments/ |
| S-19 | Model deprecations (section "API parameter deprecations") | Anthropic (Claude Platform documentation) | not shown | not shown | 2026-12-04 | T1 (vendor, official documentation) | not stated | https://platform.claude.com/docs/en/about-claude/model-deprecations#api-parameter-deprecations |

### Read depth

- **Opened in full:** S-01, S-13, S-14.
- **Read from the publisher's abstract or summary page plus extracts of the full text:** S-02, S-03, S-05, S-06, S-07, S-11.
- **Read from the abstract or summary only:** S-04, S-08, S-09, S-10, S-12, S-15, S-16, S-17, S-18.
- **Read in part:** S-19 (section only: "API parameter deprecations").

Re-verify figures from summary-only sources before quoting them in plugin reference files.
