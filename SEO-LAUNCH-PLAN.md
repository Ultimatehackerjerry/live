# Ultimate Hacker Jerry – website launch & indexing plan (status)

Live site: https://ultimatehackerjerry.netlify.app/
Legend: DONE = changed in this code drop and tested locally · YOU = needs your Google/Netlify account · NEXT = ongoing work

## Phase 1 – Website foundation
| Item | Status | Notes |
|---|---|---|
| Review pages, navigation, mobile layout | DONE | Rendered the home, contact, hub and guide pages at 1280px and 390px. Floating buttons (AI chat left, live chat centre, WhatsApp right) fit without overlap down to 320px. |
| Broken links | DONE | Crawled the original 2,566 sitemap URLs (since consolidated to 166: 11 core pages, 5 hubs, 50 blog posts, 100 guides): every URL returns 200, each has exactly one H1 and a canonical tag. 70 distinct internal links from the key pages all resolve. |
| Technical fixes | DONE | Search-result URLs (`?q=`) are `noindex` and canonicalised to the hub; `?page=N` self-canonicalises; 404s are `noindex`; HSTS header added. |
| Domain and HTTPS | DONE / YOU | Netlify serves HTTPS. All canonicals use `SITE_URL` (default the netlify.app address). **If you attach a custom domain, set `SITE_URL` to it** so canonicals and sitemaps use the right address, then re-verify it in Search Console as a new property. |
| Contact number hidden | DONE | The business number is no longer in any page, schema or chat reply. WhatsApp is reached through `/whatsapp` (redirect), so the number is not in the page source either. |
| Contact form → email | DONE / YOU | Enquiries are stored in the database **and** emailed to ultimateHjerry@hackermail.com. **Email only sends once `RESEND_API_KEY` is set** (see README). Not yet tested against the live Resend service. |
| Live chat | DONE | tawk.to loads on every page with a floating "Live chat" launcher at bottom centre. |

## Phase 2 – SEO setup
| Item | Status | Notes |
|---|---|---|
| SEO titles and meta descriptions | DONE | Every one of the 2,566 pages now has a unique title and unique meta description (before: only 90 distinct descriptions; 25 duplicate guide titles). |
| H1/H2 structure | DONE | One H1 per page (checked on all 2,566); article sections are H2. |
| Internal linking | DONE | Breadcrumbs on all pages; every guide links to 4 related guides; every blog post links to 3 more posts. |
| Schema markup | DONE | Organization/ProfessionalService + WebSite (home), ContactPage, BreadcrumbList, Article (guides/blog). No phone number, no invented dates or ratings. |
| sitemap.xml and robots.txt | DONE | `/sitemap.xml` is an index of 7 sitemaps (core pages, blog, one per 500-guide library). `/robots.txt` blocks `/api/`, `/whatsapp` and `?q=` URLs and points to the sitemap. |
| Keyword research | NEXT | See "Keyword map" below. It is a starting map built from your services, **not search-volume data**; confirm volumes in Search Console (Performance → Queries) once it has data. |

## Phase 3 – Google indexing (needs your Google account)
Verification is installed two ways: the meta tag (primary, on every page) and the HTML file `/google4dd8e66bfcb75d53.html` (backup).
1. **YOU** Deploy this code to Netlify, then confirm `https://ultimatehackerjerry.netlify.app/google4dd8e66bfcb75d53.html` shows `google-site-verification: google4dd8e66bfcb75d53.html`.
2. **YOU** Search Console → add a *URL-prefix* property for `https://ultimatehackerjerry.netlify.app/` → Verify (either method).
3. **YOU** Sitemaps → submit `sitemap.xml`. **Recommendation:** at first, submit `sitemaps/pages.xml` and `sitemaps/blog.xml` only; add the five guide sitemaps in step 6 once quality is reviewed (see risk note below).
4. **YOU** URL Inspection → Test live URL → Request indexing for the priority pages, in this order: `/`, `/services`, `/contact`, `/private-investigator`, `/crypto-investigations`, `/asset-tracing`, `/hire-a-hacker`, `/blog`, `/about`. (Google limits manual requests to roughly 10 a day.)
5. **YOU** Check Pages → "Why pages aren't indexed" after 7–14 days.

## Phase 4 – Ranking growth
- **NEXT** Track weekly in Search Console: impressions, clicks, average position, per page and query.
- **NEXT** Improve pages that get impressions but few clicks (title/description), and pages stuck at positions 8–20 (add depth, examples, internal links).
- **NEXT** Publish original, specific content on the money pages. Add real case-style explainers, FAQs and, when you have them, genuine client-approved testimonials.

### Keyword map (starting point – verify volumes in Search Console)
| Page | Primary intent | Candidate keywords |
|---|---|---|
| `/` | Brand + core services | ultimate hacker jerry; UK cybersecurity consultancy; digital forensics UK |
| `/crypto-investigations` | Crypto loss help | cryptocurrency tracing UK; crypto fraud investigation; blockchain forensics |
| `/asset-tracing` | Asset tracing | asset tracing UK; lawful asset tracing; tracing hidden assets |
| `/hire-a-hacker` | Commission authorised testing | ethical hacker UK; penetration testing services UK; hire a penetration tester |
| `/private-investigator` | Digital investigations | digital private investigator UK; digital evidence investigation |
| `/services` | Service comparison | vulnerability assessment; web application security testing; incident response UK |

### Scaled, templated guides – addressed
The 2,500 templated guides were consolidated into 100 topic guides (20 per library). The 2,500 old URLs 301-redirect to them and the sitemaps list only the 100 new URLs plus core pages and blog. Remaining task (NEXT): the 100 guides are still short and partly shared wording. Rewrite the ones closest to your services with original, expert detail (examples, checklists, FAQs) and, in Search Console, submit the updated sitemaps and use Validate Fix / request re-crawl for the hubs.
