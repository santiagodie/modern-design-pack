# Research prompts: modern-design-pack (December 2026)

## How to use them (Spanish)

- **Una sesión nueva de claude.ai por prompt**, con la búsqueda web activada y, si la tienes, la investigación avanzada (Research).
- Pega **la PARTE 0 completa y después el prompt que toque**. Los dos van en un solo mensaje.
- Si la sesión se queda sin espacio, escribe: `Continue with the next file in the plan. Same rules.`
- Los .md que devuelva **no entran en el repo sin pasar antes por mí**: compruebo una muestra de fuentes contra el original.
- Su destino es `docs/research/<tema>/`. Ojo: con `source: "./"`, docs/ se instala con el plugin, así que no pueden llevar datos personales ni rutas locales.
- Los prompts están en inglés porque la salida es en inglés y las fuentes también.

**Orden de importancia y por qué:**

1. **Motion.** `motion.md` está entero en TODO, bloquea el paso 4 y las fuentes populares se contradicen.
2. **Accesibilidad.** Es la siguiente skill que se crea (`accessibility-review`), y la EAA ya está en vigor.
3. **Formularios, componentes y navegación.** NIT3 gira en torno a un formulario, y el lote D de componentes y `navigation.md` están vacíos.
4. **Legal y ética.** Huecos con riesgo real: embebidos antes del consentimiento, reseñas, el art. 50 de la AI Act y los menores.
5. **Plataforma y rendimiento.** Hay muchas reglas pendientes de verificar su soporte. Es barata y desbloquea a todas las demás.
6. **SEO y GEO.** La rama está "escasa", y es la segunda skill nueva.
7. **Marca y anti-homogeneización.** También está "escasa", y es la causa de la convergencia de las panaderías.
8. **Método de revisión y evaluación con IA.** Para el estudio de calibración y para medir la convergencia.
9. **Contenido, UX writing y español.** Es la tercera skill nueva.
10. **Evidencia sobre persuasión y estrategia.** Ya está cubierta en buena parte; falta el estado de las réplicas.

---

## PART 0: shared research contract (paste before every prompt)

```
You are a senior research analyst preparing source material for an open-source Claude Code plugin called modern-design-pack. The plugin helps non-designers build modern, consistent web apps and sites that work on desktop, tablet and phone, do not look AI-generated, never invent content, and reason about their decisions instead of following checklists. Your output will be read by other AI models that write the plugin's reference files, so precision and traceability matter more than prose.

## Scope of time
- Today is 1 December 2026. The window is 1 December 2023 to today.
- Prefer sources published or substantively updated inside the window.
- A source older than the window is allowed only when it is still the current normative version or the canonical primary study (for example GDPR, WCAG 2.2 of October 2023, a meta-analysis nobody has replaced). Label it `pre-window (foundational)` and say why it still applies.
- When a newer source supersedes an older one, cite the newer and note what changed.

## Source quality (use the highest tier available)
- T1 primary and normative: W3C/WAI and WHATWG specifications; MDN; web.dev; Baseline/web-features data (webstatus.dev); browser vendor docs and release notes; EUR-Lex, BOE and official gazettes; regulators (EDPB, AEPD, CNIL, ICO, European Commission, FTC); Google Search Central; Apple Human Interface Guidelines; Material Design 3; official docs of the tool or library being described.
- T2 recognised research and institutions: peer-reviewed papers (ACM CHI, UIST, CSCW, ASSETS, IUI, NeurIPS, ACL and similar), Nielsen Norman Group, Baymard Institute (public articles only), WebAIM, GOV.UK Design System and GDS blog, USWDS, OECD, ICPEN/GPEN, Deque, TPGi.
- T3 named practitioners with a track record, writing on their own site or in an edited publication (Smashing Magazine, A List Apart, CSS-Tricks archive), and design systems of large organisations (IBM Carbon, Microsoft Fluent 2, Shopify Polaris, GitHub Primer, Atlassian).
- Excluded as evidence: social media posts and reels, SEO content farms, listicles without primary sources, AI-generated articles, Medium or Substack posts by authors without verifiable expertise, vendor marketing (except as the primary source for that vendor's own product). If a popular claim only exists in excluded sources, put it under "Popular but unsupported".

## Verification rules (non-negotiable)
1. Open every source you cite. Never cite from memory, from a search snippet or from another article's summary. If you could not open it, do not use it, or list it under "Unverified leads".
2. Every number, threshold, date, version and support status comes from a T1 or T2 source, with the exact value and unit.
3. Record for each source: URL, title, publisher or author, publication date, last-updated date if shown, date you accessed it, tier, and licence of the content (for example CC BY 4.0, W3C Document License, OGL v3.0, "all rights reserved", "not stated").
4. Quotations: at most one per source, under 15 words, only when the exact wording matters (a normative MUST, a legal obligation). Everything else is paraphrased in your own words.
5. Do not resolve contradictions silently. When reputable sources disagree, record both positions, their sources, and which one is better supported and why.
6. Never invent a URL, a paper, an author, a statistic or a browser version. If you are not certain, say "not found".
7. Separate what a source says from your inference. Mark inferences `[inference]`.
8. Browser support: give the Baseline status (limited, newly available with date, widely available with date) from webstatus.dev or MDN, never "supported in modern browsers".

## Plugin principles your findings must respect (report conflicts, do not hide them)
- Context over rules: write rules as "do X when Y", with when the rule flips. Absolute requirements (MUST) only for law, accessibility, security and truthfulness.
- Never invent content: no made-up statistics, reviews, testimonials, prices, years or claims. Advice of the type "add statistics to rank better" conflicts with this principle; report it as a conflict.
- No starter palettes or font lists by industry; the plugin reasons from each project's real material. Give principles and decision criteria, not "use font X".
- Persuasion techniques that exploit bias are documented only as things to detect in review, not as techniques to build.
- Do not use example businesses or brand concepts as templates; keep examples generic.

## Output format (AI-optimised Markdown)
Deliver one or more downloadable `.md` files, exactly as named in the prompt's file plan. Not a Word document, not a Doc, not inline only. Each file:
- Starts with YAML front matter:
  ---
  title:
  topic:
  file: 
  covers: (one line)
  not_here: (what lives in another file of this set)
  window: 2023-12-01..2026-12-01
  generated: 2026-12-01
  source_count:
  ---
- Then the sections, in this order:
  1. `## Summary`: 5–10 lines, the decisions this file supports.
  2. `## Findings`: one block per finding, with a stable ID (prefix given in the prompt, for example MOT-001). Each block has these fields, as a bullet list:
     - **Rule:** do X when Y (imperative, one sentence).
     - **Why:** the mechanism or the user need.
     - **When it flips:** conditions where the opposite is right.
     - **Values:** exact numbers with units, or "none".
     - **Support/status:** Baseline status, legal status or "n/a".
     - **Evidence:** source IDs (S-xx), tier, and `verified` / `conflicting` / `single-source`.
     - **Confidence:** high / medium / low, with one reason.
     - **Reuse:** adopt / adapt / link / summarise-only, according to the source licence.
  3. `## Conflicts`: a table with claim, position A + sources, position B + sources, and the better-supported position and why.
  4. `## Popular but unsupported`: myths and social-media rules, each with what the evidence actually says.
  5. `## Open questions`: what you could not settle, and what search would settle it.
  6. `## Sources`: a table with S-ID, title, publisher/author, published, updated, accessed, tier, licence and URL.
- Plain Markdown only: no HTML, no images, no emojis, no marketing tone. Headings in hierarchical order. Every abbreviation is expanded once.
- At most about 400 lines per file. If a topic needs more, split it and say so in `not_here`.
- English throughout.

## Working method
1. Before searching, write a short search plan (topics × sources) in the chat and confirm the file plan.
2. Search broadly first (several queries per question, varying terms), then go to the primary source for each claim.
3. Aim for depth: for each question in the prompt, at least two independent sources, at least one of them T1 or T2, when they exist.
4. At the end, in the chat: the list of files, finding counts per file, the three most important conflicts and anything you could not verify.
5. If you run out of space, finish the current file completely, deliver it, and list the files still to do.
```

---

## PROMPT 1: Motion and animation for web UI

```
Topic: motion and animation in web interfaces (not video). ID prefix: MOT. The plugin's motion reference file is empty; you are supplying everything it needs.

The plugin already reserves these token names and needs evidence-based values for each, including how they differ for touch and pointer devices: --duration-feedback, --duration-small, --duration-overlay, --duration-sheet, --ease-enter, --ease-exit, --ease-move. It already handles prefers-reduced-motion at token level, flags "fade-in on every section" and "transition: all" as defects, and uses Emil Kowalski's public skills (MIT) as a source.

Questions:
1. Duration ranges per interaction class (press feedback, hover, small state change, tooltip, popover/menu, modal/dialog, sheet/drawer, page or view transition, toast), and how distance and element size change them. Compare Material Design 3 motion tokens, Apple HIG motion, Microsoft Fluent 2 motion, IBM Carbon motion, and Emil Kowalski's published guidance (animations.dev, his blog and skills).
2. Easing: what curve for entering, exiting and moving on screen. Resolve the conflict between "ease-out for enter and exit, never ease-in" (common practitioner advice) and "accelerate on exit" (Material's emphasized/standard accelerate). Give the cubic-bezier values each system publishes.
3. Springs: when a spring beats a duration curve; parameters as published by Apple (SwiftUI springs), Motion (motion.dev) and the CSS linear() function; handing gesture velocity to a spring; rubber-banding at scroll and carousel edges.
4. Entrance details: the starting scale for entrances (0.95 vs 0.97 vs other), why nothing should grow from scale 0, transform-origin for popovers and menus (Radix and Base UI CSS variables), tooltip delay with "instant once one is open", stagger for groups (values), blur in crossfades.
5. When not to animate: high-frequency actions, keyboard-driven navigation, actions repeated all day, data-dense apps. What the evidence says about animation and perceived speed (Doherty threshold, response-time limits).
6. Interruptibility: animations that can be reversed or retargeted mid-flight; how CSS transitions, the Web Animations API and libraries handle it.
7. CSS and browser mechanics, each with its Baseline status: view transitions (same-document and cross-document), @starting-style, transition-behavior: allow-discrete, interpolate-size and calc-size(), linear(), scroll-driven animations, the individual transform properties (translate/scale/rotate), will-change guidance, and which properties are compositor-only.
8. Performance: the effect of animation on INP and on main-thread work; what to measure.
9. Accessibility: WCAG 2.3.3, 2.2.2 and 2.3.1; vestibular disorders; "reduce, don't remove" strategies for prefers-reduced-motion; autoplay; pausing toasts while hovered, focused or when the tab is hidden.
10. Patterns: toast stacking and timing, button-to-spinner morph, skeleton vs spinner vs progress (thresholds), number rolling (odometer) and tabular figures, accordion height animation, theme switching without transition flashes, shared-element transitions, the cut-off-item affordance in carousels, change blindness.
11. Which Disney or "12 principles" ideas transfer to product UI and which do not (squash and stretch, anticipation, follow-through, arcs, secondary action), according to reputable UI sources.

File plan:
- motion-01-timing-easing.md: questions 1–3, plus a table mapping each reserved token to a recommended range with its sources.
- motion-02-patterns.md: questions 4, 5, 6, 10 and 11.
- motion-03-platform-a11y-perf.md: questions 7, 8 and 9.
```

---

## PROMPT 2: Accessibility (for a new accessibility-review skill)

```
Topic: web accessibility for a new skill that audits a project or a public URL (read-only, at most 3 pages). ID prefix: A11Y. Base standard: WCAG 2.2 AA. The plugin already requires 24×24 CSS px targets (MUST) and 44 px (SHOULD), contrast checks and visible focus.

Questions:
1. The success criteria new in WCAG 2.2 (2.4.11, 2.4.12, 2.4.13, 2.5.7, 2.5.8, 3.2.6, 3.3.7, 3.3.8, 3.3.9), with the removal of 4.1.1: what each requires, its common failures and how to test it, from W3C "Understanding" documents and techniques.
2. The status of WCAG 3 and of APCA: what is draft, what is safe to mention, what is not.
3. Which parts of an audit automated tools can do and which they cannot. Current coverage evidence for axe-core, Lighthouse and others (look for independent studies, not vendor claims; label vendor claims as such).
4. Manual protocols a model with a headless browser can run: keyboard-only pass, focus order, accessibility tree or ARIA snapshot checks (Playwright aria snapshots), zoom to 200% and 400% (reflow 1.4.10), text spacing (1.4.12), forced colors. What genuinely requires a human with a screen reader. WebAIM Screen Reader User Survey (latest) and WebAIM Million (latest years) for the most common real failures.
5. ARIA Authoring Practices Guide patterns for disclosure, accordion, tabs, menu and menubar, menu button, combobox, dialog (modal and non-modal), listbox, carousel, tooltip and toast/status messages. The "no ARIA is better than bad ARIA" evidence. Native HTML first: dialog, details/summary, popover, inert.
6. Alternative text decisions: decorative vs informative vs functional vs complex images, charts and screenshots; when an empty alt is correct.
7. Cognitive accessibility: W3C "Making Content Usable for People with Cognitive and Learning Disabilities", plain language, authentication without cognitive tests.
8. Law: the European Accessibility Act (Directive 2019/882) as applied since 28 June 2025 to private-sector websites, e-commerce and services, the microenterprise exemption and what it does and does not cover; Spain's transposition (Ley 11/2023) and its obligations; the Web Accessibility Directive for the public sector; the EN 301 549 version in force and the status of the next version; the US ADA Title II rule of April 2024 and the state of Title III case law. Only facts from official texts or regulators.
9. Accessibility statements: when they are required, and the required contents (EU model statement, Spanish requirements), with a template outline.
10. How an audit reports a probable failure without making a legal conclusion, and how it grades severity.

File plan:
- a11y-01-wcag22-criteria-testing.md: questions 1, 2 and 6.
- a11y-02-components-aria.md: questions 5 and 7.
- a11y-03-law-statements.md: questions 8 and 9.
- a11y-04-audit-method-tools.md: questions 3, 4 and 10.
```

---

## PROMPT 3: Forms, components, feedback states and navigation

```
Topic: forms, reusable components with all their states, feedback states and navigation/information architecture. ID prefix: CMP. The plugin builds sites for people who often have no backend yet: a form must never say "sent" if nothing was sent.

Questions:
1. Forms: label placement, placeholder misuse, required vs optional marking, autocomplete tokens from the HTML spec, inputmode and type per field (name, email, phone, address, free text), field width as a hint, input font size and iOS zoom (verify the 16 px claim against Apple or WebKit sources), single vs multi-column.
2. Validation: when to validate (on blur, on submit, re-validate on input after an error), error message content ("what happened + how to fix"), error summary patterns (GOV.UK), aria-describedby and aria-invalid, focus management after a failed submit.
3. Submission: native form submission and Enter to submit, preventing double submit, disabled vs aria-disabled buttons and whether to disable at all (evidence on explaining disabled buttons), success only after a confirmed response, honest states when no endpoint exists, offline and retry states.
4. Control states: default, hover, focus-visible, active, disabled, loading, error, success, selected; focus appearance (2.4.7 and 2.4.13); destructive actions (placement, confirmation vs undo).
5. Feedback: toast vs inline message vs banner vs dialog; status messages (WCAG 4.1.3); toast duration, stacking and pausing; empty states that teach; loading thresholds (skeleton vs spinner vs progress) with evidence.
6. Overlays: native dialog (including closedby), the popover API, anchor positioning, inert, focus trapping and return; sheets on mobile.
7. Cards vs lists vs tables; data tables on mobile (scroll, stacking, priority columns); sorting, filtering, row actions and bulk selection.
8. Navigation: tabs vs sidebar vs top nav in apps; mobile navigation patterns with evidence (hamburger vs visible tabs); mega menus; breadcrumbs; keeping the primary action in a consistent position across steps; preserving scroll position and state on back; site search scope and results; command palettes and when they pay off.
9. Information architecture: card sorting and tree testing as cheap methods; labelling with the user's vocabulary; multilingual site structure.

Prefer GOV.UK Design System, USWDS, NN/g, Baymard public articles, WHATWG HTML, MDN, Material 3, Apple HIG, Fluent 2, Carbon, Primer and Polaris, and give Baseline status for every platform feature.

File plan:
- cmp-01-forms.md: questions 1–3.
- cmp-02-states-feedback.md: questions 4 and 5.
- cmp-03-overlays-data.md: questions 6 and 7.
- cmp-04-navigation-ia.md: questions 8 and 9.
```

---

## PROMPT 4: Legal and ethics for small websites (EU and Spain first, US baseline)

```
Topic: legal obligations and ethical limits that change how a small business or personal website is designed. ID prefix: LEG. Primary jurisdiction: EU and Spain; secondary: US federal baseline. Also explain what a tool should do when the jurisdiction is unknown. Only official texts, regulators and courts as evidence for obligations. Never conclude that something "is illegal"; describe the obligation and its source.

Questions:
1. Cookies and consent: ePrivacy Article 5(3) and EDPB Guidelines 2/2023 on its technical scope; the current AEPD cookie guide and CNIL guidance (including exempt audience measurement); equal prominence of "reject" and "accept"; consent before loading any non-essential script.
2. Third-party embeds (video players, maps, web fonts, social widgets) that transfer data before consent: case law and regulator positions; privacy-enhanced embeds and click-to-load facades.
3. Mandatory information: Spain's LSSI-CE Article 10 legal notice; GDPR Articles 13 and 14 privacy notice; contact forms and consent wording; data minimisation in forms.
4. Consumer law for sites that sell or take bookings: pre-contractual information and the right of withdrawal (Directive 2011/83/EU as amended); price indication and "prior price" for discounts (Omnibus Directive); drip pricing.
5. Reviews and testimonials: the Omnibus obligation to say whether and how reviews are verified, and Spain's transposition; the FTC rule on fake reviews and testimonials (16 CFR Part 465, 2024); endorsements; the use of real customer quotes (permission, editing limits).
6. Subscriptions and cancellation: the status of the FTC negative option rule after the July 2025 Eighth Circuit decision, ROSCA, the EU withdrawal button (Directive 2023/2673), and the status of the proposed Digital Fairness Act.
7. Dark patterns: DSA Article 25 (platforms only) and what applies to small sites through consumer law (UCPD); the latest EU, OECD and ICPEN/GPEN sweeps and their findings.
8. AI: AI Act Article 50 transparency obligations (applying from 2 August 2026) for chatbots and AI-generated or manipulated content; the Commission's guidelines and the code of practice on marking AI-generated content; what a website must disclose.
9. Intellectual property: licences for fonts, icons and stock images; copyright status of AI-generated images (US Copyright Office reports of 2025; EU position); what to record when a site uses them.
10. Minors: EU DSA Article 28 guidelines (2025), the UK Age Appropriate Design Code, and Spanish initiatives; design changes when users may be minors.
11. Pending verifications: the AEPD and CNIL positions above, NIST SP 800-63B Revision 4 (final) on passwords and SMS codes, and EDPB 2026 guidance relevant to websites.

File plan:
- leg-01-consent-privacy-embeds.md: questions 1–3.
- leg-02-consumer-reviews-subscriptions.md: questions 4–7.
- leg-03-ai-ip-minors.md: questions 8–11.
```

---

## PROMPT 5: Platform support and performance

```
Topic: what the web platform supports today and how to keep pages fast. ID prefix: PLT. The output must be a reliable support matrix that other files can cite.

Questions:
1. Baseline status (limited / newly available + date / widely available + date), per webstatus.dev or MDN, and a one-line safe-use rule (progressive enhancement or fallback) for: light-dark(), color-scheme, oklch(), color-mix(), relative color syntax, contrast-color(), text-wrap: balance and pretty, text-box-trim/text-box, size-adjust and the ascent/descent/line-gap overrides, corner-shape, container size queries and style queries, :has(), CSS nesting, subgrid, @scope, @layer, @property, @starting-style, anchor positioning, popover, dialog closedby, invoker commands (commandfor), customizable select (appearance: base-select), field-sizing, hidden="until-found", exclusive details (name attribute), view transitions (same-document and cross-document), scroll-driven animations, interpolate-size, dvh/svh/lvh, env(safe-area-inset-*), Speculation Rules, fetchpriority, loading="lazy" on iframes, content-visibility, the Navigation API.
2. Core Web Vitals: current thresholds, INP and its diagnosis, LCP subparts, CrUX vs lab data; what changed in Lighthouse 12 and 13 (including the insights audits and the Agentic Browsing category, with the version that introduced it).
3. Images: AVIF, WebP and JPEG XL support status; srcset/sizes vs picture; aspect-ratio and width/height to prevent layout shift; when an image CDN is worth it.
4. Fonts: loading strategies, font-display, preloading, subsetting, variable fonts, fallback metrics to avoid layout shift.
5. JavaScript and third parties: evidence-based page weight and JavaScript budgets per page type (HTTP Archive Web Almanac 2024/2025); facades for chat widgets, video and maps; analytics cost.
6. Front-end security basics in scope for a site builder: Content Security Policy, Subresource Integrity, Trusted Types status, safe form handling.
7. Framework currency (versions and release dates from official sources only): Next.js, Astro, React, TanStack Start, Vite, Tailwind CSS; say "not found" rather than guess.

File plan:
- plt-01-baseline-matrix.md: question 1, as a table plus findings.
- plt-02-performance.md: questions 2–5.
- plt-03-security-frameworks.md: questions 6 and 7.
```

---

## PROMPT 6: SEO, GEO and agent readiness

```
Topic: technical and content SEO, generative engine visibility (GEO) and readiness for AI agents, for a future skill that both builds and audits (a public URL, read-only, with free tools only). ID prefix: SEO. Google's position is that SEO best practices also cover its AI features; test that against the evidence. Never recommend fabricated statistics, reviews or ratings to gain visibility.

Questions:
1. Indexing: robots.txt vs noindex vs canonical, and when each applies (campaign variants, internal search, filters, faceted navigation, including Google's faceted-navigation guidance); soft 404s and HTTP status codes; redirect chains; JavaScript rendering and server rendering; sitemaps.
2. Titles, snippets, meta descriptions, headings and URLs: how Google generates title links and snippets; matching search intent per page without changing the page's promise.
3. Structured data: which types Google still supports for rich results, which were reduced or deprecated (FAQ, HowTo and the 2025 simplification), and the required and recommended properties for Organization, LocalBusiness, Product, Article, BreadcrumbList, Event and Review. Self-serving review snippets. What to do when data is missing (omit, never invent).
4. International: hreflang, x-default, URL structures per language and country.
5. Local: Google Business Profile guidelines, consistency of name, address and phone, what a local business without a public address should do.
6. Google AI features: the "AI features and your website" documentation, AI Overviews and AI Mode guidance, Search Console reporting, the spam policies relevant to AI content (scaled content abuse, site reputation abuse).
7. Other engines and AI crawlers: Bing and Copilot guidance; crawler controls for Google-Extended, GPTBot and OAI-SearchBot, ClaudeBot and Claude-SearchBot, PerplexityBot; what blocking each one actually does.
8. GEO research: the GEO paper (Aggarwal et al.) and later replications or critiques; report its "add statistics and quotations" findings as a conflict with the no-invention rule, and say what remains usable.
9. llms.txt: the specification, real adoption, and the positions of Google and other engines.
10. Agents: the Lighthouse Agentic Browsing category, the WebMCP proposal status, NLWeb, and what makes forms and actions usable by agents (labels, semantic HTML, predictable URLs).
11. A read-only audit with free tools: what can be checked without Search Console access (Rich Results Test, Schema Markup Validator, URL fetching, Lighthouse, PageSpeed Insights) and what cannot.

File plan:
- seo-01-indexing-snippets.md: questions 1 and 2.
- seo-02-structured-data.md: question 3.
- seo-03-international-local.md: questions 4 and 5.
- seo-04-ai-geo-agents.md: questions 6–10.
- seo-05-readonly-audit.md: question 11.
```

---

## PROMPT 7: Brand, visual identity and anti-homogenization

```
Topic: how a model should derive a visual identity from a project's real material, and avoid the convergence of AI-generated designs. ID prefix: BRD. The plugin never ships starter palettes or font lists. A known failure: three different bakery sites built by the plugin converged on the same flour-coloured background and the same narrow sign-painter typeface, which is the name's first association. Find research that explains this kind of failure and gives methods to counter it.

Questions:
1. Homogenization: peer-reviewed or reputable research (2023–2026) on generative AI reducing diversity in creative output (for example studies in Science Advances, CHI and NeurIPS), "mode collapse" in design generation, and methods shown to increase diversity (divergent prompting, constraints from real material, multiple-concept generation before selection).
2. Distinctiveness: what brand research says about distinctive assets vs category conventions (for example the Ehrenberg-Bass Institute), and when following category codes helps the user and when it makes the brand invisible.
3. Reading a brand: how to read brand guidelines; non-negotiable vs interpretable elements; what to ask an owner who has no guidelines (photos, materials, signage, voice).
4. Logos: responsive logos; behaviour at small sizes, in dark mode and in one colour; favicons and touch icons (current required sizes from official sources).
5. Typography selection as reasoning: criteria (purpose, reading context, language coverage including Spanish diacritics, available weights, licence such as OFL), variable fonts, pairing evidence vs folklore. Evidence of AI default fonts (if any reputable source documents it).
6. Colour as reasoning: OKLCH-based scale construction, contrast-driven ramps, dynamic colour systems (Material 3), dark-mode adaptation; principles only, no palettes.
7. Photography and illustration: an art-direction brief for owner-supplied photos; when a custom icon or illustration system pays off vs a library; licences of major open icon sets.
8. Style vs identity: when a recognisable style (brutalism, glassmorphism, "SaaS dark") is identity and when it is the template of the season; how design systems keep identity across marketing, app and documentation.

File plan:
- brd-01-homogenization.md: questions 1 and 2.
- brd-02-reading-brand-assets.md: questions 3, 4 and 7.
- brd-03-type-colour-style.md: questions 5, 6 and 8.
```

---

## PROMPT 8: Review method and AI-based design evaluation

```
Topic: how an AI model should review web design and UX reliably, and how to measure that reliability. ID prefix: REV. The plugin's review sorts findings into Floor (blocking), Reflex (model defaults, overridable with a reason) and Finish (polish). It reviews in a clean subagent context, uses screenshots at 375, 768, 1024 and 1440 px, and compares before and after inventories in redesigns.

Questions:
1. LLM-as-judge and vision-language models evaluating UI: published studies 2023–2026 (for example UICrit, Design2Code and similar benchmarks, UI critique datasets), and their agreement with expert designers.
2. Known biases: position bias, verbosity bias, self-preference, sycophancy toward the author, anchoring on provided reports. Mitigations shown to work (blind review, pairwise comparison, rubrics, describing before judging).
3. Calibration: building a labelled reference set; inter-rater metrics (Cohen's kappa, Krippendorff's alpha); the agreement levels that count as acceptable; run-to-run consistency of the same model.
4. Heuristic evaluation research: number of evaluators, severity scales (NN/g), the combination with automated checks.
5. Limits of vision models on screenshots: small text, contrast judgement, alignment, hallucinated elements; what must be measured in the DOM instead of judged visually.
6. Visual regression and redesign checks: inventory diffing, screenshot diffing, the practices of established tools.
7. Measuring convergence across builds: colour distance (ΔE in OKLab), typeface reuse, layout similarity, embedding-based diversity; any published method.
8. Detecting AI-generated web design: any empirical study, or reputable expert analysis, of the visual and copy markers of AI-generated sites.

File plan:
- rev-01-llm-judge-biases.md: questions 1, 2 and 5.
- rev-02-calibration-heuristics.md: questions 3, 4 and 6.
- rev-03-convergence-ai-markers.md: questions 7 and 8.
```

---

## PROMPT 9: Content, UX writing and Spanish localization

```
Topic: website copy and interface text, for a future skill that edits copy without adding facts. ID prefix: CNT. Languages: English and Spanish (Spain). Never invent facts; rewriting may change form, never claims.

Questions:
1. Voice and tone: how reputable style guides define and record voice and tone (Mailchimp Content Style Guide, GOV.UK style guide, Microsoft Writing Style Guide, Google developer documentation style guide, Shopify Polaris content, Atlassian); a minimal voice record a small site can keep.
2. Microcopy by moment: errors, empty states, confirmations, cancellations, destructive actions, loading; verb-first button labels; avoiding generic labels.
3. Plain language: ISO 24495-1:2023, the EU and Spanish public-sector plain language guidance; reading level per page type; validity of readability formulas for Spanish (Fernández-Huerta, INFLESZ) vs English.
4. Scannability: current NN/g research on how people read the web; headings that work on their own; front-loading.
5. Spanish conventions: tú vs usted on the web (Fundéu, RAE and style guides of large Spanish brands or institutions); capitalisation of titles (RAE: sentence case); numbers, dates, times, currency and decimal separators (RAE and CLDR); inclusive language (present the RAE position and institutional guides neutrally).
6. Localization: text expansion between languages, ICU MessageFormat plurals, Intl APIs, avoiding concatenated strings, the layout effects of translation.
7. Reviews, testimonials and customer words: turning them into copy with permission and without distortion; what editing is acceptable.
8. Machine-sounding text: research on the stylistic markers of LLM-written text, and how to avoid them in UI and marketing copy without inventing content.

File plan:
- cnt-01-voice-microcopy.md: questions 1, 2 and 7.
- cnt-02-plain-language-scanning.md: questions 3, 4 and 8.
- cnt-03-spanish-localization.md: questions 5 and 6.
```

---

## PROMPT 10: Persuasion evidence and page strategy

```
Topic: the current evidence status of persuasion principles used in web design, and the strategic decisions around a page. ID prefix: PER. The plugin uses an ethical "persuasion dial" and only builds with techniques that are honest; manipulative ones are review signals.

Questions:
1. Replication and effect-size status (2023–2026 replications and meta-analyses first; older canonical studies labelled pre-window) for: anchoring, the decoy effect, charm pricing, scarcity and urgency, social proof, choice overload, the default effect, loss aversion, the endowment effect, endowed progress, the goal-gradient effect, the peak-end rule, the Zeigarnik effect, the curiosity gap, reciprocity. Also the nudge meta-analysis debate and publication bias.
2. Myths common in design content: Miller's 7±2 applied to menus, the 8-second attention span, the 3-click rule, "users don't scroll", the Doherty threshold as a hard 400 ms rule. What the evidence says.
3. Laws of UX as a collection: the original sources behind each law, which are robust, which are folk wisdom, and the licence of lawsofux.com content.
4. Dark patterns research: the latest EU Commission, OECD, ICPEN/GPEN and FTC studies and sweeps; taxonomies (for example Mathur et al., Gray et al.); engagement loops in apps (variable rewards, streaks, notification triggers) and their documented harms.
5. Strategy: positioning against the user's real alternative (competitor, manual workaround, doing nothing); traffic temperature and page structure; when a comparison page is honest and how to keep it dated.
6. Pricing pages: evidence on plan presentation, monthly vs annual framing, highlighting a plan, showing total price.
7. Measurement: a minimal, consent-compatible measurement plan for a persuasive page; privacy-friendly analytics; when A/B testing is meaningful (sample size, minimum traffic) and when to apply known good practice instead.

File plan:
- per-01-evidence-status.md: questions 1–3.
- per-02-dark-patterns.md: question 4.
- per-03-strategy-pricing-measurement.md: questions 5–7.
```
