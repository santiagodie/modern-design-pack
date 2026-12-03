---
title: Verification of the third social-media rule batch
topic: social-intake
file: social-intake-03-verification.md
covers: ~45 Instagram rules received 2026-12-01 (third batch), checked against primary sources and against the research files cmp-01..04, motion-01..03, a11y-01..04 and leg-01..03
not_here: batches 1 and 2 (social-intake-02-verification.md); research file review (in chat)
window: 2023-12-01..2026-12-01
generated: 2026-12-01
source_count: 9
---

# Verification of the third social-media rule batch

## Summary

- This batch is better than the first two. Most rules state a condition ("layout known before loading → skeleton"), and several name a primary source: Uber Base, Apple, Material. The sources checked say what the posts claim.
- Verified against primary sources:
  - Apple delays sign-in (S1);
  - Apple asks for permission once people show interest (S2);
  - Uber Base forms: important information never in the placeholder, mark only the less common fields, keep the submit button enabled (S3, S4).
- Uber Base adds a fourth voice to the disabled-submit question, so `cmp-01` CMP-016 can now cite a broad consensus: Uber Base, Primer, USWDS, Atlassian and the UK Parliament design system all advise against disabling submit (S4–S8).
- One real conflict with the research: "show errors when the user leaves the field" (this batch) against `cmp-01` CMP-0xx "do not validate on blur". See Conflicts. The plugin needs a decision.
- Four rules need an honesty or accessibility guard before entering the plugin:
  - "Yearly £5.00/month, Save 37%" must also show the amount billed per year;
  - "preselect one option" applies to free options only (pre-ticked paid extras are DP1);
  - "a 40% gradient makes white text readable" must be measured per image;
  - "the lighter link is 4.3:1" is below AA and must not ship.
- Genuinely new and useful: skeleton vs spinner by layout knowledge; loader timing thresholds; middle vs end truncation; never truncate money; pagination over infinite scroll for re-finding and bulk actions; "Clear all" vs "Try again" by failure type; elevation by shadow position, not darkness; tabular figures.

## Findings

Each rule is written as "do X when Y". Status: **verified** (primary source opened this session), **consistent** (matches a research file or repository rule), **heuristic** (plausible, no source), **guard** (usable only with a stated condition).

### Loading and feedback

- **SOC-201 Skeleton or spinner by layout knowledge.** Use a skeleton when the final layout is known before data arrives; use a spinner when the response decides which layout appears. *Why:* a skeleton promises a shape. *Status:* heuristic; consistent with `motion-02` on skeletons. *Owner:* `ux/pages/states-system.md`.
- **SOC-202 No loader for fast responses, minimum display for slow ones.** Show no loader when data usually arrives in under ~300 ms (keep the old content and swap it); once a loader appears, keep it at least ~500 ms. *Why:* a one-frame loader reads as a glitch. *Status:* heuristic; the thresholds are unsourced. *Owner:* `states-system.md`, with the values as starting points.
- **SOC-203 Pay button states.** Change the button on press, show loading and ignore repeat taps, then move on; on failure restore the button and explain. *Status:* consistent (`cmp-01` CMP-016/017, SOC-112).
- **SOC-204 Optimistic sends.** Show the message immediately as pending; confirm when the server answers; on failure keep the text, mark it and offer retry. *Status:* consistent (SOC-104). *Guard:* only for actions that rarely fail and can be reversed; never for payments.
- **SOC-205 Undo instead of "Are you sure?".** For reversible deletes, delay the commit and offer undo; keep confirmation for irreversible actions such as deleting an account. *Status:* consistent (SOC-007, SOC-118).

### Forms

- **SOC-210 Rules belong in a hint, not in the placeholder.** *Status:* verified, Uber Base text field (S3); consistent with `cmp-01`.
- **SOC-211 Mark the less common state.** When most fields are required, mark only the optional ones. *Status:* verified, Uber Base (S3) and UK Parliament (S8); USWDS marks both (S6). This strengthens the `cmp-01` rule. Always expose `required` in code.
- **SOC-212 Keep submit enabled and point to the problem.** *Status:* verified (S4–S8). Resolves the disabled-submit conflict in `cmp-01` in favour of "do not disable".
- **SOC-213 When to show a field error.** Show it when the user leaves the field; hide it as soon as the value is valid; never while typing the first characters. *Status:* **conflict**, see Conflicts.
- **SOC-214 Radios or dropdown.** Show all options as radios when there are about 4 or fewer; use a dropdown from about 5. *Status:* heuristic; consistent with SOC-107. The exact threshold is unsourced.
- **SOC-215 Typed date or calendar.** Type a date the person knows (birth date); use a calendar when they are choosing (bookings, ranges). *Status:* consistent (SOC-108, GOV.UK date input).
- **SOC-216 Toggle or checkbox.** Use a toggle when the change applies immediately; use a checkbox when it waits for a submit. *Guard:* consent checkboxes start unticked (GDPR, DP1). *Status:* consistent with common guidance; not fetched.
- **SOC-217 Slider plus text field.** Use a slider for exploring a range and add a text field when an exact value matters. *Status:* heuristic; consistent with the APG slider pattern (keyboard support required).
- **SOC-218 Group rules and choice limits.** Say "Required · Choose 1" or "Optional · Choose up to 3" on the group; use radios for single choice. *Guard:* preselect only a free, neutral option, never a paid extra (DP1). *Status:* consistent.
- **SOC-219 Label and unit stay visible.** Keep a visible label and the currency sign once typing starts; show balance-related limits before the error. *Status:* consistent.

### Text, truncation and localization

- **SOC-220 Never truncate money or exact values.** When space runs out, truncate the name, not the amount; shorten counts only where an approximate number is enough. *Status:* heuristic, strong reasoning. *Owner:* `ui/sections` or a components file.
- **SOC-221 Truncate where items differ.** Truncate the middle when endings tell items apart (file names, IDs); truncate the end when the start is enough. *Note:* CSS has no native middle ellipsis; it needs script or a server-side shortened string with the full text available. *Status:* heuristic.
- **SOC-222 Design for translation and large text.** Let buttons grow with text, stack them when labels may lengthen, never cut labels with an ellipsis. *Status:* consistent with WCAG 1.4.4 and 1.4.10 (`a11y-01`). The claims "German up to twice as long" and "Android scales text to 200%" were not verified this session.
- **SOC-223 Colour meaning is cultural.** In East Asian markets red can mean a rising price. Ask about the audience before assigning up and down colours. *Status:* not fetched; consistent with the plugin's "jurisdiction and audience are questions" rule.

### Lists, pagination, search

- **SOC-230 Pages or infinite scroll.** Use pages when people need to find an item again or act on "select all"; use infinite scroll for feeds nobody searches back through. *Status:* consistent (SOC-101/102), with two new reasons.
- **SOC-231 Zero results.** When filters emptied the list, show the active filters as chips with "Clear all"; when data failed to load, offer "Try again". *Status:* consistent (SOC-103/104), with a clean distinction.
- **SOC-232 Settings rows.** Group rows under titles, show the current value in the row, use a chevron only on rows that open a screen, and present account deletion as a red action at the bottom, not as a screen. *Status:* consistent (SOC-106).
- **SOC-233 Bottom sheet or full page.** Use a sheet for a quick choice; use a full page for long input; if text is typed in a sheet, ask before discarding it. *Status:* consistent (SOC-111).

### Visual decisions

- **SOC-240 Elevation is position, not darkness.** Raise a layer by moving its shadow lower and softer, not by darkening it; a menu may use a tight edge shadow plus a soft ambient one. *Status:* consistent with Material's key-plus-ambient model (pre-window, not fetched). The px values are from the post's mock-up.
- **SOC-241 Shadow only on what floats.** A button that sits on the page stays flat; an element that floats over scrolling content gets a soft shadow. *Status:* heuristic; consistent with CO3 (glows).
- **SOC-242 Dark mode depth.** On a black background, step each layer lighter (base, card, sheet) and dim what is behind a sheet. *Status:* verified in principle (Apple base/elevated sets, social-intake-02 S21). The hex values are the post's.
- **SOC-243 Re-tune brand colours for dark.** Lighten links and soften fills on dark surfaces, then measure. *Guard:* the post's own result (4.3:1) fails AA 4.5:1 for normal text. Never ship below 4.5:1.
- **SOC-244 Text over user photos.** A scrim gradient helps, but a fixed gradient does not guarantee 4.5:1 on every upload. Measure against the lightest region, or put the title on a solid band. *Status:* guard.
- **SOC-245 Fewer boxes, one accent, consistent radii.** These repeat existing rules (LA2, CO4, LA4 inner = outer − padding, optical centring). *Status:* consistent; no new rule.
- **SOC-246 Tabular figures for changing numbers.** Use `font-variant-numeric: tabular-nums` for prices, totals and counters. *Status:* already in the repository (TY10, tokens-type).
- **SOC-247 Lines for continuity, bars for categories.** Use a line for many points over time and bars for separate categories or a few totals. *Status:* standard data-visualisation practice; not fetched. *Owner:* a future charts note.
- **SOC-248 Price framing on paywalls.** "Per month on a yearly plan" and "Save 37%" may be shown only together with the total billed per year and the renewal terms. *Status:* guard; ties to P13 (total price) and `leg-02`.

### Reach, permissions, onboarding

- **SOC-250 Ask for permission at the moment of need.** Ask when the action needs it, with a reason; never at launch. *Status:* verified, Apple HIG launching guidance (S2). The claim that iOS asks only once is not fetched.
- **SOC-251 Delay sign-in.** Let people explore and sign in when they act (for example, ordering); offer guest checkout. Sign in at launch only when nothing is usable without an account. *Status:* verified (S1).
- **SOC-252 Frequent actions within thumb reach.** On phones, put frequent primary actions low and central. *Guard:* on the web, fixed bottom bars must respect safe areas and browser UI (SF8). The "about half hold the phone in one hand" figure (Hoober 2013, pre-window) was not fetched.

## Conflicts

| Claim | Position A | Position B | Better supported |
|---|---|---|---|
| When to show field errors | This batch, CMS "instant validation" for hard fields, and the repository's `forms.md` ("blur or submit") | `cmp-01`: validate on submit or continue only, never on blur (GOV.UK) | Neither absolutely. Propose: submit by default; on-blur validation for fields whose format is not obvious; once a field has shown an error, re-check it on input and clear the error when valid. Needs the user's decision. |
| Disabled submit | web.dev (disable after the first click) | Uber Base, Primer, USWDS, Atlassian, UK Parliament: keep enabled (S4–S8) | B. For double submit, ignore repeat activations while pending (for example with `aria-disabled`) and deduplicate on the server. |
| Required marking | Asterisk on every required field (Atlassian; USWDS adds "(optional)" as well) | Mark only the less common state (Uber Base, GOV.UK, UK Parliament) | B, as a Reflex default; always expose `required` in code. |

## Popular but unsupported

- Numbers from the creators' mock-ups ("4.3:1", "1.7:1", "Y 12, Blur 32, 8%", "#0F1E4A", "390 presses", "31 years of scrolling") are illustrations, not data.
- "Under 300 ms no loader, at least 500 ms on screen": a useful starting point with no primary source found. It should be written as a default to tune.

## Open questions

- Positive inline validation (a success tick): still unresolved; research prompt 3 left it open.
- Android text scaling limits and iOS maximum Dynamic Type sizes: research prompt 5 or a dedicated platform search.
- Middle truncation accessibility: what assistive technology announces when the visible text is shortened.

## Sources

| S-ID | Title | Publisher | Accessed | Tier | URL |
|---|---|---|---|---|---|
| S1 | Managing accounts | Apple Human Interface Guidelines | 2026-12-01 | T1 | https://developer.apple.com/design/human-interface-guidelines/managing-accounts.md |
| S2 | Launching | Apple Human Interface Guidelines | 2026-12-01 | T1 | https://developer-rno.apple.com/design/human-interface-guidelines/patterns/launching |
| S3 | Text field | Uber Base design system | 2026-12-01 | T3 | https://base.uber.com/6d2425e9f/p/51073e-text-field |
| S4 | Button | Uber Base design system | 2026-12-01 | T3 | https://base.uber.com/6d2425e9f/p/756216-button/b/336373 |
| S5 | Forms overview | GitHub Primer | 2026-12-01 | T3 | https://www.primer.style/ui-patterns/forms/overview |
| S6 | Form | U.S. Web Design System | 2026-12-01 | T2 | https://designsystem.digital.gov/components/form/ |
| S7 | Forms | Atlassian Design System | 2026-12-01 | T3 | https://atlassian.design/patterns/forms |
| S8 | Designing forms | UK Parliament Design System | 2026-12-01 | T2 | https://designsystem.parliament.uk/how-tos/designing-forms/ |
| S9 | Field usage | Microsoft Fluent 2 (the dissenting view: may disable submit until fields are complete) | 2026-12-01 | T3 | https://fluent2.microsoft.design/components/web/react/core/field/usage |
