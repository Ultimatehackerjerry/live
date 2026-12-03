// Builds the whole site as plain HTML files for GitHub Pages (no server or database needed).
//   npm run build            -> writes ./dist
//   SITE_URL=https://you.github.io/repo BASE_PATH=/repo npm run build
import { spawnSync } from 'node:child_process';
import { register } from 'node:module';
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';

// The server code is TypeScript. Re-run with type stripping on Node versions that need the flag.
if (!process.features?.typescript && !process.env.STATIC_BUILD_CHILD) {
  const run = spawnSync(process.execPath, ['--experimental-strip-types', '--no-warnings', ...process.argv.slice(1)], { stdio: 'inherit', env: { ...process.env, STATIC_BUILD_CHILD: '1' } });
  process.exit(run.status ?? 1);
}

const out = process.env.OUT_DIR || 'dist';
const basePath = (process.env.BASE_PATH || '').replace(/\/+$/, '');
process.env.SITE_URL = (process.env.SITE_URL || 'https://ultimatehackerjerry.netlify.app').replace(/\/+$/, '');
if (!process.env.SITE_URL_SET_BY_USER && !process.argv.includes('--quiet')) console.log(`SITE_URL = ${process.env.SITE_URL}  BASE_PATH = "${basePath}"`);

// Static build: no database, no drizzle. These hooks keep the server module importable without them.
register('data:text/javascript,' + encodeURIComponent(`
export async function resolve(specifier, context, next) {
  if (specifier === 'drizzle-orm') return { url: 'data:text/javascript,' + encodeURIComponent('const f=()=>{};export const and=f,desc=f,eq=f,lt=f,sql=f;'), shortCircuit: true };
  if (/db\\/index$/.test(specifier)) throw new Error('database disabled in the static build');
  return next(specifier, context);
}`));

const { default: handler } = await import('./netlify/server/index.ts');
const { collections, library, blog, legacyRedirects } = await import('./netlify/server/editorial.js');
const { whatsappTarget, email, siteUrl } = await import('./netlify/server/views.js');

const ctx = { ip: '127.0.0.1' };
const origin = 'https://static.invalid';
const render = async (path, search = '') => {
  const res = await handler(new Request(origin + path + search), ctx);
  return { status: res.status, body: await res.text(), type: res.headers.get('content-type') || '' };
};

rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
const write = (file, data) => { mkdirSync(dirname(join(out, file)), { recursive: true }); writeFileSync(join(out, file), data); };
const rebase = (html) => basePath ? html.replace(/(\s(?:href|src|action)=")\/(?!\/)/g, `$1${basePath}/`) : html;
const nameFor = (path) => (path === '/' ? 'index.html' : `${path.slice(1)}.html`);

// Hub pages paginate with ?page=N on the server. For a static site every article goes on one page.
async function renderListing(path) {
  const first = (await render(path, '?page=1')).body;
  const pages = Number(/Page 1 of (\d+)/.exec(first)?.[1] || 1);
  const grid = /<div class="article-grid">([\s\S]*?)<\/div>/;
  let cards = grid.exec(first)?.[1] || '';
  for (let page = 2; page <= pages; page += 1) cards += grid.exec((await render(path, `?page=${page}`)).body)?.[1] || '';
  return first.replace(grid, () => `<div class="article-grid">${cards}</div>`).replace(/<nav class="pagination"[\s\S]*?<\/nav>/, '');
}

const enquiry = `<div class="contact-grid"><div class="service-card"><h3>Send your enquiry by email</h3><p>Tell us the service you need and a short, high-level description. Please leave out passwords, recovery phrases and case evidence.</p><a class="button primary" href="mailto:${email}?subject=Quote%20request">Email ${email}</a></div><div class="service-card"><h3>Prefer WhatsApp?</h3><p>Message us and we will agree a safe way to share anything sensitive.</p><a class="button" href="/whatsapp" target="_blank" rel="nofollow noopener">Message us on WhatsApp</a></div></div>`;

function clean(html) {
  return rebase(html
    .replace(/<button class="float chat-toggle"[\s\S]*?<\/button>/, '')
    .replace(/<section id="chat-panel"[\s\S]*?<\/section>/, '')
    .replace(/<p class="notice">Community content is temporarily unavailable\.<\/p>/g, '')
    .replace(/<section class="form-block" id="submit-post">[\s\S]*?<\/section>/, '')
    .replace(/<form class="entry-form quote-form"[\s\S]*?<\/form>/, enquiry));
}

const stats = { pages: 0, redirects: 0 };
const page = (path, html) => { write(nameFor(path), clean(html)); stats.pages += 1; };

// Core pages
for (const path of ['/', '/services', '/contact', '/about', '/cyber-intelligence', '/offshore-legal-experts', '/tracing-methods', '/help', '/terms', '/privacy']) {
  const res = await render(path);
  if (res.status !== 200) throw new Error(`${path} returned ${res.status}`);
  page(path, res.body);
}

// Libraries: hub + every guide
for (const group of collections) {
  page(`/${group.slug}`, await renderListing(`/${group.slug}`));
  for (const item of library.get(group.slug)) {
    const path = `/${group.slug}/${item.slug}`;
    const res = await render(path);
    if (res.status !== 200) throw new Error(`${path} returned ${res.status}`);
    page(path, res.body);
  }
}

// Blog
page('/blog', await renderListing('/blog'));
for (const post of blog) {
  const path = `/blog/${post.slug}`;
  const res = await render(path);
  if (res.status !== 200) throw new Error(`${path} returned ${res.status}`);
  page(path, res.body);
}

// 404 page (GitHub Pages serves /404.html for unknown addresses)
write('404.html', clean((await render('/this-page-does-not-exist')).body));

// Retired addresses: a tiny page that redirects to the new guide (GitHub Pages cannot send real 301s).
const redirectPage = (target) => {
  const href = `${basePath}${target}`;
  const canonical = `${siteUrl}${target}`;
  return `<!doctype html><html lang="en-GB"><head><meta charset="utf-8"><title>Page moved</title><meta name="robots" content="noindex,follow"><link rel="canonical" href="${canonical}"><meta http-equiv="refresh" content="0; url=${href}"><script>location.replace(${JSON.stringify(href)}+location.hash)</script></head><body><p>This page has moved to <a href="${href}">${canonical}</a>.</p></body></html>`;
};
const moved = new Map(legacyRedirects);
moved.set('/priviate-investigator', '/private-investigator');
moved.set('/private-investigators', '/private-investigator');
moved.set('/whatsapp', null);
for (const [from, to] of moved) {
  if (!to) continue;
  write(nameFor(from), redirectPage(to));
  stats.redirects += 1;
}
// WhatsApp launcher (keeps the number out of every page's markup, as before)
write('whatsapp.html', `<!doctype html><html lang="en-GB"><head><meta charset="utf-8"><title>WhatsApp</title><meta name="robots" content="noindex,nofollow"><meta http-equiv="refresh" content="0; url=${whatsappTarget}"><script>location.replace(${JSON.stringify(whatsappTarget)})</script></head><body><a href="${whatsappTarget}">Continue to WhatsApp</a></body></html>`);

// SEO files straight from the same generators the server used
write('robots.txt', (await render('/robots.txt')).body);
write('sitemap.xml', (await render('/sitemap.xml')).body);
for (const name of ['pages', 'blog', ...collections.map((g) => g.slug)]) {
  const res = await render(`/sitemaps/${name}.xml`);
  if (res.status === 200 && res.type.includes('xml')) write(`sitemaps/${name}.xml`, res.body);
}
// The server code names the sitemap files itself; copy whichever it lists.
for (const loc of [...readFileSync(join(out, 'sitemap.xml'), 'utf8').matchAll(/\/sitemaps\/([a-z-]+)\.xml/g)].map((m) => m[1])) {
  if (!existsSync(join(out, `sitemaps/${loc}.xml`))) write(`sitemaps/${loc}.xml`, (await render(`/sitemaps/${loc}.xml`)).body);
}

// Static assets
cpSync('public', out, { recursive: true });
cpSync('static/site.js', join(out, 'assets/site.js'));
write('.nojekyll', '');
if (process.env.CNAME) write('CNAME', `${process.env.CNAME}\n`);

// Link check: every internal link must point at a generated file.
const files = [];
const walk = (dir) => { for (const name of readdirSync(dir)) { const full = join(dir, name); statSync(full).isDirectory() ? walk(full) : files.push(full); } };
walk(out);
const exists = (path) => {
  const clean = decodeURIComponent(path.split('#')[0].split('?')[0]).replace(/\/+$/, '') || '/';
  if (clean === '/') return true;
  return [clean.slice(1), `${clean.slice(1)}.html`, `${clean.slice(1)}/index.html`].some((rel) => existsSync(join(out, rel)) && (statSync(join(out, rel)).isFile()));
};
const broken = new Map();
for (const file of files.filter((f) => f.endsWith('.html') && !/\/(?:whatsapp|404)\.html$/.test(f))) {
  const html = readFileSync(file, 'utf8');
  for (const match of html.matchAll(/\s(?:href|src)="(\/(?!\/)[^"]*)"/g)) {
    let target = match[1];
    if (basePath && target.startsWith(`${basePath}/`)) target = target.slice(basePath.length);
    else if (basePath && target !== basePath) { broken.set(target, file); continue; }
    if (!exists(target)) broken.set(target, file);
  }
}
console.log(`Built ${stats.pages} pages + ${stats.redirects} redirect pages + sitemaps into ${out}/`);
if (broken.size) {
  console.error(`BROKEN INTERNAL LINKS (${broken.size}):`);
  for (const [target, file] of [...broken].slice(0, 20)) console.error(`  ${target}  (in ${file})`);
  process.exit(1);
}
console.log('Link check passed: every internal link points at a generated file.');
