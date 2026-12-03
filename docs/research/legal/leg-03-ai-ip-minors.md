---
title: AI transparency, intellectual property, minors, passwords and 2026 EDPB items for small websites
topic: Legal obligations (EU and Spain primary, US federal and UK secondary) that change how a small site uses AI, third-party assets, serves possible minors and handles sign-in
file: leg-03-ai-ip-minors.md
covers: AI Act Article 50 duties for chatbots and AI-generated content, the 2026 code of practice and guidelines, copyright status of AI outputs (US, EU), font licences and asset records, DSA Article 28 minors guidelines, UK Children's Code, Spanish minors bill status, NIST SP 800-63B-4 passwords and SMS, EDPB 2026 guidance relevant to websites
not_here: cookies, notices, embeds (leg-01-consent-privacy-embeds.md); consumer law, reviews, subscriptions, dark-pattern sweeps (leg-02-consumer-reviews-subscriptions.md)
window: 2023-12-01..2026-12-01
generated: 2026-12-01
source_count: 11
---

# AI transparency, intellectual property, minors and authentication

## Summary

- A website chatbot must make clear to people that they are talking to an AI system; this applies from 2 August 2026 (LEG-201).
- A site that publishes deepfakes, or AI-generated text meant to inform the public on matters of public interest, must label them, unless the text went through human review with editorial responsibility, with lighter treatment for artistic or satirical work (LEG-202).
- Machine-readable marking is mainly a duty of the AI tool provider, not of the small site using it (LEG-203).
- Do not assume AI-generated images are protected by copyright; record what was generated, with which tool, and what the human changed (LEG-204, LEG-205).
- Check every font, icon and image licence before use and store the licence with the asset; subsetting an open-licensed font can count as modification (LEG-206).
- If minors may use the service, default to high privacy, minimal data, no profiling and no nudges; the EU minors guidelines exclude micro and small enterprises, but the UK code and GDPR still apply (LEG-207 to LEG-209).
- Spain's minors-in-digital-environments bill did not become law before the Cortes were dissolved on 6 October 2026 (LEG-210).
- Passwords: minimum 15 characters when used alone, no composition rules, no forced rotation, allow paste and password managers; SMS codes are a restricted authenticator (LEG-211, LEG-212).

## Findings

### LEG-201 Chatbots: tell people they are talking to an AI

- **Rule:** When a site offers a chat assistant or any interactive AI system, state clearly at the start of the interaction (and in the widget itself, not only in a policy) that the user is interacting with an AI system.
- **Why:** From 2 August 2026, the AI Act requires that users be informed when they interact with an interactive AI system such as a chatbot.
- **When it flips:** Where it is obvious from the context to a reasonably well-informed person `[inference; exception wording in Article 50(1) not opened]`. Do not rely on "obvious" for a widget that mimics a human agent.
- **Values:** Applies from 2 August 2026.
- **Support/status:** Regulation (EU) 2024/1689 Article 50; in application.
- **Evidence:** S-41 (T1), verified.
- **Confidence:** high.
- **Reuse:** summarise-only.

### LEG-202 Labelling deepfakes and public-interest AI text (deployers)

- **Rule:** Label as AI-generated or manipulated any realistic image, audio or video that resembles real people, objects, places or events and could falsely appear authentic, and any AI-generated text published to inform the public on matters of public interest, unless a human reviewed it and a person or organisation holds editorial responsibility. Place the label where the content is seen.
- **Why:** The AI Act requires deployers of generative AI to label deepfakes and AI-generated or manipulated text published on matters of public interest; the code of practice gives guidance on design, placement and presentation of labels, disclaimers or icons, with specific regimes for artistic, creative, satirical or fictional works and for human review with editorial responsibility. An optional EU icon in three variants is provided.
- **When it flips:** Product copy or a blog post with human editorial review and responsibility: the text-labelling duty does not apply `[inference from S-42 wording]`. Clearly artistic or fictional works: lighter disclosure regime. Non-realistic illustrations are not deepfakes `[inference]`.
- **Values:** Applies from 2 August 2026.
- **Support/status:** In application; the code is voluntary and does not add obligations beyond the AI Act; signatories get a streamlined way to show compliance. Commission guidelines on Article 50 were announced to be adopted before 2 August 2026; secondary sources report adoption on 20 July 2026 (not opened).
- **Evidence:** S-41 (T1), S-42 (T1), verified.
- **Confidence:** high on the obligation; medium on edge cases such as realistic AI product photos.
- **Reuse:** summarise-only.

### LEG-203 Machine-readable marking is a provider duty

- **Rule:** Do not build watermarking into a small site; prefer AI tools whose provider marks outputs in a machine-readable way, and do not strip that metadata when processing images.
- **Why:** Section 1 of the code covers providers of generative AI systems under Article 50(2) (marking and detection of audio, image, video and text); Section 2 covers deployers (labelling).
- **When it flips:** If the site itself provides a generative AI system to the public (for example an on-site image generator), it is a provider and the marking duty applies.
- **Values:** Systems placed on the market before 2 August 2026 have a transitional period until 2 December 2026.
- **Support/status:** In application.
- **Evidence:** S-42 (T1), verified. "Do not strip metadata" is `[inference]`.
- **Confidence:** high on allocation of duties.
- **Reuse:** summarise-only.

### LEG-204 Copyright in AI-generated images: assume none for prompt-only output

- **Rule:** Treat images produced only from prompts as not protected by copyright for the site owner; claim rights only in human-authored parts (the human's own drawing or photo used as input and still perceptible, or creative selection, arrangement or modification of outputs).
- **Why:** The US Copyright Office concluded (29 January 2025) that generative AI outputs are protectable only where a human determined sufficient expressive elements, which excludes the mere provision of prompts; AI assistance or inclusion of AI material in a larger human work does not bar protection of the human parts. In the EU, a 2025 study for the European Parliament describes the status of AI-generated content as uncertain and calls for clearer authorship standards.
- **When it flips:** If a court or legislature in the relevant jurisdiction recognises protection for AI-assisted outputs on different terms. No CJEU ruling on output copyrightability was found.
- **Values:** none.
- **Support/status:** US: Copyright Office report (policy guidance, not statute). EU: no specific rule found; general originality requirement applies `[inference]`.
- **Evidence:** S-43 (T1), S-44 (T2, abstract only), verified; EU position single-source and thin.
- **Confidence:** high for US position; low for EU.
- **Reuse:** adopt for S-43 (US federal work); summarise-only for S-44.

### LEG-205 What to record when a site uses AI or third-party assets

- **Rule:** Keep an asset register with, per asset: source or tool, date, licence name and version or terms URL, licence file copy, attribution text if required, whether modified, whether AI-generated and with which tool, what the human changed, and any consent from people shown.
- **Why:** `[inference]` Needed to prove licence compliance (LEG-206), to know which parts carry copyright (LEG-204), and to decide whether AI labels apply (LEG-202).
- **When it flips:** none; scale the register to the size of the site.
- **Values:** none.
- **Support/status:** n/a (practice).
- **Evidence:** S-42, S-43, S-45; `[inference]`.
- **Confidence:** medium.
- **Reuse:** adopt.

### LEG-206 Font licences: self-hosting and subsetting

- **Rule:** For fonts under the SIL Open Font License, self-host freely as web fonts, keep the copyright and licence metadata, and if you subset or otherwise optimise the files, do not use any Reserved Font Name for the modified files unless functional equivalence is preserved or the author agreed.
- **Why:** The OFL FAQ states that web pages may use OFL fonts loaded via @font-face from the same server; that subsetting a web font is modification; that modified versions may not use Reserved Font Names; and that WOFF/WOFF2 conversion is not modification only if font data and metadata stay unchanged. Producing a new font from OFL sources by AI is treated as a derivative.
- **When it flips:** Fonts under other licences (commercial desktop licences often exclude web use or limit page views): read the specific licence; this file does not cover them. Self-hosting also supports the privacy default in leg-01 LEG-008.
- **Values:** none.
- **Support/status:** OFL 1.1; FAQ update 7, November 2023. `pre-window (foundational)` by one month; current version.
- **Evidence:** S-45 (T1, licensor's own FAQ), verified.
- **Confidence:** high.
- **Reuse:** link (FAQ quoting allowed only unmodified with SIL attribution).

### LEG-207 EU minors guidelines (DSA Article 28): scope and defaults

- **Rule:** If the site is an online platform accessible to minors and is not a micro or small enterprise, apply the Commission's measures: minors' accounts private by default, explicit-signal recommenders, block and mute, no screenshots of minors' content by others, excessive-use features (streaks, autoplay, push notifications, read receipts) off by default, no exploitation of commercial inexperience, effective reporting, and proportionate age assurance.
- **Why:** The Commission published the guidelines on 14 July 2025 and will use them to assess compliance with DSA Article 28(1). Age verification is recommended for adult content and where national law sets a minimum age; age estimation in other risk cases.
- **When it flips:** The guidelines do not apply to micro and small enterprises, and Article 28 applies to online platforms, not to ordinary brochure sites. Following them is voluntary and does not guarantee compliance.
- **Values:** Age-verification reference: EU Digital Identity Wallets and the age-verification blueprint.
- **Support/status:** Commission guidelines; page last updated 22 April 2026.
- **Evidence:** S-46 (T1), verified.
- **Confidence:** high.
- **Reuse:** summarise-only.

### LEG-208 UK Children's Code: design defaults when children are likely users

- **Rule:** If a UK-facing service is likely to be accessed by under-18s, either establish age with certainty proportionate to risk or apply child-safe defaults to everyone: high-privacy settings, minimum data, no sharing without compelling reason, geolocation off, profiling off, no nudges toward weaker privacy, age-appropriate bite-sized explanations, visible signs when monitored, and prominent tools to exercise rights.
- **Why:** The Information Commissioner's Office (ICO) Age Appropriate Design Code sets 15 standards under UK data protection law.
- **When it flips:** Services not likely to be accessed by children are out of scope. Applying the standards to all users is an allowed alternative to age checks.
- **Values:** Child means under 18. Code in force since 2 September 2020. `pre-window (foundational)`; still the current statutory code.
- **Support/status:** Statutory code (Data Protection Act 2018, section 123).
- **Evidence:** S-47 (T1), verified.
- **Confidence:** high for UK.
- **Reuse:** adopt (Open Government Licence v3.0).

### LEG-209 Spain: consent of under-14s for non-exempt cookies

- **Rule:** On sites aimed at children, when non-exempt cookies are used, make reasonable efforts to verify that a parent or guardian gives consent for users under 14, scaled to risk; for low-risk analytics, a first-layer message asking an under-14 to call a parent can suffice; avoid collecting extra data to verify.
- **Why:** AEPD cookie guide (May 2024), section 3.2.4, applying data minimisation.
- **When it flips:** Higher-risk uses (personalisation, profiles) need stronger verification; exempt cookies need no consent.
- **Values:** 14 years (current Spanish age of digital consent).
- **Support/status:** In force; see LEG-210 on the bill that would have raised it.
- **Evidence:** leg-01 S-03 (T1), verified.
- **Confidence:** high.
- **Reuse:** summarise-only.

### LEG-210 Spain's minors-in-digital-environments bill: lapsed with dissolution

- **Rule:** Do not design to the Spanish bill (age 16, platform duties) as if it were law; re-check after the new Cortes are constituted.
- **Why:** The Cortes were dissolved by Royal Decree 806/2026 of 5 October 2026 (Official State Gazette of 6 October 2026), with elections on 29 November 2026 and new chambers convened for 23 December 2026. `[inference]` Under Article 207 of the Rules of the Congress (not opened), pending bills lapse on dissolution; secondary sources state that the bill (file 121/000052) lapsed.
- **When it flips:** If a new government re-introduces the bill and it is enacted.
- **Values:** Age of digital consent remains 14 (LEG-209).
- **Support/status:** Not law.
- **Evidence:** S-49 (T1 text of the decree via INAP), verified for dissolution; lapse of the bill is `[inference]` plus secondary sources.
- **Confidence:** medium.
- **Reuse:** summarise-only.

### LEG-211 Passwords (NIST SP 800-63B-4)

- **Rule:** If the site has accounts: require at least 15 characters for passwords used alone (8 if only part of multi-factor), accept at least 64 characters, all printable ASCII, space and Unicode; do not impose composition rules or periodic changes; block known-compromised and common passwords and explain why; allow password managers, autofill and paste; offer a show-password option; no hints or security questions; rate-limit failed attempts.
- **Why:** NIST SP 800-63B-4 sets these as normative requirements for verifiers (SHALL/SHOULD).
- **When it flips:** NIST binds US federal systems; for others it is a widely used benchmark, not law. Passkeys or other phishing-resistant authenticators remove most password rules.
- **Values:** 15 characters single-factor; 8 multi-factor; maximum at least 64; at most 100 consecutive failed attempts per authenticator before disabling; salts at least 32 bits.
- **Support/status:** Final, July 2025 (CSRC record; the pages version was opened).
- **Evidence:** S-50 (T1), verified.
- **Confidence:** high.
- **Reuse:** adopt (US federal work).

### LEG-212 SMS and email codes

- **Rule:** Offer an unrestricted second factor (authenticator app, passkey or security key) whenever SMS or voice codes are offered; warn users about SMS risks; never use email as an out-of-band authenticator (email confirmation and recovery codes are not authentication).
- **Why:** NIST lists the public telephone network as the only restricted authenticator: verifiers must offer at least one non-restricted alternative and give meaningful notice of risks; email shall not be used for out-of-band authentication. Out-of-band and one-time-code methods are not phishing-resistant.
- **When it flips:** none for federal systems; for others, risk-based.
- **Values:** Out-of-band secret at least 6 digits; valid at most 10 minutes; single use.
- **Support/status:** Final.
- **Evidence:** S-50 (T1), verified.
- **Confidence:** high.
- **Reuse:** adopt.

### LEG-213 EDPB 2026 guidance relevant to websites

- **Rule:** When claiming that analytics or logs are "anonymous", test against the EDPB 2026 criteria (no record isolation, no linkage, no inference) rather than assuming removal of names suffices.
- **Why:** The EDPB adopted Guidelines on anonymisation on 7-8 July 2026 (public consultation until 30 October 2026), taking into account CJEU C-413/23 P EDPS v SRB; identifiability is assessed from each entity's perspective. This bears on the "anonymous statistics" condition for consent-exempt measurement (leg-01 LEG-006).
- **When it flips:** The guidelines may change after consultation.
- **Values:** 3 criteria.
- **Support/status:** Consultation version.
- **Evidence:** S-51 (T1), verified.
- **Confidence:** medium (not final).
- **Reuse:** summarise-only.

## Conflicts

| Claim | Position A + sources | Position B + sources | Better supported and why |
|---|---|---|---|
| Every AI-generated image or text on a site must be labelled | Popular claim | AI Act duties target chatbots, deepfakes and public-interest text without editorial responsibility; marking is a provider duty (S-41, S-42) | B: official Commission texts. Labelling beyond the duty is a design choice, not an obligation. |
| AI images are owned by whoever prompted them | Tool terms often assign "ownership" | US Copyright Office: prompts alone do not create authorship (S-43) | B for copyright; contract terms can allocate use rights but not create copyright `[inference]`. |
| Small sites must apply the DSA minors guidelines | Secondary summaries | Guidelines exclude micro and small enterprises; Article 28 covers online platforms (S-46) | B: Commission page. UK code and GDPR may still apply. |
| SMS codes are banned by NIST | Popular claim | Restricted, not banned; alternatives and risk notice required (S-50) | B. |

## Popular but unsupported

- "Add 'AI-generated' to every page that used AI." Not required by Article 50 for edited, human-responsible content (S-42); over-labelling can mislead.
- "Change passwords every 90 days and require a symbol." NIST says verifiers shall not do either (S-50).
- "Free fonts can be used any way." Only within their licence; OFL restricts names of modified fonts (S-45); other free licences differ.
- "Spain already bans social media for under-16s." The bill lapsed without enactment (S-49, `[inference]`).

## Open questions

- AI Act Article 50 full text (exceptions for chatbots, definition of deepfake) and the final Commission guidelines (reported 20 July 2026, C(2026) 5054): open EUR-Lex and the AI Office page.
- Whether realistic AI product or location photos on a shop count as deepfakes requiring labels: check the final guidelines' examples.
- EU or CJEU position on copyright in AI-assisted outputs; national copyright offices (for example Spain's) statements.
- Licence terms of major icon sets and stock image services (attribution, AI-training and AI-editing clauses): open each licence page.
- AEPD or Spanish government statements after the 29 November 2026 election on the minors bill.
- EDPB 2026-2027 work programme items on children's data and "consent or pay"; final anonymisation guidelines after consultation.
- UK Online Safety Act duties for small sites with user-to-user features (not researched).

## Sources

| S-ID | Title | Publisher/author | Published | Updated | Accessed | Tier | Licence | URL |
|---|---|---|---|---|---|---|---|---|
| S-41 | Commission publishes Code of Practice on marking and labelling AI-generated content | European Commission, DG CONNECT | 2026-06-10 | 2026-06-12 | 2026-12-01 | T1 | not stated (see site copyright notice) | https://digital-strategy.ec.europa.eu/en/news/commission-publishes-code-practice-marking-and-labelling-ai-generated-content |
| S-42 | Code of Practice on Transparency of AI-Generated Content (FAQ) | European Commission, DG CONNECT | 2026-06-10 | 2026-06-10 | 2026-12-01 | T1 | not stated | https://digital-strategy.ec.europa.eu/en/faqs/code-practice-transparency-ai-generated-content |
| S-43 | Copyright Office Releases Part 2 of Artificial Intelligence Report (NewsNet 1060) | US Copyright Office | 2025-01-29 | n/a | 2026-12-01 | T1 | public domain (US federal work) | https://copyright.gov/newsnet/2025/1060.html |
| S-44 | Generative AI and Copyright: Training, Creation, Regulation (study abstract) | European Parliament Think Tank; N. Lucchi | 2025-07 | n/a | 2026-12-01 | T2 | European Union, 2025 | https://www.europarl.europa.eu/thinktank/en/document/IUST_STU(2025)774095 |
| S-45 | OFL FAQ, version 1.1-update7 | SIL International (copy on CTAN mirror) | 2023-11 | n/a | 2026-12-01 | T1 (licensor) | verbatim copying permitted; quoting with attribution | https://ctan.math.washington.edu/tex-archive/fonts/gentium-sil/GentiumBook/OFL-FAQ.txt |
| S-46 | Commission publishes guidelines on the protection of minors | European Commission, DG CONNECT | 2025-07-14 | 2026-04-22 | 2026-12-01 | T1 | not stated | https://digital-strategy.ec.europa.eu/en/library/commission-publishes-guidelines-protection-minors |
| S-47 | Age appropriate design: a code of practice for online services, Code standards | Information Commissioner's Office (UK) | 2020-01-21 | 2024-12-02 (page date) | 2026-12-01 | T1 | Open Government Licence v3.0 | https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/childrens-information/childrens-code-guidance-and-resources/age-appropriate-design-a-code-of-practice-for-online-services/code-standards/ |
| S-48 | Guía sobre el uso de las cookies (section 3.2.4) | AEPD (see leg-01 S-03) | 2024-05 | 2024-05 | 2026-12-01 | T1 | not stated | https://www.aepd.es/guias/guia-cookies.pdf |
| S-49 | Real Decreto 806/2026, de disolución del Congreso y del Senado (full text) | INAP, La Administración al Día (reproducing BOE-A-2026-20742) | 2026-10-09 | n/a | 2026-12-01 | T1 | not stated | https://laadministracionaldia.inap.es/noticia.asp?id=1269889 |
| S-50 | SP 800-63B-4, Section 3: Authenticator and Verifier Requirements | NIST | 2025-07 | not shown | 2026-12-01 | T1 | public domain (US federal work) | https://pages.nist.gov/800-63-4/sp800-63b/authenticators/ |
| S-51 | EDPB sheds light on anonymisation and web scraping for generative AI | European Data Protection Board | 2026-07-08 | n/a | 2026-12-01 | T1 | not stated (see EDPB copyright page) | https://www.edpb.europa.eu/news/edpb-sheds-light-on-anonymisation-and-web-scraping-for-generative-ai-and-adopts-final-version_en |

### Unverified leads (not used as evidence)

- Commission Guidelines on Article 50, C(2026) 5054 final, reported adopted 20 July 2026 (law-firm sources only).
- Congreso de los Diputados, amendments approved in committee report, 24 June 2026, file 121/000052 (search snippet only).
- EDPB final Guidelines 1/2024 on legitimate interest, reported 10 November 2026 (secondary only).
- AI Act Article 50 text on EUR-Lex (not opened).
