---
name: modern-design
description: Entry point for designing or redesigning any website, landing page, app screen or web app flow, such as pricing, checkout, sign-up, onboarding, settings or a dashboard. Reasons from what the user doubts on each page, gathers project context, researches live references, then sets direction, tokens, sections and motion adapted to the project. Reviewing finished UI belongs to design-review. (diseñar, crear una web, landing, rediseñar, interfaz, página de precios, registro, onboarding, ajustes, panel de control, colores, tipografía, componentes, animaciones)
license: MIT
---

# Modern Design

> In progress (v0.1.0). Step 1 (direction), step 2 (tokens) and step 3 for pages that persuade (components and responsive) are written. Step 4 (motion) is not covered yet: follow the brief with your own judgment until it is, using the motion token names that step 2 reserves.

## When to use

- The user asks to design, build or redesign a website, landing page, app screen or dashboard.
- The user asks for a specific design layer (colors, type, components, motion): go to that step, reading the project's design brief first when it exists (a Markdown file named design-brief in the project root).

Reviewing finished UI belongs to `design-review`.

## Project files

The skill keeps three Markdown files in the root of the user's project. Use these exact names:

- **site-decisions**: current standards (pointing to the tokens in the code), the inventory of pages, sections and components, and the user's own decisions. To create it, copy `references/templates/site-decisions.md` to the project root and fill it. Never give it the same name as Impeccable's DESIGN file: on Windows, file names ignore case.
- **design-brief**: the direction proposed for the project. Its template is in `references/strategy/direction.md`.
- **content-needed**: every placeholder and what the user still has to supply. To create it, copy `references/templates/content-needed.md` to the project root and fill it.

Impeccable may also have left a PRODUCT file and a DESIGN file (Markdown, in the project root). Read and follow them; never write them.

## Order of authority

ethics (`references/ethics.md` and `references/content-truth.md`, hard limits) > the site-decisions file (what exists and what the user decided) > the design-brief file > `references/reasoning.md` and `references/strategy/design-reasoning.md` (method for writing the brief) > the other references (`references/strategy/principles.md`, `references/ux/pages/`, `references/ui/sections/`, `references/engineering/implementation.md` and the rest, consulted afterwards). When two disagree, the higher one wins; a user decision that breaks either hard limit is declined with the reason.

- `references/ethics.md` is a hard limit: nothing that deceives is built, whatever the brief or a principle says. Read it whole at the start of every run, and apply it whenever the page shows prices, offers, trials, subscriptions, sign-ups, consent, stock, urgency or reviews, and before handing off any page that persuades.
- `references/content-truth.md` is a hard limit at the same level: the no-invention rule, which applies to every build. Read it whole at the start of every run: never invent or assume prices, figures, business texts, reviews, testimonials, hours, addresses, footer legal details or photos, and decline when the user asks for them. Use marked placeholders and keep the content-needed file up to date.
- The site-decisions file wins over the brief.
- The design-brief file wins over every reference below it.
- `references/reasoning.md` (the shared method, read at the start of every run) and `references/strategy/design-reasoning.md` (the method applied to pages, read in step 1) are the method for writing the brief.
- `references/evidence.md` (read at the start of every run) sets the evidence grades, what counts as verified and how sources are cited.
- `references/strategy/principles.md` and the files in `references/ux/pages/` (one per group of page types; commerce has two, `references/ux/pages/commerce-purchase.md` and `references/ux/pages/commerce-after-purchase.md`) are consulted after reasoning, to name a mechanism or catch a missed doubt. When reasoning you can explain in one sentence disagrees with them, the reasoning wins.

## Agent and context routing

This skill runs as an orchestrator. Rule files are read whole, from disk, by whoever applies them; `head`, `tail`, `offset` and `limit` are partial reads. Nobody passes on a summary of a rule file.

| Tier | Files | Read by | When |
|---|---|---|---|
| Core | references/ethics.md, references/content-truth.md, references/reasoning.md, references/evidence.md; in the project root: the design brief, site decisions and content-needed files, if they exist (when site decisions doesn't, copy references/templates/site-decisions.md to the project root and fill it) | this session | at the start, every time the skill runs |
| Step | direction: references/strategy/direction.md, references/strategy/design-reasoning.md and the references/ux/pages/ file of each page type, plus references/engineering/implementation.md when the brief chooses a stack; tokens: references/ui/tokens.md and the tokens files it points to; components: references/ui/sections/index.md; motion: references/ui/motion.md | this session | at that step only |
| Build | the Core files, references/strategy/design-reasoning.md, references/engineering/implementation.md, references/engineering/responsive.md, references/ui/tokens.md, references/ui/sections/index.md, and the references/ui/sections/ and references/ux/pages/ files named in the plan; in the tokens step, also the tokens files the plan names; in the motion step, also references/ui/motion.md | modern-design-pack:design-writer | before it writes anything |
| Redesign | `${CLAUDE_SKILL_DIR}/../design-review/references/regression-check.md` | this session | before changing any page that already exists |
| Lookup | references/strategy/principles.md (by P-ID, with Grep); references/strategy/reasoning-examples.md when an example helps; references/resources.md and the user's existing code (modern-design-pack:design-explorer) | this session or design-explorer | when a step needs it |

The paths in this table are fixed: open them directly, do not search for them.

### Order of work

- **Hero first.** On a new site or a new page, the first build delegation covers only the hero of the main page. Then run design-review with SCOPE hero and, as REPORT PATH, the review-notes-hero file in the project's audits folder (the rule is design-review's), fix its Floor items, show the user the screenshots and the remaining findings, and build the rest once the user agrees with the direction. In own-project mode with SCOPE hero, save the screenshots to the project's `audits/hero/` and show the user the images or their paths before asking for approval. If you ask with a selector, put the paths in the question itself.
- **Existing pages.** Before the first change to a page that already exists, take the "before" inventory as regression-check.md describes, and pass it as BASELINE in the review step.

### Delegating

- Resolve the skill folder once with `echo "${CLAUDE_SKILL_DIR}"` and build absolute paths from it.
- Each step that writes project code (steps 2, 3 and 4: the token file, the sections and components, the motion) goes to the design-writer agent. The delegation message has exactly these headings: TASK, PLAN, READ-LIST (absolute paths), PROJECT FILES (absolute paths), OUTPUT SCOPE. Pass paths, not file contents. Say in TASK when the page already exists. OUTPUT SCOPE never includes the design brief or site decisions. The writer proposes changes under DEVIATIONS and this session applies them.
- When it returns, compare its READ RECEIPT with the READ-LIST. For each file, check the last heading against the real one. The last heading is the last line starting with `#` at any level (`#` to `######`), outside fenced code blocks. Check it with the Grep pattern `^#{1,6} ` and take the last match outside a fence. If a file is missing or a heading does not match, send the writer back to read that file and re-check its work before accepting the result.
- Do not open generated code to review it: the design-review step does that. Open a generated file only to answer a specific question.
- Use design-explorer only for the user's existing code (for example, to inventory it for site decisions) and for references/resources.md. Never use it for this plugin's rule files: their paths are in the table. You choose its ROOTS and TERMS (one term per line, synonyms after ` | `); it only reports where they are. Then read the sections it returns yourself, whole.
- Open questions the writer reports are asked to the user from this session. They are never answered by a guess.

### Without subagents

If the Agent tool is unavailable, or the user prefers no delegation, run the same steps in this session in the same order, hero first, and read the Build tier in full before writing any code.

## Process

At the start of every run, read the shared core whole: `references/ethics.md`, `references/content-truth.md`, `references/reasoning.md` and `references/evidence.md`. They are short and apply to every step.

Before step 1, and before any single step, read the site-decisions file in the project root; when it doesn't exist, copy `references/templates/site-decisions.md` to the project root and fill it. At the end of each step, update it as the template says. Before building anything new, check its inventory for something to reuse.

Run the steps in order for a new interface or a redesign. When the request covers only one part (for example "change the colors"), go straight to that step. Apart from the shared core, load each reference only when you reach its step, never all at once.

1. **Direction.** Load `references/strategy/direction.md` and follow it: read what exists (the design-brief file, Impeccable's PRODUCT and DESIGN files, the stack), settle the context and the page's main job, research 3–5 live references, plan the structure from the content, commit to a direction, and write the design-brief file in the project root. Before writing the brief, `references/strategy/direction.md` sets the order: reason with `references/reasoning.md`, already read, and load `references/strategy/design-reasoning.md` now (central promise and, per page, its moment, main doubt and persuasion dial), read only the `references/ux/pages/` file of each page type, then `references/strategy/principles.md` and `references/ethics.md` when needed. When the brief must choose a stack or decide between a static site and an app, load `references/engineering/implementation.md`. When the user can't answer questions, assume design decisions, record them in the brief and continue; never assume content or how the business works (orders, delivery, on-site production): those are placeholders and business questions in the content-needed file (`references/content-truth.md`). Skip this step when a fitting design-brief file already exists.
2. **Tokens.** Turn the brief's Direction section into one set of reusable decisions before building any component. Load `references/ui/tokens.md` and read it whole; from it, load only the files the project needs, each whole: `references/ui/tokens-color.md`, `references/ui/tokens-color-dark.md` (dark theme), `references/ui/tokens-type.md`, `references/ui/tokens-space.md`. Derive colors and faces from the brief and the user's real material, never from a starting palette. Write the token file in the project (one CSS file of custom properties by default, or the stack's equivalent), then update section 1 of the site-decisions file with the token file and the token names, never their values. The step is done when the "Done when" list of `references/ui/tokens.md` holds.
3. **Components.** Build or restyle sections and components in the project's stack, following the brief's Structure and the tokens. Load `references/ui/sections/index.md` first, then only the file of each section you are about to build (for example `references/ui/sections/hero.md`), plus `references/engineering/responsive.md`, and `references/engineering/implementation.md` when you set up routes, rendering, state or shared components. Build every component for phone, tablet and desktop. The catalogue covers pages that persuade; for pages that operate, use the brief, `references/engineering/responsive.md` and the parts of `references/ui/sections/header.md`, `references/ui/sections/cta.md` and `references/ui/sections/forms.md` that apply.
4. **Motion.** Add purposeful animation and interaction at the level the brief sets, or remove what doesn't help. Load `references/ui/motion.md` when the UI needs motion or feels static or sluggish. (Reference not written yet.)
5. **Hand off to `design-review`.** Run it in own-project mode before delivering any UI.

Load `references/resources.md` only when a step needs a specific external resource (fonts, palettes, component libraries, inspiration galleries).

## Rules

TODO. Write every rule as "do X when Y". Never write absolute bans.

## Hand-off

Next skill: `design-review`. When it sends issues back, return to the step that owns them.

## References

Read whole at the start of every run (the shared core, also read by `design-review`):

- `references/ethics.md`: hard limit; applies to pages with prices, consent, subscriptions, scarcity, urgency or reviews
- `references/content-truth.md`: hard limit, the no-invention rule, placeholders and the content-needed file, for every build
- `references/reasoning.md`: the shared method (central promise, the four mechanisms, the persuasion dial, collisions between principles)
- `references/evidence.md`: evidence grades, what counts as verified, how to cite

Load only when needed:

- `references/strategy/direction.md`: step 1
- `references/strategy/design-reasoning.md`: step 1, before writing the brief (six questions per screen, which reference to open, how to present design work)
- `references/strategy/reasoning-examples.md`: worked examples of the method, when useful
- `references/ux/pages/`: step 1, only the file of each page type in the brief
- `references/strategy/principles.md`: after reasoning, for reference
- `references/ui/tokens.md`: step 2, read first and whole
- `references/ui/tokens-color.md`, `references/ui/tokens-color-dark.md`, `references/ui/tokens-type.md`, `references/ui/tokens-space.md`: step 2, only the ones the project needs
- `references/ui/sections/index.md`: step 3, then one file per section being built
- `references/engineering/responsive.md`: step 3, phone, tablet and desktop
- `references/engineering/implementation.md`: step 1 when choosing static or app, and step 3 for rendering, state, reuse layers, performance, accessibility and the legal minimum; its "Boundaries" section says what this plugin doesn't review
- `references/ui/motion.md`: step 4
- `references/resources.md`: curated link catalogue
- `references/templates/site-decisions.md`: copy it to the project root and fill it, at the start of the first run
- `references/templates/content-needed.md`: copy it to the project root and fill it, the first time a build uses a placeholder
