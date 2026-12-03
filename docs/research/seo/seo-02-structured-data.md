---
title: Structured data for Google rich results, 2023-2026 status and required properties
topic: schema.org markup as used by Google Search; deprecations; reviews; missing data
file: seo-02-structured-data.md
covers: supported versus retired rich result types, FAQ and HowTo history, 2025-2026 simplification, Organization, LocalBusiness, Product, Article, BreadcrumbList, Event, Review and AggregateRating, self-serving and fake reviews, handling missing data
not_here: indexing and snippets (seo-01), hreflang and Business Profile (seo-03), whether structured data helps AI features (seo-04), validation tools (seo-05)
window: 2023-12-01..2026-12-01
generated: 2026-12-01
source_count: 12
---

## Summary

- Structured data makes a page eligible for specific Google features; it guarantees neither a rich result nor a ranking. Mark up only what is visible and true on the page.
- Google has steadily retired features: HowTo (2023), FAQ (limited 2023, gone from Search on 2026-05-07, documentation removed 2026-06-15), seven types in June 2025, practice problem and Dataset-in-Search in November 2025. Breadcrumb rich results show on desktop only since January 2025.
- Unused markup does not harm a page; there is no need to remove it, and no reason to add retired types for Google.
- Organization has no required properties; add what is true. Review snippets require author, item reviewed with name, and a rating value.
- Reviews of your own business marked up as LocalBusiness or Organization are self-serving and ineligible for stars. Since 2026-07-24 Google's guidelines explicitly prohibit fake or undisclosed incentivized reviews on the page or in the markup, with possible manual action.
- Plugin rule (absolute): when a value is unknown (price, rating, opening hours, dates, review count), omit the property. Never generate placeholder or plausible values to satisfy a validator.

## Findings

### SEO-101 Check the live list of supported features before adding any type
- **Rule:** Add a structured data type for Google only when the type appears in Google's current feature guide list; recheck the changelog at build and audit time.
- **Why:** Google removed features at a steady pace in the window; markup built from older tutorials often targets retired features.
- **When it flips:** Markup may still serve other consumers (other search engines, Dataset Search, social previews); Google states removal does not affect use of these types outside Google Search.
- **Values:** Retired or reduced in window: Book Actions announced for retirement June 2025 then kept because a feature still uses it (2025-11-05); Course Info, ClaimReview, Estimated Salary, Learning Video, Special Announcement, Vehicle Listing (announced 2025-06-12, documentation removed 2025-09-09 except ClaimReview); practice problem (deprecated 2025-11-05, documentation removed 2026-01-06); Dataset used only by Dataset Search, not Google Search (2025-11-05); FAQ (see SEO-102); sitelinks search box removed (2024-11-29).
- **Support/status:** Google feature status as of 2026-12-01.
- **Evidence:** S-01 (T1), S-02 (T1), S-03 (T1). verified.
- **Confidence:** high.
- **Reuse:** adapt.

### SEO-102 Do not add FAQPage or HowTo markup to gain a Google rich result
- **Rule:** Do not plan FAQ or HowTo markup as a Google visibility tactic; write visible Q&A or step content for users if it helps them.
- **Why:** HowTo rich results were removed from mobile and then desktop in September 2023; FAQ rich results were limited to authoritative government and health sites in August 2023, stopped appearing in Google Search on 2026-05-07, and Google removed the FAQ documentation on 2026-06-15.
- **When it flips:** Existing markup can stay; Google says unused structured data causes no problems. [inference] Other consumers may still read FAQPage; not verified in this session.
- **Values:** 2023-08-08 FAQ limited; 2023-09-13 HowTo gone on desktop; 2026-05-07 FAQ gone; 2026-06-15 FAQ docs removed.
- **Support/status:** deprecated in Google Search.
- **Evidence:** S-03 (T1, pre-window foundational for 2023 dates), S-01 (T1), S-04 (T1). verified.
- **Confidence:** high.
- **Reuse:** adapt.

### SEO-103 Mark up only content that is visible, true and on the same page
- **Rule:** Every value in the markup must correspond to content a user can see on that page and must be factually correct.
- **Why:** Google's structured data and review guidelines tie eligibility to the visible content; violations can lead to a structured data manual action, under which the markup is ignored.
- **When it flips:** Some Organization identifiers (for example tax or legal identifiers) are used behind the scenes and need not be prominent, but they must still be true.
- **Values:** none.
- **Support/status:** policy.
- **Evidence:** S-05 (T1), S-06 (T1). verified for reviews; general guidelines page not opened in this session.
- **Confidence:** medium.
- **Reuse:** summarise-only.

### SEO-104 Omit properties whose values you do not have
- **Rule:** When a required property for a feature is unknown, drop that feature's markup; when a recommended property is unknown, omit the property. Never invent values.
- **Why:** Google recommends adding properties "that apply"; Organization has no required properties at all. Fabricated values would violate SEO-103 and the plugin's truthfulness rule.
- **When it flips:** none. This is an absolute requirement (truthfulness).
- **Values:** none.
- **Support/status:** plugin principle aligned with Google policy.
- **Evidence:** S-07 (T1), S-06 (T1). verified.
- **Confidence:** high.
- **Reuse:** adopt (plugin rule).

### SEO-105 Organization: no required properties; add what disambiguates the entity
- **Rule:** On the home page or about page, add Organization (or the most specific subtype) with the true name, url, logo, sameAs profiles, contact details and identifiers you actually hold.
- **Why:** Google uses some properties to influence visual elements such as the logo and others behind the scenes for disambiguation (for example ISO 6523 and NAICS codes); merchants can also feed return policy and contact details to merchant panels.
- **When it flips:** For a business that receives customers at a place, use LocalBusiness subtypes in addition (SEO-106). Merchant-level return and shipping policies belong under Organization (2025 changes).
- **Values:** Required: none. Recommended (seen in source): address, logo, url, sameAs, telephone, email, contactPoint, taxID, vatID, iso6523Code, naics, hasMerchantReturnPolicy. Include country and area code in telephone.
- **Support/status:** active.
- **Evidence:** S-07 (T1), S-01 (T1). verified (extract).
- **Confidence:** high.
- **Reuse:** adapt.

### SEO-106 LocalBusiness: use the most specific subtype and never self-serve reviews
- **Rule:** For each physical location, add the most specific LocalBusiness subtype with name, address and only those details that are true (phone, opening hours, geo, url).
- **Why:** Google can show business details in knowledge panels and carousels; review and aggregateRating on LocalBusiness are recommended only for sites that capture reviews about other businesses.
- **When it flips:** Businesses without a public address (service-area businesses) should not publish a street address they hide elsewhere; see seo-03.
- **Values:** Required properties: not re-verified in this session (examples show name and address on every sample). Opening hours use English schema.org day values; "00:00" to "23:59" means open all day; "00:00" to "00:00" means closed all day.
- **Support/status:** active.
- **Evidence:** S-08 (T1), S-01 (T1). single-source for hours conventions.
- **Confidence:** medium; required-property table not opened.
- **Reuse:** adapt.

### SEO-107 Review and AggregateRating: required fields and eligibility
- **Rule:** Use Review or AggregateRating only on eligible item types (for example Product, Recipe, Book, SoftwareApplication, Event) and only with genuine reviews; nest under the reviewed item or use itemReviewed, not both.
- **Why:** Google requires a named reviewed item and rating values; it asks sites not to indicate the reviewed item in multiple ways (2025-11-12) and recommends accepting ratings only with a comment and author name (2025-01-15).
- **When it flips:** Your own business reviewed on your own site (LocalBusiness or Organization) is ineligible (SEO-108).
- **Values:** Review required: author, itemReviewed, itemReviewed.name, reviewRating, reviewRating.ratingValue. Recommended: datePublished, bestRating, worstRating. AggregateRating required: itemReviewed, itemReviewed.name, ratingValue, and ratingCount or reviewCount.
- **Support/status:** active.
- **Evidence:** S-06 (T1, extract), S-01 (T1). property list is single-source via extract; flag for re-check.
- **Confidence:** medium.
- **Reuse:** adapt.

### SEO-108 Never mark up self-serving, fake or undisclosed incentivized reviews
- **Rule:** Do not add review markup for your own business; do not publish or mark up reviews that are fake or incentivized without disclosure.
- **Why:** Since 2019 Google does not show stars when the reviewed entity controls the reviews (LocalBusiness and Organization). On 2026-07-24 Google added a guideline against fake or undisclosed incentivized reviews on the page or in the markup, under a warning that violations may lead to manual action.
- **When it flips:** Product reviews collected on your own store are not self-serving in Google's sense. Third-party review aggregators reviewing other businesses can be eligible.
- **Values:** none.
- **Support/status:** policy; manual action possible.
- **Evidence:** S-09 (T1, pre-window foundational, still current), S-01 (T1), S-06 (T1). verified.
- **Confidence:** high.
- **Reuse:** adapt.

### SEO-109 Product: pick product snippet or merchant listing markup by page type
- **Rule:** Use product snippet markup for pages that review or describe products; use merchant listing markup for pages where the product can be bought; put Product markup in the initial HTML when possible.
- **Why:** Google split Product documentation into these two paths in 2024 and recommends initial-HTML Product markup for shopping results; it added sale-duration guidance (validFrom, validThrough, priceValidUntil), Product.category, hasAdultConsideration and Certification in the window.
- **When it flips:** If price, availability or shipping data are not reliably current, do not mark them up; stale prices conflict with the truthfulness rule.
- **Values:** Required properties per path: not re-verified in this session. MerchantReturnPolicy requires returnPolicyCountry (2025-03-14).
- **Support/status:** active.
- **Evidence:** S-01 (T1). single-source (changelog).
- **Confidence:** medium.
- **Reuse:** summarise-only.

### SEO-110 Article: optional markup, add timezone to dates
- **Rule:** Add Article (or NewsArticle, BlogPosting) with headline, images, dates and author only when these are true; include a timezone in datePublished and dateModified.
- **Why:** Google added a timezone reminder in October 2023 and explains what happens if it is missing.
- **When it flips:** Do not change dates without substantive changes (Google's helpful content guidance, not opened here).
- **Values:** Required properties: not re-verified (Google has historically listed none; confirm).
- **Support/status:** active.
- **Evidence:** S-01 (T1). single-source.
- **Confidence:** low; Article page not opened.
- **Reuse:** summarise-only.

### SEO-111 BreadcrumbList: mirror the real navigation path; expect desktop-only display
- **Rule:** Mark up the same breadcrumb trail users see, from general to specific.
- **Why:** Breadcrumbs appear only on desktop results since 2025-01-22 because truncation made them less useful on mobile.
- **When it flips:** If the site has no visible breadcrumb, add the visible one first or skip the markup.
- **Values:** Required properties: not re-verified (commonly itemListElement with ListItem position, name, item).
- **Support/status:** active, desktop only.
- **Evidence:** S-01 (T1). single-source.
- **Confidence:** medium.
- **Reuse:** summarise-only.

### SEO-112 Event: only real, publicly bookable events at a physical place
- **Rule:** Use Event markup only for events held at a physical location and bookable by the general public, one event per unique URL, with accurate name, start date and location.
- **Why:** Google removed online-event properties and added eligible and ineligible examples on 2025-06-05; it forbids promoting non-events (for example travel packages) as events.
- **When it flips:** Online-only events are not eligible for the Google event experience.
- **Values:** Each event must accurately describe name, startDate and location; each event needs its own leaf URL.
- **Support/status:** active; availability by country.
- **Evidence:** S-01 (T1), S-10 (T1). verified (extract).
- **Confidence:** medium.
- **Reuse:** adapt.

## Conflicts

| Claim | Position A + sources | Position B + sources | Better supported and why |
|---|---|---|---|
| FAQ markup helps visibility | Practitioner and AI-search advice recommends FAQPage to help AI parse content (reported in trade coverage of the deprecation; not opened) | Google retired FAQ rich results and says structured data is not required for its generative AI features and needs no special schema (S-01, S-11) | Google's position for Google Search; for other engines there is no primary evidence in this session. |
| Book Actions retired | Listed among the June 2025 retirements (S-02) | Deprecation banner removed 2025-11-05 because a feature still uses the markup (S-01) | S-01 (newer). |

## Popular but unsupported

- "Add review stars to your homepage with Organization schema": ineligible as self-serving (S-09).
- "FAQ schema gets you an accordion in Google": not since 2026-05-07 (S-01).
- "More schema equals higher rankings": Google says structured data affects eligibility for features, not rankings; the June 2025 removals were stated not to affect ranking (S-02).
- "Fill every recommended property, use defaults if unknown": contradicts Google's "properties that apply" guidance and the plugin's no-invention rule.

## Open questions

- Required property tables for LocalBusiness, Product snippet, merchant listing, Article and BreadcrumbList: open each Google feature page and copy the "Required properties" tables.
- Whether Bing still shows FAQ-style or HowTo-style rich elements: search Bing Webmaster Guidelines.
- Whether schema.org still lists FAQPage unchanged and whether non-Google consumers use it: open https://schema.org/FAQPage.
- Exact list of review-eligible item types (count reported as 17 in third-party coverage): open the review snippet page.

## Sources

| S-ID | Title | Publisher/author | Published | Updated | Accessed | Tier | Licence | URL |
|---|---|---|---|---|---|---|---|---|
| S-01 | Latest documentation updates (changelog) | Google Search Central | rolling | 2026-11-27 | 2026-12-01, fetched | T1 | CC BY 4.0 | https://developers.google.cn/search/updates.md.txt |
| S-02 | Simplifying the search results page (structured data retirements) | Google Search Central blog | 2025-06-12 | 2025-09-08 update | 2026-12-01, search-tool page extract | T1 | CC BY 4.0 | https://developers.google.com/search/blog/2025/06/simplifying-search-results |
| S-03 | Changes to HowTo and FAQ rich results | Google Search Central blog | 2023-08-08 | 2023-09-14 | 2026-12-01, search-tool page extract | T1, pre-window (foundational: origin of the current FAQ/HowTo status) | CC BY 4.0 | https://developers.google.com/search/blog/2023/08/howto-faq-changes |
| S-04 | FAQ structured data (deprecation notice) | Google Search Central | n/a | deprecation notice 2026-05 | 2026-12-01, search-tool page extract (page since removed) | T1 | CC BY 4.0 | https://developers.google.com/search/docs/appearance/structured-data/faqpage |
| S-05 | Here's an update on our efforts to simplify the search results page | Google Search Central blog | 2025-11-05 | not shown | 2026-12-01, search-tool page extract | T1 | CC BY 4.0 | https://developers.google.com/search/blog/2025/11/update-on-our-efforts |
| S-06 | Review snippet (Review, AggregateRating) structured data | Google Search Central | not stated | 2026-07-24 guideline added | 2026-12-01, search-tool page extract | T1 | CC BY 4.0 | https://developers.google.com/search/docs/appearance/structured-data/review-snippet |
| S-07 | Organization structured data | Google Search Central | 2023-11-29 | 2024-08-26 intro update | 2026-12-01, search-tool page extract | T1 | CC BY 4.0 | https://developers.google.com/search/docs/appearance/structured-data/organization |
| S-08 | Local business structured data | Google Search Central | not stated | not shown | 2026-12-01, search-tool page extract | T1 | CC BY 4.0 | https://developers.google.com/search/docs/appearance/structured-data/local-business |
| S-09 | Making review rich results more helpful | Google Webmaster Central blog | 2019-09-16 | updated (date not shown) | 2026-12-01, search-tool page extract | T1, pre-window (foundational: still the governing self-serving rule) | CC BY 4.0 | https://developers.google.com/search/blog/2019/09/making-review-rich-results-more-helpful |
| S-10 | Event structured data | Google Search Central | not stated | 2025-06-05 content update | 2026-12-01, search-tool page extract | T1 | CC BY 4.0 | https://developers.google.com/search/docs/appearance/structured-data/event |
| S-11 | Optimizing your website for generative AI features on Google Search | Google Search Central | 2026-05-15 | 2026-07-10 | 2026-12-01, fetched | T1 | CC BY 4.0 | https://developers.google.com/search/docs/fundamentals/ai-optimization-guide |
| S-12 | Test your structured data | Google Search Central | not stated | not shown | 2026-12-01, search-tool page extract | T1 | CC BY 4.0 | https://developers.google.com/search/docs/appearance/structured-data |

Access note: "search-tool page extract" means the text was read from the search engine's extract of the official page itself. Re-open before quoting property tables.
