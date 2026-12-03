---
title: International targeting (hreflang, x-default, URL structures) and local presence (Business Profile, NAP)
topic: Multilingual and multi-regional sites; local businesses with and without a public address
file: seo-03-international-local.md
covers: hreflang methods and rules, x-default, language and region codes, URL structures per language and country, automatic redirects, Google Business Profile guidelines, name and address and phone consistency, service-area businesses
not_here: canonical and duplicate handling in general (seo-01), LocalBusiness and Organization markup (seo-02), local data in AI answers (seo-04), audit procedure (seo-05)
window: 2023-12-01..2026-12-01
generated: 2026-12-01
source_count: 7
---

## Summary

- Give each language or regional version its own URL and annotate the set with hreflang (HTML, HTTP header or sitemap: equivalent for Google, pick one). Every version lists itself and all the others; links that are not reciprocal are ignored.
- Use ISO 639-1 language codes, optionally followed by an ISO 3166-1 Alpha-2 region. Region alone is invalid; codes such as `es-419`, `EU`, `UN`, `UK` are not supported.
- Use `x-default` for the page shown when no language matches, ideally a language or country selector.
- Do not auto-redirect by guessed language or IP; Googlebot crawls mostly from the US without an Accept-Language header and may never see other versions. Offer visible links between versions instead.
- URL structure (ccTLD, subdomain, subdirectory) is an operational choice with documented trade-offs; Google does not recommend URL parameters for locales and ignores geo meta tags.
- Google uses visible content, not the `lang` attribute or the URL, to determine a page's language.
- In Business Profile, name, address, phone, hours and categories must match how the business exists in the real world. Service-area businesses without a storefront hide their address and declare a service area.
- Plugin rule: never invent an address, phone number, opening hours or location page for a place where the business does not operate.

## Findings

### SEO-201 Give each language version its own URL
- **Rule:** Serve each language or locale version at a distinct URL; do not switch language by cookie, browser setting or IP on a single URL.
- **Why:** Google may not find and crawl dynamically switched variants; Googlebot usually crawls from the US and sends no Accept-Language header.
- **When it flips:** Locale-adaptive pages (one URL, varying content) are possible but Google warns they may not be fully crawled (separate Google page, not opened here).
- **Values:** none.
- **Support/status:** n/a.
- **Evidence:** S-01 (T1, updated 2025-12-10). verified.
- **Confidence:** high.
- **Reuse:** adapt (CC BY 4.0).

### SEO-202 Annotate localized versions with complete, reciprocal hreflang sets
- **Rule:** On every version, list all versions including itself with fully qualified URLs; use one method only (HTML link elements, HTTP Link header, or sitemap).
- **Why:** If two pages don't both point to each other, Google ignores the tags; the three methods are equivalent and combining them adds maintenance cost without benefit.
- **When it flips:** If maintaining full sets is impractical, Google still processes the pairs that point to each other; prioritise reciprocal links between new versions and the original, dominant language version.
- **Values:** URLs must include the scheme (https://). Alternate URLs may be on other domains. In HTML, links must sit in a well-formed head; do not combine hreflang with other attributes such as media in one link element.
- **Support/status:** n/a.
- **Evidence:** S-02 (T1). verified.
- **Confidence:** high.
- **Reuse:** adapt.

### SEO-203 Use valid language and region codes
- **Rule:** Write `language` or `language-REGION` (for example `de`, `en-GB`, `de-ES`), or a script subtag such as `zh-Hant`.
- **Why:** Google supports only ISO 639-1 languages and ISO 3166-1 Alpha-2 regions; a region alone is read as a language (for example `be` is Belarusian).
- **When it flips:** none.
- **Values:** Unsupported examples given by Google: `es-419`; reserved codes `EU`, `UN`, `UK` have no effect. Values are case-insensitive; uppercase region is the ISO convention.
- **Support/status:** n/a.
- **Evidence:** S-02 (T1). verified.
- **Confidence:** high.
- **Reuse:** adapt.

### SEO-204 Point x-default at the selector or fallback page
- **Rule:** Add an `x-default` alternate that targets the page for users whose language matches no version, preferably a language or country selector or an auto-redirecting home.
- **Why:** Google designed x-default for selector pages; it needs no language code.
- **When it flips:** A site with one language only needs no hreflang at all [inference].
- **Values:** none.
- **Support/status:** n/a.
- **Evidence:** S-02 (T1). verified.
- **Confidence:** high.
- **Reuse:** adapt.

### SEO-205 Provide a generic language page when you have several regional variants
- **Rule:** When you have `en-IE`, `en-CA`, `en-AU` and similar, also provide a generic `en` page (which may be one of them).
- **Why:** Users of that language in unlisted regions need a target.
- **When it flips:** If variants differ only in trivial ways, consider whether separate regional pages are justified at all [inference]; near-identical pages in one language must still be annotated or they may be treated as duplicates.
- **Values:** none.
- **Support/status:** n/a.
- **Evidence:** S-02 (T1). verified.
- **Confidence:** high.
- **Reuse:** adapt.

### SEO-206 Keep hreflang and canonical consistent
- **Rule:** Make each localized page canonical to itself (or to a page in the same language); never canonicalize all languages to one language version.
- **Why:** Google prefers URLs inside an hreflang cluster as canonicals, and recommends picking a canonical in the same language or the best substitute language. Translated pages are only duplicates if the main content stays untranslated.
- **When it flips:** Same-language, near-identical regional duplicates (for example the same German text on a ccTLD and in a gTLD subfolder) should pick one preferred version and use canonical plus hreflang.
- **Values:** none.
- **Support/status:** n/a.
- **Evidence:** S-01, S-02 (T1), seo-01 S-04 (T1). verified.
- **Confidence:** high.
- **Reuse:** adapt.

### SEO-207 Do not auto-redirect by guessed language or IP; link the versions visibly
- **Rule:** Let users choose language and region through visible links on every page; do not redirect based on assumed language or IP location.
- **Why:** Such redirects can stop users and search engines from reaching all versions; IP location analysis is unreliable and Google does not vary crawler location to discover variants.
- **When it flips:** A one-time suggestion banner that does not block access is compatible with this rule [inference].
- **Values:** none.
- **Support/status:** n/a.
- **Evidence:** S-01 (T1). verified.
- **Confidence:** high.
- **Reuse:** adapt.

### SEO-208 Choose the URL structure by operational needs, not by rumoured ranking effects
- **Rule:** Use a ccTLD when a single country and strong separation justify extra domains; use subdomains or subdirectories on a generic domain when simplicity matters; avoid URL parameters for locales.
- **Why:** Google lists trade-offs: ccTLD gives clear geotargeting but costs more and targets one country; subdomains allow separate servers; subdirectories are easiest to maintain but harder to separate; parameters are not recommended.
- **When it flips:** Some ccTLDs (for example .io, .co, .me, .tv, .ai) are treated as generic; .eu and .asia are generic regional domains and do not geotarget.
- **Values:** Google ignores `geo.position`, `distribution` and other locational meta tags.
- **Support/status:** n/a.
- **Evidence:** S-01 (T1). verified.
- **Confidence:** high.
- **Reuse:** adapt.

### SEO-209 Make the page language obvious in the visible content
- **Rule:** Use one language for the main content and navigation of each page; avoid side-by-side translations.
- **Why:** Google determines language from visible content and does not use `lang` attributes or the URL for that purpose; translating only boilerplate around single-language content creates confusing duplicates.
- **When it flips:** Still set `lang` correctly for accessibility and assistive technology; it is required for users, just not used by Google for language detection [inference from accessibility practice; WCAG not opened in this session].
- **Values:** Use UTF-8 for localized URLs and escape them in links.
- **Support/status:** n/a.
- **Evidence:** S-01, S-02 (T1). verified.
- **Confidence:** high for the Google statement.
- **Reuse:** adapt.

### SEO-210 Represent the business on Business Profile exactly as it exists offline
- **Rule:** Use the real-world name as shown on signage, the precise address or service area, a phone number under the business's direct control, real customer-facing hours, and the fewest, most specific categories.
- **Why:** Google requires accuracy and may suspend profiles that add unnecessary information to the name (taglines, store codes, keywords, locations, phone numbers, URLs, hours).
- **When it flips:** Special characters or legal suffixes are allowed only with real-world proof that they are part of the name. Businesses with varied schedules (for example schools, venues, hotels, by-appointment only) should not provide hours.
- **Values:** One profile per business location; no P.O. boxes or remote mailboxes; virtual offices are ineligible; co-working offices only with signage, staff and customers during hours. Description: no links and no promotional or price content.
- **Support/status:** policy (Business Profile guidelines); violation can lead to suspension.
- **Evidence:** S-03 (T1). verified.
- **Confidence:** high.
- **Reuse:** link (Google Help content; licence not stated).

### SEO-211 Service-area business without a public address: hide the address, set a service area
- **Rule:** If the business travels to customers and does not receive them at its address, hide the address in Business Profile, declare the service area, and do not publish that address on the website either [inference for the website part].
- **Why:** Google allows one service-area profile for such businesses and states they should hide the business address (for example a plumber working from home).
- **When it flips:** Hybrid businesses that also receive customers at a staffed location may show the address and a service area. Separate locations with separate service areas and staff may each have a profile.
- **Values:** Service area should not extend beyond about 2 hours of driving time from the base (larger may be appropriate for some businesses). Up to 20 service areas can be set (help article, extract only). Businesses selling age-restricted goods (alcohol, cannabis, weapons) cannot be service-area businesses without a storefront.
- **Support/status:** policy.
- **Evidence:** S-03 (T1, fetched), S-04 (T1, extract). verified for the 2-hour value; single-source for the 20-area value.
- **Confidence:** high (address rule), medium (20 areas).
- **Reuse:** link.

### SEO-212 Keep name, address, phone and categories consistent where you control them
- **Rule:** Use the same business name, address and phone on the website, Business Profile and structured data; for chains, use the same name and the same core category in every location in a country.
- **Why:** Google's chain guidelines require name and category consistency; Google uses local addresses and phone numbers on pages as locale signals; Google states it can detect category information from the website and from mentions across the web.
- **When it flips:** Locations that genuinely use a different name on their storefront may use that name. Do not create location pages for places with no real presence (doorway-like pages, see spam policies in seo-04).
- **Values:** none.
- **Support/status:** policy (chains); signal (locale).
- **Evidence:** S-03 (T1), S-01 (T1). verified.
- **Confidence:** high for what Google states; no T1/T2 source quantifies a ranking effect of third-party directory consistency (see Popular but unsupported).
- **Reuse:** link.

### SEO-213 Feed local and product details to Google through Business Profile and Merchant Center
- **Rule:** When local visibility matters, keep Business Profile (and Merchant Center for products) current, because AI responses can show local business and product information.
- **Why:** Google's generative AI guide names Business Profile and Merchant Center feeds as ways to be visible in AI responses and other results.
- **When it flips:** A business without customer interaction in person is not eligible for a Business Profile.
- **Values:** none.
- **Support/status:** n/a.
- **Evidence:** S-05 (T1), S-03 (T1). verified.
- **Confidence:** high.
- **Reuse:** adapt.

## Conflicts

| Claim | Position A + sources | Position B + sources | Better supported and why |
|---|---|---|---|
| Does the `lang` attribute matter? | Google ignores `lang` and the URL for language detection (S-01, S-02) | Accessibility practice requires `lang` [not opened in this session] | Both: `lang` is for users and assistive technology, not for Google's language detection. Keep it correct. |
| Subdomain versus subdirectory ranking advantage | Practitioner content claims subdomains are treated as separate sites and lose authority (vendor blog in results, not opened) | Google documents only operational trade-offs, no ranking preference (S-01) | Google's documentation; the claim has no T1/T2 support found in this session. |

## Popular but unsupported

- "NAP citations in many directories are a key local ranking factor": no T1 or T2 source opened in this session quantifies it. Google asks for real-world consistency and mentions using web mentions for categories (S-03); the size of any ranking effect is unverified.
- "Keywords in the Business Profile name help ranking": explicitly prohibited and can lead to suspension (S-03).
- "hreflang `en-UK` targets the United Kingdom": `UK` is reserved and has no effect; use `en-GB` (S-02).
- "Geo meta tags help local targeting": ignored by Google (S-01).
- "Google uses hreflang to detect language": it uses algorithms on visible content (S-02).

## Open questions

- Current maximum number of service areas and the exact service-area help text: open support.google.com/business/answer/10514137 in full.
- Business eligibility and ownership guidelines (support.google.com/business/answer/13763036): not opened.
- Bing's international guidance (Bing ignores or uses `lang` and `content-language`?): open Bing Webmaster Guidelines.
- Locale-adaptive pages behaviour: open developers.google.com/search/docs/specialty/international/locale-adaptive-pages.

## Sources

| S-ID | Title | Publisher/author | Published | Updated | Accessed | Tier | Licence | URL |
|---|---|---|---|---|---|---|---|---|
| S-01 | Managing multi-regional and multilingual sites | Google Search Central | not stated | 2025-12-10 | 2026-12-01, fetched | T1 | CC BY 4.0 | https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites |
| S-02 | Tell Google about localized versions of your page | Google Search Central | not stated | not shown (2024-06-12 changelog edit) | 2026-12-01, fetched (markdown version) | T1 | CC BY 4.0 | https://developers.google.com/search/docs/specialty/international/localized-versions |
| S-03 | Guidelines for representing your business on Google | Google Business Profile Help | not stated | not shown | 2026-12-01, fetched | T1 | not stated (Google Help, all rights reserved by default) | https://support.google.com/business/answer/3038177?hl=en |
| S-04 | Manage your service-area business (set service area, hide address) | Google Business Profile Help | not stated | not shown | 2026-12-01, search-tool page extract | T1 | not stated | https://support.google.com/business/answer/10514137 |
| S-05 | Optimizing your website for generative AI features on Google Search | Google Search Central | 2026-05-15 | 2026-07-10 | 2026-12-01, fetched | T1 | CC BY 4.0 | https://developers.google.com/search/docs/fundamentals/ai-optimization-guide |
| S-06 | Edit your Business Profile (categories, phone, description length) | Google Business Profile Help | not stated | not shown | 2026-12-01, search-tool page extract | T1 | not stated | https://support.google.com/business/answer/3039617 |
| S-07 | Latest documentation updates (changelog; hreflang link-tag clarification 2024-06-12; multilingual cleanup 2025-06-11) | Google Search Central | rolling | 2026-11-27 | 2026-12-01, fetched | T1 | CC BY 4.0 | https://developers.google.cn/search/updates.md.txt |

Access note: S-06 states a 750-character limit for the business description field (extract only); it is not used as a finding value above. Re-open before reuse.
