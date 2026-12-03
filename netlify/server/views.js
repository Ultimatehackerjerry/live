import { collections } from './editorial.js';

export const brand = 'Ultimate Hacker Jerry';
export const siteDescription = 'Independent security testing, digital forensics and investigative consultancy for organisations across the United Kingdom.';
export const email = 'ultimateHjerry@hackermail.com';
// The WhatsApp number is only used server-side for the /whatsapp redirect; it is never printed in page markup.
export const whatsappTarget = 'https://wa.me/14062315371?text=Hello%20Ultimate%20Hacker%20Jerry%2C%20I%27d%20like%20to%20make%20an%20enquiry.';
export const whatsappPath = '/whatsapp';
export const siteUrl = (typeof process !== 'undefined' && process.env?.SITE_URL ? process.env.SITE_URL : 'https://ultimatehackerjerry.github.io/live').replace(/\/+$/, '');
export const googleVerification = '988QyJFXDH-Qrf_a96feRNZPrwwtPdiJobY_UCrEk6I';
export const homeTitle = 'Ultimate Hacker Jerry | UK Cybersecurity & Digital Forensics';
export const services = [
  ['crypto', 'Cryptocurrency Recovery & Tracing', 'coin', 'Document crypto movements, preserve transaction evidence and understand realistic next steps. Recovery is not guaranteed.'],
  ['testing', 'Vulnerability Assessment & Penetration Testing', 'shield', 'Identify and prioritise weaknesses through clearly scoped, written-authorisation security testing.'],
  ['web', 'Web Application Security', 'globe', 'Review application controls, authentication and access boundaries with permission from the asset owner.'],
  ['network', 'Network & Endpoint Testing', 'network', 'Assess internal configurations, endpoint controls and the boundaries that protect critical systems.'],
  ['configuration', 'Social Engineering & Configuration Reviews', 'people', 'Review configuration baselines and plan consent-based staff awareness assessments.'],
  ['forensics', 'Forensics & Incident Response', 'search', 'Preserve records, build a defensible timeline and identify the next containment and recovery priorities.'],
  ['threat', 'Threat Modeling & Consulting', 'layers', 'Map sensitive assets, clarify trust boundaries and turn risks into an actionable security plan.'],
  ['asset', 'Asset Tracing', 'layers', 'Reconcile records and document asset movements using lawful records and public sources.'],
];

const iconPaths = {
  arrow: '<path d="M5 12h14m-6-6 6 6-6 6"/>', diagonal: '<path d="M6 18 18 6M8 6h10v10"/>',
  shield: '<path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"/><path d="m9 12 2 2 4-4"/>',
  coin: '<circle cx="12" cy="12" r="9"/><path d="M9 8h4a2 2 0 0 1 0 4H9m0-4v8h5a2 2 0 0 0 0-4h-1m-2-6v2m0 8v2"/>',
  globe: '<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/>',
  network: '<rect x="9" y="3" width="6" height="5" rx="1"/><rect x="3" y="16" width="6" height="5" rx="1"/><rect x="15" y="16" width="6" height="5" rx="1"/><path d="M12 8v4m-6 4v-4h12v4"/>',
  people: '<circle cx="9" cy="8" r="3"/><path d="M3 20v-2a5 5 0 0 1 5-5h2a5 5 0 0 1 5 5v2m1-15a3 3 0 0 1 0 6m2 3a4 4 0 0 1 3 4v2"/>',
  search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>', layers: '<path d="m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5M3 16l9 5 9-5"/>',
  terminal: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="m7 9 3 3-3 3m6 0h4"/>',
  news: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8m-8 4h8m-8 4h5"/>',
  chat: '<path d="M20 11.5a8 8 0 0 1-8 8 8 8 0 0 1-3.5-.8L4 20l1.1-4a8 8 0 1 1 14.9-4.5Z"/><path d="M9 11.5h.01m3 0h.01m3 0h.01" stroke-width="2.6"/>',
  whatsapp: '<path d="M21 11.6a9 9 0 0 1-13.2 8L3 21l1.3-4.7A9 9 0 1 1 21 11.6Z"/><path d="M8 7.9c-.8.6-.5 2 .2 3.2 1.1 1.9 3.1 3.5 5.2 4.1 1.1.3 2.3-.2 2.6-1.2.2-.5-.3-.7-.7-.9l-1.5-.7c-.3-.1-.5 0-.7.3l-.5.5a7 7 0 0 1-3-2.7l.4-.6c.2-.3.2-.5.1-.8l-.6-1.3c-.2-.5-.9-.5-1.5.1Z" fill="currentColor" stroke="none"/>',
  pin: '<path d="M19 10c0 5-7 10-7 10s-7-5-7-10a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2"/>',
  check: '<path d="m5 12 4 4L19 6"/>', mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/>',
};

export const icon = (name, size = 21) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${iconPaths[name] || iconPaths.shield}</svg>`;
export const escape = (text) => String(text ?? '').replace(/[&<>"']/g, (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character]);
const button = (href, text, style = 'primary') => `<a class="button ${style}" href="${href}">${text}${icon('arrow', 18)}</a>`;
const wordmark = `<a class="brand" href="/"><img src="/assets/mark.svg" width="39" height="39" alt=""><span>Ultimate Hacker <b>Jerry</b></span></a>`;

const menus = [
  ['Quick Links', [['/', 'Home'], ['/blog', 'Blog'], ['/private-investigator', 'Private Investigator'], ['/hire-a-hacker', 'Hire A Hacker'], ['/services', 'Services'], ['/news', 'News']]],
  ['Services', [['/cyber-intelligence', 'Cyber Intelligence'], ['/crypto-investigations', 'Crypto Investigations'], ['/asset-tracing', 'Asset Tracing'], ['/offshore-legal-experts', 'Offshore Legal Experts']]],
  ['Support', [['/help', 'Help / Support'], ['/terms', 'Terms & Conditions'], ['/privacy', 'Privacy Policy'], ['/contact', 'Contact Us']]],
  ['Company', [['/about', 'About'], ['/tracing-methods', 'Tracing Methods'], ['/blog', 'Blog'], ['/contact', 'Contact']]],
];
const links = (items) => items.map(([href, label]) => `<a href="${href}">${label}</a>`).join('');
const dropdown = ([name, items]) => `<details class="dropdown"><summary>${name}<span class="chevron" aria-hidden="true"></span></summary><div>${links(items)}</div></details>`;

const ld = (data) => `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`;
export const orgId = `${siteUrl}/#organization`;
export const organisationSchema = () => ({ '@context': 'https://schema.org', '@graph': [
  { '@type': ['ProfessionalService', 'Organization'], '@id': orgId, name: brand, alternateName: 'GreyHat Security', url: `${siteUrl}/`, logo: `${siteUrl}/assets/logo.png`, image: `${siteUrl}/assets/og-image.png`, email, description: siteDescription, areaServed: { '@type': 'Country', name: 'United Kingdom' }, address: { '@type': 'PostalAddress', streetAddress: 'Texas Line', addressLocality: 'Santa Fe', addressRegion: 'Texas', postalCode: '77510', addressCountry: 'US' }, knowsAbout: ['Penetration testing', 'Digital forensics', 'Incident response', 'Cryptocurrency tracing', 'Asset tracing', 'Threat modelling'], contactPoint: { '@type': 'ContactPoint', contactType: 'customer support', email, availableLanguage: 'English' } },
  { '@type': 'WebSite', '@id': `${siteUrl}/#website`, url: `${siteUrl}/`, name: brand, inLanguage: 'en-GB', publisher: { '@id': orgId } },
] });
export const breadcrumbSchema = (crumbs) => ({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: crumbs.map(([name, path], index) => ({ '@type': 'ListItem', position: index + 1, name, item: `${siteUrl}${path}` })) });
export const articleSchema = (item, path, section) => ({ '@context': 'https://schema.org', '@type': 'Article', headline: String(item.title).slice(0, 110), description: item.summary, inLanguage: 'en-GB', articleSection: section, mainEntityOfPage: { '@type': 'WebPage', '@id': `${siteUrl}${path}` }, image: `${siteUrl}/assets/og-image.png`, author: { '@type': 'Organization', name: brand, url: `${siteUrl}/` }, publisher: { '@id': orgId } });

export function layout(title, body, description = siteDescription, seo = {}) {
  const full = title ? `${title} | ${brand}` : homeTitle;
  const pageTitle = title && full.length > 70 ? title : full;
  const path = seo.path ?? '/';
  const canonical = `${siteUrl}${seo.canonical ?? path}`;
  const robots = seo.noindex ? 'noindex,follow' : 'index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1';
  const image = `${siteUrl}/assets/og-image.png`;
  const schemas = (seo.schema || []).map(ld).join('');
  return `<!doctype html><html lang="en-GB"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${escape(pageTitle)}</title><meta name="description" content="${escape(description)}"><meta name="google-site-verification" content="${googleVerification}"><meta name="robots" content="${robots}"><link rel="canonical" href="${escape(canonical)}"><meta name="siteName" content="${brand}"><meta name="siteDescription" content="${siteDescription}"><meta property="og:site_name" content="${brand}"><meta property="og:locale" content="en_GB"><meta property="og:type" content="${seo.type || 'website'}"><meta property="og:url" content="${escape(canonical)}"><meta property="og:title" content="${escape(pageTitle)}"><meta property="og:description" content="${escape(description)}"><meta property="og:image" content="${image}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="${brand} – UK cybersecurity and digital forensics"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${escape(pageTitle)}"><meta name="twitter:description" content="${escape(description)}"><meta name="twitter:image" content="${image}"><meta name="theme-color" content="#100e0c"><link rel="icon" href="/assets/mark.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="/assets/logo.png"><link rel="stylesheet" href="/assets/site.css"><script type="module" src="/assets/site.js"></script>${schemas}</head><body>
  <a class="skip" href="#main">Skip to content</a><header class="site-header"><div class="wrap nav-wrap">${wordmark}<button class="menu-toggle" type="button" aria-expanded="false" aria-controls="site-nav">Menu</button><nav id="site-nav" aria-label="Main navigation">${dropdown(menus[0])}<a href="/private-investigator">Private Investigator</a>${dropdown(menus[1])}<a href="/news">News</a>${dropdown(menus[2])}<a href="/contact">Contact</a></nav><a class="button primary nav-cta" href="/contact#enquiry">Get a quote ${icon('diagonal', 16)}</a></div></header>
  <main id="main">${body}</main>
  <footer class="site-footer"><div class="wrap footer-layout"><div class="footer-brand">${wordmark}<p>${siteDescription}</p><address>${icon('pin', 17)} Texas Line, Santa Fe, Texas 77510, USA</address><a href="mailto:${email}">${escape(email)}</a><a href="${whatsappPath}" target="_blank" rel="nofollow noopener">${icon('whatsapp', 17)} Message us on WhatsApp</a></div>${menus.map(([name, items], index) => `<div class="footer-links"><h2>${name}</h2>${links(index === 1 ? [...items, ...services.slice(0, 7).map(([key, label]) => [`/services#${key}`, label])] : items)}</div>`).join('')}</div><div class="wrap legal"><span>©Copyright 2025 – ${brand}</span><span>GreyHat Security | All Rights Reserved</span></div></footer>
  <button class="float chat-toggle" id="chat-toggle" type="button" aria-controls="chat-panel" aria-expanded="false" aria-label="Open AI support">${icon('chat', 25)}</button><a class="float whatsapp" href="${whatsappPath}" target="_blank" rel="nofollow noopener" aria-label="Message us on WhatsApp">${icon('whatsapp', 27)}</a><button class="float livechat" id="live-chat" type="button" aria-label="Start a live chat with our team">${icon('chat', 22)}<span>Live chat</span></button>
  <section id="chat-panel" class="chat-panel" aria-label="AI support" hidden><div class="chat-head"><div><strong>GreyHat Security</strong><small>AI support · Ultimate Hacker Jerry</small></div><button type="button" id="chat-close" aria-label="Close chat">×</button></div><div id="chat-log" class="chat-log" role="log" aria-live="polite"><p>Hi, we’re here to help with authorised security testing, incident response or lawful tracing. Please don’t share passwords, recovery phrases or case evidence in chat.</p></div><div id="chat-actions" class="chat-actions"><button type="button" data-chat-lead>Request a quote</button><a href="/contact">Contact our team</a></div><form id="chat-form" class="chat-form"><input id="chat-input" aria-label="Your message" placeholder="Type a message…" maxlength="850" required><button type="submit" aria-label="Send message">${icon('arrow', 20)}</button></form></section><script src="/assets/tawk.js" async></script></body></html>`;
}

export function serviceCards() {
  return `<div class="service-grid">${services.map(([key, title, symbol, description]) => `<article class="service-card" id="${key}"><div class="card-icon">${icon(symbol, 24)}</div><h3>${title}</h3><p>${description}</p><a href="${key === 'crypto' ? '/crypto-investigations' : key === 'asset' ? '/asset-tracing' : '/contact#enquiry'}" aria-label="${key === 'crypto' || key === 'asset' ? 'Explore' : 'Enquire about'} ${title}">${key === 'crypto' || key === 'asset' ? 'Explore guides' : 'Discuss this service'} ${icon('diagonal', 15)}</a></article>`).join('')}</div>`;
}

export function home(blog) {
  return `<section class="hero"><div class="wrap hero-grid"><div class="hero-copy"><div class="hero-badge"><span></span> UK CYBERSECURITY & INVESTIGATIONS</div><h1>Ultimate<br>Hacker <em>Jerry</em></h1><p>${siteDescription}</p><div class="hero-actions">${button('/contact#enquiry', 'Discuss your case')}${button('/services', 'Explore services', 'secondary')}</div><div class="hero-proof"><span>${icon('shield', 16)} Authorised engagements only</span><span>${icon('pin', 16)} Santa Fe, Texas, USA</span></div></div><div class="hero-visual" aria-hidden="true"><img src="/assets/shield.svg" width="680" height="570" alt=""><span class="visual-label visual-top"><i></i> AUTHORISED ACCESS</span><span class="visual-label visual-bottom"><i></i> EVIDENCE-LED</span></div></div></section>
  <div class="assurance"><div class="wrap assurance-grid"><span>${icon('shield')} <b>Written authorisation</b></span><span>${icon('check')} <b>Evidence-led reporting</b></span><span>${icon('globe')} <b>UK-based consultancy</b></span><span>${icon('layers')} <b>Clear scope and next steps</b></span></div></div>
  <section class="wrap section"><p class="eyebrow">OUR EXPERTISE</p><div class="section-heading"><h2>Security with a purpose.</h2><a class="text-link" href="/services">All services ${icon('arrow', 19)}</a></div><p class="section-intro">From testing your defences to understanding what happened after an incident, we work within agreed boundaries and give you findings you can act on.</p>${serviceCards()}</section>
  <section class="library-band"><div class="wrap section"><p class="eyebrow">KNOWLEDGE LIBRARY</p><div class="section-heading"><h2>Find the right next step.</h2></div><p class="section-intro">Explore practical guides to commissioning security work, preserving evidence and documenting a loss.</p><div class="collection-links">${collections.map((group) => `<a href="/${group.slug}"><span class="card-icon">${icon(group.icon)}</span><strong>${group.name}</strong><small>500 guides</small>${icon('diagonal', 17)}</a>`).join('')}</div></div></section>
  <section class="wrap section"><p class="eyebrow">FIELD NOTES</p><div class="section-heading"><h2>From the blog.</h2><a class="text-link" href="/blog">Read the blog ${icon('arrow', 19)}</a></div>${articleCards(blog.slice(0, 3), '/blog')}</section><section class="wrap section callout"><p class="eyebrow">CONFIDENTIAL ENQUIRIES</p><h2>Tell us what you need to resolve.</h2><p>We’ll help you understand what can be scoped, what evidence is useful and what a realistic outcome looks like.</p>${button('/contact#enquiry', 'Get in touch')}</section>`;
}

export function pageHero(title, intro, label = 'ULTIMATE HACKER JERRY', crumbs = []) {
  const trail = [['Home', '/'], ...crumbs].map(([name, href]) => `<a href="${href}">${escape(name)}</a>`).join(' › ');
  return `<section class="page-hero"><div class="wrap"><nav class="breadcrumb" aria-label="Breadcrumb">${trail}</nav><p class="eyebrow">${escape(label)}</p><h1>${escape(title)}</h1><p>${escape(intro)}</p></div></section>`;
}

export function articleCards(items, base) {
  if (!items.length) return `<div class="empty"><h2>No results</h2><p>Try a shorter search or a different keyword.</p></div>`;
  return `<div class="article-grid">${items.map((item) => `<article class="article-card"><p class="eyebrow">${escape(item.kind)}${item.publishedAt ? ` · Published ${escape(item.publishedAt)}` : ''}</p><h3><a href="${base}/${encodeURIComponent(item.slug)}">${escape(item.title)}</a></h3><p>${escape(item.summary)}</p><a class="text-link" href="${base}/${encodeURIComponent(item.slug)}" aria-label="Read ${escape(item.title)}">Read article ${icon('arrow', 16)}</a></article>`).join('')}</div>`;
}

export function listing(items, path, params) {
  const query = (params.get('q') || '').trim().slice(0, 100);
  const topic = (params.get('topic') || '').trim().slice(0, 100);
  const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
  const topics = [...new Set(items.map((item) => item.topic).filter(Boolean))].sort();
  const filtered = items.filter((item) => (!topic || item.topic === topic) && terms.every((term) => `${item.title} ${item.summary} ${item.description || ''} ${item.topic || ''}`.toLowerCase().includes(term)));
  const featured = !query && !topic ? filtered.filter((item) => item.featured).slice(0, 3) : [];
  const regular = filtered.filter((item) => !featured.includes(item));
  const pages = Math.max(1, Math.ceil(regular.length / 15));
  const page = Math.min(pages, Math.max(1, parseInt(params.get('page'), 10) || 1));
  const at = (number) => `${path}?${new URLSearchParams({ ...(query ? { q: query } : {}), ...(topic ? { topic } : {}), page: String(number) })}`;
  return `<div class="listing-tools"><p>${filtered.length} ${filtered.length === 1 ? 'article' : 'articles'}${query || topic ? ' found' : ''}</p><form role="search" action="${path}"><input type="search" aria-label="Search articles" name="q" maxlength="100" placeholder="Search articles" value="${escape(query)}">${topics.length ? `<label class="filter-label">Topic <select name="topic"><option value="">All topics</option>${topics.map((value) => `<option value="${escape(value)}"${value === topic ? ' selected' : ''}>${escape(value)}</option>`).join('')}</select></label>` : ''}<button type="submit" aria-label="Search">${icon('search')}</button></form></div>${featured.length ? `<section class="featured-articles"><p class="eyebrow">FEATURED GUIDES</p><h2>Start with these guides</h2>${articleCards(featured, path)}</section>` : ''}${articleCards(regular.slice((page - 1) * 15, page * 15), path)}${pages > 1 ? `<nav class="pagination" aria-label="Article pages">${page > 1 ? `<a href="${escape(at(page - 1))}">← Previous</a>` : '<span></span>'}<span>Page ${page} of ${pages}</span>${page < pages ? `<a href="${escape(at(page + 1))}">Next →</a>` : '<span></span>'}</nav>` : ''}`;
}

const trap = `<label class="trap" aria-hidden="true">Leave blank<input name="website" tabindex="-1" autocomplete="off"></label>`;
export const communityForm = (article = '') => `<form class="entry-form" action="/api/${article ? 'comment' : 'post'}" method="post" data-entry>${trap}${article ? `<input type="hidden" name="article" value="${escape(article)}">` : ''}<label>Display name<input name="author" required maxlength="60" autocomplete="nickname"></label>${article ? '' : '<label>Post title<input name="title" required maxlength="120"></label>'}<label>${article ? 'Your comment' : 'Your post'}<textarea name="body" rows="5" required minlength="${article ? '3' : '30'}" maxlength="${article ? '1500' : '5000'}"></textarea></label><p class="form-note">Submissions are reviewed before publication. Do not include personal details, credentials or confidential case evidence.</p><button class="button primary" type="submit">${article ? 'Submit comment' : 'Submit post'} ${icon('arrow', 17)}</button><p class="form-status" role="status"></p></form>`;

export function articleView(item, base, label, comments, related = []) {
  return `${pageHero(item.title, item.summary, label, [[label, base], [item.title, `${base}/${item.slug}`]])}<div class="wrap section article-body"><a class="text-link" href="${base}">← Back to ${escape(label)}</a>${item.publishedAt ? `<p class="article-date">Published ${escape(item.publishedAt)}</p>` : ''}${item.sections.map((section) => { const [heading, text] = Array.isArray(section) ? section : [section.heading || section.title || 'Additional guidance', section.text || section.content || section.paragraphs || '']; return `<section><h2>${escape(heading)}</h2>${(Array.isArray(text) ? text : [text]).map(paragraph => `<p class="preserve">${escape(paragraph)}</p>`).join('')}</section>`; }).join('')}<aside class="callout compact"><h2>Need an independent review?</h2><p>We only work with lawful authorisation and an agreed scope.</p>${button('/contact#enquiry', 'Talk to our team')}</aside>${related.length ? `<aside class="related" aria-labelledby="related-title"><h2 id="related-title">Related guides</h2><ul>${related.map((entry) => `<li><a href="${entry.href}">${escape(entry.title)}</a></li>`).join('')}</ul></aside>` : ''}${comments ? `<section id="comments"><p class="eyebrow">COMMUNITY DISCUSSION</p><h2>Comments</h2>${comments.length ? comments.map((entry) => `<article class="comment"><strong>${escape(entry.author)}</strong><p class="preserve">${escape(entry.body)}</p></article>`).join('') : '<p>No published comments yet.</p>'}<h3>Leave a comment</h3>${communityForm(item.slug)}</section>` : ''}</div>`;
}

export const contactCards = `<div class="contact-grid"><div class="service-card"><div class="card-icon">${icon('mail')}</div><h3>Email</h3><a href="mailto:${email}">${email}</a></div><div class="service-card"><div class="card-icon">${icon('whatsapp')}</div><h3>WhatsApp</h3><a href="${whatsappPath}" target="_blank" rel="nofollow noopener">Message us on WhatsApp ${icon('diagonal', 16)}</a></div><div class="service-card"><div class="card-icon">${icon('pin')}</div><h3>Santa Fe, Texas</h3><p>Texas Line, Santa Fe, Texas 77510, USA</p></div></div>`;
export const quoteForm = `<form class="entry-form quote-form" action="/api/lead" method="post" data-entry>${trap}<label>Service<select name="service" required><option value="">Choose a service</option>${services.map(([key, title]) => `<option value="${key}">${title}</option>`).join('')}<option value="other">Other / not sure</option></select></label><label>Name<input name="name" autocomplete="name" required maxlength="100"></label><label>Email<input name="email" type="email" autocomplete="email" required maxlength="254"></label><label>Phone<input name="phone" type="tel" autocomplete="tel" required maxlength="35"></label><label>Company<input name="company" autocomplete="organization" required maxlength="120"></label><p class="form-note">We use these details to respond to your enquiry. See our <a href="/privacy">Privacy Policy</a>.</p><button class="button primary" type="submit">Submit Case ${icon('arrow', 17)}</button><p class="form-status" role="status"></p></form>`;
