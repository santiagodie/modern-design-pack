---
title: Read-only SEO, AI-visibility and agent-readiness audit of a public URL with free tools
topic: What a skill can verify from outside without Search Console or server access, and what it cannot
file: seo-05-readonly-audit.md
covers: audit order, HTTP and header checks, robots.txt and AI crawler rules, canonical and hreflang checks, rendering checks, structured data testing (Rich Results Test, Schema Markup Validator), PageSpeed Insights field and lab data with thresholds, Lighthouse including Agentic Browsing, site: operator limits, items that require owner access
not_here: the rules being audited (seo-01 to seo-04)
window: 2023-12-01..2026-12-01
generated: 2026-12-01
source_count: 9
---

## Summary

- A read-only audit can verify everything Google can see anonymously: status codes, redirects, headers, robots.txt, HTML head signals, rendered DOM, structured data eligibility, sitemaps, page speed (lab, and field data when CrUX has enough samples) and accessibility.
- It cannot verify Google's view of the site: indexed status, Google-selected canonical, manual actions, crawl stats, the Search generative AI control setting, AI feature impressions, Bing citation data, or bot activity in logs. Report these as "requires owner access", never guess them.
- Use the Rich Results Test for Google feature eligibility and the Schema Markup Validator for generic schema.org syntax; they answer different questions.
- Report Core Web Vitals from field data at the 75th percentile; lab scores are diagnostics, not the user experience.
- Every finding in the audit report must cite the observed evidence (URL, header, line) and the rule ID from seo-01 to seo-04. Do not output ranking predictions or invented "scores".

## Findings

### SEO-401 Audit in pipeline order: access, index signals, content signals, presentation, experience
- **Rule:** Run checks in this order and stop to report blockers early: (1) DNS, TLS, status and redirects; (2) robots.txt; (3) indexing headers and meta; (4) canonical and hreflang; (5) rendering parity; (6) structured data; (7) titles and snippets; (8) speed and accessibility; (9) AI and agent readiness.
- **Why:** [inference] Later stages are irrelevant if earlier ones fail; Google's tools themselves stop when a page cannot be crawled (the Rich Results Test cannot test a page blocked by robots.txt or noindex).
- **When it flips:** For a pre-launch site behind authentication, test code snippets instead of URLs.
- **Values:** none.
- **Support/status:** n/a.
- **Evidence:** S-01 (T1). single-source plus inference.
- **Confidence:** medium.
- **Reuse:** adopt (plugin procedure).

### SEO-402 Check status codes, redirect chains and soft 404s directly over HTTP
- **Rule:** Request the URL, its http and non-www variants, a deliberately nonexistent URL, and an empty filter combination; record every hop's status and final URL.
- **Why:** These reveal redirect chains (Googlebot follows at most 10 hops), wrong status semantics, and soft 404s (a nonexistent URL returning 200).
- **When it flips:** Client-side apps may return 200 for unknown routes by design; then check for noindex or a JavaScript redirect to a server 404 in the rendered page (seo-01 SEO-009).
- **Values:** 10 redirect hops maximum for Googlebot; Google's testing tools follow none.
- **Support/status:** n/a.
- **Evidence:** seo-01 S-02 (T1). verified.
- **Confidence:** high.
- **Reuse:** adopt.

### SEO-403 Read robots.txt per user-agent token, including AI crawlers
- **Rule:** Fetch `/robots.txt` for each host and subdomain; list the effective rules for Googlebot, Google-Extended, Bingbot, OAI-SearchBot, GPTBot, ClaudeBot, Claude-SearchBot, PerplexityBot and `__usage_ai-training`; report whether search crawlers are blocked and whether that matches the owner's stated intent.
- **Why:** Blocking search tokens removes the site from those engines' answers; blocking training tokens does not (seo-04 SEO-308). A blocked page also hides its noindex (seo-01 SEO-001).
- **When it flips:** User-triggered fetchers (ChatGPT-User, Perplexity-User) may ignore robots.txt; note this rather than flagging a failure.
- **Values:** none.
- **Support/status:** n/a.
- **Evidence:** seo-04 S-06, S-11, S-12, S-13 (T1). verified.
- **Confidence:** high.
- **Reuse:** adopt.

### SEO-404 Compare raw HTML and rendered DOM for indexing signals
- **Rule:** Extract title, meta robots, canonical, hreflang, h1 and main text from the server HTML and from a headless-browser render; report any difference.
- **Why:** Google canonicalizes before and after rendering; JavaScript changes to noindex are not well defined; pages with non-200 status may not be rendered (seo-01 SEO-011).
- **When it flips:** Differences in non-indexing elements (widgets, personalisation) are informational only.
- **Values:** none.
- **Support/status:** n/a.
- **Evidence:** seo-01 S-04, S-05, S-06 (T1). verified.
- **Confidence:** high.
- **Reuse:** adopt.

### SEO-405 Validate hreflang reciprocity by fetching every alternate
- **Rule:** For each hreflang URL, fetch it and confirm it returns 200, is self-canonical, and lists the original page back with the same set; check code validity and x-default.
- **Why:** Non-reciprocal annotations are ignored; invalid codes have no effect (seo-03 SEO-202, SEO-203).
- **When it flips:** Large sites: sample templates rather than every URL [inference].
- **Values:** ISO 639-1 language, optional ISO 3166-1 Alpha-2 region.
- **Support/status:** n/a.
- **Evidence:** seo-03 S-02 (T1). verified.
- **Confidence:** high.
- **Reuse:** adopt.

### SEO-406 Use the Rich Results Test for Google eligibility and the Schema Markup Validator for syntax
- **Rule:** Run the Rich Results Test (URL mode, smartphone user agent by default) to see which Google rich results the page is eligible for; run the Schema Markup Validator to check all schema.org markup regardless of Google support.
- **Why:** Google recommends the Rich Results Test for Google features and the Schema Markup Validator for generic validation without Google-specific warnings. The Rich Results Test fetches as Google-InspectionTool, anonymously, uses the rendered code, and cannot test pages blocked by robots.txt or noindex.
- **When it flips:** A "valid" result does not guarantee display; retired features (FAQ, HowTo, the 2025 retirements) should be reported as "no Google feature" even if the markup is valid (seo-02).
- **Values:** Supported formats: JSON-LD, RDFa, Microdata. JSON-LD comments are ignored by the tool but are not valid JSON-LD; remove them. Saved and shared test links last about 90 days and are visible to anyone with the link.
- **Support/status:** n/a.
- **Evidence:** S-01 (T1, fetched), S-02 (T1, extract). verified.
- **Confidence:** high.
- **Reuse:** link (Google Help, licence not stated).

### SEO-407 Audit structured data against visible content and the no-invention rule
- **Rule:** For each marked-up value (name, address, phone, price, rating, review count, dates, hours), confirm it appears on the page and is plausible from the site's own material; flag any value with no visible counterpart.
- **Why:** Google ties eligibility to visible, accurate content and prohibits fake or undisclosed incentivized reviews (seo-02 SEO-103, SEO-108); the plugin forbids invented data.
- **When it flips:** Identifiers used behind the scenes (tax or legal IDs) need not be prominent but must be true.
- **Values:** none.
- **Support/status:** policy.
- **Evidence:** seo-02 S-06 (T1). verified.
- **Confidence:** high.
- **Reuse:** adopt.

### SEO-408 Report Core Web Vitals from field data at the 75th percentile
- **Rule:** Run PageSpeed Insights for mobile and desktop; report the field (CrUX) 75th percentile for LCP, INP and CLS and whether the page or origin passes; report lab Lighthouse results separately as diagnostics.
- **Why:** PSI's field data reflects real Chrome users over the previous 28 days; lab data simulates one device and network and can differ. Good lab scores do not imply good real-user experience.
- **When it flips:** If the URL lacks enough CrUX samples, PSI falls back to the origin; if the origin also lacks data, state "no field data" and use lab results only, labelled as such.
- **Values:** Good / Needs improvement / Poor:
  - LCP: up to 2500 ms / 2500-4000 ms / over 4000 ms.
  - INP: up to 200 ms / 200-500 ms / over 500 ms.
  - CLS: up to 0.1 / 0.1-0.25 / over 0.25.
  - FCP: up to 1800 ms / 1800-3000 ms / over 3000 ms.
  - TTFB (experimental): up to 800 ms / 800-1800 ms / over 1800 ms.
  - Passing: all three CWV at the 75th percentile Good; if INP lacks data, LCP and CLS Good suffice.
  - Lab score bands: 90-100 good, 50-89 needs improvement, below 50 poor. Mobile lab simulates a Moto G4 on a mobile network.
  - CrUX requires the URL to be public (crawlable and indexable) with enough samples. PSI field data updates daily; the CrUX BigQuery dataset updates monthly and is origin-level only.
- **Support/status:** n/a.
- **Evidence:** S-03 (T1, fetched, updated 2024-10-21; pre-window updates are absent but it is the current normative page). verified.
- **Confidence:** high.
- **Reuse:** adapt (CC BY 4.0).

### SEO-409 Run Lighthouse accessibility and, when available, Agentic Browsing
- **Rule:** Run Lighthouse (Accessibility, Best Practices, SEO); if Chrome 150 or later is available, add the Agentic Browsing category and report its pass ratio and failed audits.
- **Why:** Agents rely on the accessibility tree; the agentic category checks names and labels, tree integrity, visibility, CLS, llms.txt presence and WebMCP tools (seo-04 SEO-319, SEO-322).
- **When it flips:** Report a missing llms.txt as informational, not as an SEO defect (Google Search ignores it, seo-04 SEO-318). WebMCP audits only apply with the origin trial.
- **Values:** Agentic Browsing has no 0-100 score.
- **Support/status:** experimental category.
- **Evidence:** S-04 (T1, fetched). verified.
- **Confidence:** high.
- **Reuse:** adapt.

### SEO-410 Use the site: operator only for samples and spam checks, never for index counts
- **Rule:** Use `site:` queries to spot-check whether a specific URL is served and to look for spam or injected pages; never report its result count as the number of indexed pages.
- **Why:** Google states `site:` does not necessarily return all indexed URLs and, without a query term, does not rank results.
- **When it flips:** none.
- **Values:** none.
- **Support/status:** n/a.
- **Evidence:** S-05 (T1, extract). verified.
- **Confidence:** high.
- **Reuse:** link.

### SEO-411 Fetch and verify sitemaps
- **Rule:** Locate sitemaps from robots.txt `Sitemap:` lines or common paths; confirm they parse, list only 200, self-canonical, indexable URLs, and do not nest sitemap indexes.
- **Why:** Sitemaps are a weak canonical signal; conflicting entries weaken consolidation; Google does not support nested sitemap index files (seo-01 SEO-012).
- **When it flips:** none.
- **Values:** size limits not re-verified (see seo-01 Open questions).
- **Support/status:** n/a.
- **Evidence:** seo-01 S-04, S-05 (T1). verified.
- **Confidence:** medium.
- **Reuse:** adopt.

### SEO-412 Mark owner-only checks explicitly as "not verifiable read-only"
- **Rule:** In the report, list as "requires owner access" and never estimate: indexed status and Google-selected canonical; Page indexing and crawl stats; manual actions and security issues; Search generative AI control setting; Generative AI performance report; Bing AI Performance; Business Profile verification and suspension status; server logs and verified bot traffic; traffic from Google via Referer in analytics.
- **Why:** URL Inspection only works for URLs in a property the user owns; Google directs non-owners to tools such as the Rich Results Test; the live test cannot predict the canonical; the generative AI control and reports are inside Search Console (seo-04 SEO-304, SEO-305).
- **When it flips:** If the owner grants Search Console or Bing Webmaster Tools access, run these as a second, owner phase.
- **Values:** URL Inspection has a daily per-property request limit (value not stated in the extract).
- **Support/status:** n/a.
- **Evidence:** S-06 (T1, extract), seo-04 S-03 (T1). verified.
- **Confidence:** high.
- **Reuse:** adopt.

### SEO-413 Audit public local information without guessing
- **Rule:** Compare the name, address, phone and hours on the site, in LocalBusiness markup and on the public Business Profile listing; report mismatches and, for service-area businesses, any street address shown on the site but hidden on the profile.
- **Why:** Google requires real-world consistency and hidden addresses for service-area businesses (seo-03 SEO-210 to SEO-212).
- **When it flips:** Do not infer that a business is service-area or storefront; ask the owner when evidence is ambiguous.
- **Values:** none.
- **Support/status:** policy.
- **Evidence:** seo-03 S-03 (T1). verified for the rules; [inference] for the audit method.
- **Confidence:** medium.
- **Reuse:** adopt.

### SEO-414 Behave as a polite, identifiable client
- **Rule:** Identify the audit tool in its user-agent string, rate-limit requests, and stay within the pages needed for the audit.
- **Why:** [inference] A read-only audit should not create load or look like abusive scraping; vendors themselves publish identifiable agents and crawl-rate controls (seo-04 SEO-308).
- **When it flips:** none.
- **Values:** none chosen; set per site size.
- **Support/status:** n/a.
- **Evidence:** inference. single-source.
- **Confidence:** low.
- **Reuse:** adopt.

## Conflicts

| Claim | Position A + sources | Position B + sources | Better supported and why |
|---|---|---|---|
| Rich Results Test supports practice problems and Dataset | Rich Results Test help page still lists Practice Problems and Dataset among supported types (S-01, accessed 2026-12-01) | Changelog: practice problem support removed from Rich Results Test from January 2026; Dataset used only by Dataset Search (seo-02 S-01) | Changelog (newer, specific). The help page appears stale; trust live tool output and the changelog. |
| Lab score as the speed verdict | Popular reporting of the 0-100 Lighthouse score | PSI: field data reflects real users; good lab data does not imply good experience (S-03) | Field data when available; lab as diagnostics. |

## Popular but unsupported

- "site:example.com shows how many pages are indexed": not complete (S-05).
- "A Lighthouse SEO score of 100 means the page will rank": the score covers a small set of technical checks; no T1 source links it to ranking.
- "Third-party tools show your Google AI visibility": Google says no third-party tool has access to its AI systems (seo-04 S-01).
- "Schema Markup Validator passing means rich results": it does no Google-specific validation (S-02).

## Open questions

- Current Lighthouse SEO category audit list: open developer.chrome.com/docs/lighthouse/seo.
- Schema Markup Validator operator and current status: open validator.schema.org.
- URL Inspection daily quota value: open the URL Inspection help page in full.
- Bing's public equivalent of the Rich Results Test (Bing Markup Validator status): search Bing Webmaster Tools help.

## Sources

| S-ID | Title | Publisher/author | Published | Updated | Accessed | Tier | Licence | URL |
|---|---|---|---|---|---|---|---|---|
| S-01 | Rich Results Test (help) | Search Console Help | not stated | not shown | 2026-12-01, fetched | T1 | not stated | https://support.google.com/webmasters/answer/7445569 |
| S-02 | Test your structured data | Google Search Central | not stated | not shown | 2026-12-01, search-tool page extract | T1 | CC BY 4.0 | https://developers.google.com/search/docs/appearance/structured-data |
| S-03 | About PageSpeed Insights | Google for Developers | not stated | 2024-10-21 | 2026-12-01, fetched | T1, pre-window update date (current normative page) | CC BY 4.0 | https://developers.google.com/speed/docs/insights/v5/about |
| S-04 | Lighthouse agentic browsing scoring | Chrome for Developers | not stated | not shown | 2026-12-01, fetched (markdown version) | T1 | not shown in fetched copy | https://developer.chrome.com/docs/lighthouse/agentic-browsing/scoring |
| S-05 | site: search operator | Google Search Central | not stated | not shown | 2026-12-01, search-tool page extract | T1 | CC BY 4.0 | https://developers.google.com/search/docs/monitor-debug/search-operators/all-search-site |
| S-06 | URL Inspection tool | Search Console Help | not stated | not shown | 2026-12-01, search-tool page extract | T1 | not stated | https://support.google.com/webmasters/answer/9012289 |
| S-07 | How HTTP status codes affect Google's crawlers | Google (Crawling infrastructure docs) | not stated | 2026-03-05 | 2026-12-01, fetched (zh-CN rendering) | T1 | CC BY 4.0 | https://developers.google.cn/crawling/docs/troubleshooting/http-status-codes |
| S-08 | Latest documentation updates (changelog) | Google Search Central | rolling | 2026-11-27 | 2026-12-01, fetched | T1 | CC BY 4.0 | https://developers.google.cn/search/updates.md.txt |
| S-09 | Search generative AI control | Search Console Help | 2026 | 2026-08-31 rollout note | 2026-12-01, fetched | T1 | not stated | https://support.google.com/webmasters/answer/16908024?hl=en |

Cross-file references (for example "seo-01 S-02") point to the Sources table of that file; S-07 to S-09 here duplicate the same pages for standalone use.
