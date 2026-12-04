# Research batch 2026-12

## What this is

The research batch of 2026-12, produced under the contract in `research-prompts-2026-12.md` (PART 0):

- Window: 2023-12-01..2026-12-01.
- Source tiers: T1 (primary and normative), T2 (recognised research and institutions), T3 (named practitioners and large design systems).
- Figures, thresholds, dates and support statuses come only from T1 or T2 sources.

This index covers the folders listed below. The other folders in `docs/research/` come from earlier batches.

## Status

- This is research, not rules. Nothing here enters `skills/` as a MUST without opening the source (decision 39).
- `review/` and `seo/` rely on search excerpts, and their source tables say so.
- `social/` checks social-media claims. Social posts are never a source; the primary source is credited (decision 36).
- Baseline statuses in platform/ come from web-features 3.48.0; re-check them on webstatus.dev before relying on a date.

## Index

| Folder | Files | Topic | Findings |
|---|---|---|---|
| `motion/` | `motion-01-timing-easing.md` | Durations per interaction class, easing curves, springs | 26 |
| | `motion-02-patterns.md` | Entrances, stagger, interruptibility, when not to animate, common patterns | 20 |
| | `motion-03-platform-a11y-perf.md` | CSS motion features and Baseline status, performance, reduced motion | 22 |
| `components/` | `cmp-01-forms.md` | Labels, validation timing, error messages, submission states | 20 |
| | `cmp-02-states-feedback.md` | Focus, disabled and loading states, choice of feedback channel | 12 |
| | `cmp-03-overlays-data.md` | Dialogs and popovers, cards versus lists versus tables | 13 |
| | `cmp-04-navigation-ia.md` | Menus, current page, tabs, breadcrumbs, primary action placement | 16 |
| `accessibility/` | `a11y-01-wcag22-criteria-testing.md` | WCAG 2.2 additions and how to test them; WCAG 3 and APCA status | 21 |
| | `a11y-02-components-aria.md` | ARIA Authoring Practices patterns for common widgets | 20 |
| | `a11y-03-law-statements.md` | European Accessibility Act, Spanish law, accessibility statements | 15 |
| | `a11y-04-audit-method-tools.md` | What automated tools catch, manual protocols for a headless browser | 18 |
| `platform/` | `plt-01-baseline-matrix.md` | Baseline status and safe-use rules for 36 CSS, HTML and JavaScript features | 13 |
| | `plt-02-performance.md` | Core Web Vitals, Lighthouse, images, fonts, third parties | 20 |
| | `plt-03-security-frameworks.md` | CSP, SRI, Trusted Types, CSRF, current framework versions | 11 |
| `legal/` | `leg-01-consent-privacy-embeds.md` | Cookie consent, embeds and facades, Spanish and French guidance | 14 |
| | `leg-02-consumer-reviews-subscriptions.md` | Pre-contract information, withdrawal, price reductions, reviews, subscriptions | 12 |
| | `leg-03-ai-ip-minors.md` | AI Act transparency duties, copyright of AI output, minors | 13 |
| `seo/` | `seo-01-indexing-snippets.md` | robots.txt, noindex, canonicals, status codes, rendering, snippets | 16 |
| | `seo-02-structured-data.md` | Supported and retired rich results, core schema.org types | 12 |
| | `seo-03-international-local.md` | hreflang, URL structures per language and country, local search | 13 |
| | `seo-04-ai-geo-agents.md` | AI Overviews and AI Mode, AI crawlers, generative engine optimisation | 25 |
| | `seo-05-readonly-audit.md` | Order and checks for a read-only SEO audit | 14 |
| `brand/` | `brd-01-homogenization.md` | Why generated identities converge and what raises diversity | 14 |
| | `brd-02-reading-brand-assets.md` | Reading brand guidelines, owner interviews, logos at small sizes | 15 |
| | `brd-03-type-colour-style.md` | Criteria for typefaces and colour, documented AI default fonts | 15 |
| `review/` | `rev-01-llm-judge-biases.md` | Model critique of UI against experts, judge biases and mitigations | 15 |
| | `rev-02-calibration-heuristics.md` | Reference sets, agreement measures, heuristic evaluation and severity | 11 |
| | `rev-03-convergence-ai-markers.md` | Measuring convergence across builds, visual markers of AI-made sites | 8 |
| `content/` | `cnt-01-voice-microcopy.md` | Voice and tone, microcopy by moment, customer words | 27 |
| | `cnt-02-plain-language-scanning.md` | Plain language standards, readability, how people scan | 19 |
| | `cnt-03-spanish-localization.md` | Tú and usted, capitalisation, numbers, text expansion, plurals | 14 |
| `persuasion/` | `per-01-evidence-status.md` | Replication status of persuasion effects, design myths | 23 |
| | `per-02-dark-patterns.md` | Regulator sweeps and studies, dark-pattern taxonomies | 10 |
| | `per-03-strategy-pricing-measurement.md` | Positioning, pricing pages, honest comparisons, measurement | 16 |
| `geometry/` | `geom-01-icons-strokes-grid-media.md` | Icon size and weight, borders and hairlines, grids, media geometry, corner shape | 26 |
| `social/` | `social-intake-02-verification.md` | Second batch of social-media claims checked against sources | 42 SOC entries |
| | `social-intake-03-verification.md` | Third batch of social-media claims checked against sources | 35 SOC entries |
| (root) | `research-prompts-2026-12.md` | The research contract (PART 0) and the prompts for each topic | n/a |

Findings are counted as the ID headings in each file's Findings section (579 across the 35 research files). The social files use SOC entries instead.

## Decisions taken on this research (2026-12-03)

- **D1:** Validate on submit by default; on blur for fields whose format isn't obvious; once an error has shown, re-check while typing and clear it as soon as the value is valid.
- **D2:** Mark the minority group (required or optional) in words, as a Reflex default; always expose `required` in code.
- **D3:** Decoy pricing (principles P22) becomes a review signal, not a build technique.
- **D4:** Remove Zeigarnik (P06) as a mechanism; what holds is the Ovsiankina effect (resuming interrupted tasks).
- **D5:** Spanish thousands separator: editorial text follows the RAE (space from five digits); numbers formatted in code use `Intl` (point), recorded in site-decisions. The user decides.
- **D6:** Tone starts from the situation, not from an assumed emotion of the reader.
- **D7:** AI-default faces: a Reflex check for unreasoned defaults, not a list of banned faces.
- **D8:** Calibrate design-review against inter-expert agreement; fixed high thresholds only for objective Floor items.
- **D9:** `--ease-exit`: accelerate only when the element leaves for good; if it can come back, use the standard curve (Carbon).
- **D10:** Target size in review: separate "below the plugin's standard" from "likely WCAG 2.5.8 failure".
- **D11:** Pure black in dark mode is allowed by context (OLED, media); grey makes elevation easier to see.
- **D12:** GEO: only present existing, real, attributed evidence clearly (confirms architecture decision 24).

## Open gaps

- Legal: DSA art. 25, Directive 2023/2673, Spanish Ley 11/2023, RD 143/2026, LCD art. 27.7–27.8 and TRLGDCU art. 20.4.
- The Official Journal citation of EN 301 549 V4.1.1, due by 2026-12-16.
- Required schema.org properties for LocalBusiness, Product, Article and BreadcrumbList.
- RAE pages blocked to automated access.
- Topics with no T1/T2 source: responsive logo systems, photo briefs, type pairing, inline positive validation, visual markers of AI-generated sites.
- rev-01:185 and rev-02:17,55 recommend temperature 0 for the reviewer; it can't be set on Claude 4.7+ (brd-01, S-19). If that advice reaches a skill, rephrase it as 'several runs and compare', not as a temperature setting.
- geom-01 icon rules (GEOM-001–005) have no home in skills yet; S26, S33, C63 can leave 'deferred' (support verified in geom-01)
