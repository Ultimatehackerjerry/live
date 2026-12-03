import { mkdir, writeFile, cp, rm } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { collections, library, blog } from '../netlify/server/editorial.js';
import { layout, home, pageHero, serviceCards, listing, articleView, contactCards, siteDescription } from '../netlify/server/views.js';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = path.join(root, 'dist');
const base = '';
const site = 'https://ultimatehackerjerry.xyz';
const email = 'ultimateHjerry@hackermail.com';
const wa = 'https://wa.me/14062315371?text=Hello%20Ultimate%20Hacker%20Jerry%2C%20I%27d%20like%20to%20make%20an%20enquiry.';
await rm(out, { recursive: true, force: true });
await mkdir(out, { recursive: true });
await cp(path.join(root, 'public/assets'), path.join(out, 'assets'), { recursive: true });
await writeFile(path.join(out, 'CNAME'), 'ultimatehackerjerry.xyz\n');
function render(title, body, description, route = '/') {
 let html = layout(title, body, description || siteDescription, { path: route });
 html = html.replaceAll('https://ultimatehackerjerry.netlify.app', site);
 html = html.replace('<script type="module" src="/assets/site.js"></script>', '<script defer src="/assets/static.js"></script>');
 html = html.replace(/href="\/whatsapp"/g, 'href="' + wa + '"');
 html = html.replace(/href="\/(?!\/)([^"#?]*)/g, function(_, p) { return 'href="' + base + '/' + p; });
 html = html.replace(/src="\/assets\//g, 'src="' + base + '/assets/');
 html = html.replace(/href="\/assets\//g, 'href="' + base + '/assets/');
 html = html.replace(/href="\/"/g, 'href="' + base + '/"');
 return html;
}
async function page(route, title, body, description) {
 const target = path.join(out, route.replace(/^\//, ''), 'index.html');
 await mkdir(path.dirname(target), { recursive: true });
 await writeFile(target, render(title, body, description, route));
}
const content = function(body) { return '<div class="wrap section">' + body + '</div>'; };
await writeFile(path.join(out, 'index.html'), render('', home(blog)));
await page('/services', 'Services', pageHero('Security & investigation services', 'Authorised assessments, digital forensics and lawful tracing with clear scope and practical next steps.') + content(serviceCards()), 'Authorised penetration testing, web application security, digital forensics, incident response, cryptocurrency tracing and asset tracing from a UK consultancy.');
const info = {
 '/about':['About','Meet the UK GreyHat Security consultancy behind Ultimate Hacker Jerry: how we agree authorisation, work from verifiable evidence and report honestly.','<h2>How we work</h2><p>Ultimate Hacker Jerry provides GreyHat Security services. We agree goals and authorisation before starting, work from verifiable evidence and explain uncertainties alongside our findings.</p>'],
 '/cyber-intelligence':['Cyber Intelligence','Defensive security context for decisions about your own organisation.','<h2>Turn observations into decisions</h2><p>We review authorised information, document relevant indicators at a high level and turn findings into defensive priorities. We do not offer covert monitoring, private account access or surveillance of individuals.</p>'],
 '/offshore-legal-experts':['Offshore Legal Experts','Technical evidence support when an investigation crosses borders.','<h2>Support for your legal advisers</h2><p>We can organise technical records and document their origin for review by independently qualified counsel. We do not provide legal advice, represent you or claim partnerships with particular law firms.</p>'],
 '/tracing-methods':['Tracing Methods','Understand what asset and cryptocurrency tracing can establish.','<h2>Build a supported chronology</h2><p>We compare records you are authorised to provide with lawful public sources, document timestamps and references, and distinguish verified observations from inference. Tracing does not transfer control of funds or guarantee recovery.</p>'],
 '/help':['Help / Support','Get help choosing a service or preparing an enquiry.','<h2>What should I send first?</h2><p>Tell us the service you need and a high-level description. Do not include credentials, wallet recovery phrases or sensitive case files.</p><h2>Can you guarantee recovery?</h2><p>No. Recovery depends on circumstances beyond our control.</p>'],
 '/terms':['Terms & Conditions','Website use and engagement boundaries.','<h2>Website information</h2><p>Our guides are general information, not legal or financial advice. Work requires agreed terms, a defined scope and documented permission. We do not guarantee attribution, tracing or recovery outcomes.</p>'],
 '/privacy':['Privacy Policy','How this website handles information you choose to share.','<h2>Enquiries</h2><p>When you email us, we use the details you choose to provide to respond. Do not send credentials, recovery phrases or confidential case evidence in an initial message.</p><h2>External services</h2><p>WhatsApp is a separate service. Contact <a href="mailto:ultimateHjerry@hackermail.com">ultimateHjerry@hackermail.com</a> with privacy questions.</p>']
};
for (const entry of Object.entries(info)) { const route=entry[0], v=entry[1]; await page(route,v[0],pageHero(v[0],v[1]) + '<div class="wrap section article-body">' + v[2] + '</div>',v[1]); }
const contact = pageHero('Contact our team', 'Tell us what you need to resolve. Please leave passwords, recovery phrases and case evidence out of your first message.') + content(contactCards + '<section id="enquiry" class="form-block"><p class="eyebrow">CONFIDENTIAL ENQUIRIES</p><h2>Submit Case</h2><p>For a confidential enquiry, email <a href="mailto:' + email + '">' + email + '</a> with a high-level description of the service you need. We will agree an appropriate way to share any further information.</p><a class="button primary" href="mailto:' + email + '?subject=Confidential%20enquiry">Email our team</a></section>');
await page('/contact','Contact',contact,'Email Ultimate Hacker Jerry or message us on WhatsApp, or request a confidential quote.');
for (const group of collections) {
 const items = library.get(group.slug) || [];
 await page('/' + group.slug, group.name, pageHero(group.name,group.intro,'KNOWLEDGE LIBRARY') + content(listing(items,'/' + group.slug,new URLSearchParams())),group.intro);
 for (let index = 0; index < items.length; index++) {
  const item = items[index];
  const related = [items[(index + 1) % items.length], items[(index + 25) % items.length]].filter((entry) => entry && entry.slug !== item.slug).map((entry) => ({ title: entry.title, href: '/' + group.slug + '/' + entry.slug }));
  await page('/' + group.slug + '/' + item.slug,item.title,articleView(item,'/' + group.slug,group.name,null,related),item.description || (group.name + ' guide: ' + item.title + '. ' + item.summary));
 }
}
await page('/blog','Blog',pageHero('Blog','Field notes on authorised security and investigations.','RESOURCES & DISCUSSION') + content(listing(blog,'/blog',new URLSearchParams())),'Practical field notes on authorised security testing, digital forensics and lawful investigations.');
for (let index = 0; index < blog.length; index++) { const item = blog[index]; const related = [blog[(index + 1) % blog.length], blog[(index + 5) % blog.length]].filter((entry) => entry && entry.slug !== item.slug).map((entry) => ({ title: entry.title, href: '/blog/' + entry.slug })); await page('/blog/' + item.slug,item.title,articleView(item,'/blog','Blog',null,related),item.description || item.summary); }
const js = `const menu=document.querySelector('.menu-toggle');const nav=document.querySelector('#site-nav');const dropdowns=nav?[...nav.querySelectorAll('details')]:[];function closeNav(){if(!nav||!menu)return;nav.classList.remove('open');menu.setAttribute('aria-expanded','false');dropdowns.forEach(x=>x.open=false)}if(menu&&nav){menu.addEventListener('click',()=>{if(nav.classList.contains('open'))closeNav();else{nav.classList.add('open');menu.setAttribute('aria-expanded','true')}});dropdowns.forEach(x=>x.addEventListener('toggle',()=>{if(x.open)dropdowns.filter(y=>y!==x).forEach(y=>y.open=false)}));document.addEventListener('click',e=>{if(!e.target.closest('.site-header'))closeNav()})}const toggle=document.querySelector('#chat-toggle'),panel=document.querySelector('#chat-panel'),close=document.querySelector('#chat-close'),log=document.querySelector('#chat-log'),form=document.querySelector('#chat-form'),input=document.querySelector('#chat-input'),actions=document.querySelector('#chat-actions');function openChat(open){if(!toggle||!panel)return;panel.hidden=!open;toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',open?'Close website chatbot':'Open website chatbot');if(open&&input)input.focus()}if(toggle&&panel){toggle.addEventListener('click',()=>openChat(panel.hidden));if(close)close.addEventListener('click',()=>openChat(false));document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden)openChat(false)});function addLine(value,visitor=false){const p=document.createElement('p');p.textContent=value;if(visitor)p.className='visitor';log.append(p);log.scrollTop=log.scrollHeight}const answers=[[/price|cost|quote|hire|book/i,'To request a quote, tell us which service you need and a safe way to contact you. Use the Contact page or email our team.'],[/crypto|bitcoin|wallet|trace|recover/i,'We can review records you are authorised to provide and document transaction paths. Tracing does not guarantee that funds can be recovered.'],[/hack|password|account|access/i,'We only assist with systems and accounts where you have clear permission. We cannot access another person’s private account.'],[/forensic|incident|breach|ransom/i,'For incident response or digital forensics, preserve relevant devices and records, avoid changing evidence, and contact our team for a scoped review.'],[/test|security|website|vulnerability|penetration/i,'We offer authorised security assessments, web application reviews and vulnerability testing with a written scope.'],[/contact|email|whatsapp|human|person/i,'You can reach our team through the Contact page, email, or the WhatsApp button at the bottom left.']];if(actions){const lead=actions.querySelector('[data-chat-lead]');if(lead)lead.addEventListener('click',()=>{addLine('To request a quote, please use the Contact page or email our team. Do not send passwords, recovery phrases or confidential evidence here.');const a=document.createElement('a');a.href='/contact/';a.textContent='Open contact page';actions.append(a)})}if(form&&input)form.addEventListener('submit',e=>{e.preventDefault();const message=input.value.trim();if(!message)return;addLine(message,true);input.value='';const match=answers.find(([pattern])=>pattern.test(message));addLine(match?match[1]:'I can provide general guidance about authorised security testing, digital forensics, incident response and lawful tracing. For a case-specific answer, please use the Contact page.');})}`;
await writeFile(path.join(out,'assets/static.js'),js);
await writeFile(path.join(out,'404.html'),render('Page not found',pageHero('Page not found','That page may have moved or does not exist.') + content('<p><a href="/services">Explore our services</a> or <a href="/blog">visit the blog</a>.</p>')));
await writeFile(path.join(out,'robots.txt'),'User-agent: *\nAllow: /\nSitemap: ' + site + '/sitemap.xml\n');
const urls=[...new Set(['/','/services','/contact',...Object.keys(info),...collections.flatMap(g=>['/' + g.slug,...(library.get(g.slug)||[]).map(i=>'/' + g.slug + '/' + i.slug)]),'/blog',...blog.map(i=>'/blog/' + i.slug)])];
const xmlEscape = value => value.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&apos;');
const sitemapFiles=[];
for(let offset=0;offset<urls.length;offset+=500){
 const number=Math.floor(offset/500)+1;
 const filename='sitemap-'+number+'.xml';
 const entries=urls.slice(offset,offset+500).map(u=>'<url><loc>'+xmlEscape(site+(u==='/'?'/':u+'/'))+'</loc></url>').join('');
 await writeFile(path.join(out,filename),'<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+entries+'</urlset>');
 sitemapFiles.push(filename);
}
const sitemapIndex=sitemapFiles.map(filename=>'<sitemap><loc>'+xmlEscape(site+'/'+filename)+'</loc></sitemap>').join('');
await writeFile(path.join(out,'sitemap.xml'),'<?xml version="1.0" encoding="UTF-8"?><sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+sitemapIndex+'</sitemapindex>');
console.log('Built ' + urls.length + ' static HTML routes across ' + sitemapFiles.length + ' child sitemaps.');