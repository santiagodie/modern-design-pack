---
title: Plain language, scannability and machine-sounding text
topic: Website copy and interface text (editing without adding facts)
file: cnt-02-plain-language-scanning.md
covers: Q3 plain language (ISO 24495-1, EU and Spanish guidance, readability formulas in English and Spanish); Q4 how people read the web and headings; Q8 stylistic markers of LLM-written text
not_here: voice, tone, microcopy, reviews and testimonials (cnt-01); Spanish orthography, tu/usted, number and date formats, localization (cnt-03)
window: 2023-12-01..2026-12-01
generated: 2026-12-01
source_count: 13
---

# Plain language, scannability and machine-sounding text

## Summary

- Plain language is defined by outcome: readers can find, understand and use the information. ISO 24495-1 (Spanish identical version UNE-ISO 24495-1:2024) puts reader success above mechanical readability scores (CNT-028).
- ISO 24495-1 also asks authors to select only accurate content and not to hide what readers need, which supports the plugin's no-invention rule (CNT-029).
- Order content by importance, use the reader's words, keep sentences and paragraphs short, prefer active voice (CNT-030 to CNT-033).
- Plain language and easy-to-read are different targets with different rules (CNT-034).
- Readability formulas: never apply English Flesch thresholds to Spanish; if a Spanish score is needed, the Flesch-Szigriszt index with the INFLESZ scale is the validated option; treat any score as a regression check, not a target (CNT-036).
- No reputable source found sets reading grade levels per page type; decide from audience and task (CNT-037).
- People scan; how much they read depends on motivation, task, focus and personal habits. Descriptive, front-loaded headings and sentences carry the message (CNT-038 to CNT-042).
- Machine-sounding text has measurable markers (participial clauses, nominalisations, overused "summative" vocabulary, genre mismatch). Fix them by restoring concrete subjects, verbs and facts from the source, never by inventing human-sounding detail (CNT-043 to CNT-046).

## Findings

### Q3. Plain language

#### CNT-028 Judge plainness by reader success, not by a score

- **Rule:** Treat a text as plain when intended readers can find, understand and use it, and check that with readers when stakes are high; use readability formulas only as a secondary signal.
- **Why:** ISO 24495-1 defines plain language by those three outcomes and states that it focuses on how successfully readers can use the document rather than on mechanical measures such as readability formulas. Its fourth principle requires evaluating the document with readers.
- **When it flips:** For comparing two drafts of the same text, a formula is a cheap regression check [inference].
- **Values:** 4 principles: relevant, findable, understandable, usable.
- **Support/status:** International standard ISO 24495-1:2023 (published 2023-06); Spanish adoption UNE-ISO 24495-1:2024 (published 2024-02-07, identical)
- **Evidence:** S-01, S-02, S-03 (T1); verified (introduction text read in the final draft preview, see Sources)
- **Confidence:** high
- **Reuse:** summarise-only (ISO and UNE all rights reserved).

#### CNT-029 Select only accurate content; omit nothing the reader needs (MUST, truthfulness)

- **Rule:** When editing, keep every fact the reader needs, add none that the source does not contain, and remove only what readers do not need.
- **Why:** ISO 24495-1 guideline 5.1.6 asks authors to select accurate content, to exclude false or misleading content, and not to hide content readers need to know.
- **When it flips:** Does not flip. Shortening is allowed only for content readers do not need.
- **Values:** none
- **Support/status:** International standard (voluntary); truthfulness is a plugin MUST
- **Evidence:** S-02 (T1); single-source
- **Confidence:** high
- **Reuse:** summarise-only.

#### CNT-030 Put the most important information first

- **Rule:** Start with what most readers need; follow with details; place warnings before the instructions they qualify when a mistake could cause harm.
- **Why:** ISO 24495-1 guideline 5.2.2 lists these ordering rules. GOV.UK calls this front-loading or the inverted pyramid. NN/g recommends front-loading content, subheadings and links for scanners.
- **When it flips:** Step-by-step procedures follow chronological order (ISO 5.2.2).
- **Values:** none
- **Support/status:** n/a
- **Evidence:** S-02, S-06, S-07 (T1, T2, T2); verified
- **Confidence:** high
- **Reuse:** S-06 adopt with attribution (OGL v3.0); others summarise-only.

#### CNT-031 Use the reader's words; define unavoidable terms once

- **Rule:** Prefer familiar, short words and the terms readers themselves use; when a technical or legal term is necessary, explain it in plain words on first use; use the same word for the same thing throughout.
- **Why:** GOV.UK: specialists also prefer plain English; check search terms to learn users' words. EU Publications Office: explain difficult words, keep terminology consistent ("Search" not later "Find"), avoid idioms and figurative language. Google advises avoiding figurative language, jargon and clichés.
- **When it flips:** Specialist audiences may need the precise term, but it still gets a first-use explanation (GOV.UK).
- **Values:** none
- **Support/status:** n/a
- **Evidence:** S-05, S-04, S-13 (T2, T1, T3); verified
- **Confidence:** high
- **Reuse:** S-05 adopt with attribution (OGL); S-13 adapt with attribution (CC BY 4.0); S-04 summarise-only (reuse terms not opened).

#### CNT-032 Keep paragraphs and sentences short, as a heuristic

- **Rule:** Aim for short paragraphs and split long sentences, using numeric limits as review triggers rather than hard caps.
- **Why:** Long chunks lose scanners and readers with low literacy.
- **When it flips:** Legal or contractual text where splitting would change meaning; Spanish averages longer words, so word-count limits transfer only approximately [inference].
- **Values:** GOV.UK: no more than 5 sentences per paragraph; try to split sentences over 25 words. GOV.UK sets no maximum or minimum page length.
- **Support/status:** n/a
- **Evidence:** S-05 (T2); single-source (European Commission "How to write clearly" figure of 20 words on average was seen only in an unofficial copy; see Open questions)
- **Confidence:** medium
- **Reuse:** adopt with attribution (OGL v3.0).

#### CNT-033 Prefer active voice, direct address and positive phrasing

- **Rule:** Name who does what, address the reader as "you", and say what to do rather than what not to do.
- **Why:** EU Publications Office gives before/after examples for all three. GOV.UK says active voice keeps sentences short and user-focused.
- **When it flips:** Passive is acceptable when the outcome matters more than the agent, or when it keeps the focus on the user (GOV.UK examples).
- **Values:** none
- **Support/status:** n/a
- **Evidence:** S-04, S-05 (T1, T2); verified
- **Confidence:** high
- **Reuse:** S-05 adopt with attribution; S-04 summarise-only.

#### CNT-034 Distinguish plain language from easy-to-read

- **Rule:** Use plain language for general audiences; switch to easy-to-read rules only when the page targets people with intellectual, learning or cognitive disabilities or low literacy, and ideally test with them.
- **Why:** ISO 24495-1 says plain language is not easy language. EU Publications Office describes easy-to-read as a specialised format (single-idea sentences, a new line per sentence, no fractions or percentages) following Inclusion Europe's standard.
- **When it flips:** A site may offer both versions of key pages [inference].
- **Values:** EU Publications Office easy-to-read: line height at least 1.5 times the font size; numbers as digits; full dates ("10 April 2005").
- **Support/status:** n/a
- **Evidence:** S-02, S-04 (T1); verified
- **Confidence:** high
- **Reuse:** summarise-only.

#### CNT-035 Numbers in plain and easy-to-read copy

- **Rule:** In English interface and easy-to-read text, write numbers as digits and dates in full; in Spanish running prose, follow the RAE rules in cnt-03, which prefer words for simple numbers and fractions.
- **Why:** EU Publications Office (easy-to-read) and the RAE's Diccionario panhispanico de dudas give different advice for different genres (see Conflicts).
- **When it flips:** Interface strings, tables, prices and data in both languages use digits (the RAE also prescribes digits in labels, tables, technical texts and advertising).
- **Values:** none
- **Support/status:** n/a
- **Evidence:** S-04 (T1); cross-reference cnt-03; conflicting
- **Confidence:** medium
- **Reuse:** summarise-only.

#### CNT-036 Readability formulas: language-specific, and secondary

- **Rule:** Do not score Spanish text with English Flesch thresholds; if a Spanish score is required, use the Flesch-Szigriszt index read on the INFLESZ scale, and use it only to compare drafts.
- **Why:** Barrio-Cantalejo et al. sampled 210 Spanish publications and concluded neither Flesch's nor Szigriszt's original scales fit Spanish reading habits, proposing INFLESZ bands; health texts above 55 are more likely to be read and understood. The widely used Fernandez-Huerta formula has a reported inverted sentence term (single, non-peer-reviewed source).
- **When it flips:** Never use a formula as the only acceptance criterion (CNT-028).
- **Values:** INFLESZ bands: very difficult below 40; somewhat difficult 40 to 55; normal 55 to 65; fairly easy 65 to 80; very easy above 80. Sample means: adult newsstand 60; school books 67.39; scientific journals 37.9. Flesch (English): 206.835 - 84.6 x syllables/words - 1.015 x words/sentences.
- **Support/status:** pre-window (foundational: INFLESZ remains the reference Spanish validation found)
- **Evidence:** S-08 (T2), S-09 (T3); single-source for each claim
- **Confidence:** medium for INFLESZ; low for the Fernandez-Huerta error.
- **Reuse:** S-08 adapt with attribution (CC BY-SA 4.0, share-alike); S-09 summarise-only.

#### CNT-037 Reading level per page type: decide by audience and task

- **Rule:** Set the target difficulty from who reads the page, why, and in what context (for example, a checkout error versus a technical specification), not from a fixed grade per page type.
- **Why:** ISO 24495-1 asks authors to identify readers' literacy, purpose and context, including time available and emotional state. GOV.UK applies plain English to specialist content too. No T1 or T2 source found in this run assigns grade levels by page type.
- **When it flips:** Regulated documents may carry statutory readability requirements (none verified here).
- **Values:** none found
- **Support/status:** n/a
- **Evidence:** S-02, S-05 (T1, T2); [inference] for the absence of page-type levels
- **Confidence:** medium
- **Reuse:** n/a

### Q4. Scannability

#### CNT-038 Write for scanning; expect partial reading

- **Rule:** Assume most visitors scan, so make every heading, first sentence and link carry meaning on its own.
- **Why:** NN/g's eyetracking studies from 2006 to 2019 (over 500 participants) found people still primarily scan; scanning all or most text is rare; reading depth depends on motivation, task type, focus and personal characteristics.
- **When it flips:** Highly motivated readers of long-form content read more linearly (NN/g observed near-linear reading until an interruption).
- **Values:** none
- **Support/status:** pre-window (foundational: latest edition of NN/g's report, April 2020)
- **Evidence:** S-07, S-06 (T2); verified
- **Confidence:** high
- **Reuse:** summarise-only (S-07); S-06 adopt with attribution.

#### CNT-039 Headings that work on their own

- **Rule:** Write headings that are descriptive, front-loaded and, where natural, start with a verb; avoid generic labels like "Introduction"; make the body make sense without them.
- **Why:** GOV.UK lists these properties; ISO 24495-1 says headings help readers predict what comes next.
- **When it flips:** GOV.UK advises against question headings; a question heading may fit when users search with that exact question [inference; no source found].
- **Values:** none
- **Support/status:** accessibility: headings must also be marked up as headings (see accessibility files)
- **Evidence:** S-06, S-02 (T2, T1); verified
- **Confidence:** high
- **Reuse:** S-06 adopt with attribution.

#### CNT-040 Front-load sentences, links and summaries

- **Rule:** Put the key word or fact at the start of each sentence, list item and link text, and do not repeat the page summary in the first paragraph.
- **Why:** NN/g recommends front-loading in structure, subheadings and links; GOV.UK forbids repeating the summary.
- **When it flips:** none found
- **Values:** none
- **Support/status:** n/a
- **Evidence:** S-07, S-06 (T2); verified
- **Confidence:** high
- **Reuse:** as above.

#### CNT-041 Keep promotional inserts out of reading paths

- **Rule:** Avoid pull quotes, inline ads and newsletter prompts in the middle of body text that users must read.
- **Why:** NN/g observed participants reading almost linearly until a pull quote or inline ad, then dropping into light scanning.
- **When it flips:** Pull quotes are acceptable where the page is meant to be skimmed rather than read [inference].
- **Values:** none
- **Support/status:** n/a
- **Evidence:** S-07 (T2); single-source
- **Confidence:** medium
- **Reuse:** summarise-only.

#### CNT-042 Make row-by-row reading meaningful in grids and zigzag layouts

- **Rule:** In tables, card grids and alternating text-image rows, order cells so that reading across each row, then down, gives a sensible sequence.
- **Why:** NN/g describes a "lawn-mower" gaze pattern on such layouts.
- **When it flips:** Single-column mobile layouts linearise the order anyway; check the stacked order too [inference].
- **Values:** none
- **Support/status:** n/a
- **Evidence:** S-07 (T2); single-source
- **Confidence:** medium
- **Reuse:** summarise-only.

### Q8. Machine-sounding text

#### CNT-043 Undo dense, noun-heavy syntax

- **Rule:** When editing, turn participial tag clauses and nominalisations into finite verbs with concrete subjects.
- **Why:** Reinhart et al. compared human and LLM continuations of the same texts using Biber's 66 features. Instruction-tuned models used present participial clauses at 2 to 5 times the human rate and nominalisations at 1.5 to 2 times, producing a dense, noun-heavy style even when asked to imitate informal text. GOV.UK independently flags "-ion" and "-ment" words as lengthening sentences.
- **When it flips:** Technical reference text legitimately uses more nominalisations; match the genre (CNT-045).
- **Values:** GPT-4o versus human: present participial clauses 5.3 times; "that" clauses as subject 2.6 times; nominalisations 2.1 times; phrasal coordination 1.9 times; agentless passives about 0.5 times.
- **Support/status:** English only; models tested: GPT-4o, GPT-4o Mini, four Llama 3 variants
- **Evidence:** S-11, S-05 (T2, T2); verified
- **Confidence:** medium; peer-reviewed, but limited to English and to 2024 models.
- **Reuse:** summarise-only (licence not checked).

#### CNT-044 Remove empty summative flourishes instead of swapping synonyms

- **Rule:** Delete sentences that sum up or praise without adding a fact; do not just replace flagged words with synonyms.
- **Why:** Reinhart et al. found GPT-4o used words such as "camaraderie", "tapestry", "intricate" and "palpable" at over 100 times the human rate, and suggest a preference for grandiose but hollow summative sentences. Kobak et al. found an abrupt rise in certain style words in biomedical abstracts after LLMs appeared.
- **When it flips:** Single words are weak evidence: marker words differ by model, and human writing is absorbing them (Holzwarth et al. estimate 89% of PubMed Central papers show excess LLM vocabulary by the end of 2025). Judge the sentence's function, not the word.
- **Values:** Kobak et al.: at least 13.5% of 2024 PubMed abstracts processed with LLMs (up to 40% in some subcorpora). Holzwarth et al.: Discussion paragraphs 68% versus Methods 32%.
- **Support/status:** n/a
- **Evidence:** S-11, S-10, S-12 (T2, T2, preprint); verified; S-12 not peer reviewed
- **Confidence:** medium
- **Reuse:** S-10 adapt with attribution (CC BY-SA 4.0 on arXiv); others summarise-only.

#### CNT-045 Match the genre of the page

- **Rule:** Edit copy to the conventions of its slot (button, error, product description, article) rather than to a general "polished" register.
- **Why:** Reinhart et al. conclude LLMs do not vary style by genre the way humans do, so words unremarkable in fiction look conspicuous in other genres.
- **When it flips:** none found
- **Values:** none
- **Support/status:** n/a
- **Evidence:** S-11 (T2); single-source
- **Confidence:** medium
- **Reuse:** summarise-only.

#### CNT-046 Never "humanise" text by inventing detail (MUST, truthfulness)

- **Rule:** Replace vague or generic claims only with specifics found in the project's own material; if none exist, cut the claim rather than add anecdotes, figures, names or dates.
- **Why:** Follows from ISO 24495-1 guideline 5.1.6 (accurate content only) and the plugin's no-invention principle. Advice to add personal stories or statistics to sound human conflicts with this principle.
- **When it flips:** Never.
- **Values:** none
- **Support/status:** truthfulness (plugin MUST)
- **Evidence:** S-02 (T1); [inference] applied to LLM editing
- **Confidence:** high
- **Reuse:** n/a

## Conflicts

| Claim | Position A + sources | Position B + sources | Better supported and why |
|---|---|---|---|
| Role of readability formulas | Numeric limits and tools such as Hemingway help (S-05) | Plain language is judged by reader success, not mechanical measures (S-01, S-02) | B as the acceptance criterion (international standard); A acceptable as a review trigger. Not a direct contradiction. |
| Fractions and percentages | Easy-to-read: no fractions or percentages; "8 out of 10" (S-04) | Spanish prose: fractions in words outside maths contexts (RAE, cnt-03) | Genre-dependent: S-04 applies to easy-to-read; RAE applies to Spanish running prose. Interface data uses digits in both. |
| Fernandez-Huerta formula | Widely used as published in 1959 (cited across Spanish readability studies) | Reported inverted sentence term (S-09) | Unresolved; S-09 is a single non-peer-reviewed post. Prefer Flesch-Szigriszt with INFLESZ (S-08). |
| Tone and emotional state (links to cnt-01) | ISO lists readers' emotional state as a context factor (S-02) | Shopify: you cannot know it (cnt-01) | ISO strengthens the "consider emotional state" side; treat emotion as a design assumption to test, not something to tell the user. |

## Popular but unsupported

- "Write everything at an 8th-grade level." No T1 or T2 source found in this run setting grade levels by page type; ISO 24495-1 rejects formulas as the measure (CNT-028, CNT-037).
- "Users read only 20 to 28% of a page." GOV.UK cites an older NN/g study for this figure; the latest NN/g edition (2020) describes reading depth as variable by motivation and task rather than a fixed share. Treat the figure as dated.
- "A list of banned words ('delve', 'tapestry') makes text sound human." Marker words vary by model and drift as humans adopt them (S-11, S-12); syntax and genre fit matter more (CNT-043, CNT-045).
- "AI detectors are reliable." Reinhart et al. found pairwise classifiers trained on one corpus dropped sharply on another, to chance for base-model outputs (S-11).
- "Em dashes are a sign of AI writing." No T1 or T2 source found.
- "Add statistics and personal stories to make content rank and feel human." Conflicts with the no-invention principle unless the facts exist in source material (CNT-046).

## Open questions

- European Commission "How to write clearly" (20-word average sentence guideline): only an unofficial copy was seen. Search: "How to write clearly" site:op.europa.eu or commission.europa.eu PDF.
- Spanish public-sector plain-language guidance: the RAE/ASALE "Guia panhispanica de lenguaje claro y accesible" (Espasa, 2024), UNE-ISO 24495-2:2026 (legal), the Generalitat Valenciana guide (2023), and the state of play described by Montolio and Bayes-Gil (Revista de Llengua i Dret, 2024) were seen in search results only; rae.es and doaj.org blocked automated access. Search via the publishers' PDF links.
- Statutory plain-language duties in Spain (for example Ley Organica 5/2024, article 9, cited by a secondary source): not verified on BOE.
- Spanish-language studies of LLM stylistic markers: Munoz-Ortiz et al. (Artificial Intelligence Review, 2024), cited by Reinhart et al., was not opened.
- Any validation of readability formulas against comprehension for web or interface text (not health leaflets), in either language, inside the window.
- GOV.UK's statement that guidance is based on an average UK reader's skills, and secondary claims of a "9-year-old reading age", were not verified on the source page.

## Sources

| S-ID | Title | Publisher/author | Published | Updated | Accessed | Tier | Licence | URL |
|---|---|---|---|---|---|---|---|---|
| S-01 | ISO 24495-1:2023 Plain language, Part 1: Governing principles and guidelines (catalogue page) | ISO/TC 37 | 2023-06 pre-window (foundational: current edition) | not stated | 2026-12-01 | T1 | all rights reserved | https://iso.org/standard/78907.html |
| S-02 | ISO/FDIS 24495-1:2023 preview (introduction, clauses 1 to 5.2) | ISO via iTeh Standards preview | 2023 (final draft; voting closed 2023-04-19) pre-window (foundational) | n/a | 2026-12-01 | T1 | all rights reserved | https://cdn.standards.iteh.ai/samples/78907/43608e20875f4928a5b6aa27fa1630ce/ISO-FDIS-24495-1.pdf |
| S-03 | UNE-ISO 24495-1:2024 Lenguaje claro, Parte 1 | UNE (Spanish Association for Standardisation) | 2024-02-07 | not stated | 2026-12-01 | T1 | all rights reserved | https://www.en.une.org/encuentra-tu-norma/busca-tu-norma/norma?c=N0072523 |
| S-04 | Plain language and Easy-to-read | Publications Office of the EU, Web Guide | not stated | 2026-07-10 | 2026-12-01 | T1 | (c) European Union; reuse terms not opened | https://op.europa.eu/en/web/webguide/plain-language-and-easy-to-read |
| S-05 | Use clear language | GOV.UK Government Digital Service | not stated | not stated | 2026-12-01 | T2 | OGL v3.0 | https://guidance.publishing.service.gov.uk/writing-to-gov-uk-standards/writing-guidelines/clear-language/ |
| S-06 | Create a clear structure for your content | GOV.UK Government Digital Service | not stated | not stated | 2026-12-01 | T2 | OGL v3.0 | https://guidance.publishing.service.gov.uk/writing-to-gov-uk-standards/writing-guidelines/clear-structure/ |
| S-07 | How People Read Online: New and Old Findings | Nielsen Norman Group; K. Moran | 2020-04-05 pre-window (foundational: latest edition) | not stated | 2026-12-01 | T2 | all rights reserved | https://www.nngroup.com/articles/how-people-read-online/ |
| S-08 | Validacion de la Escala INFLESZ para evaluar la legibilidad de los textos dirigidos a pacientes | Barrio-Cantalejo I.M. et al.; Anales del Sistema Sanitario de Navarra 31(2):135-152 | 2008-10-06 pre-window (foundational: canonical Spanish validation) | metadata 2018-01-09 | 2026-12-01 | T2 | CC BY-SA 4.0 | https://recyt.fecyt.es/index.php/ASSN/article/view/1953 |
| S-09 | Error in the Fernandez Huerta Readability Formula (LINGUIST List 22.2332) | G. Law | 2011-06-02 pre-window | n/a | 2026-12-01 | T3 (discussion post) | not stated | https://linguistlist.org/issues/22/2332/ |
| S-10 | Delving into LLM-assisted writing in biomedical publications through excess vocabulary | Kobak D., Gonzalez-Marquez R., Horvat E.-A., Lause J.; Science Advances 11(27) | 2024-06-11 (preprint); 2025-07-02 (journal) | arXiv v5 2025-07-03 | 2026-12-01 | T2 | CC BY-SA 4.0 (arXiv) | https://arxiv.org/abs/2406.07016v5 |
| S-11 | Do LLMs write like humans? Variation in grammatical and rhetorical styles | Reinhart A. et al.; PNAS 122(8) (2025-02-25, per institutional record) | 2025-02-25 | arXiv v2 2025-08-21 | 2026-12-01 | T2 | not checked | https://arxiv.org/pdf/2410.16107 |
| S-12 | Most biomedical publications show signs of LLM-assisted writing | Holzwarth L., Gonzalez-Marquez R., Kobak D. | 2026-08-11 (preprint, not peer reviewed) | n/a | 2026-12-01 | T2 (preprint) | not checked | https://arxiv.org/abs/2608.10715 |
| S-13 | Voice and tone | Google developer documentation style guide | not stated | 2026-05-27 | 2026-12-01 | T3 | CC BY 4.0 | https://developers.google.com/style/tone |
