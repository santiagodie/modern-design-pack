---
title: Google AI features, AI crawlers and controls, GEO research, llms.txt and agent readiness
topic: Visibility in generative search and readiness for AI agents, tested against evidence
file: seo-04-ai-geo-agents.md
covers: Google AI Overviews and AI Mode guidance and controls, Search Console reporting, spam policies relevant to AI content, Bing and Copilot, crawler tokens (Google-Extended, GPTBot, OAI-SearchBot, ClaudeBot, Claude-SearchBot, PerplexityBot and user-triggered fetchers), the shared AI training signal, GEO paper and later research, llms.txt, Lighthouse Agentic Browsing, WebMCP, NLWeb, agent-usable forms
not_here: robots.txt, noindex and snippet basics (seo-01), structured data (seo-02), Business Profile (seo-03), how to audit all of this read-only (seo-05)
window: 2023-12-01..2026-12-01
generated: 2026-12-01
source_count: 25
---

## Summary

- Google's stated position: optimizing for its generative AI features is still SEO; the features are grounded in core ranking and its index. Tested against evidence, this holds as a necessary baseline but is incomplete: inclusion also depends on a Search Console opt-in setting (default include), and independent audits find AI Overviews cite many domains outside the organic top 10.
- To appear as a supporting link in AI Overviews or AI Mode a page must be indexed and eligible for a snippet; no extra markup or files are needed. Google says to ignore llms.txt, "chunking", AI-only rewrites and inauthentic mentions.
- Controls are separate per purpose: Search generative AI control (appearance and grounding in Google AI features), Google-Extended (Gemini training and grounding outside Search), snippet controls (also limit AI features), noindex (all of Search). Each AI company separates training, search and user-triggered fetchers; blocking one does not block the others.
- A shared robots.txt token for AI training (`__usage_ai-training`, IETF draft) is being adopted: Anthropic since 2026-10-30, Bing from 2027-02-01, Google planned for early 2027.
- GEO research shows content already retrieved can gain citation share, but the famous "add statistics and quotations" gains were measured without a truthfulness constraint. Usable residue: relevant, verifiable, attributed evidence that already exists. Fabrication is never allowed.
- Agent readiness is mostly accessibility: semantic controls, programmatic names and labels, stable layout. WebMCP and NLWeb are experimental; treat as optional.

## Findings

### Google AI features

### SEO-301 Treat indexability and snippet eligibility as the entry ticket to Google AI features
- **Rule:** Make sure a page is crawlable, indexable and allowed a snippet before expecting it in AI Overviews or AI Mode.
- **Why:** Google states a page must be indexed and eligible to be shown with a snippet to be a supporting link; there are no additional technical requirements for the features themselves.
- **When it flips:** Since 2026 the site must also be included through the Search generative AI control (SEO-304); inclusion is the default.
- **Values:** none.
- **Support/status:** Google product behaviour.
- **Evidence:** S-02 (T1), S-01 (T1). verified.
- **Confidence:** high.
- **Reuse:** adapt (CC BY 4.0).

### SEO-302 Test Google's "SEO covers AI" claim per stage, not as a slogan
- **Rule:** Present "SEO fundamentals" as necessary for Google AI visibility, and state openly that they are not sufficient and do not predict which pages are cited.
- **Why:** Google says its AI features use retrieval-augmented generation from its index and query fan-out. Independent audits summarised in a 2026 critical survey report that 53% of domains cited by AI Overviews were not in the organic top 10 and 27% were absent from the top 100, with low overlap between surfaces and run-to-run variability.
- **When it flips:** If Google publishes selection criteria for citations, update. Google added a page on attribution and factuality in November 2026 (not opened).
- **Values:** 53% and 27% from Kirsten et al. 2026 as reported by S-18 (secondary report of a peer-reviewed audit).
- **Support/status:** n/a.
- **Evidence:** S-01 (T1), S-18 (T2 preprint survey). conflicting (see Conflicts).
- **Confidence:** medium; the audit figures were read through the survey, not the original paper.
- **Reuse:** summarise-only.

### SEO-303 Build non-commodity content instead of variant pages for fan-out queries
- **Rule:** Publish content with first-hand experience, original data or expert judgment that the site actually has; do not create a page per query variation or fan-out query.
- **Why:** Google names unique, non-commodity, people-first content as the main long-term factor, and states that creating pages for query variations primarily to manipulate rankings or AI responses violates the scaled content abuse policy. Spam policies apply to generative AI responses too (2026-05-15).
- **When it flips:** none for the manipulation case. Distinct user needs justify distinct pages.
- **Values:** none.
- **Support/status:** policy.
- **Evidence:** S-01 (T1), S-08 (T1), S-09 (T1). verified.
- **Confidence:** high.
- **Reuse:** adapt.

### SEO-304 Use the Search generative AI control to opt out of Google AI features without leaving Search
- **Rule:** If a site owner wants no presence in AI Overviews, AI Mode and Discover's AI features, use Search Console Settings > Search generative AI > Exclude; keep the default (Include) otherwise.
- **Why:** Exclusion removes links and content from these features and from grounding; Google states the setting is not a ranking or inclusion signal elsewhere in Search. Previously only nosnippet-type controls existed, which also removed normal snippets.
- **When it flips:** Exclusion does not stop AI training (use Google-Extended) and does not remove pages from Search (use noindex). Content from other sites may still appear and look similar.
- **Values:** Rolled out to all sites worldwide on 2026-08-31; takes effect within 1-2 days after the change goes live, sometimes longer; child properties inherit the parent's setting unless overridden.
- **Support/status:** generally available.
- **Evidence:** S-03 (T1, fetched), S-04 (T1). verified.
- **Confidence:** high.
- **Reuse:** link (Google Help, licence not stated).

### SEO-305 Measure AI feature visibility with Search Console, not third-party "AI rank" claims
- **Rule:** Use the Search Console Generative AI performance report (impressions by page, country, device, date) and the Performance report totals; treat third-party tools as unofficial.
- **Why:** AI Overviews and AI Mode are counted in Search Console Performance totals (AI Mode since 2025-06-16); dedicated generative AI reports launched in June 2026. Google warns no third-party tool has access to its internal ranking or AI systems.
- **When it flips:** Without Search Console access (read-only audit), this cannot be measured; see seo-05.
- **Values:** none.
- **Support/status:** generally available [rollout scope of the dedicated report not re-verified].
- **Evidence:** S-05 (T1), S-08 (T1), S-01 (T1). verified (extract for S-05).
- **Confidence:** medium.
- **Reuse:** summarise-only.

### SEO-306 Detect scaled content abuse and site reputation abuse in review
- **Rule:** Flag in audits any mass-produced pages with little original value (however produced, human or AI) and any third-party content hosted to exploit the host site's ranking signals.
- **Why:** Google's 2024 policies define scaled content abuse regardless of production method, and site reputation abuse regardless of first-party oversight (updated 2024-11-19). The site reputation enforcement approach was adjusted in the EEA on 2026-08-28 (details not opened).
- **When it flips:** Third-party content alone (freelance articles, clearly labelled ads or affiliate links for monetisation) is not a violation.
- **Values:** none.
- **Support/status:** policy; manual and algorithmic action.
- **Evidence:** S-09, S-10, S-08 (T1). verified (extract).
- **Confidence:** high.
- **Reuse:** summarise-only.

### SEO-307 Use AI writing tools only under the same quality bar as human content
- **Rule:** When the plugin or a user drafts with AI, require human review, real sources and original contribution; never publish unverified AI text at scale.
- **Why:** Google's guidance on generative AI content (updated 2026-10-01 with Search Quality Rater material) points to Search Essentials and spam policies; the ai-optimization guide says not to recycle what a generative model could easily produce.
- **When it flips:** none.
- **Values:** none.
- **Support/status:** policy.
- **Evidence:** S-01, S-08 (T1). verified; the AI content guidance page itself was not opened.
- **Confidence:** medium.
- **Reuse:** summarise-only.

### Crawlers and controls

### SEO-308 Decide per purpose: training, search visibility, user-triggered fetches
- **Rule:** Configure robots.txt per crawler token according to the owner's choice for each purpose, documenting the trade-off; never block search crawlers by default.
- **Why:** Each vendor separates purposes, and blocking a search crawler removes the site from that engine's answers:
  - Google: `Googlebot` (Search, including AI features) vs `Google-Extended` (Gemini training and grounding outside Search; no separate crawler, it is a control token).
  - OpenAI: `OAI-SearchBot` (ChatGPT search; opted-out sites can still appear as navigational links) vs `GPTBot` (training) vs `ChatGPT-User` (user-initiated; robots.txt may not apply) vs `OAI-AdsBot` (ad landing pages only).
  - Anthropic: `ClaudeBot` (training) vs `Claude-SearchBot` (search indexing) vs `Claude-User` (user-initiated retrieval).
  - Perplexity: `PerplexityBot` (search; states not used for training) vs `Perplexity-User` (user-initiated; generally ignores robots.txt).
- **When it flips:** A site that does not want its content summarised anywhere may block all; it should know this removes it from those answers.
- **Values:** OpenAI and Perplexity: about 24 hours for robots.txt changes to take effect. Anthropic supports non-standard `Crawl-delay`. IP lists: openai.com/searchbot.json, gptbot.json, chatgpt-user.json; perplexity.com/perplexitybot.json, perplexity-user.json; claude.com/crawling/bots.json.
- **Support/status:** vendor documentation as of 2026-12-01.
- **Evidence:** S-06, S-07, S-11, S-12, S-13 (T1, vendor's own product). verified.
- **Confidence:** high.
- **Reuse:** summarise-only (vendor docs, licences not stated).

### SEO-309 Do not expect Google-Extended to remove content from AI Overviews
- **Rule:** Explain that `Google-Extended` limits training of Google's generative models and grounding in Gemini Apps and Vertex AI, not appearance in Search AI features.
- **Why:** Google states Google-Extended does not affect Search inclusion or ranking and points to the Search generative AI control for AI Overviews and AI Mode. Models may still cite a blocked domain if other sites mention it.
- **When it flips:** none.
- **Values:** Exceptions listed by Google (safety and abuse models, accessibility, transcription and translation) are outside Google-Extended's scope.
- **Support/status:** active; description updated 2026-11-27.
- **Evidence:** S-06 (T1, fetched). verified.
- **Confidence:** high.
- **Reuse:** adapt.

### SEO-310 Track the shared AI training preference token
- **Rule:** When the owner wants to opt out of AI training across vendors, add `User-Agent: __usage_ai-training` with `Disallow`, and keep vendor-specific rules where precision matters.
- **Why:** The token follows an IETF AI Preferences Internet-Draft. Anthropic began recognising it on 2026-10-30 (a rule naming ClaudeBot takes priority); Microsoft will honour it from 2027-02-01; Google plans support in early 2027 and says sites using it without a Google-Extended rule will be treated as having disallowed Google-Extended [this last point from trade press, not verified].
- **When it flips:** It is a usage preference, not a crawl directive. OpenAI's crawler page (S-11) does not mention it: status not found.
- **Values:** Microsoft deadline to migrate from `NoArchive`/`NoCache`: 2027-03-01; temporary grounding preference in Bing Webmaster Tools valid until 2027-09-30.
- **Support/status:** draft standard; partial vendor adoption.
- **Evidence:** S-12, S-14, S-06 (T1). verified for the three vendors' own statements.
- **Confidence:** medium; draft and dates may change.
- **Reuse:** summarise-only.

### SEO-311 Use Bing's page-level grounding preference when the owner wants Copilot control
- **Rule:** For Microsoft surfaces, set training in robots.txt or per page, and grounding per page (`ai-grounding:allow|disallowextended|disallow` in a Bingbot meta tag or `X-Robots-Tag`).
- **Why:** Microsoft separates training and grounding; both default to Allow; neither changes eligibility for traditional Bing results. `DisallowExtended` allows Microsoft-operated experiences but excludes grounding sold to third parties.
- **When it flips:** These are usage settings, not crawl access; a robots.txt block on Bingbot still wins. Microsoft warns disallowing grounding significantly reduces visibility in AI experiences.
- **Values:** Effective 2027-02-01 as pages are recrawled.
- **Support/status:** announced 2026-10-30.
- **Evidence:** S-14 (T1, fetched). verified.
- **Confidence:** high.
- **Reuse:** summarise-only (Microsoft, all rights reserved).

### SEO-312 Use Bing Webmaster Tools for Copilot citation data
- **Rule:** When the site owner has Bing Webmaster Tools access, use AI Performance to see citations across Copilot and Bing AI summaries; submit changes with IndexNow.
- **Why:** Bing launched AI Performance in public preview on 2026-02-10 and added intents, topics and citation share in June 2026.
- **When it flips:** Not available in a read-only audit.
- **Values:** none.
- **Support/status:** public preview.
- **Evidence:** S-15 (T1, extract). single-source.
- **Confidence:** medium.
- **Reuse:** link.

### SEO-313 Do not rely on robots.txt alone against user-triggered or undeclared fetchers
- **Rule:** When an owner must restrict access, combine robots.txt with server or WAF rules verified against published IP lists, and accept that user-triggered fetchers may ignore robots.txt by design.
- **Why:** OpenAI and Perplexity document that their user-initiated fetchers may not or generally do not follow robots.txt. Cloudflare reported in August 2025 that Perplexity used undeclared crawlers to evade blocks, which Perplexity disputes [dispute not verified].
- **When it flips:** Anthropic warns that blocking its IPs can prevent it from reading robots.txt, defeating the opt-out.
- **Values:** none.
- **Support/status:** n/a.
- **Evidence:** S-11, S-13 (T1), S-12 (T1), S-16 (T3 vendor research, extract). conflicting.
- **Confidence:** medium.
- **Reuse:** summarise-only.

### GEO research

### SEO-314 Report the GEO paper's findings with their scope
- **Rule:** Cite Aggarwal et al. (KDD 2024) only as evidence that rewriting a document already in a five-source context changed its share of an LLM answer in a simulator.
- **Why:** Setup: GEO-bench of 10,000 queries; top 5 Google results passed to gpt-3.5-turbo; 5 samples at temperature 0.7; nine rewrite methods applied by an LLM; impression measured by position-adjusted word count and an LLM judge. Reported: Quotation Addition raised position-adjusted word count from 19.3 to 27.2 (about 41% relative); Statistics Addition to 25.2; Cite Sources to 24.6; keyword stuffing fell to 17.7. Gains were larger for lower-ranked sources (Cite Sources +115.1% for rank 5, -30.3% for rank 1). A Perplexity test reported up to 37% on the subjective metric.
- **When it flips:** The survey (S-18) stresses these effects are conditional on retrieval and say nothing about organic discoverability, clicks or conversions.
- **Values:** as above.
- **Support/status:** peer-reviewed (KDD 2024), pre-window preprint v1 (2023-11-16), published version in window.
- **Evidence:** S-17 (T2, fetched), S-18 (T2 preprint, fetched). verified.
- **Confidence:** high for what was measured; low for transfer to live engines.
- **Reuse:** summarise-only (paper CC BY 4.0; may adapt with attribution).

### SEO-315 Never implement "add statistics, quotations, citations" as a generation technique
- **Rule:** Do not add numbers, quotes or source attributions to content to gain AI visibility unless they already exist, are verified, dated and attributed to an openable source.
- **Why:** The GEO methods were LLM rewrites without a truthfulness constraint; the paper's own illustrative examples add a percentage claim and a named survey source that are not in the original text and not verified in the paper, while describing the rewrites as adding no substantial new information. Later work reports that repeated citation-seeking rewrites accumulate unsupported claims and fabricated details (2026 preprint, extract only). This conflicts with the plugin's absolute no-invention rule.
- **When it flips:** never for fabrication. When real evidence exists, presenting it clearly with its source is fine and matches Google's people-first guidance.
- **Values:** none.
- **Support/status:** plugin principle (truthfulness MUST).
- **Evidence:** S-17 (T2), S-18 (T2), S-19 (T2 preprint, extract). conflicting with GEO practice; verified for the paper's method.
- **Confidence:** high.
- **Reuse:** adopt (plugin rule).

### SEO-316 Keep only the GEO levers that survive replication
- **Rule:** Prioritise topical relevance to real user questions, clear and extractable statements of facts the business holds, and technical retrievability; test any change across engines, paraphrases and repeated runs before claiming an effect.
- **Why:** The 2026 survey of 45 studies finds relevance and context position are the most reproducible factors; generic heuristics transfer poorly (C-SEO Bench: 3 of 54 method-domain combinations positive, as reported); competition erodes gains; body-only rewrites reduced retrieval in an end-to-end test (SAGEO Arena: about 9% lower top-20 presence, as reported). No reviewed technique showed a stable cross-platform effect on organic discoverability or conversions.
- **When it flips:** If end-to-end field trials appear, update.
- **Values:** as above (secondary reports).
- **Support/status:** n/a.
- **Evidence:** S-18 (T2 preprint). single-source (survey).
- **Confidence:** medium; one survey, not peer-reviewed, though it grades its own sources.
- **Reuse:** summarise-only (CC BY-SA 4.0: share-alike if adapted).

### SEO-317 Document persuasion and injection tactics as review findings only
- **Rule:** In audits, flag hidden instructions to models, authoritative-tone rewrites without evidence, fake mentions and model-directed text; never generate them.
- **Why:** The survey records that retrieved documents are an attack surface (indirect prompt injection, preference manipulation raised a target's recommendation rate in published experiments) and proposes tests: semantic preservation, evidentiary authenticity, content-instruction separation, disclosure. Google says inauthentic mentions are not as helpful as they seem and spam systems apply to AI features.
- **When it flips:** none.
- **Values:** none.
- **Support/status:** policy plus research.
- **Evidence:** S-18 (T2), S-01 (T1). verified.
- **Confidence:** high.
- **Reuse:** summarise-only.

### llms.txt

### SEO-318 Treat llms.txt as optional agent documentation, not a ranking tool
- **Rule:** Offer to generate llms.txt only when the site has documentation or reference content that agents will read, built from real pages; never sell it as SEO or GEO.
- **Why:** The proposal (v2, modified 2026-08-10) is a Markdown file at a path root listing curated links to Markdown versions of pages, mainly used for software documentation. Google Search says it ignores llms.txt and similar files, neither helping nor harming visibility. Chrome's Lighthouse Agentic Browsing category nevertheless checks for its presence.
- **When it flips:** If a search engine documents using llms.txt for retrieval, re-evaluate. None found in this session.
- **Values:** v1 2024-09-03; v2 modified 2026-08-10.
- **Support/status:** community proposal, not a standard.
- **Evidence:** S-23 (proposal, extract), S-01 (T1), S-20 (T1). conflicting.
- **Confidence:** high for Google's position; low for adoption claims (the proposal's own "thousands of sites" is unquantified).
- **Reuse:** link.

### Agents

### SEO-319 Make every action operable through the accessibility tree
- **Rule:** Use native `<button>`, `<a href>`, `<input>` with associated `<label>`, give every interactive element a programmatic name, keep roles and parent-child relations valid, and never hide interactive elements from the accessibility tree.
- **Why:** Agents read screenshots, the DOM and the accessibility tree; web.dev advises semantic HTML over styled divs, linked labels, and avoiding transparent overlays; Lighthouse's agentic audits check names and labels, tree integrity and visibility. Google's AI guide links this to screen-reader parsing.
- **When it flips:** If native elements are impossible, add the correct role and tabindex (web.dev).
- **Values:** none.
- **Support/status:** accessibility requirements are MUST for the plugin regardless of agents.
- **Evidence:** S-24 (T1, extract), S-20 (T1, fetched), S-01 (T1). verified.
- **Confidence:** high.
- **Reuse:** adapt.

### SEO-320 Keep layouts stable and actions visible
- **Rule:** Reserve space for images, ads and injected content, keep consistent layout across pages, and expose every required step in the visible interface.
- **Why:** Layout shift can move elements between when an agent identifies them and when it acts; Lighthouse uses CLS in the agentic category; web.dev asks that all actions be reflected in the interface.
- **When it flips:** none.
- **Values:** CLS thresholds are in seo-05.
- **Support/status:** n/a.
- **Evidence:** S-20, S-24 (T1). verified.
- **Confidence:** high.
- **Reuse:** adapt.

### SEO-321 Use predictable URLs and GET-addressable states for read-only actions
- **Rule:** Give searches, filters and detail views shareable URLs with standard parameters; keep state-changing actions behind explicit forms with confirmation.
- **Why:** [inference] Agents and crawlers can only reach states they can address; Google's URL and faceted-navigation guidance (seo-01) already requires standard parameters. Chrome's agentic form guidance, as summarised in a secondary source, allows agents to submit read-only queries and low-risk reversible actions without waiting [not opened].
- **When it flips:** Do not make purchases, deletions or account changes triggerable by a plain GET link.
- **Values:** none.
- **Support/status:** n/a.
- **Evidence:** seo-01 S-01 (T1); inference. single-source.
- **Confidence:** medium.
- **Reuse:** summarise-only.

### SEO-322 Treat Lighthouse Agentic Browsing as an experimental checklist, not a score
- **Rule:** Run the category when available and report its pass ratio and failed audits; do not present it as a grade.
- **Why:** The category has no 0-100 weighted score; it shows a fractional pass count, pass or fail per audit and informational counts; it is experimental and based on proposed standards.
- **When it flips:** If it becomes a scored stable category, update.
- **Values:** Requires Chrome 150 or later; WebMCP audits require the WebMCP origin trial. Audits: WebMCP tool registration (declarative and imperative), names and labels, tree integrity, visibility, CLS, llms.txt presence.
- **Support/status:** experimental.
- **Evidence:** S-20 (T1, fetched). verified.
- **Confidence:** high.
- **Reuse:** adapt (Chrome docs, licence not shown in the fetched copy).

### SEO-323 Treat WebMCP as an optional progressive enhancement
- **Rule:** Add WebMCP tools only on top of a fully working, accessible form; never as the only path to an action.
- **Why:** WebMCP lets a page register tools (name, natural-language description, JSON Schema input, execute function) for agents in the browser. Its specification is a Draft Community Group Report of the W3C Web Machine Learning Community Group, not a W3C Standard nor on the Standards Track; the declarative (HTML form) section is still marked TODO in the spec.
- **When it flips:** If it ships in multiple engines, raise priority.
- **Values:** Chrome: dev trial from 146, origin trial 149 to 156, estimated shipping 157 (desktop, Android, WebView). Gecko and WebKit: no signal (Intent to Experiment). Baseline: not listed; [inference] limited availability.
- **Support/status:** experimental, Chromium only.
- **Evidence:** S-21 (spec, extract), S-22 (blink-dev intent, extract), S-20 (T1). verified (extract).
- **Confidence:** medium; versions are estimates.
- **Reuse:** link.

### SEO-324 Consider NLWeb only for sites with large structured catalogs
- **Rule:** Mention NLWeb as an option when a site already has extensive schema.org or RSS data and wants a natural-language endpoint; do not recommend it to small sites by default.
- **Why:** NLWeb is an open-source (MIT) project with a protocol returning schema.org JSON from an `ask` method; each instance also acts as an MCP server. It requires an LLM and a vector store, which adds cost.
- **When it flips:** none found.
- **Values:** none.
- **Support/status:** open-source project; not a standard.
- **Evidence:** S-25 (GitHub README, extract). single-source.
- **Confidence:** low; adoption not measured.
- **Reuse:** link.

### SEO-325 Recognise agent traffic before blocking it
- **Rule:** In logs and firewall rules, distinguish declared agents and verified Google requests from anonymous bots before deciding to block.
- **Why:** Google's crawling documentation now includes pages on allowing "Google-Agent" traffic and on experimental Web Bot Auth request signing; Anthropic documents a separate identity for browsers it hosts (Claude-Agent). Blanket bot blocking can break agent tasks the owner wants.
- **When it flips:** Abusive traffic is blocked regardless.
- **Values:** none.
- **Support/status:** experimental (Web Bot Auth).
- **Evidence:** navigation of S-06 (T1) shows the pages; S-12 (T1). single-source; the Google-Agent page itself was not opened.
- **Confidence:** low.
- **Reuse:** summarise-only.

## Conflicts

| Claim | Position A + sources | Position B + sources | Better supported and why |
|---|---|---|---|
| SEO best practices cover Google AI features | Google: AI features are rooted in core ranking; no extra optimization needed (S-01, S-02) | Inclusion depends on a separate Search Console setting (S-03); audits find most AIO-cited domains outside the organic top 10 and low overlap between surfaces (S-18) | Both: SEO fundamentals are necessary (indexing, snippet eligibility) but do not predict citation. State it this way. |
| Add statistics and quotations to gain AI visibility | GEO paper: top methods +30-40% on its metric (S-17) | Plugin no-invention rule; survey: no truthfulness constraint, effects conditional on retrieval, poor transfer (S-18) | No-invention rule wins absolutely; residue: present existing verified evidence. |
| llms.txt helps AI visibility | Proposal and Lighthouse Agentic Browsing treat it as a readiness signal (S-23, S-20) | Google Search ignores it, no effect either way (S-01) | For Google Search, S-01. For agents reading docs, optional and harmless if accurate. |
| Chunk content into standalone sections for AI | Microsoft guidance reportedly advises self-contained sections (secondary coverage of S-26; claim not seen in the extract) | Google: no need to chunk; systems handle multiple topics per page (S-01) | Unresolved; write sections that make sense on their own for humans, which satisfies both without rewriting for machines. |
| PerplexityBot respects robots.txt | Perplexity documentation (S-13) | Cloudflare measurements of undeclared crawling (S-16, vendor research) | Unresolved; treat robots.txt as necessary but not sufficient. |

## Popular but unsupported

- "GEO increases visibility by 40%": a relative maximum on one metric in a simulator; the survey rejects it as a general claim (S-18).
- "You need llms.txt to appear in AI answers": not for Google Search (S-01); no engine documents it as a retrieval requirement in sources opened.
- "FAQ or special schema makes you cited by AI": Google says structured data is not required and no special schema exists for AI features (S-01).
- "Blocking Google-Extended removes you from AI Overviews": false (S-06, S-03).
- "Buy mentions on forums to be cited": Google calls inauthentic mentions not helpful and spam systems apply (S-01).
- "Rewrite every page for long-tail and fan-out queries": Google classes it as potential scaled content abuse (S-01).

## Open questions

- Original Kirsten et al. (2026) audit and Puerto et al. (2025, C-SEO Bench): open the papers to confirm figures quoted via S-18.
- Microsoft's own wording on content structure for AI answers: open about.ads.microsoft.com post of 2025-10-08 in full and Bing Webmaster Guidelines (revised 2026-02).
- Google's 2026-10 blog on the shared training signal and its treatment of `__usage_ai-training` without a Google-Extended rule: open developers.google.com/search/blog/2026/10/ai-training-control.
- OpenAI's position on the shared training token: search OpenAI docs and blog.
- Google pages "Allow Google-Agent traffic", "Web Bot Auth", "Attribution and factuality in Search generative AI features", "Control how your content is used for generative AI": open each.
- webstatus.dev entry for WebMCP (`navigator.modelContext` / `document.modelContext`): confirm Baseline status.

## Sources

| S-ID | Title | Publisher/author | Published | Updated | Accessed | Tier | Licence | URL |
|---|---|---|---|---|---|---|---|---|
| S-01 | Optimizing your website for generative AI features on Google Search | Google Search Central | 2026-05-15 | 2026-07-10 | 2026-12-01, fetched | T1 | CC BY 4.0 | https://developers.google.com/search/docs/fundamentals/ai-optimization-guide |
| S-02 | AI features and your website | Google Search Central | 2025-05-21 | 2025-08-22 | 2026-12-01, search-tool page extract | T1 | CC BY 4.0 | https://developers.google.com/search/docs/appearance/ai-features |
| S-03 | Search generative AI control | Search Console Help | 2026-06 (test) | 2026-08-31 rollout note | 2026-12-01, fetched | T1 | not stated | https://support.google.com/webmasters/answer/16908024?hl=en |
| S-04 | New opportunities, control and insights for website owners | Google (The Keyword) | 2026-06-03 | not shown | 2026-12-01, search-tool page extract | T1 | not stated | https://blog.google/products-and-platforms/products/search/new-opportunities-control-and-insights-for-website-owners/ |
| S-05 | Introducing Search Generative AI performance reports in Search Console | Google Search Central blog | 2026-06 | not shown | 2026-12-01, search-tool page extract | T1 | CC BY 4.0 | https://developers.google.com/search/blog/2026/06/gen-ai-performance-reports |
| S-06 | Google-Extended token overview | Google (Crawling infrastructure docs) | not stated | 2026-11-27 | 2026-12-01, fetched (zh-CN rendering) | T1 | CC BY 4.0 | https://developers.google.cn/crawling/docs/google-extended |
| S-07 | List of Google's common crawlers | Google (Crawling infrastructure docs) | not stated | not shown | 2026-12-01, search-tool page extract | T1 | CC BY 4.0 | https://developers.google.com/crawling/docs/crawlers-fetchers/google-common-crawlers |
| S-08 | Latest documentation updates (changelog) | Google Search Central | rolling | 2026-11-27 | 2026-12-01, fetched | T1 | CC BY 4.0 | https://developers.google.cn/search/updates.md.txt |
| S-09 | What web creators should know about our March 2024 core update and new spam policies | Google Search Central blog | 2024-03-05 | not shown | 2026-12-01, search-tool page extract | T1 | CC BY 4.0 | https://developers.google.com/search/blog/2024/03/core-update-spam-policies |
| S-10 | Updating our site reputation abuse policy | Google Search Central blog | 2024-11-19 | not shown | 2026-12-01, search-tool page extract | T1 | CC BY 4.0 | https://developers.google.com/search/blog/2024/11/site-reputation-abuse |
| S-11 | Overview of OpenAI Crawlers | OpenAI | not stated | not shown | 2026-12-01, fetched (markdown version) | T1 (vendor's own product) | not stated | https://developers.openai.com/api/docs/bots.md |
| S-12 | Does Anthropic crawl data from the web, and how can site owners block the crawler? | Anthropic (Claude Help Center) | not stated | "over 3 weeks ago" (about 2026-11) | 2026-12-01, fetched | T1 (vendor's own product) | not stated | https://support.claude.com/en/articles/8896518 |
| S-13 | Perplexity Crawlers | Perplexity | not stated | not shown | 2026-12-01, fetched (markdown version) | T1 (vendor's own product) | not stated | https://docs.perplexity.ai/docs/resources/perplexity-crawlers.md |
| S-14 | Your content, your choice: clearer preferences for training and grounding | Microsoft Bing Blog (Krishna Madhavan) | 2026-10-30 | 2026-10-30 | 2026-12-01, fetched | T1 | all rights reserved (Microsoft) | https://blogs.bing.com/search/2026/10/your-content-your-choice-clearer-preferences-for-training-and-grounding/ |
| S-15 | Introducing AI Performance in Bing Webmaster Tools Public Preview | Bing Webmaster Blog | 2026-02-10 | not shown | 2026-12-01, search-tool page extract | T1 | all rights reserved (Microsoft) | https://blogs.bing.com/webmaster/February-2026/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview |
| S-16 | Perplexity is using stealth, undeclared crawlers to evade website no-crawl directives | Cloudflare blog | 2025-08 | not shown | 2026-12-01, search-tool page extract | T3 (vendor research; disputed) | not stated | https://blog.cloudflare.com/perplexity-is-using-stealth-undeclared-crawlers-to-evade-website-no-crawl-directives/ |
| S-17 | GEO: Generative Engine Optimization (Aggarwal, Murahari, Rajpurohit, Kalyan, Narasimhan, Deshpande), KDD 2024 | arXiv / ACM | 2023-11-16 (v1) | 2024-06-28 (v3) | 2026-12-01, fetched (v3 HTML) | T2 | CC BY 4.0 (arXiv HTML) | https://arxiv.org/html/2311.09735v3 |
| S-18 | Optimizing Visibility in Generative Engines: A Critical Survey of GEO (2023-2026) (O. Martinez) | arXiv preprint | 2026-07-15 | n/a | 2026-12-01, fetched | T2 (preprint, single author) | CC BY-SA 4.0 | https://arxiv.org/html/2607.14035v1 |
| S-19 | Mechanism Design for Generative Engines: From Exploitation toward Win-Win Outcomes | arXiv preprint | 2026 | n/a | 2026-12-01, search-tool page extract | T2 (preprint) | not stated | https://arxiv.org/pdf/2608.11390 |
| S-20 | Lighthouse agentic browsing scoring | Chrome for Developers | not stated | not shown | 2026-12-01, fetched (markdown version) | T1 | not shown in fetched copy | https://developer.chrome.com/docs/lighthouse/agentic-browsing/scoring |
| S-21 | WebMCP, Draft Community Group Report | W3C Web Machine Learning Community Group | rolling | not shown | 2026-12-01, search-tool page extract | T1 (draft, non-standard) | W3C Community Contributor License Agreement | https://webmachinelearning.github.io/webmcp/ |
| S-22 | Intent to Experiment: WebMCP | blink-dev (Chromium) | 2026-05 | 2026-05-18 reply | 2026-12-01, search-tool page extract | T1 (browser vendor) | not stated | https://groups.google.com/a/chromium.org/g/blink-dev/c/gmYffo5WOE8 |
| S-23 | The /llms.txt file, v2 (Jeremy Howard) | llmstxt.org / Answer.AI | 2024-09-03 | 2026-08-10 | 2026-12-01, search-tool page extract | T3 (proposal author) | not stated | https://llmstxt.org/ |
| S-24 | Build agent-friendly websites (K. Kulikowski, O. More) | web.dev | not stated | not shown | 2026-12-01, search-tool page extract | T1 | not shown | https://web.dev/articles/ai-agent-site-ux |
| S-25 | NLWeb README | nlweb-ai (Microsoft origin) on GitHub | not stated | not shown | 2026-12-01, search-tool page extract | T1 (project's own docs) | MIT (code) | https://github.com/nlweb-ai/NLWeb |

Note on S-26 in Conflicts: "Optimizing Your Content for Inclusion in AI Search Answers", Microsoft Advertising blog, 2025-10-08 (https://about.ads.microsoft.com/en/blog/post/october-2025/optimizing-your-content-for-inclusion-in-ai-search-answers) appeared only as a search extract that does not contain the chunking claim; it is listed as an unverified lead, not counted in source_count.
