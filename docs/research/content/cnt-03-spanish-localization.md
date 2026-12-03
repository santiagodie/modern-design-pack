---
title: Spanish (Spain) conventions and localization of interface text
topic: Website copy and interface text (editing without adding facts)
file: cnt-03-spanish-localization.md
covers: Q5 tu/usted, title capitalisation, numbers and separators, inclusive language (partial); Q6 text expansion, plurals, MessageFormat, Intl APIs, concatenation
not_here: voice, tone, microcopy, reviews (cnt-01); plain language, readability formulas, scanning, LLM markers (cnt-02)
window: 2023-12-01..2026-12-01
generated: 2026-12-01
source_count: 10
---

# Spanish (Spain) conventions and localization of interface text

## Summary

- Tu or usted is a register decision, not a correctness rule: the RAE describes usted as the formal form implying distance and courtesy. Record the choice in the voice record and never mix forms (CNT-047, CNT-048).
- Spanish titles and headings use sentence case: capital only on the first word and on words that require it (CNT-049; RAE primary page not reachable, secondary source cites the Ortografia 2010).
- RAE number rules: no dots or commas between digit groups; a thin space for numbers above four digits; decimal comma or point both valid; no separators in years, postcodes or identifiers; digits in interfaces, words for simple numbers in prose (CNT-050, CNT-051).
- CLDR, and therefore browser Intl output for Spanish, uses a dot as the grouping separator by design, because CLDR follows customary use. This conflicts with the RAE; decide per surface (CNT-052).
- Plan layouts for expansion, worst on short strings (200 to 300% for English sources of up to 10 characters) (CNT-054, CNT-055).
- Never build plurals or sentences by concatenation; use plural-aware messages (Intl.PluralRules is Baseline widely available; MessageFormat 2.0 is a stable Unicode spec, but native Intl.MessageFormat is still a Stage 1 proposal) (CNT-056 to CNT-060).
- Inclusive language: positions of the RAE and of institutional guides were found but not opened in this run; see Open questions.

## Findings

### Q5. Spanish conventions

#### CNT-047 Choose tu or usted deliberately and record it

- **Rule:** Decide between tu and usted from the audience, the relationship and the stakes of the site, write the decision in the voice record, and keep it.
- **Why:** The DPD describes usted as the form used in educated usage in Spain and the Americas for formal address, generally implying some distance, courtesy and formality. No RAE, Fundeu or brand guidance found in this run sets a rule for websites.
- **When it flips:** Plural address differs by region: in most of Spain vosotros is informal and ustedes formal; in western Andalusia, the Canary Islands and all of the Americas ustedes covers both. A site for Latin American audiences therefore needs ustedes for groups.
- **Values:** none
- **Support/status:** n/a (descriptive norm)
- **Evidence:** S-02 (T1); single-source (DPD served the 2005 text; the 2nd edition entry was seen only in a search snippet with the same substance)
- **Confidence:** medium
- **Reuse:** summarise-only (RAE all rights reserved).

#### CNT-048 Do not mix forms of address in one product

- **Rule:** Keep verb forms, pronouns and possessives consistent with the chosen address across all strings (for example, imperative "Guarda" with tu, "Guarde" with usted; "tu cuenta" versus "su cuenta").
- **Why:** Usted takes third-person verbs and the possessive "su", not "vuestro"; mixing them is an agreement error the DPD flags. Mixed address across screens also breaks voice consistency (cnt-01, CNT-001) [inference].
- **When it flips:** Quoted text from third parties keeps its original form.
- **Values:** none
- **Support/status:** n/a
- **Evidence:** S-02 (T1); [inference] for interface consistency
- **Confidence:** medium
- **Reuse:** summarise-only.

#### CNT-049 Use sentence case for Spanish titles and headings

- **Rule:** Capitalise only the first word of a Spanish title, heading, button or menu label, plus proper nouns and words that require a capital by their nature.
- **Why:** The Ortografia de la lengua espanola (2010), section 4.2.4.8.1.3, as quoted by Castellano Actual, states this for titles of internal sections of documents. English title case should not be carried over in translation.
- **When it flips:** Names of institutions, events, newspapers and brands keep their own capitalisation (a brand's official casing is a proper name).
- **Values:** none
- **Support/status:** n/a
- **Evidence:** S-03 (T3, quoting the RAE Ortografia); single-source. RAE and DPD pages on capitals blocked automated access (Open questions).
- **Confidence:** medium; the rule is widely stated, but the primary page was not opened.
- **Reuse:** summarise-only.

#### CNT-050 Write numbers with RAE separators in editorial text

- **Rule:** In Spanish editorial copy, separate groups of three digits with a thin non-breaking space only in numbers above four digits; never use a dot or comma as a thousands separator; never separate years, page numbers, postcodes, legal-text numbers or identifiers; never split a number across lines.
- **Why:** The DPD reserves the dot and comma for the decimal separator, so using them for thousands creates ambiguity.
- **When it flips:** Four-digit quantities may carry the space but normally do not (2458). Machine-generated numbers in interfaces may follow CLDR (CNT-052).
- **Values:** 8 327 451; 2458; year 2001; decimal comma or point both valid, according to regional preference (3,1416 or 3.1416); apostrophe as decimal mark is not valid.
- **Support/status:** n/a (orthographic norm, DPD 2nd edition, provisional version)
- **Evidence:** S-01 (T1); single-source
- **Confidence:** high
- **Reuse:** summarise-only.

#### CNT-051 Choose digits or words by context in Spanish

- **Rule:** Use digits in interfaces, labels, tables, prices, data and advertising; in running prose prefer words for numbers expressible in one word, round numbers in two words, and approximations; never mix digits and words in one numeral.
- **Why:** The DPD gives digits for concision in signs, labels, headlines, advertising and technical text, and words in non-technical prose. "125 mil" is not valid; write 125 000. Combining digits with "millones" is valid (327 millones).
- **When it flips:** Mixed series: if simple and complex numbers appear together, write all in digits.
- **Values:** digits for numbers needing four or more words (32 423); decimals always in digits (1,5).
- **Support/status:** n/a
- **Evidence:** S-01 (T1); single-source
- **Confidence:** high
- **Reuse:** summarise-only.

#### CNT-052 Decide per surface between RAE and CLDR number formatting

- **Rule:** For numbers generated by code, accept the locale output of Intl APIs for consistency, or post-process the grouping separator to a thin space where the site follows RAE editorial style; document the choice and apply it everywhere.
- **Why:** CLDR, which browsers use for locale data, gives a dot as the Spanish grouping separator. Asked in August 2024 why this differs from the RAE, the CLDR chair answered that CLDR follows customary common use in each country, which can differ from the officially recognised norm.
- **When it flips:** Strict editorial or public-sector style requires the RAE form; data tables and prices in commerce usually follow customary use [inference].
- **Values:** CLDR es grouping separator: dot (CLDR v45 per the thread). Four-digit numbers are not grouped by default in Spanish locale data (minimumGroupingDigits 2; seen only in secondary sources, see Open questions).
- **Support/status:** CLDR data; ticket CLDR-15508 referenced in the thread (status not checked)
- **Evidence:** S-04, S-01 (T1); conflicting
- **Confidence:** high for the conflict; medium for current CLDR values.
- **Reuse:** summarise-only.

#### CNT-053 Do not change gendered or inclusive forms when editing unless instructed

- **Rule:** Keep the project's existing approach to gender in language (generic masculine, doublets, collective nouns) when editing; change it only when the voice record asks for it, and then apply it consistently.
- **Why:** The RAE and some institutions hold different positions on the generic masculine and alternatives; an editing tool must not take a side silently [inference]. Sources were found but not opened (Open questions).
- **When it flips:** When the client's style guide specifies an approach.
- **Values:** none
- **Support/status:** n/a
- **Evidence:** [inference]; unverified leads listed in Open questions
- **Confidence:** low
- **Reuse:** n/a

### Q6. Localization

#### CNT-054 Design for text expansion, especially in short strings

- **Rule:** Give labels, buttons and tabs room to grow and let text wrap; avoid fixed-width containers and text inside images.
- **Why:** W3C reports that short strings expand most in translation; for example the Flickr word "views" was 2.6 times longer in Portuguese and French and 3 times in Italian. Compound nouns (German, Finnish, Dutch) can resist wrapping.
- **When it flips:** Translation can also shrink text (Spanish to English: "Idioma de la interfaz" becomes "Interface language"), which can leave awkward white space.
- **Values:** Average expansion from English into European languages (IBM figures cited by W3C): up to 10 characters 200 to 300%; 11 to 20: 180 to 200%; 21 to 30: 160 to 180%; 31 to 50: 140 to 160%; 51 to 70: 151 to 170%; over 70: 130%.
- **Support/status:** pre-window (foundational: W3C Internationalization article still current)
- **Evidence:** S-05 (T1); single-source
- **Confidence:** medium; figures are averages from an older IBM source.
- **Reuse:** link.

#### CNT-055 Do not abbreviate to make text fit

- **Rule:** Solve space problems in the layout, not by abbreviating; if abbreviations are unavoidable, give translators their expansions.
- **Why:** Many languages cannot replicate an abbreviation and may need more space (W3C). Microsoft advises against abbreviations when localising or when users read English as a second language.
- **When it flips:** Units and standard symbols (km, EUR code) are acceptable.
- **Values:** none
- **Support/status:** n/a
- **Evidence:** S-05, S-10 (T1, T3); verified
- **Confidence:** high
- **Reuse:** link / summarise-only.

#### CNT-056 Select plural forms by locale rules, never by appending "s"

- **Rule:** Choose plural message variants with locale plural rules (Intl.PluralRules or a MessageFormat library), not with "n + 's'" or "n === 1" logic.
- **Why:** Plural rules differ by language (English 2 cardinal forms, Arabic 6, Chinese 1), and plurality affects nouns, verbs and pronouns. Plural categories are zero, one, two, few, many, other.
- **When it flips:** none
- **Values:** Intl.PluralRules: Baseline widely available; available across browsers since September 2019 (MDN; widely available date 2022-03-19 per web-features explorer, seen in search).
- **Support/status:** Baseline widely available
- **Evidence:** S-06 (T1); verified
- **Confidence:** high
- **Reuse:** adapt with attribution (MDN Creative Commons licence).

#### CNT-057 Keep whole sentences in one message; repeat full text per variant

- **Rule:** Store each user-facing sentence as one message with named placeholders, and in variant messages repeat the full sentence for each case instead of assembling fragments.
- **Why:** The TC39 Intl.MessageFormat proposal shows each plural variant as a complete sentence because this is significantly easier for translators. Word order, agreement and gender differ across languages, so concatenated fragments cannot be translated correctly [inference consistent with the source].
- **When it flips:** none
- **Values:** none
- **Support/status:** n/a
- **Evidence:** S-09, S-08 (T1); verified
- **Confidence:** high
- **Reuse:** adapt (MIT licence on S-09).

#### CNT-058 Use MessageFormat 2 through a library, not a native API

- **Rule:** If adopting MessageFormat 2 syntax, use a library implementation; do not rely on a native Intl.MessageFormat.
- **Why:** MessageFormat 2.0 became a stable Unicode specification with CLDR 47; the TC39 Intl.MessageFormat proposal remains at Stage 1.
- **When it flips:** Re-check if the TC39 proposal advances.
- **Values:** CLDR 47 released 2025-03-13, integrated into ICU 77; JavaScript library: messageformat 4.0 (tech preview at that date).
- **Support/status:** MF2 spec: stable. Intl.MessageFormat: Stage 1 (not in browsers).
- **Evidence:** S-08, S-09 (T1); verified
- **Confidence:** high
- **Reuse:** link.

#### CNT-059 Use newer Intl formatters with a fallback

- **Rule:** Use Intl.DurationFormat for durations only with a fallback while it is newly available.
- **Why:** Avoids hand-built duration strings that ignore locale order and plurals.
- **When it flips:** After it becomes Baseline widely available.
- **Values:** Intl.DurationFormat: Baseline newly available since 2025-03-04; expected widely available 2027-09-04.
- **Support/status:** Baseline newly available
- **Evidence:** S-07 (T1); single-source
- **Confidence:** high
- **Reuse:** link.

#### CNT-060 Format numbers and dates with Intl, then check the output against the style decision

- **Rule:** Generate locale-dependent numbers, dates and lists with Intl APIs rather than by hand, and verify the Spanish output against the decision taken in CNT-052.
- **Why:** Locale data encodes ordering and separators; hand formatting breaks across locales. Locale data can still diverge from editorial norms (CNT-052).
- **When it flips:** Editorial pages under RAE style may need post-processing.
- **Values:** none
- **Support/status:** Intl.NumberFormat and Intl.DateTimeFormat Baseline status not opened in this run
- **Evidence:** S-04, S-06; [inference]
- **Confidence:** medium
- **Reuse:** n/a

## Conflicts

| Claim | Position A + sources | Position B + sources | Better supported and why |
|---|---|---|---|
| Spanish thousands separator | Thin space only; dots and commas not admitted (S-01) | Dot, following customary use (CLDR, S-04) | Depends on surface: A is the orthographic norm (T1, normative for editorial text); B is what browsers output and what CLDR maintainers defend as customary. Choose per CNT-052. |
| Digits or words for numbers | Digits always, no fractions (EU easy-to-read, cnt-02) | Words for simple numbers and fractions in Spanish prose (S-01) | Genre-dependent; both agree on digits in interfaces and data. |
| Title case | English sources and translations often use title case | Spanish uses sentence case (S-03 quoting the Ortografia) | B for Spanish; English title case is a source-language convention. |

## Popular but unsupported

- "Usted is always the polite, safe choice online." The DPD describes usted as marking distance and formality; the choice is contextual (S-02).
- "Spanish uses a dot for thousands, so 1.000 is correct everywhere." The RAE does not admit it; CLDR uses it as customary practice (S-01, S-04).
- "Allow 30% extra space for translations." W3C's figures show 200 to 300% for very short strings (S-05).
- "Pluralise by adding 's'." Plural rules vary by language and affect verbs and pronouns (S-06).
- "Native Intl.MessageFormat is available." It is a Stage 1 proposal (S-09).

## Open questions

- RAE primary pages on capitals (DPD "mayusculas"), dates ("fecha"), time ("hora") and currency symbols, and the Libro de estilo de la lengua espanola, blocked automated access. Verify sentence case, 24-hour time notation, date formats and the space between amount and the euro sign. Search: rae.es/dpd/mayusculas, rae.es/dpd/fecha, rae.es/dpd/hora.
- Fundeu or style guides of large Spanish institutions or brands on tu/usted on the web: none found.
- Inclusive language, unverified leads (not opened): RAE "Informe sobre el lenguaje inclusivo y cuestiones conexas" (16 January 2020); Cortes Generales "Recomendaciones para un uso no sexista del lenguaje" (Mesa, 5 December 2023) at https://www.congreso.es/docu/igualdad/Recomendaciones_uso_no_sexista_lenguajeCC.GG..pdf; RAE note of 13 February 2024 responding to it at https://www.rae.es/sites/default/files/2024-02/Nota%20de%20la%20RAE%2013%20de%20febrero%20de%202024.pdf. Present both neutrally once opened.
- Current CLDR (v48 or later) Spanish grouping separator and minimumGroupingDigits, and the status of ticket CLDR-15508. Search: CLDR charts numbers.symbols es.
- Baseline status of Intl.NumberFormat, Intl.DateTimeFormat and Intl.ListFormat (webstatus.dev).
- CLDR currency pattern for es-ES (position of the euro sign).

## Sources

| S-ID | Title | Publisher/author | Published | Updated | Accessed | Tier | Licence | URL |
|---|---|---|---|---|---|---|---|---|
| S-01 | numeros (Diccionario panhispanico de dudas, 2nd edition, provisional version) | RAE and ASALE | 2nd edition 2025 (page cites consultation 2024-07-24) | not stated | 2026-12-01 | T1 | all rights reserved | https://www.rae.es/dpd/n%C3%BAmeros |
| S-02 | usted (Diccionario panhispanico de dudas) | RAE and ASALE | 2005 text served pre-window (foundational: consistent with 2nd edition snippet) | not stated | 2026-12-01 | T1 | all rights reserved | https://www.rae.es/dpd/usted |
| S-03 | Duda resuelta: Mayusculas en titulos | Castellano Actual, Universidad de Piura (quotes Ortografia de la lengua espanola 2010, 4.2.4.8.1.3) | 2019-05-02 pre-window | n/a | 2026-12-01 | T3 | all rights reserved | https://www.udep.edu.pe/castellanoactual/duda-resuelta-mayusculas-en-titulos/ |
| S-04 | Digit-grouping separator in es_ES (CLDR Users mailing list) | E. Welbourne; S. R. Loomis; M. Davis (Unicode CLDR) | 2024-08-12 | 2024-08-13 | 2026-12-01 | T1 (project channel) | not stated | https://groups.google.com/a/unicode.org/g/cldr-users/c/BbpPgNeihOU |
| S-05 | Text size in translation | W3C Internationalization; R. Ishida | not stated (first published 2007) pre-window (foundational: current W3C article) | not stated | 2026-12-01 | T1 | not stated on page | https://www.w3.org/International/articles/article-text-size |
| S-06 | Intl.PluralRules | MDN Web Docs | not stated | 2026-11-13 | 2026-12-01 | T1 | Creative Commons (MDN) | https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/PluralRules |
| S-07 | Intl.DurationFormat | Web platform features explorer (web-features) | not stated | release notes November 2026 | 2026-12-01 | T1 | not stated | https://web-platform-dx.github.io/web-features-explorer/features/intl-duration-format/ |
| S-08 | Unicode CLDR 47 Release: MessageFormat 2.0 Stable | Unicode, Inc. | 2025-03-13 | n/a | 2026-12-01 | T1 | not stated | https://blog.unicode.org/2025/03/unicode-cldr-47-release-messageformat-2.html |
| S-09 | proposal-intl-messageformat (README) | TC39; champions E. Aro, U. Sharma | 2022-03 (Stage 1) | updates to 2024-02 listed | 2026-12-01 | T1 | MIT | https://github.com/tc39/proposal-intl-messageformat |
| S-10 | Writing style - Windows apps | Microsoft Learn | 2020-09-24 pre-window | page shows 2021-06-24 | 2026-12-01 | T3 | not stated on page | https://learn.microsoft.com/en-ie/windows/apps/design/style/writing-style |
