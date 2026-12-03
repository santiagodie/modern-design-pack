---
title: Voice, tone, microcopy and customer words
topic: Website copy and interface text (editing without adding facts)
file: cnt-01-voice-microcopy.md
covers: Q1 voice and tone records; Q2 microcopy by moment and button labels; Q7 reviews, testimonials and customer words
not_here: plain language, reading level, readability formulas, scanning, machine-sounding text (cnt-02); Spanish conventions, tu/usted, numbers, localization, Intl APIs (cnt-03)
window: 2023-12-01..2026-12-01
generated: 2026-12-01
source_count: 14
---

# Voice, tone, microcopy and customer words

## Summary

- Voice is a fixed set of traits; tone is the per-situation dial. Every guide reviewed separates the two (CNT-001).
- Record voice as a handful of traits, each with a "but not" boundary and explicit conditions for turning it up or down (CNT-002, CNT-009).
- Choose tone from the observable situation (error, routine task, outage, milestone), not from a guessed emotion (CNT-003; see Conflicts).
- Humour, celebration and "delight" are opt-in, never in errors or routine confirmations (CNT-004, CNT-017).
- Microcopy rules per moment: errors (CNT-010, CNT-011), empty states (CNT-013), loading (CNT-014), confirmations and destructive actions (CNT-015), dismiss/cancel (CNT-018), outages (CNT-019).
- Button labels name the action with a verb and stay consistent for identical actions (CNT-016).
- Customer reviews and testimonials: never invented, never distorted; quoted text is verbatim; images must not misrepresent the endorser; verification claims need real checks. These are legal requirements in the US and EU (CNT-020 to CNT-027); requirement wording is in CNT-012.
- Several style-guide rules support the plugin's "never invent content" principle directly: no generalised success words, no overselling, no unsupported trust requests (CNT-005).

## Findings

### Q1. Voice and tone

#### CNT-001 Separate voice from tone

- **Rule:** Keep voice constant across the whole product and vary only tone, per situation.
- **Why:** Consistency makes the product recognisable; tone adapts the same personality to the stakes of the moment.
- **When it flips:** Content written in someone else's name (a merchant's store, a customer's words) uses that party's voice, not the product's (Shopify writes merchant-to-customer content in a neutral voice appropriate to any store; seen in search only, see Open questions).
- **Values:** none
- **Support/status:** n/a
- **Evidence:** S-01, S-03, S-04, S-05 (T3, T3, T3, T3); verified
- **Confidence:** high; four independent organisations define the split the same way.
- **Reuse:** summarise-only (S-01 is CC BY-NC 4.0; S-04 and S-05 licence not confirmed); S-03 CC BY 4.0 may be adapted with attribution.

#### CNT-002 Write each voice trait with a boundary and with conditions

- **Rule:** Define each voice trait as "X, but not Y" and state when to use more or less of it.
- **Why:** A bare adjective ("friendly") is unfalsifiable; a boundary and a condition make it usable by an editor or a model. Shopify phrases traits as pairs (real but not too tough or overly familiar; proactive but not needy or pushy; guide but don't handhold). Atlassian lists, for each trait, the user states and user types for which to dial it up or down.
- **When it flips:** Very small sites with one author may need only the boundaries, not the conditions [inference].
- **Values:** Atlassian uses 3 traits; Mailchimp lists 4 voice principles; Shopify 4 trait pairs; Microsoft 3 principles. none prescribed.
- **Support/status:** n/a
- **Evidence:** S-04, S-05, S-01, S-02 (T3); verified
- **Confidence:** high; pattern is consistent across sources.
- **Reuse:** summarise-only.

#### CNT-003 Choose tone from the situation, not from an assumed emotion

- **Rule:** Pick tone from the type of situation (everyday task, learning, simple error, serious problem, milestone) and do not tell users how they feel.
- **Why:** Shopify notes you never actually know a merchant's emotional state and advises focusing on the specifics of the situation. Mailchimp and Atlassian instead ask writers to consider the reader's emotional state. Both converge on the same situation list in practice.
- **When it flips:** When research data about a moment exists (for example, support logs show a step causes frustration), use it to set tone [inference].
- **Values:** none
- **Support/status:** n/a
- **Evidence:** S-05 vs S-01, S-04 (T3); conflicting (see Conflicts)
- **Confidence:** medium; the disagreement is about framing, not outcome.
- **Reuse:** summarise-only.

#### CNT-004 Use humour only where it costs nothing

- **Rule:** Add humour only when it comes naturally and the moment is low-stakes; never in errors, warnings or anything the user sees repeatedly.
- **Why:** Mailchimp warns forced humour is worse than none and says to keep a straight face when unsure. NN/g advises avoiding humour in error messages because it goes stale on repetition. Atlassian reserves its "wink" for success, joy or relief and says delight means small flourishes, not jokes.
- **When it flips:** NN/g allows novelty combined with an apology during rare, total outages where the user can only wait.
- **Values:** none
- **Support/status:** n/a
- **Evidence:** S-01, S-08, S-04 (T3, T2, T3); verified
- **Confidence:** high
- **Reuse:** summarise-only.

#### CNT-005 Remove exaggeration; never strengthen a claim while editing

- **Rule:** When editing, delete hyperbole, generalised success words and promised outcomes; keep benefits specific and no stronger than the source supports.
- **Why:** Shopify says to avoid words that generalise success ("every", "all", "most"), to be specific about benefits without making things sound better than they are, not to oversell, and not to assume outcomes are guaranteed. Mailchimp describes stripping hyperbole and over-promises as part of being plainspoken. This directly supports the plugin rule that rewriting may change form, never claims.
- **When it flips:** Does not flip for claims. Superlatives are acceptable only when the source material contains a verifiable basis (for example, a dated, sourced award) [inference].
- **Values:** none
- **Support/status:** truthfulness (plugin MUST)
- **Evidence:** S-05, S-01 (T3); verified
- **Confidence:** high
- **Reuse:** summarise-only.

#### CNT-006 Address the reader as "you"; the organisation as "we"

- **Rule:** Speak to the user as "you", refer to the product or organisation as "we", and avoid "I" for the interface.
- **Why:** Direct address keeps instructions short and active.
- **When it flips:** Spanish requires a further choice between tu and usted (cnt-03). Interfaces that act as a named assistant may use first person by design [inference].
- **Values:** none
- **Support/status:** n/a
- **Evidence:** S-02 (T3); single-source (Google's second-person rule seen only in a search snippet)
- **Confidence:** medium; single verified source.
- **Reuse:** summarise-only.

#### CNT-007 Use contractions, but avoid negative contractions for broad audiences

- **Rule:** Use positive contractions ("you'll") freely; prefer the full form for negatives ("do not") when the audience includes low-literacy or second-language readers.
- **Why:** Microsoft says avoiding contractions makes text stilted. GOV.UK reports users misread negative contractions as the opposite of what they say.
- **When it flips:** Casual product copy for a fluent audience can use negative contractions (Microsoft, Mailchimp).
- **Values:** none
- **Support/status:** n/a
- **Evidence:** S-02, S-06 (T3, T2); conflicting (see Conflicts)
- **Confidence:** medium
- **Reuse:** S-06 adopt with attribution (OGL v3.0); S-02 summarise-only.

#### CNT-008 Drop filler politeness and minimisers

- **Rule:** Remove "please" from instructions, "simply", "easy", "just" from procedures, placeholder phrases ("please note", "at this time") and exclamation marks.
- **Why:** Google classes these as overdone politeness or condescension; "easy" is false for users who are struggling.
- **When it flips:** Keep "please" and "sorry" in genuine apologies or requests for a favour (for example, asking for feedback; Shopify advises thanking users when the task was something you required).
- **Values:** none
- **Support/status:** n/a
- **Evidence:** S-03, S-05 (T3); verified
- **Confidence:** high
- **Reuse:** adapt with attribution (S-03 CC BY 4.0).

#### CNT-009 Minimal voice record for a small site

- **Rule:** Keep one short voice record built only from the project's real material, with these fields: 3 to 4 traits as "X, but not Y"; tone by situation (routine, error, outage, milestone); form of address; vocabulary the audience actually uses; words and phrases to avoid; 2 to 3 before/after examples taken from the site's own copy.
- **Why:** Combines the structures of S-02, S-04 and S-05 at a size a non-designer can maintain. GOV.UK recommends using the words users themselves use, for example checked against search terms.
- **When it flips:** Organisations with an existing brand guide extend that guide instead of creating a new record.
- **Values:** none
- **Support/status:** n/a
- **Evidence:** S-02, S-04, S-05, S-06; [inference] synthesis
- **Confidence:** medium; the fields are sourced, the selection is inference.
- **Reuse:** n/a (original synthesis)

### Q2. Microcopy by moment

#### CNT-010 Errors: say what happened and what to do, without blame

- **Rule:** In an error, state the specific problem in the user's words, give a fix the user can carry out, and avoid blame words and raw codes.
- **Why:** NN/g calls "An error occurred" useless because it lacks context, and lists "invalid", "illegal" and "incorrect" as blaming. Shopify also lists "bad request", "forbidden", "fatal" and "invalid" as overly dramatic, and advises against error codes unless users recognise them. Microsoft: tell users what went wrong, what happens next and a realistic solution.
- **When it flips:** Show a code as secondary detail when support staff or technical users need it to diagnose.
- **Values:** none
- **Support/status:** n/a
- **Evidence:** S-08, S-05, S-02 (T2, T3, T3); verified
- **Confidence:** high
- **Reuse:** summarise-only.

#### CNT-011 Errors: place and time them so they help

- **Rule:** Show the error next to its source, use more than colour to mark it, keep the user's input, and do not show it before the user has had a chance to act.
- **Why:** NN/g calls premature errors (for example, on leaving an empty field) a hostile pattern, but recommends real-time inline guidance for error-prone inputs such as password rules.
- **When it flips:** Real-time validation is right for inputs users are unlikely to get right first time.
- **Values:** none
- **Support/status:** accessibility: not relying on colour alone aligns with WCAG 2.2 Use of Color (not opened here; see cnt-02 and accessibility files)
- **Evidence:** S-08 (T2); single-source
- **Confidence:** medium; one T2 source, widely consistent with design-system practice.
- **Reuse:** summarise-only.

#### CNT-012 Requirements: match the verb to the strength of the obligation

- **Rule:** Use "must" for legal requirements, "need to" for procedural steps, and "can" for options; avoid "you may be able to".
- **Why:** GOV.UK ties the verb to the consequence of not complying, which keeps copy truthful about obligation.
- **When it flips:** Contracts and legal notices follow their own drafting conventions.
- **Values:** none
- **Support/status:** n/a
- **Evidence:** S-06 (T2); single-source
- **Confidence:** medium
- **Reuse:** adopt with attribution (OGL v3.0).

#### CNT-013 Empty states: explain the emptiness truthfully and give the next step

- **Rule:** When a container is empty, say that there is nothing to show and why, what would appear there, and give a direct action to fill it.
- **Why:** Totally empty areas make users wonder if the system is loading or broken. NN/g singles out a misleading "No records" shown before loading finishes as particularly harmful, because users leave before content appears.
- **When it flips:** While data is still loading, show a progress indicator, not an empty-state message (CNT-014).
- **Values:** none
- **Support/status:** truthfulness (an empty-state message must reflect the real state)
- **Evidence:** S-09 (T2); single-source
- **Confidence:** medium; pre-window (2021) but no newer replacement found.
- **Reuse:** summarise-only.

#### CNT-014 Loading: give immediate feedback and the right kind of indicator

- **Rule:** Acknowledge every action at once; show an indicator for waits over about 1 second; use a looped indicator for short waits and a percent-done or step count for long ones; add text saying what is loading.
- **Why:** Feedback reduces uncertainty and repeated clicks. NN/g advises against static "Loading..." text and against threatening "don't click twice" warnings; time estimates should be generous, not exact.
- **When it flips:** Below about 1 second, an animation is distracting. When delay is highly variable, lower the threshold for the percent-done indicator.
- **Values:** indicator above about 1.0 s; looped animation for 2 to 10 s; percent-done for 10 s or more
- **Support/status:** n/a
- **Evidence:** S-11 (T2); single-source
- **Confidence:** medium; pre-window (2014) foundational article, thresholds derived from older response-time research.
- **Reuse:** summarise-only.

#### CNT-015 Confirmations and destructive actions

- **Rule:** Ask for confirmation only before serious or irreversible actions; name the object and the consequence; label buttons with the outcome (for example "Delete file" and "Keep file"); give no default "Yes"; prefer undo over confirmation when feasible.
- **Why:** Routine confirmations train users to click through. A generic "Are you sure?" gives no chance to spot the mistake. Microsoft describes the same "call and response" between dialog title and buttons.
- **When it flips:** For the rarest, most dangerous actions, require a non-standard action such as typing a word; for routine actions, skip confirmation and offer undo.
- **Values:** none
- **Support/status:** n/a
- **Evidence:** S-10, S-02 (T2, T3); verified
- **Confidence:** high; S-10 last reviewed 2026-08-07.
- **Reuse:** summarise-only.

#### CNT-016 Button labels: verb first, specific, consistent

- **Rule:** Label buttons with a short verb phrase naming the action, use the same wording for the same action everywhere, and avoid generic "OK", "Yes", "Submit" when a specific verb exists.
- **Why:** Microsoft: a couple of short words at most, active voice, actions rather than reactions, no closing period. Shopify: keep identical actions consistent ("Delete product", "Delete collection") and avoid filler such as trailing ellipses. NN/g: response options should summarise what will happen.
- **When it flips:** Purely informational alerts with a single acknowledgement may use a generic label (Apple guidance seen only in a secondary source; see Open questions).
- **Values:** none
- **Support/status:** n/a
- **Evidence:** S-02, S-05, S-10 (T3, T3, T2); verified
- **Confidence:** high
- **Reuse:** summarise-only.

#### CNT-017 Success messages: confirm quietly; celebrate rarely

- **Rule:** Confirm routine completions briefly ("Product saved"), do not call routine steps "successes", and reserve congratulations for milestones the user would celebrate.
- **Why:** Shopify warns users may be annoyed rather than excited after a long process, and against taking credit for the user's success. Atlassian advises that delight seen a dozen times annoys.
- **When it flips:** Genuine milestones (first sale, anniversary) can carry warmth, but not credit-taking.
- **Values:** none
- **Support/status:** n/a
- **Evidence:** S-05, S-04 (T3); verified
- **Confidence:** high
- **Reuse:** summarise-only.

#### CNT-018 Dismiss, postpone, cancel

- **Rule:** Let users dismiss or postpone announcements and changes, and label the escape route plainly.
- **Why:** Shopify recommends dismissible announcements and a "Remind me later" option.
- **When it flips:** Mandatory legal or security steps cannot be postponed; say so and why.
- **Values:** none
- **Support/status:** n/a
- **Evidence:** S-05 (T3); single-source. Microsoft's Win32 guidance on not confirming task abandonment was seen only in a search snippet (Open questions).
- **Confidence:** low; thin evidence for cancellation copy specifically.
- **Reuse:** summarise-only.

#### CNT-019 Serious problems and outages

- **Rule:** State the impact on the user in plain terms, apologise when at fault, give the steps or say plainly there are none, and never ask for trust without data.
- **Why:** Shopify gives this sequence and cites "don't worry" reassurance without context as a failure.
- **When it flips:** See CNT-004 for novelty during total outages.
- **Values:** none
- **Support/status:** truthfulness
- **Evidence:** S-05, S-08 (T3, T2); verified
- **Confidence:** medium
- **Reuse:** summarise-only.

### Q7. Reviews, testimonials and customer words

#### CNT-020 Publish only real reviews from real experience (MUST, law)

- **Rule:** Never write, generate or commission reviews or testimonials; publish only those given by real people who actually used the product.
- **Why:** The FTC rule bans reviews by non-existent people (explicitly including AI-generated ones), by people without real experience, or that misrepresent the reviewer's experience. In the EU, submitting or commissioning false reviews, or misrepresenting reviews, is on the list of practices unfair in all circumstances.
- **When it flips:** Never.
- **Values:** FTC rule effective 2024-10-21 (published in the Federal Register 2024-08-22). EU point 23c, Annex I of Directive 2005/29/EC as amended.
- **Support/status:** law: US 16 CFR Part 465 in force; EU Directive 2019/2161 (applies from 2022-05-28 per transposition deadline; Spanish transposition not yet verified, see Open questions)
- **Evidence:** S-13, S-14, S-12 (T1); verified
- **Confidence:** high
- **Reuse:** adopt (legal text; cite).

#### CNT-021 Edit customer words without changing their meaning (MUST, law)

- **Rule:** Text inside quotation marks must be the customer's exact words; outside quotation marks you may paraphrase, but never in a way that distorts their opinion or experience, and never quote out of context.
- **Why:** 16 CFR 255.1(b) allows non-verbatim presentation only when the ad does not represent the words as exact, for example by quotation marks, and forbids distortion in any way.
- **When it flips:** Does not flip. Shortening a quote with an ellipsis or correcting a typo inside quotation marks is not addressed by the text opened [inference: obtain the customer's approval of the edited version before publishing].
- **Values:** none
- **Support/status:** law: US FTC Endorsement Guides, revised 2023-07-26 (pre-window, current version)
- **Evidence:** S-12 (T1); verified
- **Confidence:** high for the rule; low for the treatment of minor edits.
- **Reuse:** adopt (legal text; cite).

#### CNT-022 Pair testimonials only with images that do not mislead

- **Rule:** Show the actual endorser or no image; do not use stock photos or images that imply better or different results than the person had.
- **Why:** 255.1 examples treat stock photos of near-perfect skin beside acne testimonials, and a much thinner person beside a weight-loss testimonial, as deceptive; also an image of a younger child than the real one.
- **When it flips:** Never for depictions of the endorser or results.
- **Values:** none
- **Support/status:** law: US FTC Endorsement Guides
- **Evidence:** S-12 (T1); verified
- **Confidence:** high
- **Reuse:** adopt (legal text; cite).

#### CNT-023 Do not imply typical results from an individual testimonial

- **Rule:** When a testimonial describes a key result, do not present it in a way that suggests every customer gets it.
- **Why:** 255.1 notes a truthful testimonial can still communicate a deceptive typicality claim.
- **When it flips:** If substantiated data on typical results exists in the source material, it may be stated alongside [inference].
- **Values:** none
- **Support/status:** law: US FTC Endorsement Guides (255.2 on typicality not opened)
- **Evidence:** S-12 (T1); single-source
- **Confidence:** medium
- **Reuse:** adopt (cite).

#### CNT-024 Claim "verified" only with real checks; disclose how reviews are checked

- **Rule:** Say reviews come from real buyers only if reasonable and proportionate checks exist, and tell users whether and how reviews are verified.
- **Why:** The Directive makes information about verification material (Art. 7(6) of Directive 2005/29/EC as amended) and blacklists unverified "real buyer" claims (point 23b).
- **When it flips:** Never in the EU.
- **Values:** none
- **Support/status:** law: EU Directive 2019/2161
- **Evidence:** S-14 (T1); verified
- **Confidence:** high
- **Reuse:** adopt (cite).

#### CNT-025 Show the full picture of reviews; disclose connections

- **Rule:** Do not hide negative reviews while implying the shown ones are all or most; disclose insider and employee reviews; never condition incentives on positive (or negative) sentiment.
- **Why:** These are separately prohibited practices in the FTC rule.
- **When it flips:** Moderation for genuinely abusive or off-topic content is not suppression by sentiment [inference].
- **Values:** none
- **Support/status:** law: US 16 CFR Part 465
- **Evidence:** S-13 (T1); verified
- **Confidence:** high
- **Reuse:** adopt (cite).

#### CNT-026 Keep testimonials current

- **Rule:** Keep the date visible on a testimonial and reconfirm before reusing it after the product changes materially.
- **Why:** 255.1(b) requires good reason to believe an expert or celebrity endorser still holds the view; the example covers reformulated products and reposting old endorsements.
- **When it flips:** Historic, clearly dated posts need not be removed.
- **Values:** none
- **Support/status:** law: US FTC Endorsement Guides
- **Evidence:** S-12 (T1); verified
- **Confidence:** medium (the rule text addresses expert and celebrity endorsers explicitly)
- **Reuse:** adopt (cite).

#### CNT-027 Obtain permission before featuring a customer's words or identity

- **Rule:** Get the customer's permission to publish their words, name and image, and their approval of any edited version.
- **Why:** Prevents distortion claims (CNT-021) and respects the person [inference]. The data-protection basis for publishing names and photos in the EU was not verified in this run.
- **When it flips:** Reviews posted by users on a review platform under its terms may follow that platform's terms [inference].
- **Values:** none
- **Support/status:** legal status not verified (GDPR/AEPD sources not opened)
- **Evidence:** [inference]; S-12 indirect
- **Confidence:** low
- **Reuse:** n/a

## Conflicts

| Claim | Position A + sources | Position B + sources | Better supported and why |
|---|---|---|---|
| Tone should follow the reader's emotional state | Consider the reader's emotional state and adjust (S-01, S-04) | You never know it; focus on the situation, do not tell users how they feel (S-05) | B for the plugin: it avoids asserting unknown facts about the user and yields the same situation list. Equal tier. |
| Humour in errors and system messages | Humour when it comes naturally (S-01); novelty in total outages (S-08) | Avoid humour in error messages (S-08); wink only in success moments (S-04) | B for routine errors (T2 reason: repetition makes jokes stale); A only for rare total outages. |
| Negative contractions | Use contractions; avoiding them sounds stilted (S-02) | Avoid "can't", "don't": users misread them (S-06) | Depends on audience: B for public-service or low-literacy audiences (T2, user-research based); A acceptable for fluent product audiences. |
| Testimony as a motivation device | Describe the end result by giving expert testimony (S-04) | Plugin principle: never invent testimonials; FTC/EU law (S-12, S-13, S-14) | Law prevails: testimony only if real, attributed and undistorted. Report as conflict with plugin principle when testimony is absent from source material. |
| Confirmation dialog default button | No default answer at all, or "No" (S-10) | Common options as defaults save time (S-10, general principle) | Within one source: S-10 resolves it in favour of no default for confirmations. |

## Popular but unsupported

- "Add an 'Are you sure?' dialog to every delete." Evidence: confirmations should be reserved for serious actions and must be specific; undo is preferred (S-10).
- "Use a spinner for any wait." Evidence: under about 1 s it distracts; over 10 s users need percent-done or step counts (S-11).
- "Personality everywhere makes copy memorable." Evidence: guides restrict humour and delight to low-stakes, infrequent moments (S-01, S-04, S-08).
- "Celebrate every step to boost engagement." Evidence: routine celebrations can annoy; do not call routine actions successes (S-05).
- "Light polishing of testimonials is harmless." Evidence: quoted words must be exact; paraphrase may not distort (S-12).
- "Users don't read at all, so copy doesn't matter." Evidence: users scan, and read more when motivated; front-loaded, specific copy is what they pick up (see cnt-02).

## Open questions

- Spain: confirm on the BOE consolidated text that Ley 3/1991 de Competencia Desleal art. 27.7 and 27.8 cover unverified and false or distorted reviews (seen only in law-firm summaries), and check the 2025 change to TRLGDCU art. 20.4 by Ley 10/2025. Search: "BOE-A-1991-628 artículo 27" and "BOE Ley 10/2025 servicios de atención a la clientela".
- UK: Digital Markets, Competition and Consumers Act 2024 banned practices on fake reviews (in force date). Search: legislation.gov.uk DMCC Act 2024 Schedule 20.
- GDPR: lawful basis and consent for publishing a customer's name and photo with a testimonial (AEPD, EDPB). Search: AEPD testimonios clientes imagen consentimiento.
- Whether ellipses or typo fixes are acceptable inside quotation marks (no regulator text found).
- Microsoft Win32 confirmation guidance (Yes/No acceptable when specific labels are impractical; do not confirm task abandonment) and Apple HIG alert buttons: seen in snippets only.
- Material Design 3 dialogs and GOV.UK Design System error message and button components were not opened.
- Polaris (polaris.shopify.com) appears to have moved app guidance to shopify.dev; merchant-to-customer guidance not opened.

## Sources

| S-ID | Title | Publisher/author | Published | Updated | Accessed | Tier | Licence | URL |
|---|---|---|---|---|---|---|---|---|
| S-01 | Voice and Tone | Mailchimp Content Style Guide | not stated (© 2023) pre-window (foundational: still current guide) | not stated | 2026-12-01 | T3 | CC BY-NC 4.0 | https://styleguide.mailchimp.com/voice-and-tone/ |
| S-02 | Writing style - Windows apps | Microsoft Learn | 2020-09-24 (ms.date) pre-window (foundational: current Fluent text guidance) | page shows 2021-06-24 | 2026-12-01 | T3 | not stated on page | https://learn.microsoft.com/en-ie/windows/apps/design/style/writing-style |
| S-03 | Voice and tone | Google developer documentation style guide | not stated | 2026-05-27 | 2026-12-01 | T3 | CC BY 4.0 (code Apache 2.0) | https://developers.google.com/style/tone |
| S-04 | Voice and tone | Atlassian Design System | not stated | not stated (© 2026) | 2026-12-01 | T3 | not verified (site links a licence page) | https://atlassian.design/foundations/content/voice-tone |
| S-05 | Voice and tone | Shopify (app design guidelines, Polaris content) | not stated | not stated | 2026-12-01 | T3 | not stated | https://shopify.dev/docs/apps/design/content/voice-and-tone |
| S-06 | Use clear language | GOV.UK Government Digital Service | not stated | not stated | 2026-12-01 | T2 | OGL v3.0 | https://guidance.publishing.service.gov.uk/writing-to-gov-uk-standards/writing-guidelines/clear-language/ |
| S-07 | Create a clear structure for your content | GOV.UK Government Digital Service | not stated | not stated | 2026-12-01 | T2 | OGL v3.0 | https://guidance.publishing.service.gov.uk/writing-to-gov-uk-standards/writing-guidelines/clear-structure/ |
| S-08 | Error-Message Guidelines | Nielsen Norman Group; T. Neusesser, E. Sunwall | 2023-05-14 pre-window (foundational: no newer NN/g version) | not stated | 2026-12-01 | T2 | all rights reserved | https://www.nngroup.com/articles/error-message-guidelines/ |
| S-09 | Designing Empty States in Complex Applications: 3 Guidelines | Nielsen Norman Group; K. Kaplan | 2021-09-19 pre-window (foundational: no replacement found) | not stated | 2026-12-01 | T2 | all rights reserved | https://www.nngroup.com/articles/empty-state-interface-design/ |
| S-10 | Confirmation Dialogs Can Prevent User Errors, If Not Overused | Nielsen Norman Group; J. Nielsen | 2018-02-18 | last reviewed 2026-08-07 | 2026-12-01 | T2 | all rights reserved | https://www.nngroup.com/articles/confirmation-dialog/ |
| S-11 | Progress Indicators Make a Slow System Less Insufferable | Nielsen Norman Group; K. Sherwin | 2014-10-26 pre-window (foundational: no replacement found) | not stated | 2026-12-01 | T2 | all rights reserved | https://nngroup.com/articles/progress-indicators/ |
| S-12 | 16 CFR 255.1 General considerations (Guides Concerning Use of Endorsements and Testimonials) | US Federal Trade Commission via eCFR | 2023-07-26 (88 FR 48102) pre-window (current normative version) | eCFR current as of 2026-10-22 | 2026-12-01 | T1 | US government work [inference: public domain in the US] | https://www.ecfr.gov/current/title-16/chapter-I/subchapter-B/part-255/section-255.1 |
| S-13 | Federal Trade Commission Announces Final Rule Banning Fake Reviews and Testimonials | US Federal Trade Commission | 2024-08-14 | 2024-08-20 | 2026-12-01 | T1 | US government work [inference: public domain in the US] | https://www.ftc.gov/news-events/news/press-releases/2024/08/federal-trade-commission-announces-final-rule-banning-fake-reviews-testimonials |
| S-14 | Directive (EU) 2019/2161, Article 3 (amendments to Directive 2005/29/EC) | European Parliament and Council; copy on legislation.gov.uk of the EUR-Lex text | 2019-11-27 pre-window (current normative version) | UK copy frozen 2020-12-31 | 2026-12-01 | T1 | OGL v3.0 / EUR-Lex reuse (Decision 2011/833/EU) | https://www.legislation.gov.uk/eudr/2019/2161/article/3/data.htm |
