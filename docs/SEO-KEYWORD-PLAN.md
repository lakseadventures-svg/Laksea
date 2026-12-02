# Lak Sea Adventures: keyword and AI-search plan

Prepared on 2 December 2026, for the Next.js rebuild on branch `nextjs-rebuild`.

## Where the data came from

- **Search demand:** Google India autocomplete (gl=in, hl=en), taken for 35 seed phrases on 2026-12-02. Autocomplete shows real queries people type, but it gives **no search volumes**. To get volumes, connect Google Search Console and Keyword Planner, or DataForSEO.
- **Site audit:** I checked every page's title, H1, FAQs and structured data, plus the page HTML served by the production build.
- **Method:** the claude-seo skills (`seo`, `seo-geo`). Google's own guidance is that optimising for AI answers *is* SEO: answer the question clearly, early, with facts, on a page that ranks.

## The story: what a searcher is trying to do

People looking for diving in Lakshadweep move through five questions. Each one should land on a page that answers it in the first paragraph:

1. **"Can I even do this?"** They search safety, non-swimmers and age limits. They should land on the price page and the beginner's guide.
2. **"How much will it cost?"** They search price, cost and "per person". They should land on the **new price page**.
3. **"Lakshadweep or somewhere else?"** They compare against Andaman, the Maldives and Goa. **This page doesn't exist yet** (phase 2).
4. **"How do I get there and what do I need?"** They search how to get there from Kochi, permits and the best time. They should land on the trip planner and travel tips.
5. **"Which dive, course or package?"** They search the Open Water course, packages and honeymoon trips. They should land on the course and package pages.

## Keyword map (one primary keyword per page)

| Search cluster (from autocomplete) | Page | Status |
|---|---|---|
| scuba diving lakshadweep, scuba diving in lakshadweep | `/` | Title retargeted |
| scuba diving lakshadweep price, price per person, cost, lakshadweep scuba diving cost | `/scuba-diving-lakshadweep-price` | **New page** |
| scuba diving in agatti island, agatti island scuba diving price | `/scuba-diving-in-agatti` | Title and description retargeted |
| scuba diving in lakshadweep age limit, non swimmers, is scuba diving safe in lakshadweep | price page (FAQ, age table) | Added |
| padi open water course india, open water certification india, padi course lakshadweep | Open Water course page | Title retargeted |
| lakshadweep package price, lakshadweep resorts agatti, lakshadweep homestay price | `/packages` and the package pages | Titles retargeted |
| lakshadweep honeymoon package, for couple | honeymoon package page | Title retargeted |
| how to reach lakshadweep from kochi, lakshadweep permit | `/trip-planner` | Title and description retargeted |
| lakshadweep best time to visit, scuba diving best time | complete diving guide | Already covered |
| lakshadweep vs andaman, lakshadweep or andaman which is better, vs maldives | (new article) | **Phase 2** |
| snorkeling lakshadweep price, kayaking in lakshadweep price | (new activity pages) | **Phase 2, needs prices** |
| bangaram island scuba / package, thinnakara island | best dive sites article | Phase 2: add a Bangaram and Thinnakara section |
| lakshadweep trip cost, lakshadweep trip budget | (new budget article) | **Phase 2** |
| lakshadweep permit cost, online, processing time | travel tips | Phase 2, **needs current permit rules confirmed** |

## Done in this pass (phase 1)

- **New price page** `/scuba-diving-lakshadweep-price`:
  - An answer-first paragraph (the passage AI answers quote).
  - Dive prices, a PADI course price table and package prices.
  - What's included, an age-limit table and 6 FAQs.
  - Structured data: `OfferCatalog` and breadcrumbs.
  - All prices come from the site's own data files, so they never drift.
  - Linked from the footer, `/llms.txt` and the sitemap.
- **Titles and descriptions retargeted** to real queries: home, Agatti, packages, the 3 package pages, trip planner and the Open Water course.
- **Organisation structured data:** added `priceRange`, `areaServed` and `knowsAbout`.
- **`/llms.txt`:** a plain-text site map for AI assistants (optional; Google ignores it), generated from site data.
- **Real 404s:** unknown URLs used to return HTTP 200 (soft 404s) because of Cache Components. They're switched off and every unknown URL now returns 404.

## Phase 2: content to write (needs facts from the business)

1. **"Lakshadweep vs Andaman for scuba diving"**: the highest-demand comparison. Needs honest, first-hand points: permits, crowds, visibility, cost, reach from Kochi, and the dive sites Lak Sea knows.
2. **Snorkelling and kayaking pages**: these activities are on the home page but have no prices online. Needs prices and durations.
3. **"Lakshadweep trip cost / budget"**: a worked example (flight from Kochi + permit + stay + dives). Needs current flight and permit figures.
4. **Permit section update**: recent news says permits moved online (epermit.utl.gov.in), with no sponsor or police clearance needed for Indian tourists. Confirm the rules and fees, then update the travel tips and trip planner.
5. **Bangaram and Thinnakara**: add a section to the best dive sites article.
6. **Fix the price conflict**: the Advanced Open Water course is ₹26,000 on the Agatti page and ₹27,000 in the course data and on the price page. Confirm which is right.

## Off-site (AI answers lean on these)

- Claim and complete the **Google Business Profile**; ask every diver for a review.
- Complete the **PADI dive centre listing** (hours, photos, link to the site).
- Post short dive clips on **YouTube** with the site linked. YouTube mentions correlate most strongly with AI citations.
- Get the founders' story (first female PADI instructor from Lakshadweep) covered by **PADI's blog and Kerala travel media**.

## How we'll know it's working

- In Search Console, impressions for "scuba diving lakshadweep price" and "agatti scuba diving" should rise within 4–8 weeks of launch.
- The price page should appear as a cited source in AI Overviews / AI Mode for "scuba diving in lakshadweep price per person".
- The Page indexing report should show **no soft 404s**.
