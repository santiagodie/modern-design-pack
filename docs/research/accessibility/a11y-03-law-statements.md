---
title: Accessibility law (EU, Spain, US) and accessibility statements
topic: accessibility
file: a11y-03-law-statements.md
covers: European Accessibility Act scope, dates, microenterprise exemption and disproportionate burden; Spain's Ley 11/2023 and RD 1112/2018; Web Accessibility Directive; EN 301 549 version in force and V4.1.1 status; US ADA Title II rule and its 2026 extension; Title III position; when an accessibility statement is required and what it must contain, with a template outline.
not_here: WCAG criteria detail (a11y-01); components and cognitive guidance (a11y-02); how an audit words a probable failure without a legal conclusion and grades severity (a11y-04).
window: 2023-12-01..2026-12-01
generated: 2026-12-01
source_count: 8
---

# Accessibility law (EU, Spain, US) and accessibility statements

Abbreviations used: EAA (European Accessibility Act, Directive (EU) 2019/882), WAD (Web Accessibility Directive, Directive (EU) 2016/2102), OJ (Official Journal of the European Union), EN (European Norm), ETSI (European Telecommunications Standards Institute), WCAG (Web Content Accessibility Guidelines), SME (small and medium-sized enterprise), BOE (Boletín Oficial del Estado), RD (Real Decreto), CCAA (comunidades autónomas), TC (Tribunal Constitucional), ADA (Americans with Disabilities Act), DOJ (US Department of Justice), IFR (interim final rule), CFR (Code of Federal Regulations), FR (Federal Register).

This file reports what official texts say. It is not legal advice, and the audit skill must never turn these facts into a legal verdict about a specific site (see a11y-04).

## Summary

- The EAA applies to listed products placed on the market and listed services provided to consumers after 28 June 2025; e-commerce services and consumer banking services are in scope; it is a directive, so obligations reach businesses through national transposition (in Spain, Title I of Ley 11/2023).
- Microenterprises (fewer than 10 persons and turnover or balance sheet not over EUR 2 million) that provide services are exempt from the service accessibility requirements; microenterprises dealing in products are not exempt, only relieved of some paperwork.
- The EAA itself does not name WCAG; it uses functional requirements plus a presumption of conformity for harmonised standards cited in the OJ.
- EN 301 549 V3.2.1 (2021, WCAG 2.1-based) is the version in force; V4.1.1 (WCAG 2.2 AA) was published 2 September 2026 and has no legal effect until cited in the OJ, which the Irish National Disability Authority expected on 16 December 2026.
- The WAD covers public sector bodies; it requires an accessibility statement following the Commission's model (Implementing Decision (EU) 2018/1523). Spain's RD 1112/2018 adds a link named "Accesibilidad" on every page and at least annual updates.
- US: the ADA Title II web rule (WCAG 2.1 AA for state and local governments) now has compliance dates of 26 April 2027 (population 50,000 or more) and 26 April 2028 (smaller entities and special districts), after an IFR of 20 April 2026. There is no Title III web regulation; DOJ guidance says businesses open to the public must make web content accessible and may choose how.
- An audit tool can say "probable failure of WCAG SC x"; it cannot say "non-compliant with the EAA" or "illegal".

## Findings

### A11Y-201 EAA scope for websites and apps

- **Rule:** Treat a project as possibly in EAA scope when it offers, to consumers in the EU, e-commerce services, consumer banking services, e-books, electronic communications, access to audiovisual media, or listed passenger transport elements (websites, apps, e-tickets, travel information).
- **Why:** Article 2(2) lists these services as covered when provided to consumers after 28 June 2025 (S-01).
- **When it flips:** Business-to-business services are outside "consumer" scope [inference from Art 2(2) "provided to consumers" and Art 3(22) definition of consumer]. Microenterprise service providers are exempt (A11Y-203). Excluded content: pre-recorded time-based media and office files published before 28 June 2025; online maps if essential information is accessible for navigation maps; third-party content not funded, developed or controlled by the operator; archives not updated after 28 June 2025 (S-01, Art 2(4)).
- **Values:** e-commerce service = provided at a distance, through websites and mobile device-based services, by electronic means, at the individual request of a consumer, with a view to concluding a consumer contract (S-01, Art 3(30)). Recital 43: covers the online sale of any product or service (S-01).
- **Support/status:** In force; applies from 28 June 2025 (S-01, Art 2; Art 31(2) via S-02 preamble confirming dates).
- **Evidence:** S-01 (T1), S-02 (T1); verified.
- **Confidence:** high for the text; whether a given business is in scope is a legal question the audit does not answer.
- **Reuse:** summarise-only (EUR-Lex content reusable under Decision 2011/833/EU; legislation.gov.uk copy under OGL v3.0).

### A11Y-202 What the EAA requires of service providers

- **Rule:** When reporting on an in-scope service, distinguish the four obligations the Directive places on service providers: design services to meet Annex I; publish information (Annex V) explaining how the service meets the requirements; keep conformity procedures; correct non-conformity and inform the national authority.
- **Why:** Article 13 sets these duties; information must be available to the public in written and oral format, including in an accessible way, for as long as the service operates (S-01). Recital 81 says the information should be in general terms and conditions or an equivalent document (S-01).
- **When it flips:** none.
- **Values:** none.
- **Support/status:** In force.
- **Evidence:** S-01; T1; single-source (primary).
- **Confidence:** high.
- **Reuse:** summarise-only.

### A11Y-203 Microenterprise exemption: what it covers and what it does not

- **Rule:** Note the microenterprise exemption only when the operator is a microenterprise providing services; never extend it to products, and never treat it as making accessibility irrelevant.
- **Why:** Article 4(5) exempts microenterprises providing services from the service accessibility requirements and related obligations (S-01). Microenterprises dealing with products remain bound, with lighter documentation: no duty to document the disproportionate-burden assessment (Art 14(4)) and no duty to notify authorities when relying on it (Art 14(8)) (S-01).
- **When it flips:** A business that grows past the thresholds loses the exemption [inference]. Recital 53 requires genuinely meeting Commission Recommendation 2003/361/EC to prevent circumvention (S-01). Member States must give microenterprises guidelines and tools (Art 4(6)) (S-01).
- **Values:** microenterprise = fewer than 10 persons and annual turnover not exceeding EUR 2 million or annual balance sheet total not exceeding EUR 2 million (Art 3(23)); SME = fewer than 250 persons and turnover not exceeding EUR 50 million or balance sheet not exceeding EUR 43 million, excluding microenterprises (Art 3(24)) (S-01).
- **Support/status:** In force.
- **Evidence:** S-01; T1; single-source (primary).
- **Confidence:** high.
- **Reuse:** summarise-only.
- Plugin note [inference]: the plugin should still apply its accessibility MUSTs to every project; the exemption changes legal exposure, not user needs.

### A11Y-204 Disproportionate burden and fundamental alteration

- **Rule:** Never suggest "disproportionate burden" as a way out; report it only as a documented, periodically renewed exception the operator must justify.
- **Why:** Requirements apply only to the extent they do not cause a fundamental alteration or disproportionate burden; operators must assess using Annex VI criteria, document it, keep it 5 years, and service providers must renew it when the service changes, on request, and at least every 5 years (Art 14) (S-01). Lack of priority, time or knowledge is not a legitimate reason (recital 66) (S-01). Operators funded to improve accessibility cannot rely on burden (Art 14(6)) (S-01).
- **When it flips:** none.
- **Values:** retention 5 years; renewal at least every 5 years (S-01).
- **Support/status:** In force.
- **Evidence:** S-01; T1; single-source (primary).
- **Confidence:** high.
- **Reuse:** summarise-only.

### A11Y-205 EAA transitional provisions

- **Rule:** Do not claim that all pre-2025 elements are exempt; only specific transitional cases exist.
- **Why:** Recital 101 describes a five-year transitional period for products used to provide a service that were placed on the market before the application date, and allows self-service terminals to stay in use until the end of their economic life, maximum 20 years (S-01). Content exclusions in Art 2(4) cover only specified older content types (A11Y-201).
- **When it flips:** National law may add detail; Spain's Ley 11/2023 has a single transitional provision (S-02, index) whose text was not read here.
- **Values:** 5 years; 20 years (S-01, recital 101).
- **Support/status:** In force.
- **Evidence:** S-01 (recital only; Article 32 text not opened); single-source.
- **Confidence:** medium (recitals explain but are not the operative article).
- **Reuse:** summarise-only.

### A11Y-206 Technical standard for the EAA

- **Rule:** Use WCAG 2.2 AA as the audit baseline, and state that EAA presumption of conformity comes only from harmonised standards cited in the OJ under the EAA.
- **Why:** Article 15(1) gives presumption of conformity to products and services meeting harmonised standards whose references are published in the OJ (S-01). EN 301 549 V4.1.1 (published 2 September 2026) moves web content to WCAG 2.2 AA and adds an EAA mapping annex, but becomes legally binding only on OJ citation, expected 16 December 2026; until then V3.2.1 (2021, WCAG 2.1) remains in force (S-06).
- **When it flips:** After the OJ citation, re-check S-06 and the OJ; update wording to "V4.1.1 cited on [date]".
- **Values:** V3.2.1 (2021); V4.1.1 published 2026-09-02; expected citation 2026-12-16 (S-06).
- **Support/status:** V4.1.1 published, not cited (as of 2026-12-01).
- **Evidence:** S-01 (T1), S-06 (T1, national statutory body); conflicting on whether any version currently gives EAA presumption (see Conflicts).
- **Confidence:** medium.
- **Reuse:** link.

### A11Y-207 Spain: Ley 11/2023 transposes the EAA

- **Rule:** For Spanish projects, cite Title I (articles 1 to 31) of Ley 11/2023 as the national EAA law, and the regional authorities it designates for enforcement.
- **Why:** Title I transposes Directive 2019/882 (S-02). Its preamble states the Directive's dates: transposition deadline 28 June 2022, application 28 June 2025, optional delay for 112 emergency answering to 28 June 2027 (S-02). Articles 27 and 28 have the CCAA (and Ceuta and Melilla) designate surveillance authorities, supported by a technical coordination unit to be created by regulation (S-02, preamble).
- **When it flips:** Where the content of specific articles matters (scope in art. 2.2, sanctions in art. 30, additional provision three on web accessibility), read the article itself; this file only verified the index and preamble.
- **Values:** BOE núm. 110, 9 May 2023; consolidated text "sin modificaciones" as accessed (S-02).
- **Support/status:** In force.
- **Evidence:** S-02; T1; single-source.
- **Confidence:** medium (articles not read in full).
- **Reuse:** summarise-only.
- Additional points from the preamble (S-02): the law repeals additional provision five of Ley 34/2002 (LSSI), whose content is moved into article 2.2 letters g), h) and i); additional provision two concerns promotion for microenterprises; additional provision three sets accessibility requirements for web pages within Title I. The exact obligations in art. 2.2 g) to i) are not verified here (see Open questions).

### A11Y-208 Spain public sector: RD 1112/2018

- **Rule:** For Spanish public sector sites, and for sites with public funding or managing public services, apply RD 1112/2018: accessibility statement, communication mechanism, complaints and reclamation route, periodic reviews combining automatic and expert manual checks.
- **Why:** RD 1112/2018 transposes the WAD (S-05). Additional provision one extends its criteria to websites and apps receiving public funding for design or maintenance, those of entities managing public services by concession or contract, and publicly funded private schools and universities (S-05).
- **When it flips:** Live time-based media, pre-RD office files and pre-recorded media, third-party content, certain heritage reproductions, pre-2019 extranets and archives are excluded (art. 3.4) (S-05). TC ruling 100/2019 declared several procedural paragraphs (arts. 12, 13, parts of 15.3, 16.2, 17.4, 19.3 and the transitional provision) not basic legislation, so regional rules may differ (S-05).
- **Values:** response to accessible-information requests and complaints: 20 working days; reclamations: maximum 2 months; reviews must cover all requirements with automatic and manual expert aspects and produce a review report; first review within 2 years (websites) and 3 years (apps) of entry into force; mobile app provisions from 23 June 2021 (S-05).
- **Support/status:** In force; last consolidated modification 12 August 2019 (S-05).
- **Evidence:** S-05; T1; single-source (primary).
- **Confidence:** high.
- **Reuse:** summarise-only.

### A11Y-209 Web Accessibility Directive (public sector)

- **Rule:** Treat public sector bodies' websites and apps as covered by the WAD through national law, with presumption of conformity through the harmonised standard (EN 301 549).
- **Why:** The WAD applies to public sector bodies' websites and mobile applications (S-03, S-05). Application dates: new websites from 23 September 2019, all websites from 23 September 2020, mobile apps from 23 June 2021 (S-05 preamble and final provision five).
- **When it flips:** Exclusions mirror RD 1112/2018 art. 3.3 and 3.4 [inference that Spain transposed the WAD exclusions; S-05 text matches WAD categories].
- **Values:** see Why.
- **Support/status:** In force.
- **Evidence:** S-03, S-05; T1; conflicting minor date source (see Conflicts).
- **Confidence:** high.
- **Reuse:** summarise-only.

### A11Y-210 When an accessibility statement is required

- **Rule:** Require a formal accessibility statement when the operator is a public sector body (WAD) or covered by RD 1112/2018 in Spain; for private EAA service providers, require the Annex V information on how the service meets the requirements, and recommend a statement in the EU model structure as a good way to present it [inference].
- **Why:** WAD Article 7(1) requires public sector bodies to provide and regularly update a detailed, comprehensive and clear statement, using the Commission's model, published on the website (S-03). The EAA requires service providers to publish information per Annex V (Art 13(2)), not a statement under that name (S-01).
- **When it flips:** National law may require more (S-04 Art 4(2) lets Member States add requirements).
- **Values:** none.
- **Support/status:** In force.
- **Evidence:** S-01, S-03, S-04; T1; verified.
- **Confidence:** high for public sector; medium for the private-sector recommendation, which is [inference].
- **Reuse:** adapt.

### A11Y-211 Mandatory content of the EU model statement

- **Rule:** A statement must contain: commitment and legal basis; scope (which sites or apps; app version and date); compliance status (fully, partially or not compliant, against a named standard); non-accessible content split into non-compliance, disproportionate burden and out of scope, with accessible alternatives; preparation date and method; last review date; feedback mechanism and contact; enforcement procedure and enforcement body contact.
- **Why:** These are Section 1 mandatory contents of the model (S-04 Annex) and match WAD Article 7(1)(a) to (c) (S-03).
- **When it flips:** Choose "fully compliant" only if all requirements of the standard are met without exceptions; "partially" if most are met; "not compliant" if most are not (S-04 endnotes iii, v, viii).
- **Values:** recommended review at least once per year; link prominently on the homepage or on every page, for example in header or footer; standardised URL allowed; machine-readable format where appropriate (S-04).
- **Support/status:** Implementing Decision (EU) 2018/1523 in force.
- **Evidence:** S-03, S-04; T1; verified.
- **Confidence:** high.
- **Reuse:** adapt (template outline below; the model text itself is reusable as EU legal text).
- Statement method (S-04 Art 3): based on an actual evaluation (self-assessment or third-party) or other measures giving equal assurance; the method must be stated.
- Non-compliance descriptions should be non-technical where possible, with references to the unmet requirements (S-04 endnote xi).

### A11Y-212 Spanish additions to the statement

- **Rule:** For Spanish public sector sites, add: a link named "Accesibilidad" (or its equivalent in the page language) reachable from every page; update at least once a year or after each review; the unit handling reclamations and a link to the registration system for filing them.
- **Why:** RD 1112/2018 art. 15.1 and 13.3 (S-05).
- **When it flips:** Regional rules may differ for procedural parts (TC 100/2019) (S-05).
- **Values:** at least annual update (S-05).
- **Support/status:** In force.
- **Evidence:** S-05; T1; single-source.
- **Confidence:** high.
- **Reuse:** adapt.

### A11Y-213 Template outline for an accessibility statement (generic)

- **Rule:** Generate statements only from verified audit facts and owner-supplied facts; leave a visible placeholder instead of inventing dates, contacts, compliance status or legal bodies.
- **Why:** Article 3 of the Implementing Decision requires declarations to be accurate and based on an evaluation or equivalent assurance (S-04); the plugin forbids invented content.
- **When it flips:** none.
- **Values:** outline below.
- **Support/status:** n/a.
- **Evidence:** S-03, S-04, S-05; T1; verified for contents; outline structure is [inference] ordering of S-04 sections.
- **Confidence:** high.
- **Reuse:** adapt.

Outline:
1. Heading: Accessibility statement.
2. Commitment: organisation name, which sites and apps, the law it follows (owner supplies).
3. Scope: list of URLs or app names with version and date.
4. Compliance status: one of fully, partially, not compliant, with the standard named (for example EN 301 549 version, or WCAG 2.2 AA as the audit baseline).
5. Non-accessible content: (a) non-compliance, in plain words with requirement references; (b) disproportionate burden, only if the owner has a documented assessment; (c) out of scope content; accessible alternatives.
6. Preparation: date first prepared; method (self-assessment, third-party evaluation, which tools and manual checks); date of last review.
7. Feedback and contact: how to report problems or request inaccessible content; contact person or unit; expected response time if law sets one.
8. Enforcement: the enforcement procedure and body (public sector); for Spain, the reclamation unit and registry link.
9. Optional: commitment detail, endorsement, publication date, link to evaluation report, phone support (S-04 Section 2).

### A11Y-214 US: ADA Title II web rule and 2026 extension

- **Rule:** For US state and local government projects, cite WCAG 2.1 AA as the Title II technical standard with compliance from 26 April 2027 (population 50,000 or more) or 26 April 2028 (smaller entities and special district governments).
- **Why:** The April 2024 rule adopted WCAG 2.1 AA; the IFR effective 20 April 2026 extended both dates by one year and changed nothing else; DOJ stated covered entities keep an ongoing obligation to make web services accessible regardless of the dates, and that it may propose substantive changes (S-07).
- **When it flips:** If DOJ issues an NPRM or final rule changing the substance or dates; re-check the Federal Register. Comments closed 22 June 2026 (S-07).
- **Values:** original dates 24 April 2026 and 26 April 2027; new dates 26 April 2027 and 26 April 2028; rule effective date 24 June 2024; 91 FR 20902 (S-07).
- **Support/status:** In force as amended by IFR.
- **Evidence:** S-07; T1; single-source (primary).
- **Confidence:** high.
- **Reuse:** adopt (US government work, public domain).

### A11Y-215 US: Title III (businesses open to the public)

- **Rule:** For US private-sector projects, state that no DOJ regulation sets a web technical standard under Title III, that DOJ guidance treats web content of businesses open to the public as covered, and that WCAG is named as helpful guidance.
- **Why:** DOJ guidance (March 2022, still published on ADA.gov) says businesses must provide full and equal enjoyment including online, have flexibility in how to comply, and that DOJ has no regulation with detailed standards; it lists WCAG and Section 508 as helpful (S-08). The 2026 IFR concerns only Title II regulations (S-07, footnote 13).
- **When it flips:** If DOJ starts Title III web rulemaking; re-check.
- **Values:** none.
- **Support/status:** Guidance, not binding (S-08 disclaimer).
- **Evidence:** S-07, S-08; T1; verified.
- **Confidence:** high for the regulatory position; the state of Title III case law was not researched from court opinions (Open questions).
- **Reuse:** adopt (public domain).
- ADA.gov also says automated checkers and overlays need careful use: a clean report does not mean accessible, and some errors do not necessarily mean barriers (S-08). This supports reporting tool output as evidence, not verdicts (a11y-04).

## Conflicts

| Claim | Position A + sources | Position B + sources | Better supported and why |
|---|---|---|---|
| Whether any EN 301 549 version currently gives EAA presumption of conformity | Applying EN 301 549 is a way to demonstrate EAA conformity; V3.2.1 remains "in force" until V4.1.1 is cited (S-06) | Presumption under the EAA arises only from harmonised standards cited in the OJ under that Directive (S-01 Art 15); several practitioner sites state no version has yet been cited under the EAA (seen in search results, not opened) | Position B on the legal mechanism (primary text). Wording for the audit: "WCAG 2.2 AA is used as the technical baseline; presumption of conformity depends on OJ citation." |
| Application date for existing public sector websites under the WAD | 23 October 2020 (European Parliament Legislative Observatory summary, seen in search results only) | 23 September 2020 (RD 1112/2018 preamble, S-05) | 23 September 2020: the Spanish implementing act states it and the 23 October date appears only in an unopened summary. |
| Scope of microenterprise exemption | Popular: "microenterprises are exempt from the EAA" (common in marketing content) | Only microenterprises providing services, and only from the service requirements and related obligations (S-01 Art 4(5)); product obligations remain with lighter paperwork (Art 14(4), 14(8)) | Position B: primary text. |

## Popular but unsupported

- "The EAA requires WCAG 2.2 AA." The Directive does not name WCAG; EN 301 549 V4.1.1 references WCAG 2.2 AA but was not yet cited in the OJ as of access (S-01, S-06).
- "Every website in the EU had to comply by 28 June 2025." Only listed services provided to consumers (and listed products); microenterprise service providers are exempt (S-01).
- "Disproportionate burden lets a small shop skip accessibility." It must be assessed with Annex VI criteria, documented and renewed; lack of time, priority or knowledge is not a reason (S-01).
- "US public entities had to comply by April 2026." Extended to April 2027 and 2028 (S-07).
- "Installing an overlay makes a site ADA compliant." DOJ guidance warns that automated tools and overlays need careful use and a clean report does not prove accessibility (S-08).
- "Ley 11/2023 obliga a todas las webs de empresas." Not verified; scope depends on art. 2 (see Open questions).

## Open questions

- Exact text of Ley 11/2023 art. 2.2 g) to i), art. 13 (information duty), art. 30 (sanctions) and additional provision three: open the BOE consolidated text at those articles (act.php with article anchors).
- RD 143/2026 (BOE-A-2026-4520, 27 February 2026) appears to create the technical support and coordination unit under art. 28 of Ley 11/2023: seen only in search results; open it.
- OJ citation of EN 301 549 V4.1.1 (expected 16 December 2026): re-check after that date.
- EAA Article 32 (transitional measures) and Annex V (information on services) full text: open EUR-Lex consolidated version.
- US Title III case law (for example, whether websites without a physical location are public accommodations, which varies by federal circuit): research court opinions; no T1 source opened here.
- Real Decreto 193/2023 (basic accessibility conditions for goods and services available to the public in Spain) appears relevant to private websites; not opened.

## Sources

| S-ID | Title | Publisher/author | Published | Updated | Accessed | Tier | Licence | URL |
|---|---|---|---|---|---|---|---|---|
| S-01 | Directive (EU) 2019/882 on the accessibility requirements for products and services (Official Journal version, as adopted) | European Parliament and Council; OJ L 151, 7.6.2019; copy hosted by legislation.gov.uk | 2019-06-07 (pre-window, foundational: the law in force) | not stated | 2026-12-01 | T1 | EU legal text, reuse under Decision 2011/833/EU; hosting page OGL v3.0 | https://www.legislation.gov.uk/eudr/2019/882/pdfs/eudr_20190882_adopted_en.pdf |
| S-02 | Ley 11/2023, de 8 de mayo (texto consolidado; index and preamble read) | Jefatura del Estado, BOE núm. 110 | 2023-05-09 (pre-window, foundational: the law in force) | "sin modificaciones" at access | 2026-12-01 | T1 | BOE legislative text (public law; reuse per BOE legal notice, not checked) | https://www.boe.es/buscar/pdf/2023/BOE-A-2023-11022-consolidado.pdf |
| S-03 | Directive (EU) 2016/2102, Article 7 Additional measures | European Parliament and Council; legislation.gov.uk copy | 2016-12-02 (pre-window, foundational) | not stated | 2026-12-01 | T1 | OGL v3.0 / EUR-Lex reuse | https://www.legislation.gov.uk/eudr/2016/2102/article/7 |
| S-04 | Commission Implementing Decision (EU) 2018/1523 establishing a model accessibility statement | European Commission; OJ L 256, 12.10.2018 | 2018-10-12 (pre-window, foundational: model in force) | not stated | 2026-12-01 | T1 | EU legal text, reuse under Decision 2011/833/EU | https://eur-lex.europa.eu/eli/dec_impl/2018/1523/oj |
| S-05 | Real Decreto 1112/2018, sobre accesibilidad de los sitios web y aplicaciones para dispositivos móviles del sector público (texto consolidado) | Ministerio de la Presidencia, BOE núm. 227 | 2018-09-19 (pre-window, foundational: in force) | 2019-08-12 | 2026-12-01 | T1 | BOE legislative text (public law) | https://www.boe.es/buscar/pdf/2018/BOE-A-2018-12699-consolidado.pdf |
| S-06 | Updated EN 301 549 Standard Strengthens Accessibility Requirements for ICT Products and Services | National Disability Authority (Ireland) | not stated (after 2026-09-02) | not stated | 2026-12-01 | T1 | all rights reserved | https://nda.ie/news/en301549-published |
| S-07 | Extension of Compliance Dates; Accessibility of Web Information and Services of State and Local Government Entities (IFR, 91 FR 20902) | US Department of Justice, Federal Register doc. 2026-07663 | 2026-04-20 | not stated | 2026-12-01 | T1 | US federal government work, public domain | https://www.federalregister.gov/documents/2026/04/20/2026-07663/extension-of-compliance-dates-for-nondiscrimination-on-the-basis-of-disability-accessibility-of-web |
| S-08 | Guidance on Web Accessibility and the ADA | US Department of Justice, ADA.gov | 2022-03-18 (pre-window, foundational: still published guidance) | page metadata 2026-07-29 | 2026-12-01 | T1 | US federal government work, public domain | https://www.ada.gov/resources/web-guidance/ |
