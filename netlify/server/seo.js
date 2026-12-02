import { siteUrl } from './views.js';

const escapeXml = (text) => String(text).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' })[c]);
const xml = (body) => `<?xml version="1.0" encoding="UTF-8"?>\n${body}\n`;

export const staticPaths = ['/', '/services', '/contact', '/about', '/cyber-intelligence', '/offshore-legal-experts', '/tracing-methods', '/help', '/blog', '/terms', '/privacy'];

const urlset = (paths) => xml(`<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${paths.map((path) => `<url><loc>${escapeXml(siteUrl + path)}</loc></url>`).join('')}</urlset>`);

// One sitemap for core pages and hubs, one for the blog and one per 500-guide library.
export function sitemapFiles(collections, library, blog) {
  const files = new Map();
  files.set('pages', urlset([...staticPaths, ...collections.map((group) => `/${group.slug}`)]));
  files.set('blog', urlset(blog.map((item) => `/blog/${encodeURIComponent(item.slug)}`)));
  for (const group of collections) files.set(group.slug, urlset(library.get(group.slug).map((item) => `/${group.slug}/${encodeURIComponent(item.slug)}`)));
  return files;
}

export const sitemapIndex = (names) => xml(`<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${names.map((name) => `<sitemap><loc>${escapeXml(`${siteUrl}/sitemaps/${name}.xml`)}</loc></sitemap>`).join('')}</sitemapindex>`);

export const robotsTxt = () => `User-agent: *\nAllow: /\nDisallow: /api/\nDisallow: /whatsapp\nDisallow: /*?q=\n\nSitemap: ${siteUrl}/sitemap.xml\n`;
