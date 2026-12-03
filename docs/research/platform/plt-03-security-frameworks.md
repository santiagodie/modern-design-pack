---
title: Front-end security basics and framework currency
topic: security and frameworks
file: plt-03-security-frameworks.md
covers: Content Security Policy, Subresource Integrity, Trusted Types, cross-site request forgery defences for forms, and current versions with release dates for Next.js, Astro, React, TanStack Start, Vite and Tailwind CSS
not_here: Baseline status of CSS and HTML features (plt-01-baseline-matrix.md); performance, Core Web Vitals, Lighthouse, images and fonts (plt-02-performance.md)
window: 2023-12-01..2026-12-01
generated: 2026-12-01
source_count: 13
---

# Front-end security basics and framework currency

## Summary

- Abbreviations used: CSP = Content Security Policy; SRI = Subresource Integrity; XSS = cross-site scripting; CSRF = cross-site request forgery; DOM = Document Object Model; HSTS = HTTP Strict Transport Security; HMAC = hash-based message authentication code; RC = release candidate; npm = the Node package registry; OWASP = Open Worldwide Application Security Project.
- Security rules here are MUST-level (plugin principle): a generated site MUST ship a strict, nonce- or hash-based CSP as an HTTP header (PLT-050), MUST NOT change state on GET requests, and MUST use its framework's built-in CSRF protection or tokens for state-changing forms (PLT-055).
- Allowlist CSPs (lists of hosts) are bypassable in most configurations and do not count as protection (PLT-050).
- Trusted Types became Baseline newly available on 2026-02-24; enforce it where the app writes to the DOM from strings, after a report-only phase (PLT-054).
- SameSite cookies are defence in depth, not a complete CSRF defence, except in narrow conditions OWASP lists (PLT-056).
- TanStack Start versions from 1.143.12 up to, but excluding, 1.168.60 have a critical reflected XSS (CVE-2026-102989; patch @tanstack/react-start 1.168.60 released 2026-09-30, CVE record published 2026-10-13); never generate on an affected version (PLT-062).
- Framework versions in PLT-060 come from the npm registry's publish timestamps (T1 for the package itself) and, for TanStack Start, from the project's own announcement. Re-check before each generation; these move monthly.

## Findings

### PLT-050 Ship a strict CSP based on nonces or hashes, as an HTTP header
- **Rule:** Send `script-src 'nonce-{RANDOM}' 'strict-dynamic'; object-src 'none'; base-uri 'none'` for server-rendered pages, or the same with `'sha256-...'` hashes for static or cached pages.
- **Why:** Host-allowlist CSPs can be bypassed in most configurations; nonce or hash policies only run scripts the developer marked as trusted, block inline handlers and javascript: URLs, disable plugins and block base-tag injection (S-15).
- **When it flips:** Use hashes, not nonces, when HTML is served statically or cached, because a nonce must be new for every response (S-15). Add `https:` and `'unsafe-inline'` only as fallbacks for very old browsers; browsers that support strict-dynamic ignore them (S-15).
- **Values:** nonce at least 128 bits, cryptographically random, regenerated per response, base64-encoded (S-15). strict-dynamic support listed as Chrome 52, Edge 79, Firefox 52, Safari 15.4 (S-15). CSP Baseline widely available since 2019-02-02 (S-01).
- **Support/status:** CSP widely available (S-01).
- **Evidence:** S-15 (T1), S-01 (T1); verified.
- **Confidence:** high.
- **Reuse:** adopt (CC BY 4.0; code Apache 2.0).

### PLT-051 Roll out CSP in report-only mode first, and refactor incompatible patterns
- **Rule:** Deploy as `Content-Security-Policy-Report-Only`, fix violations (inline event handlers, javascript: URLs, eval), then switch to enforcement.
- **Why:** Report-only shows what would break without breaking it; meta-tag CSP cannot be report-only; a header is more secure than a meta tag in production (S-15).
- **When it flips:** If eval cannot be removed, add `'unsafe-eval'`, accepting a weaker policy (S-15).
- **Values:** none.
- **Support/status:** n/a.
- **Evidence:** S-15 (T1); single-source.
- **Confidence:** high.
- **Reuse:** adopt.

### PLT-052 Treat CSP as defence in depth, never as the XSS fix
- **Rule:** Encode output and sanitise any user-supplied HTML in addition to the CSP.
- **Why:** Google states CSP is not a substitute for avoiding and fixing XSS bugs, and lists cases a strict CSP does not cover, such as injection into the src of a nonced script or into dynamically created script URLs (S-15).
- **When it flips:** Never.
- **Values:** none.
- **Support/status:** n/a.
- **Evidence:** S-15 (T1); single-source.
- **Confidence:** high.
- **Reuse:** adopt.

### PLT-053 Add integrity hashes and crossorigin to third-party files that are pinned to a version
- **Rule:** Put `integrity` (SHA-384 or SHA-512) and `crossorigin="anonymous"` on any script, stylesheet, preload or modulepreload link served from a third-party host at a fixed version.
- **Why:** SRI lets the browser refuse a fetched file whose hash does not match, which defends against a compromised CDN (supply-chain attack). It applies to script elements and to link elements with rel stylesheet, preload or modulepreload (S-21). Cross-origin SRI requests must use CORS, so the crossorigin attribute is required and the host must send Access-Control-Allow-Origin (S-21). Under a strict CSP, external script tags without a nonce are blocked unless their integrity matches an allowed source (S-15).
- **When it flips:** Files that change in place at a stable URL (some tag loaders) fail SRI on every update; self-host a pinned copy or load them through a nonced loader [inference].
- **Values:** allowed hash prefixes sha256, sha384, sha512; when several algorithms are listed, the browser uses only the strongest; several hashes of the same algorithm let one attribute accept alternate versions (S-21). SRI Baseline widely available since 2020-10-30 (S-01). Next.js 16.2 added SRI support in Turbopack (S-25, blog index entry).
- **Support/status:** widely available.
- **Evidence:** S-21 (T1), S-01 (T1), S-15 (T1); verified.
- **Confidence:** high.
- **Reuse:** adapt (MDN content CC BY-SA 2.5).

### PLT-054 Enforce Trusted Types where code writes HTML or script URLs from strings
- **Rule:** Send `require-trusted-types-for 'script'` together with a `trusted-types` directive naming the allowed policies, first in report-only mode; route every required write through a named policy that sanitises.
- **Why:** With the directive, DOM XSS sinks such as the innerHTML setter reject strings and accept only typed values created by Trusted Types policies; the trusted-types directive controls which policies may be created, which confines DOM-writing code to small reviewable parts (S-22). The API supplies no sanitiser: the developer's policy does the transformation, typically with a library such as DOMPurify (S-23). It complements strict CSP (S-15).
- **When it flips:** Static sites with no client-side DOM writes from strings gain little [inference]. Users on Firefox before 148 or Safari before 26 get no enforcement, so server-side sanitising remains required (S-01).
- **Values:** Baseline newly available since 2026-02-24; Chrome and Edge 83, Firefox 148, Safari 26 (S-01).
- **Support/status:** newly available.
- **Evidence:** S-22, S-23 (T1, MDN), S-01, S-15 (T1); verified.
- **Confidence:** high.
- **Reuse:** adapt (MDN content CC BY-SA 2.5).

### PLT-055 Protect every state-changing form request
- **Rule:** Use the framework's built-in CSRF protection; otherwise add server-validated tokens to all state-changing requests; never change state on GET, HEAD or OPTIONS.
- **Why:** Browsers attach cookies automatically, so an authenticated user's browser can be made to submit forged requests (S-05). OWASP's order is: framework protection first, tokens if absent, Fetch Metadata for modern-browser-only software, plus at least one defence-in-depth layer (S-05).
- **When it flips:** Sites with no authenticated sessions and no state-changing endpoints have no CSRF surface [inference]. Login forms still need protection against login CSRF (S-05).
- **Values:** Prefer the signed double-submit cookie (HMAC bound to the session) over the naive pattern, which OWASP discourages (S-05).
- **Support/status:** legal and security requirement class: MUST.
- **Evidence:** S-05 (T2); verified.
- **Confidence:** high.
- **Reuse:** link or summarise (CC BY-SA 4.0 requires share-alike for adapted text).

### PLT-056 Use Fetch Metadata and SameSite as layers, with their limits stated
- **Rule:** Reject cross-site non-safe requests using Sec-Fetch-Site, fall back to Origin or Referer checks when the header is absent, set SameSite explicitly on session cookies, and use the __Host- prefix.
- **Why:** Sec-Fetch-Site is a simple, reliable signal sent by all major browsers since March 2023, but a fallback is mandatory and the headers are sent only to trustworthy URLs, so HTTPS and HSTS are required (S-05). SameSite is scoped to the registrable domain, Lax still allows top-level GET, Chromium defaults missing SameSite to Lax but Firefox and Safari do not, and Lax-by-default cookies may be sent on cross-site POST for about two minutes after being set (S-05).
- **When it flips:** SameSite alone may suffice only when every OWASP condition holds (no shared registrable domain with uncontrolled hosts, no state change on safe methods, Strict or Lax with __Host- and audited GET handlers, origin checks in place) (S-05).
- **Values:** Fetch Metadata coverage stated as over 98 percent globally; Safari 16.4 or later (S-05). Lax POST window about 2 minutes (S-05).
- **Support/status:** n/a.
- **Evidence:** S-05 (T2); single-source.
- **Confidence:** high.
- **Reuse:** summarise-only.

### PLT-057 Do not use CAPTCHA as a CSRF defence, and keep client-side validation for usability only
- **Rule:** Use re-authentication or one-time tokens for high-risk actions; validate every input on the server.
- **Why:** OWASP states CAPTCHA is designed against bots and does not protect against CSRF (S-05). Client-side validation can be bypassed by sending requests directly [inference].
- **When it flips:** Never for security; CAPTCHA can still serve anti-automation goals.
- **Values:** none.
- **Support/status:** n/a.
- **Evidence:** S-05 (T2) for CAPTCHA; validation point is inference.
- **Confidence:** medium.
- **Reuse:** summarise-only.

### PLT-060 Use these framework versions as of 2026-12-01, and re-check before generating
- **Rule:** Generate projects on the current stable major listed below, pin exact versions in the lockfile, and re-query the registry rather than relying on this table after its date.
- **Why:** All six projects shipped at least one minor release in October or November 2026 (S-16).
- **When it flips:** Inherit the existing project's major version when editing a project; upgrading a major is a separate decision.
- **Values:** see table (all dates are npm publish times, UTC, from S-16 unless noted).

| Project (npm package) | Latest stable on 2026-12-01 | Published | Major releases in the window | Other notable releases |
|---|---|---|---|---|
| Next.js (next) | 16.4.6 | 2026-11-09 | 15.0.0 on 2024-10-21; 16.0.0 on 2025-10-22 | 16.1.0 2025-12-18; 16.2.0 2026-03-18; 16.3.0 2026-08-03; 16.4.0 2026-10-06; 16.5.0 at release candidate (rc tag 16.5.0-rc.1) |
| Astro (astro) | 7.4.13 | 2026-11-18 | 4.0.0 on 2023-12-05; 5.0.0 on 2024-12-03; 6.0.0 on 2026-03-10; 7.0.0 on 2026-06-22 | 7.4.0 2026-10-15 |
| React (react) | 19.3.1 | 2026-10-14 | 19.0.0 on 2024-12-05 | 18.3.0 2024-04-25; 19.1.0 2025-03-28; 19.2.0 2025-10-01; 19.3.0 2026-09-09 |
| TanStack Start (@tanstack/react-start) | 1.170.0 | 2026-11-28 | Declared stable 1.0 on 2026-10-13 (S-17); RC announced 2025-09-23 (S-17 links the RC post) | npm 1.x numbering predates the stable declaration (first 1.x in window: 1.111.10 on 2025-02-25) |
| Vite (vite) | 8.4.0 | 2026-11-26 | 6.0.0 on 2024-11-26; 7.0.0 on 2025-06-24; 8.0.0 on 2026-03-12 | 8.1.0 2026-06-23; 8.2.0 2026-07-30; 8.3.0 2026-09-10 |
| Tailwind CSS (tailwindcss) | 4.3.5 | 2026-11-06 | 4.0.0 on 2025-01-21 | 4.1.0 2025-04-01; 4.2.0 2026-02-18; 4.3.0 2026-05-08 |

- **Support/status:** n/a.
- **Corroboration from official channels:** Next.js blog index dates Next.js 16 to 2025-10-21 and 16.4 to 2026-10-06, and lists 16.x as Active LTS and 15.x as Maintenance LTS, with the previous major receiving critical fixes and security patches for two years (S-25). React's changelog dates 19.0.0 to 5 December 2024, 19.1.0 to 28 March 2025, 19.2.0 to 1 October 2025 and 19.3.0 to 9 September 2026 (S-26). Vite's changelog dates 8.0.0 to 2026-03-12 and 8.4.0 to 2026-11-26 (S-27). Tailwind CSS's changelog dates 4.0.0 to 2025-01-21, 4.3.0 to 2026-05-08 and 4.3.5 to 2026-11-06 (S-28). Astro's changelog lists 7.4.13 as the newest entry but carries no dates, so Astro dates remain npm-only.
- **Evidence:** S-16 (T1), S-17, S-25, S-26, S-27, S-28 (T1, project sources); two sources agree for Next.js, React, Vite, Tailwind CSS and TanStack Start; Astro is single-source.
- **Confidence:** high; npm UTC timestamps can be one day later than announcement dates (Next.js 16: blog 2025-10-21, npm 2025-10-22).
- **Reuse:** adopt (factual data).

### PLT-061 Distinguish a package's version number from its stability label
- **Rule:** Check the project's own announcement for stability, not just the version number.
- **Why:** @tanstack/react-start published 1.x versions on npm from early 2025, while the project only declared 1.0 stable and production-ready on 2026-10-13 and had previously called it a release candidate (S-16, S-17).
- **When it flips:** For projects that follow semantic versioning strictly from 1.0 (the other five here), the npm latest tag is a sufficient signal [inference].
- **Values:** stable declaration 2026-10-13 (S-17).
- **Support/status:** stable since 2026-10-13.
- **Evidence:** S-16, S-17 (T1); verified.
- **Confidence:** high.
- **Reuse:** adopt.

### PLT-062 Check framework security advisories before choosing a version, and redeploy after patching
- **Rule:** Before generating or upgrading, read the framework's security advisories and pick a patched version inside the target major; after patching, rebuild and redeploy.
- **Why:** TanStack released the patch for CVE-2026-102989 (@tanstack/react-start 1.168.60) on 2026-09-30, and the CVE record was published on 2026-10-13: a critical, unauthenticated reflected XSS in Start's server-function response handling, where a crafted link could make an app return attacker-controlled HTML from its own origin (S-24). TanStack states that updating a local install does not patch a deployed app; the lockfile must resolve the fixed server-core version and the app must be rebuilt and redeployed (S-24). Next.js moved to a formal, scheduled security release process on 2026-07-13 and published security releases in July, August, September, October and November 2026 (S-25); its index also lists a critical React Server Components advisory, CVE-2025-66478, on 2025-12-03 (S-25, title-level only).
- **When it flips:** Never.
- **Values:** CVE-2026-102989 affects versions from 1.143.12 up to, but excluding, @tanstack/react-start 1.168.60, solid-start 1.168.57, vue-start 1.168.56 and start-server-core 1.169.39 (S-24). Patch released 2026-09-30; CVE record published 2026-10-13. Latest @tanstack/react-start on 2026-12-01 is 1.170.0, which is above the fix (S-16). Next.js November 2026 security release: 2026-11-03; latest next 16.4.6 was published 2026-11-09 (S-25, S-16).
- **Support/status:** security requirement class: MUST.
- **Evidence:** S-24 (T1, vendor advisory for its own product), S-25 (T1), S-16 (T1); verified. CVE-2025-66478 details not opened.
- **Confidence:** high for the TanStack advisory; medium for the Next.js advisory, seen only as an index entry.
- **Reuse:** summarise-only.

## Conflicts

| Claim | Position A and sources | Position B and sources | Better supported and why |
|---|---|---|---|
| Is Fetch Metadata a complete CSRF defence? | Practitioner blog reports OWASP once listed it only as defence in depth (excluded tier, not used as evidence) | Current OWASP sheet lists it as an option for modern-browser-only software, with a mandatory origin-check fallback (S-05) | S-05, the current primary text. |
| Is TanStack Start "1.0"? | npm has published 1.x since before 2025 (S-16) | Stable 1.0 declared 2026-10-13; before that the project called it an RC (S-17) | Both true; report stable-since date from S-17 and the version from S-16. |
| Latest React version | npm latest is 19.3.1, published 2026-10-14 (S-16) | React's CHANGELOG.md has no 19.3.1 entry; newest is 19.3.0 (S-26) | npm, which is what installs; the changelog appears not yet updated. Record both. |
| CSP fallbacks reduce security | Common belief that adding https: or 'unsafe-inline' weakens a policy | S-15: browsers that support strict-dynamic ignore them; they only affect old browsers | S-15 (T1). |

## Popular but unsupported

- "A CSP with a list of trusted domains protects against XSS": allowlist CSPs are bypassable in most configurations (S-15).
- "SameSite=Lax makes CSRF tokens unnecessary": only under the narrow conditions in S-05.
- "CAPTCHA stops CSRF": stated as false in S-05.
- "React 19 is the newest major, so any 19.x is current": 19.3.1 is current; minors added features over 2025 and 2026 (S-16).

## Open questions

- Resolved in this revision: TanStack Start CVE-2026-102989 (S-24), SRI mechanics (S-21), Trusted Types directive syntax (S-22, S-23), official release dates for Next.js, React, Vite and Tailwind CSS (S-25 to S-28).
- Details of Next.js advisory CVE-2025-66478 and the 2026 monthly Next.js security releases were seen only as index entries. Settle by opening each advisory on nextjs.org or GitHub Security Advisories.
- Astro has no dated changelog entries; an official Astro 7 announcement was not opened. Settle with the Astro blog.
- Framework-level CSRF defaults (Next.js server actions, Astro actions, TanStack Start server functions) were not verified. Settle with each framework's security documentation.
- Why React's changelog lacks 19.3.1. Settle with the GitHub release for v19.3.1.

## Sources

| S-ID | Title | Publisher/author | Published | Updated | Accessed | Tier | Licence | URL |
|---|---|---|---|---|---|---|---|---|
| S-01 | web-features 3.48.0 (data.json) | W3C WebDX Community Group | 2026-11-26 | 2026-11-26 | 2026-12-01 | T1 | Apache-2.0 | https://www.npmjs.com/package/web-features |
| S-05 | Cross-Site Request Forgery Prevention Cheat Sheet | OWASP Cheat Sheet Series Team | not shown | not shown | 2026-12-01 | T2 | CC BY-SA 4.0 | https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html |
| S-15 | Mitigate cross-site scripting (XSS) with a strict Content Security Policy (CSP) | web.dev, Lukas Weichselbaum | not shown | 2024-09-13 | 2026-12-01 | T1 | CC BY 4.0 (code Apache 2.0) | https://web.dev/articles/strict-csp |
| S-16 | npm registry metadata (dist-tags and time fields) for next, astro, react, @tanstack/react-start, vite, tailwindcss | npm, Inc. (data published by each project) | per version | queried 2026-12-01 | 2026-12-01 | T1 (official distribution channel) | factual metadata; package licences not checked | https://www.npmjs.com/ |
| S-17 | TanStack Start 1.0 is Stable | TanStack, Tanner Linsley | 2026-10-13 | not shown | 2026-12-01 | T1 (vendor primary source for its own product) | all rights reserved (site footer: 2026 TanStack LLC) | https://tanstack.com/blog/tanstack-start-1-0 |
| S-21 | Subresource Integrity (page source) | MDN Web Docs contributors | not shown | main branch on access date | 2026-12-01 | T1 | CC BY-SA 2.5 | https://developer.mozilla.org/en-US/docs/Web/Security/Defenses/Subresource_Integrity |
| S-22 | Content-Security-Policy: require-trusted-types-for directive (page source) | MDN Web Docs contributors | not shown | main branch on access date | 2026-12-01 | T1 | CC BY-SA 2.5 | https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Security-Policy/require-trusted-types-for |
| S-23 | Trusted Types API (page source) | MDN Web Docs contributors | not shown | main branch on access date | 2026-12-01 | T1 | CC BY-SA 2.5 | https://developer.mozilla.org/en-US/docs/Web/API/Trusted_Types_API |
| S-24 | TanStack Start security update: CVE-2026-102989 | TanStack, Tanner Linsley | 2026-09-30 | not shown | 2026-12-01 | T1 (vendor primary source for its own product) | all rights reserved (2026 TanStack LLC) | https://tanstack.com/blog/tanstack-start-security-update-cve-2026-102989 |
| S-25 | nextjs.org llms.txt (blog index and support policy summary) | Vercel, Next.js team | not shown | newest entry 2026-11-17 | 2026-12-01 | T1 | not stated (framework code MIT) | https://nextjs.org/llms.txt |
| S-26 | React CHANGELOG.md | Meta, React team | per entry | newest entry 19.3.0 | 2026-12-01 | T1 | MIT (repository) [not checked for docs text] | https://github.com/facebook/react/blob/main/CHANGELOG.md |
| S-27 | Vite CHANGELOG.md (packages/vite) | Vite team | per entry | 8.4.0 entry dated 2026-11-26 | 2026-12-01 | T1 | MIT (repository) [not checked for docs text] | https://github.com/vitejs/vite/blob/main/packages/vite/CHANGELOG.md |
| S-28 | Tailwind CSS CHANGELOG.md | Tailwind Labs | per entry | 4.3.5 entry dated 2026-11-06 | 2026-12-01 | T1 | MIT (repository) [not checked for docs text] | https://github.com/tailwindlabs/tailwindcss/blob/main/CHANGELOG.md |
