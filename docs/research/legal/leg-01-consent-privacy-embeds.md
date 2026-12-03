---
title: Consent, privacy notices and third-party embeds for small websites
topic: Legal obligations (EU and Spain primary, US federal secondary) that change how a small business or personal website is designed
file: leg-01-consent-privacy-embeds.md
covers: ePrivacy Article 5(3) scope, Spanish and French cookie guidance, accept/reject parity, consent-before-load, embeds and facades, LSSI-CE Article 10 legal notice, GDPR Articles 13/14 notices, contact forms and data minimisation, unknown-jurisdiction defaults
not_here: consumer law, prices, reviews, subscriptions and dark-pattern sweeps (leg-02-consumer-reviews-subscriptions.md); AI transparency, intellectual property, minors, passwords and EDPB 2026 items (leg-03-ai-ip-minors.md)
window: 2023-12-01..2026-12-01
generated: 2026-12-01
source_count: 12
---

# Consent, privacy notices and third-party embeds

## Summary

- Treat every non-essential read or write on the visitor's device as needing consent before it happens, including pixels, tracking links, IP-only tracking and locally computed data sent to a third party (LEG-001, LEG-002).
- Give "Reject" the same layer, prominence, shape and contrast as "Accept"; never pre-tick; keep a permanent way to change the choice (LEG-003, LEG-004, LEG-005).
- First-party, aggregate, publisher-only audience measurement can run without consent in Spain and France if strict conditions hold; anything cross-site or reused by the vendor cannot (LEG-006).
- Third-party embeds (video, maps, fonts, social widgets, chat) make the site owner a joint controller for the collection and transfer; load them only after consent or self-host (LEG-007, LEG-008, LEG-009).
- "Privacy-enhanced" vendor modes reduce personalisation but are not documented as consent-free; facades must not preconnect before the click (LEG-009, LEG-010).
- Spanish sites must expose a legal notice with identity, contact, tax number and price information (LEG-011).
- Every form that collects personal data must show the GDPR information at the point of collection and collect only what the purpose needs; marketing email needs its own opt-in (LEG-012, LEG-013).
- When the jurisdiction is unknown, default to the EU consent-first pattern and say so to the user (LEG-014).
- Do not conclude that a practice "is illegal"; describe the obligation and cite the source.

## Findings

### LEG-001 Scope of "storing or accessing" is technology-neutral

- **Rule:** Classify every script, pixel, tag, embed, storage call and identifier transmission as "storage/access" under ePrivacy Article 5(3) when it writes to or reads from the visitor's device or instructs the browser to send stored information, whether or not it is personal data.
- **Why:** The European Data Protection Board (EDPB) says the provision protects the device as part of the private sphere; it covers "information" (personal or not), regardless of who stored it, how long it persists or which medium holds it.
- **When it flips:** Information that is used only inside the device and never leaves it is not "gaining access" (for example a browser-side preference read by local code). The moment the information or anything derived from it is sent out, the provision applies.
- **Values:** No minimum duration or size of storage (EDPB says there is no upper or lower limit).
- **Support/status:** EDPB Guidelines 2/2023, version 2.0 adopted 7 October 2024 (supersedes version 1.0 of 14 November 2023). Guidelines interpret the law; they are not the law itself.
- **Evidence:** S-01 (T1), verified.
- **Confidence:** high; final EDPB text after public consultation.
- **Reuse:** summarise-only (licence not stated on the document).

### LEG-002 Pixels, tracking links, IP-only tracking and unique identifiers are in scope

- **Rule:** Gate tracking pixels, URL parameters used for attribution, hashed-email "unique identifiers" and IP-based cross-site tracking behind the same consent as cookies, unless an exemption clearly applies.
- **Why:** EDPB analyses these use cases and finds that distributing the pixel or link (even via cache) is storage and that collecting the identifier is access. For IP-only tracking, the entity must apply Article 5(3) unless it can show the IP does not originate from the user's device.
- **When it flips:** Applicability does not automatically mean consent is required; the exemptions (transmission of a communication, or strictly necessary for a service the user explicitly requested) must be assessed case by case under national transposition and guidance. EDPB deliberately does not analyse exemptions.
- **Values:** none.
- **Support/status:** EDPB Guidelines 2/2023 v2.0, sections 3.1, 3.3, 3.5.
- **Evidence:** S-01 (T1), verified.
- **Confidence:** high for scope; medium for any exemption call, which is national.
- **Reuse:** summarise-only.

### LEG-003 Accept and reject at the same level (Spain)

- **Rule:** Put a "Reject" control in the first layer, at the same level, with the same kind of control and comparable visibility as "Accept"; if Accept is a button, Reject must be a button.
- **Why:** The Spanish Data Protection Agency (AEPD) incorporated the EDPB Guidelines 03/2022 on deceptive design: accepting and rejecting must be presented prominently and at the same level, and rejecting must not be harder than accepting. The AEPD guide gives indications on colour, size and position.
- **When it flips:** Does not flip for non-exempt cookies. A configuration control may look different from Accept/Reject. If only exempt (strictly necessary) cookies are used, no consent banner is required, although generic information is recommended.
- **Values:** Criteria applicable no later than 11 January 2024 (six-month transition from 11 July 2023).
- **Support/status:** AEPD guidance interpreting Article 22.2 of Spain's LSSI-CE. Current guide version: May 2024.
- **Evidence:** S-02 (T1), S-03 (T1), verified. EDPB Guidelines 03/2022 cited by S-02 but not opened here.
- **Confidence:** high for Spain.
- **Reuse:** summarise-only.

### LEG-004 Contrast, wording and nudging inside the banner

- **Rule:** Make the Reject label legible with adequate contrast against its button, avoid wording that implies acceptance is mandatory, and avoid vague purpose statements such as "to improve your experience".
- **Why:** AEPD lists as invalid: giving the impression that cookies must be accepted to browse, clearly pushing the user to accept, colours or contrast that mislead, and a Reject button whose text does not contrast enough to be read. It also rejects vague phrases and hedges ("may", "could", "some", "often", "possible") for behavioural advertising.
- **When it flips:** none for the prohibited patterns. Accessibility (WCAG) contrast requirements apply independently.
- **Values:** none numeric in the source. [inference] Use WCAG 2.2 text contrast thresholds as the measurable floor; see the accessibility files of this plugin.
- **Support/status:** AEPD guide May 2024, section 3.1.2.
- **Evidence:** S-03 (T1), single-source (regulator).
- **Confidence:** high for Spain; the same direction appears in other regulators' guidance not opened here.
- **Reuse:** summarise-only.

### LEG-005 Consent mechanics: timing, granularity, withdrawal, renewal

- **Rule:** Do not run non-exempt cookies or similar technologies until the user has acted; offer purpose-level choices; keep a permanent link to the settings panel; make withdrawal as easy as giving consent; do not treat scrolling, continued browsing or opening the policy as consent.
- **Why:** AEPD requires information before use or installation, kept visible until the user accepts or rejects; continued browsing is not consent; pre-ticked options are never valid; saving a panel with nothing selected equals rejecting all. A multi-purpose cookie may run only if all its purposes are accepted, unless the tool can separate them.
- **When it flips:** Strictly necessary or user-requested functions (for example a language or currency the user chose) are exempt and may persist beyond the session, but only for that purpose.
- **Values:** AEPD good practice: consent validity no longer than 24 months; settings reachable without scrolling through long text; information no more than two clicks away (citing Article 29 Working Party transparency guidance).
- **Support/status:** AEPD guide May 2024, sections 2.1.2, 3.1.2, 3.2.
- **Evidence:** S-03 (T1), verified.
- **Confidence:** high for Spain.
- **Reuse:** summarise-only.

### LEG-006 Consent-exempt audience measurement (Spain and France)

- **Rule:** Run analytics without consent only when it is first-party in effect: publisher-only purpose, anonymous statistics only, no cross-site identifier, no combination with other processing, no transmission of non-anonymous data to third parties, and the vendor contractually barred from reusing data.
- **Why:** Both the AEPD and the French regulator (CNIL) treat narrowly scoped audience measurement as strictly necessary for running a site. Any tool whose vendor reuses data for its own purposes falls outside the exemption unless reuse can be switched off.
- **When it flips:** Cross-site reach measurement, session replay, A/B testing integrations, advertising features or any vendor reuse need consent. Data transfers outside the EU need their own GDPR basis. The exemption does not remove the duty to inform.
- **Values:** Tracker lifetime around 13 months, not automatically extended on new visits; collected data kept at most 25 months; both reviewed periodically. AEPD closed list of permitted metrics: page-by-page audience; referrers per page aggregated daily; device, browser and screen size per page daily; load time per page hourly; time on page, bounce rate and scroll depth per page daily; clicks and selections per page daily; geographic area per page daily.
- **Support/status:** AEPD guide on audience measurement, version January 2024; CNIL page dated 4 July 2025 (with a provider self-assessment tool). The CNIL says a provider may not present a tool as "certified" or "validated by the CNIL".
- **Evidence:** S-04 (T1), S-05 (T1), verified; the two regulators agree.
- **Confidence:** high in Spain and France; low for other Member States, whose positions were not checked.
- **Reuse:** summarise-only.

### LEG-007 Embedding a third-party widget makes the site a joint controller for collection and transfer

- **Rule:** Treat any embed that sends visitor data to its provider on page load (social buttons, video players, maps, chat, third-party fonts) as processing for which the site owner is jointly responsible: inform at collection and obtain consent before load when consent is the basis.
- **Why:** The Court of Justice of the European Union (CJEU) held that a site embedding a social plugin can be a joint controller with the provider for the collection and transmission of visitors' data, must inform visitors at the time of collection, and where consent is the basis must obtain it for those operations. The site is not, in principle, a controller for what the provider does afterwards.
- **When it flips:** If the embed transmits nothing until the user interacts (facade or click-to-load without preconnect), there is no collection by the site at page load. If relying on legitimate interest instead of consent, each joint controller needs its own legitimate interest.
- **Values:** none.
- **Support/status:** CJEU judgment C-40/17 Fashion ID, 29 July 2019. `pre-window (foundational)`: still the leading CJEU authority on embedded plugins.
- **Evidence:** S-06 (T1, press release of the Court; full judgment not opened), verified.
- **Confidence:** high on the principle.
- **Reuse:** summarise-only.

### LEG-008 Remote web fonts: self-host by default

- **Rule:** Self-host web fonts (and other static assets) instead of loading them from a third-party font service when the visitor's IP address would otherwise reach that service on page load.
- **Why:** A German regional court held that passing a visitor's dynamic IP address to a font provider without consent infringed the visitor's rights and found no legitimate interest, because the same fonts can be used without connecting to the provider's servers. It ordered an injunction and 100 EUR non-material damages.
- **When it flips:** If the font licence forbids self-hosting, choose another font or obtain consent before loading (see the IP file for licence checks). [inference] Changes in the EU-US transfer framework since 2022 affect the transfer argument the court also used, but not the "less intrusive alternative exists" reasoning.
- **Values:** 100 EUR damages in that case; injunction backed by up to 250,000 EUR penalty per breach.
- **Support/status:** LG München I, judgment of 20 January 2022, 3 O 17493/20. `pre-window (foundational)`: still widely cited; it is a single first-instance regional judgment, not binding EU-wide.
- **Evidence:** S-07 (T1, court), single-source.
- **Confidence:** medium; one regional court.
- **Reuse:** summarise-only (court decisions are generally not copyright-protected in Germany; not stated on page).

### LEG-009 Vendor "privacy-enhanced" modes are not documented as consent-free

- **Rule:** Do not treat a vendor's privacy-enhanced embed (for example the no-cookie video domain) as removing the consent requirement; combine it with click-to-load.
- **Why:** The vendor documents that views in privacy-enhanced mode are not used to personalise the viewer's experience or advertising and that ads shown are non-personalised. The page does not state that nothing is stored on or read from the device. Under LEG-001, any storage or access triggers Article 5(3).
- **When it flips:** If a regulator or the vendor documents that the mode performs no storage or access until play, re-assess.
- **Values:** none.
- **Support/status:** Vendor help page (accessed 2026-12-01).
- **Evidence:** S-08 (T1 for the vendor's own product), S-01 (T1); conclusion is `[inference]`.
- **Confidence:** medium; the inference depends on undocumented technical behaviour.
- **Reuse:** link.

### LEG-010 Click-to-load facades: no preconnect before consent

- **Rule:** Render a static placeholder that sends no request to the third party; load the real embed only after an explicit click (which can double as consent when the placeholder explains what will be loaded and by whom); do not preconnect on hover or on idle.
- **Why:** Performance guidance recommends a facade that preconnects to third-party resources on mouseover and loads the product on click. A preconnect already opens a connection carrying the visitor's IP address. [inference] Under LEG-002 and LEG-007, that transmission happens before consent.
- **When it flips:** If the third party is self-hosted or the user has already consented to that provider, preconnect is acceptable.
- **Values:** Example in the guidance: facade about 3 KB versus player about 540 KB. The audit was removed in Lighthouse 13; the pattern is still valid for performance.
- **Support/status:** Chrome for Developers page, last updated 2020-12-01. `pre-window (foundational)` for the pattern; the audit itself is retired.
- **Evidence:** S-09 (T1), S-01 (T1), S-06 (T1); privacy conclusion is `[inference]`, conflicting with the performance advice (see Conflicts).
- **Confidence:** high that preconnect transmits the IP; medium on the legal characterisation.
- **Reuse:** adapt (CC BY 4.0; code samples Apache 2.0).

### LEG-011 Spanish legal notice (aviso legal), LSSI-CE Article 10

- **Rule:** When the provider is established in Spain, publish on the site, with permanent, easy, direct and free access: name or company name; address (or a permanent establishment in Spain); email and any other means of direct and effective contact; commercial or other public registry data if registered; administrative authorisation data if the activity requires it; for regulated professions, professional body, membership number, title, issuing State and applicable professional rules; tax identification number (NIF); clear and exact prices stating whether taxes are included and any shipping costs; and any codes of conduct adhered to.
- **Why:** LSSI-CE Article 10 requires it of information society service providers, including sites that are an economic activity for the provider.
- **When it flips:** Applies to providers established in Spain or operating through a permanent establishment there (Article 2). A purely personal, non-economic site may fall outside "information society service" `[inference]`; providers in other EU States follow their own transposition of the e-Commerce Directive.
- **Values:** Significant failure on identity/contact or price information is a serious infringement (30,001 to 150,000 EUR); other omissions are minor (up to 30,000 EUR).
- **Support/status:** Law 34/2002, consolidated text, last modification 12 November 2020, as reproduced by WIPO Lex from the official State Gazette (BOE). Later amendments not checked.
- **Evidence:** S-10 (T1 text via WIPO copy), verified.
- **Confidence:** high for the list; medium on currency because the BOE page itself was not opened.
- **Reuse:** summarise-only (official legislative text; reuse terms not stated on WIPO page).

### LEG-012 Privacy notice at the point of collection (GDPR Articles 13 and 14)

- **Rule:** Wherever a form, account, booking or newsletter collects personal data, show (or link immediately next to the submit control) who the controller is and how to contact them, the purposes, the legal basis, categories of data, retention, recipients, transfers outside the EU, the data subject rights, the right to complain to a data protection authority, the right to withdraw consent, and any automated decision-making.
- **Why:** The European Commission summary of the GDPR requires this information at the time of collection, in a concise, transparent, intelligible, easily accessible form, in clear and plain language, free of charge. Data obtained from other sources must be notified within one month at the latest and include the source.
- **When it flips:** Not required where the person already has the information (Article 13(4)); Article 14(5) exemptions for indirectly collected data. Layering is allowed (AEPD and LOPDGDD practice; LOPDGDD Article 11 not opened here).
- **Values:** 1 month maximum for data obtained indirectly.
- **Support/status:** GDPR (Regulation 2016/679), in force; Commission explanatory pages.
- **Evidence:** S-11 (T1), verified; S-03 (T1) for cookie-specific items.
- **Confidence:** high.
- **Reuse:** summarise-only (Commission pages reusable under the Commission reuse policy, not verified on page).

### LEG-013 Contact forms: minimise fields, separate marketing consent

- **Rule:** Ask only for what is needed to answer the request (usually a way to reply and the message); make other fields optional and labelled as such; do not pre-tick or bundle a marketing opt-in; add a separate, unticked checkbox only if you will send promotional email.
- **Why:** Data protection by default means processing only the data necessary for the purpose, for the shortest time, accessible to as few people as needed. Under LSSI-CE Article 21, promotional email requires prior request or express authorisation, except for similar products to existing customers, with a simple, free opt-out at collection and in every message.
- **When it flips:** Bookings and orders may need more fields (address, payment) because the contract requires them. Existing customers may receive email about similar own products without opt-in, but with the opt-out.
- **Values:** none.
- **Support/status:** GDPR Article 25 (via Commission summary); LSSI-CE Articles 21 and 22.1.
- **Evidence:** S-12 (T1), S-10 (T1), verified. The legal basis for replying to an enquiry (pre-contractual steps or legitimate interest rather than consent) is `[inference]`, not checked against a regulator page here.
- **Confidence:** high on minimisation and email opt-in; medium on the legal-basis choice.
- **Reuse:** summarise-only.

### LEG-014 Unknown jurisdiction: default to the strictest common design

- **Rule:** When the operator's establishment or audience is unknown, build the EU pattern (no non-essential storage or third-party calls before consent, equal Accept/Reject, self-hosted assets, notice at collection) and flag to the user which national items (legal notice, language, authority) still need a decision.
- **Why:** `[inference]` EU rules on device access (LEG-001), joint control of embeds (LEG-007) and notice at collection (LEG-012) are the most demanding in this set; the same design remains compatible with US federal requirements reviewed in leg-02, which focus on truthfulness and disclosure rather than prior consent for cookies. Spanish LSSI-CE also reaches non-EU providers who direct services specifically at Spain (Article 4).
- **When it flips:** If the user confirms a non-EU operator with no EU audience, consent-before-load may become a product choice rather than an obligation; keep the truthfulness rules regardless.
- **Values:** none.
- **Support/status:** n/a (decision rule).
- **Evidence:** S-01, S-06, S-10, S-11; `[inference]`.
- **Confidence:** medium; a design default, not a legal conclusion.
- **Reuse:** adopt.

## Conflicts

| Claim | Position A + sources | Position B + sources | Better supported and why |
|---|---|---|---|
| Embedded video needs consent before load | AEPD: offering audiovisual content is part of the service expressly requested, exempt from consent for showing it (S-03) | EDPB: any storage/access, including IP and identifiers, is in scope; CJEU: the embedding site is joint controller for collection and transfer (S-01, S-06) | B. EU-level interpretation and case law; the AEPD exemption covers showing requested content, not the provider's tracking, and the visitor has not requested the video at page load. Use click-to-load. |
| Facades should preconnect on hover | Performance guidance: preconnect on mouseover (S-09) | Privacy: no transmission to a third party before consent (S-01, S-06) | B for consent-dependent third parties; A only after consent or for self-hosted resources. |
| Where cookie rules will sit and whether browser signals bind sites | Commission Digital Omnibus proposal (November 2025): move into GDPR, binding browser signals (secondary reports only) | Council mandate of 21 October 2026: keep in ePrivacy, drop browser signals (secondary reports; Council page blocked) | Unsettled. Neither is law on 2026-12-01; current rules (S-01 to S-05) apply. |
| Remote fonts with legitimate interest | Common practice: CDN fonts are a legitimate technical choice | LG München I: no legitimate interest when self-hosting is possible (S-07) | B is the only court position found; single regional court, so treat as risk guidance. |

## Popular but unsupported

- "A cookie banner is legally required on every site." Not supported: AEPD says no consent is needed when only exempt cookies are used; general information is recommended (S-03).
- "Analytics always needs consent." Not supported in Spain and France: narrowly configured, publisher-only measurement can be exempt (S-04, S-05). It is also not true that any analytics tool qualifies.
- "Using the no-cookie video domain makes embeds compliant." The vendor documents reduced personalisation, not absence of storage or access (S-08).
- "Continuing to scroll counts as consent." Not valid (S-03).
- "A 'certified by the CNIL' analytics tool." The CNIL says providers may not present solutions as certified or validated by it (S-05).

## Open questions

- Digital Omnibus cookie provisions: final text, cooldown after refusal, list of new exemptions, status of browser signals. Settle with the Council mandate (document ST 14756/26) and the Parliament position on the EU Law Tracker.
- Whether other Member State authorities (Germany, Italy, Netherlands, Ireland) accept the audience-measurement exemption with the same metric list. Search each authority's cookie guidance.
- Current BOE consolidated text of LSSI-CE after 2020 and LOPDGDD Article 11 (layered information). Open boe.es directly.
- EDPB Guidelines 03/2022 (deceptive design) and the EDPB cookie banner taskforce report: open and extract banner-specific criteria.
- Regulator statements on maps embeds and chat widgets specifically. Search AEPD, CNIL, ICO.
- Status of EU-US Data Privacy Framework litigation as it affects third-party embeds transferring data to the US.

## Sources

| S-ID | Title | Publisher/author | Published | Updated | Accessed | Tier | Licence | URL |
|---|---|---|---|---|---|---|---|---|
| S-01 | Guidelines 2/2023 on Technical Scope of Art. 5(3) of ePrivacy Directive, version 2.0 | European Data Protection Board | 2023-11-14 (v1.0) | 2024-10-07 (v2.0) | 2026-12-01 | T1 | not stated | https://www.edpb.europa.eu/system/files/documents/2024-10/edpb_guidelines_202302_technical_scope_art_53_eprivacydirective_v2_en_0.pdf |
| S-02 | La AEPD actualiza su Guía sobre el uso de cookies para adaptarla a las nuevas directrices del CEPD | Agencia Española de Protección de Datos | 2023-07-11 | not shown | 2026-12-01 | T1 | not stated | https://www.aepd.es/prensa-y-comunicacion/notas-de-prensa/aepd-actualiza-guia-cookies-para-adaptarla-a-nuevas-directrices-cepd |
| S-03 | Guía sobre el uso de las cookies | Agencia Española de Protección de Datos | 2019-11 (first of current series) | 2024-05 | 2026-12-01 | T1 | not stated | https://www.aepd.es/guias/guia-cookies.pdf |
| S-04 | Guía: Uso de cookies para herramientas de medición de audiencia | Agencia Española de Protección de Datos | 2024-01 | not shown | 2026-12-01 | T1 | not stated | https://www.aepd.es/guias/guia-cookies-analiticas-externas.pdf |
| S-05 | Cookies : solutions pour les outils de mesure d'audience | Commission nationale de l'informatique et des libertés (CNIL) | not shown | 2025-07-04 | 2026-12-01 | T1 | not stated | https://cnil.fr/fr/cookies-solutions-pour-les-outils-de-mesure-daudience |
| S-06 | Press release No 99/19, Judgment in Case C-40/17 Fashion ID | Court of Justice of the European Union | 2019-07-29 | n/a | 2026-12-01 | T1 | not stated (unofficial media document) | https://curia.europa.eu/jcms/jcms/p1_2278332/ro/ |
| S-07 | LG München I, Endurteil v. 20.01.2022, 3 O 17493/20 | Landgericht München I (via BAYERN.RECHT) | 2022-01-20 | n/a | 2026-12-01 | T1 | not stated | https://www.gesetze-bayern.de/Content/Document/Y-300-Z-BECKRS-B-2022-N-612 |
| S-08 | Embed videos & playlists | YouTube Help (Google) | not shown | not shown | 2026-12-01 | T1 (vendor, own product) | all rights reserved (not stated) | https://support.google.com/youtube/answer/171780?hl=en |
| S-09 | Lazy load third-party resources with facades | Chrome for Developers (Google) | not shown | 2020-12-01 | 2026-12-01 | T1 | CC BY 4.0; code Apache 2.0 | https://developer.chrome.com/docs/lighthouse/performance/third-party-facades |
| S-10 | Ley 34/2002, de servicios de la sociedad de la información y de comercio electrónico (consolidated, BOE-A-2002-13758) | Jefatura del Estado, via WIPO Lex | 2002-07-12 | 2020-11-12 (last modification in this copy) | 2026-12-01 | T1 | not stated | https://www.wipo.int/wipolex/zh/legislation/details/20419 |
| S-11 | What information must be given to individuals whose data is collected? | European Commission | not shown | not shown | 2026-12-01 | T1 | not stated on page | https://commission.europa.eu/law/law-topic/data-protection/rules-business-and-organisations/principles-gdpr/what-information-must-be-given-individuals-whose-data-collected_en |
| S-12 | Obligations (data protection by design and by default) | European Commission | not shown | not shown | 2026-12-01 | T1 | not stated on page | https://commission.europa.eu/law/law-topic/data-protection/information-business-and-organisations/obligations_en |

### Unverified leads (not used as evidence)

- Council of the EU press release, 21 October 2026, Digital Omnibus mandate (site blocked automated access).
- Commission proposal COM(2025) 837 (Digital Omnibus), not opened.
- EDPB Guidelines 03/2022 on deceptive design patterns and the EDPB cookie banner taskforce report (cited by S-02 and S-03), not opened.
- EDPB Binding Decision 1/2026 on mass cookie complaints (seen only in a blog), not opened.
