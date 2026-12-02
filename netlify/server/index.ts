import type { Config, Context } from '@netlify/server';
import { createHash } from 'node:crypto';
import { and, desc, eq, lt, sql } from 'drizzle-orm';
import { blog, collections, library } from './editorial.js';
import { articleSchema, articleView, breadcrumbSchema, contactCards, communityForm, home, layout, listing, organisationSchema, pageHero, quoteForm, serviceCards, services, siteUrl, whatsappTarget } from './views.js';
import { robotsTxt, sitemapFiles, sitemapIndex } from './seo.js';
import { notifyLead } from './notify.js';

export const config: Config = { path: '/*', excludedPath: ['/assets/*', '/google4dd8e66bfcb75d53.html', '/__forms.html'] };

const information: Record<string, [string, string, string]> = {
  '/about': ['About', 'Meet the UK GreyHat Security consultancy behind Ultimate Hacker Jerry: how we agree authorisation, work from verifiable evidence and report honestly.', '<h2>How we work</h2><p>Ultimate Hacker Jerry provides GreyHat Security services. We agree goals and authorisation before starting, work from verifiable evidence and explain uncertainties alongside our findings.</p>'],
  '/cyber-intelligence': ['Cyber Intelligence', 'Defensive security context for decisions about your own organisation.', '<h2>Turn observations into decisions</h2><p>We review authorised information, document relevant indicators at a high level and turn findings into defensive priorities. We do not offer covert monitoring, private account access or surveillance of individuals.</p>'],
  '/offshore-legal-experts': ['Offshore Legal Experts', 'Technical evidence support when an investigation crosses borders.', '<h2>Support for your legal advisers</h2><p>We can organise technical records and document their origin for review by independently qualified counsel. We do not provide legal advice, represent you or claim partnerships with particular law firms.</p>'],
  '/tracing-methods': ['Tracing Methods', 'Understand what asset and cryptocurrency tracing can establish.', '<h2>Build a supported chronology</h2><p>We compare records you are authorised to provide with lawful public sources, document timestamps and references, and distinguish verified observations from inference. Tracing does not transfer control of funds or guarantee recovery.</p><p><a href="/asset-tracing">Explore asset tracing</a> · <a href="/crypto-investigations">Explore crypto investigations</a></p>'],
  '/help': ['Help / Support', 'Get help choosing a service or preparing an enquiry.', '<h2>What should I send first?</h2><p>Tell us the service you need and a high-level description. Do not include credentials, wallet recovery phrases or sensitive case files. We can agree a suitable way to handle evidence after scoping.</p><h2>Can you guarantee recovery?</h2><p>No. We can document evidence and discuss available next steps, but recovery depends on circumstances beyond our control.</p><h2>When are you open?</h2><p>Opening hours are not published. Email or message us on WhatsApp to check availability.</p><p><a href="/contact">Contact our team</a></p>'],
  '/terms': ['Terms & Conditions', 'Website use and engagement boundaries.', '<h2>Website information</h2><p>Our guides are general information, not legal or financial advice. They are not an assurance of the outcome of your case.</p><h2>Engagements</h2><p>An enquiry does not create an engagement. Work requires agreed terms, a defined scope and documented permission. We do not guarantee attribution, tracing or recovery outcomes.</p><h2>Community submissions</h2><p>Submit only material you have permission to publish. Do not include confidential information, personal details about others, harassment or instructions for unauthorised activity. We may decline or remove submissions.</p>'],
  '/privacy': ['Privacy Policy', 'How this website handles information you choose to share.', '<h2>Enquiries and community submissions</h2><p>We use your name, email, phone, company and service selection to review and respond to your enquiry. Contact details from enquiries are not published. Approved community posts and comments display your chosen public name and submission.</p><h2>AI chat and abuse prevention</h2><p>Support questions are sent to an AI service to identify the topic. Quote form fields, including the guided chat quote intake, are stored separately and are not sent to the AI model. Do not send credentials, case evidence or personal details in the general chat. This site uses limited-duration request counters to help prevent abuse.</p><h2>Live chat and email delivery</h2><p>Our live chat is provided by tawk.to, which processes the messages and technical details you choose to send through it under its own privacy policy. Quote enquiries are stored in our database and forwarded to our team by email through a transactional email provider. Please do not share credentials, recovery phrases or case evidence in chat or the enquiry form.</p><h2>Contact and external services</h2><p>WhatsApp is a separate service. Contact <a href="mailto:ultimateHjerry@hackermail.com">ultimateHjerry@hackermail.com</a> with privacy questions or to request removal of a submission.</p>'],
};

const reply = (payload: object, status = 200) => Response.json(payload, { status, headers: { 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' } });
type Seo = { path?: string; canonical?: string; noindex?: boolean; type?: string; schema?: object[] };
// Live chat (tawk.to) needs these origins. Everything else stays locked to this site.
const tawk = 'https://*.tawk.to';
const csp = [
  "default-src 'self'",
  `script-src 'self' ${tawk} https://cdn.jsdelivr.net`,
  `style-src 'self' 'unsafe-inline' https://fonts.googleapis.com ${tawk} https://cdn.jsdelivr.net`,
  `font-src 'self' https://fonts.gstatic.com ${tawk} data:`,
  `img-src 'self' data: blob: ${tawk} https://*.tawkcdn.com https://tawk.link https://s3.amazonaws.com https://cdn.jsdelivr.net`,
  `connect-src 'self' ${tawk} wss://*.tawk.to`,
  `frame-src ${tawk}`,
  `media-src ${tawk} https://*.tawkcdn.com`,
  "worker-src 'self' blob:",
  "object-src 'none'", "base-uri 'none'", "frame-ancestors 'none'", `form-action 'self' ${tawk}`,
].join('; ');
const html = (title: string, body: string, description?: string, status = 200, seo: Seo = {}) => new Response(layout(title, body, description, status >= 400 ? { ...seo, noindex: true } : seo), {
  status,
  headers: {
    'Content-Type': 'text/html; charset=utf-8', 'X-Content-Type-Options': 'nosniff', 'Referrer-Policy': 'strict-origin-when-cross-origin',
    'Strict-Transport-Security': 'max-age=31536000; includeSubDomains', 'Content-Security-Policy': csp,
  },
});
const xmlResponse = (body: string) => new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8', 'Cache-Control': 'public, max-age=3600', 'X-Content-Type-Options': 'nosniff' } });

class Invalid extends Error {}
function field(data: Record<string, unknown>, key: string, min: number, max: number) {
  const value = data[key];
  if (typeof value !== 'string' || value.trim().length < min || value.trim().length > max) throw new Invalid(`Please check the ${key} field.`);
  return value.trim();
}

async function requestData(request: Request): Promise<Record<string, unknown>> {
  const type = request.headers.get('content-type')?.split(';')[0];
  if (!request.body || (type !== 'application/json' && type !== 'application/x-www-form-urlencoded')) throw new Invalid('Unsupported submission format.');
  const reader = request.body.getReader();
  const decoder = new TextDecoder();
  let text = '';
  let length = 0;
  while (true) {
    const { value, done } = await reader.read();
    if (done) break;
    length += value.byteLength;
    if (length > 64000) {
      await reader.cancel();
      throw new Invalid('This submission is too long.');
    }
    text += decoder.decode(value, { stream: true });
  }
  text += decoder.decode();
  try {
    const parsed = type === 'application/json' ? JSON.parse(text) : Object.fromEntries(new URLSearchParams(text));
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) throw new Error();
    return parsed;
  } catch { throw new Invalid('Invalid submission.'); }
}

async function api(request: Request, context: Context, url: URL, path: string) {
  const limits: Record<string, number> = { '/api/chat': 24, '/api/lead': 4, '/api/post': 4, '/api/comment': 10 };
  if (!Object.hasOwn(limits, path)) return reply({ message: 'Not found.' }, 404);
  if (request.method !== 'POST') return reply({ message: 'Method not allowed.' }, 405);
  const nativeForm = request.headers.get('content-type')?.startsWith('application/x-www-form-urlencoded');
  const send = (message: string, status = 200) => nativeForm ? html('Submission', `${pageHero(status < 400 ? 'Submission received' : 'Submission not received', message)}<div class="wrap section"><a class="text-link" href="${path === '/api/lead' ? '/contact' : '/blog'}">Go back</a></div>`, undefined, status) : reply({ message }, status);
  if (request.headers.get('origin') !== url.origin && request.headers.get('sec-fetch-site') !== 'same-origin') return send('This request must come from this website.', 403);
  try {
    const data = await requestData(request);
    if (data.website) throw new Invalid('Submission could not be accepted.');
    const { db } = await import('../../db/index');
    const { comments, posts, leads, quota } = await import('../../db/schema');
    const bucket = Math.floor(Date.now() / 3600000);
    const identity = context.ip || 'unknown';
    const key = createHash('sha256').update(`${bucket}:${path}:${identity}`).digest('hex');
    const [usage] = await db.insert(quota).values({ key, count: 1, expiresAt: new Date((bucket + 1) * 3600000) }).onConflictDoUpdate({ target: quota.key, set: { count: sql`${quota.count} + 1` }, setWhere: lt(quota.count, limits[path]) }).returning({ count: quota.count });
    if (!usage) return send('Too many requests. Please try again later.', 429);
    if (usage.count === 1) await db.delete(quota).where(lt(quota.expiresAt, new Date()));
    if (path === '/api/chat') {
      const message = field(data, 'message', 1, 850);
      const { chat } = await import('./support.js');
      return reply(await chat(message));
    }
    if (path === '/api/lead') {
      const service = field(data, 'service', 1, 24);
      const name = field(data, 'name', 1, 100);
      const email = field(data, 'email', 3, 254);
      const phone = field(data, 'phone', 7, 35);
      const company = field(data, 'company', 1, 120);
      if (service !== 'other' && !services.some(([key]) => key === service)) throw new Invalid('Choose a service.');
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new Invalid('Enter a valid email address.');
      if (!/^[+\d(). -]+$/.test(phone) || phone.replace(/\D/g, '').length < 7) throw new Invalid('Enter a valid phone number.');
      await db.insert(leads).values({ service, name, email, phone, company });
      const serviceLabel = services.find(([key]) => key === service)?.[1] ?? 'Other / not sure';
      await notifyLead({ name, email, phone, company }, serviceLabel, url.origin);
      return send('Thanks, we received your enquiry. Our team will review it and follow up by email.', 201);
    }
    const author = field(data, 'author', 1, 60);
    if (path === '/api/post') {
      await db.insert(posts).values({ author, title: field(data, 'title', 1, 120), body: field(data, 'body', 30, 5000) });
      return send('Thanks. Your post has been submitted for review.', 201);
    }
    const article = field(data, 'article', 1, 160);
    const communityId = visitorPostId(article);
    if (!blog.some((item) => item.slug === article)) {
      if (!communityId) return send('Blog post not found.', 404);
      const [published] = await db.select({ id: posts.id }).from(posts).where(and(eq(posts.id, communityId), eq(posts.published, true))).limit(1);
      if (!published) return send('Blog post not found.', 404);
    }
    await db.insert(comments).values({ author, article, body: field(data, 'body', 3, 1500) });
    return send('Thanks. Your comment has been submitted for review.', 201);
  } catch (error) {
    if (error instanceof Invalid) return send(error.message, 400);
    return send('We couldn’t process this right now. Please try again later.', 503);
  }
}

const visitorPostId = (slug: string) => /^community-[1-9]\d{0,9}$/.test(slug) && Number(slug.slice(10)) <= 2147483647 ? Number(slug.slice(10)) : null;
const collectionItems = new Map(collections.map((group) => [group.slug, new Map(library.get(group.slug)!.map((item) => [item.slug, item]))]));
const archive = new Map(blog.map((item) => [item.slug, item]));
const content = (body: string) => `<div class="wrap section">${body}</div>`;
// Meta descriptions: keep to ~155 characters, cut on a word boundary.
const clip = (text: string, max = 157) => text.length <= max ? text : `${text.slice(0, max).replace(/\s+\S*$/, '').replace(/[.,;:–-]+$/, '')}…`;
// A few guide titles exist in two libraries; add the library name to their <title> so every page title is unique.
const titleCounts = new Map<string, number>();
for (const group of collections) for (const item of library.get(group.slug)!) titleCounts.set(item.title, (titleCounts.get(item.title) || 0) + 1);
const sharedTitles = new Set([...titleCounts].filter(([, count]) => count > 1).map(([title]) => title));
const sitemapXml = sitemapFiles(collections, library, blog);
const positions = new Map(collections.map((group) => [group.slug, new Map(library.get(group.slug)!.map((item, index) => [item.slug, index]))]));
const relatedGuides = (groupSlug: string, slug: string) => {
  const list = library.get(groupSlug)!;
  const index = positions.get(groupSlug)!.get(slug)!;
  const scenarios = 25, angles = list.length / scenarios, angle = Math.floor(index / scenarios), scenario = index % scenarios;
  const pick = [angle * scenarios + (scenario + 1) % scenarios, angle * scenarios + (scenario + scenarios - 1) % scenarios, ((angle + 1) % angles) * scenarios + scenario, ((angle + angles - 1) % angles) * scenarios + scenario];
  return [...new Set(pick)].filter((i) => i !== index).map((i) => ({ href: `/${groupSlug}/${list[i].slug}`, title: list[i].title }));
};
const relatedPosts = (slug: string) => { const at = blog.findIndex((item) => item.slug === slug); return at < 0 ? [] : [1, 2, 3].map((step) => blog[(at + step) % blog.length]).map((item) => ({ href: `/blog/${item.slug}`, title: item.title })); };
const listingSeo = (path: string, params: URLSearchParams, name: string): Seo => {
  const page = Math.max(1, parseInt(params.get('page') || '1', 10) || 1);
  const crumbs = breadcrumbSchema([['Home', '/'], [name, path]]);
  if ((params.get('q') || '').trim()) return { path, canonical: path, noindex: true, schema: [crumbs] };
  return { path, canonical: page > 1 ? `${path}?page=${page}` : path, schema: [crumbs] };
};
const notFound = () => html('Page not found', `${pageHero('Page not found', 'That page may have moved or does not exist.')}${content('<p><a href="/services">Explore our services</a> or <a href="/blog">visit the blog</a>.</p>')}`, undefined, 404);

export default async function handler(request: Request, context: Context) {
  const url = new URL(request.url);
  const path = url.pathname.replace(/\/+$/, '') || '/';
  if (path.startsWith('/api/')) return api(request, context, url, path);
  if (!['GET', 'HEAD'].includes(request.method)) return new Response('Method not allowed', { status: 405 });
  if (path === '/google4dd8e66bfcb75d53.html') return new Response('google-site-verification: google4dd8e66bfcb75d53.html', { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
  if (path === '/robots.txt') return new Response(robotsTxt(), { headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=3600' } });
  if (path === '/sitemap.xml') return xmlResponse(sitemapIndex([...sitemapXml.keys()]));
  const sitemapMatch = path.match(/^\/sitemaps\/([a-z-]+)\.xml$/);
  if (sitemapMatch && sitemapXml.has(sitemapMatch[1])) return xmlResponse(sitemapXml.get(sitemapMatch[1])!);
  if (path === '/whatsapp') return new Response(null, { status: 302, headers: { Location: whatsappTarget, 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex, nofollow' } });
  if (path === '/') return html('', home(blog), undefined, 200, { path: '/', schema: [organisationSchema()] });
  if (['/priviate-investigator', '/private-investigators'].includes(path) || path.toLowerCase() === '/private-investigator' && path !== '/private-investigator') return Response.redirect(new URL('/private-investigator', url), 301);
  if (path === '/services') return html('Services', `${pageHero('Security & investigation services', 'Authorised assessments, digital forensics and lawful tracing with clear scope and practical next steps.')}${content(serviceCards())}`, 'Authorised penetration testing, web application security, digital forensics, incident response, cryptocurrency tracing and asset tracing from a UK consultancy.', 200, { path: '/services', schema: [breadcrumbSchema([['Home', '/'], ['Services', '/services']])] });
  if (path === '/contact') return html('Contact', `${pageHero('Contact our team', 'Tell us what you need to resolve. Please leave passwords, recovery phrases and case evidence out of your first message.')}${content(`${contactCards}<section id="enquiry" class="form-block"><p class="eyebrow">CONFIDENTIAL ENQUIRIES</p><h2>Submit Case</h2>${quoteForm}</section>`)}`, 'Email Ultimate Hacker Jerry or message us on WhatsApp, or request a confidential quote for security testing, digital forensics or lawful tracing.', 200, { path: '/contact', schema: [{ '@context': 'https://schema.org', '@type': 'ContactPage', name: 'Contact Ultimate Hacker Jerry', url: `${siteUrl}/contact`, about: { '@id': `${siteUrl}/#organization` } }, breadcrumbSchema([['Home', '/'], ['Contact', '/contact']])] });
  if (Object.hasOwn(information, path)) {
    const [title, intro, body] = information[path];
    return html(title, `${pageHero(title, intro, undefined, [[title, path]])}<div class="wrap section article-body">${body}</div>`, intro, 200, { path, schema: [breadcrumbSchema([['Home', '/'], [title, path]])] });
  }
  const [, section, slug, extra] = path.split('/');
  if (extra !== undefined || slug === '') return notFound();
  const group = collections.find((item) => item.slug === section);
  if (group) {
    if (!slug) return html(group.name, `${pageHero(group.name, group.intro, 'KNOWLEDGE LIBRARY')}${content(listing(library.get(group.slug)!, `/${section}`, url.searchParams))}`, group.intro, 200, listingSeo(`/${section}`, url.searchParams, group.name));
    const item = collectionItems.get(section)?.get(slug);
    return item ? html(sharedTitles.has(item.title) ? `${item.title} | ${group.name}` : item.title, articleView(item, `/${section}`, group.name, null, relatedGuides(section, slug)), clip(`${group.name} guide: ${item.title}. ${item.summary}`), 200, { path: `/${section}/${slug}`, type: 'article', schema: [articleSchema(item, `/${section}/${slug}`, group.name), breadcrumbSchema([['Home', '/'], [group.name, `/${section}`], [item.title, `/${section}/${slug}`]])] }) : notFound();
  }
  if (section === 'blog') {
    const communityId = slug ? visitorPostId(slug) : null;
    const editorialItem = slug ? archive.get(slug) : null;
    if (slug && !communityId && !editorialItem) return notFound();
    let communityUnavailable = false;
    let published: { id: number; author: string; title: string; body: string }[] = [];
    let discussion: { author: string; body: string }[] = [];
    try {
      const { db } = await import('../../db/index');
      const { comments, posts } = await import('../../db/schema');
      if (!slug) published = await db.select().from(posts).where(eq(posts.published, true)).orderBy(desc(posts.id));
      else {
        if (communityId) published = await db.select().from(posts).where(and(eq(posts.id, communityId), eq(posts.published, true))).limit(1);
        if (editorialItem || published.length) discussion = await db.select().from(comments).where(and(eq(comments.article, slug), eq(comments.published, true))).orderBy(desc(comments.id)).limit(100);
      }
    } catch { communityUnavailable = true; }
    const note = communityUnavailable ? '<p class="notice">Community content is temporarily unavailable.</p>' : '';
    const community = published.map((item) => ({ slug: `community-${item.id}`, title: item.title, summary: item.body.length > 155 ? `${item.body.slice(0, 155)}…` : item.body, kind: 'Community', sections: [[`By ${item.author}`, item.body]] }));
    if (!slug) return html('Blog', `${pageHero('Blog', 'Field notes on authorised security and investigations, plus insights from our community.', 'RESOURCES & DISCUSSION')}${content(`${note}${listing([...community, ...blog], '/blog', url.searchParams)}<section class="form-block" id="submit-post"><h2>Share a community post</h2><p>No account needed. Relevant posts are reviewed before they appear on the blog.</p>${communityForm()}</section>`)}`, 'Practical field notes on authorised security testing, digital forensics and lawful investigations from Ultimate Hacker Jerry, plus approved community posts.', 200, listingSeo('/blog', url.searchParams, 'Blog'));
    const item = editorialItem || community[0];
    if (!item && communityUnavailable) return html('Blog unavailable', pageHero('Blog post temporarily unavailable', 'Please try again shortly.'), undefined, 503);
    return item ? html(item.title, `${articleView(item, '/blog', 'Blog', communityUnavailable ? null : discussion, editorialItem ? relatedPosts(item.slug) : [])}${note ? content(note) : ''}`, editorialItem ? item.summary : 'An approved community post on the Ultimate Hacker Jerry blog.', 200, { path: `/blog/${item.slug}`, type: 'article', schema: [articleSchema(item, `/blog/${item.slug}`, 'Blog'), breadcrumbSchema([['Home', '/'], ['Blog', '/blog'], [item.title, `/blog/${item.slug}`]])] }) : notFound();
  }
  return notFound();
}
