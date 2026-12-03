# Duplicate-content clean-up

## Problem
`netlify/server/editorial.js` generated 2,500 guide pages: 5 libraries x 20 topics x 25 sectors. Within a topic, pages shared the same title pattern and almost all body text; only a sector name and one phrase changed.

## Fix
- 2,500 guides -> 100 topic guides (20 per library). Slugs are now the topic only, e.g. `/hire-a-hacker/scoping-a-vulnerability-assessment`.
- Each guide has a "How this applies in different sectors" section with 5 sector notes (a different set per guide), so sector keywords stay without 25 near-copies.
- All 2,500 old URLs 301-redirect to their topic guide (`legacyRedirects`, handled in `netlify/server/index.ts`). Verified: every old URL is covered, every target exists.
- Sitemaps now list only the new URLs (166 in total including core pages, hubs and 50 blog posts).
- "Related guides" now links to neighbouring topics in the same library.
- Docs (README, AGENTS, SEO plan) updated.

## Original long-form content (second pass)
- Every one of the 100 guides now has its own written article in `netlify/server/content/` (10 files, 10 guides each). Each has an intro, three topic sections, a practical checklist, two FAQs and a unique meta description.
- Length: 444-547 words per page including headings (verified by script). All 100 intros and meta descriptions are distinct.
- Each page also keeps a short "How this applies in different sectors" section (5 sector notes, a different set per guide) and the shared "How we can assist" and "Why choose us" blocks, roughly 130 words of the total.
- To edit a guide, change its entry in the matching content file (keyed by the `a` title, which must match the guide title). The page layout is built in `netlify/server/editorial.js`.

## Not changed
Core pages, blog, community/quote features, database, chat, styling and verification files.

## Still to do (needs your expertise)
The articles are general, practical guidance. Have a qualified person review them (especially the legal references and anything about UK law) and add your own case examples, service details and contact calls to action where you want them.

## GitHub Pages version
- `build-static.mjs` renders every page to plain HTML (166 pages, 100 unique guides, 50 blog posts), 2,502 redirect pages for retired URLs, `404.html`, `robots.txt` and sitemaps, then checks every internal link.
- `.github/workflows/pages.yml` builds and deploys on every push to `main`.
- `static/site.js` replaces the server-dependent script (menu and client-side search only).
