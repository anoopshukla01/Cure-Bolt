/* Makes the finished pages in public/ from src/. Run: npm install, then npm run build.
   Each page is written out complete (text, features, tables and questions included), so search engines can read it without running scripts. */
import {readFileSync as read, writeFileSync as write, mkdirSync} from 'node:fs';
import {dirname} from 'node:path';
import {JSDOM} from 'jsdom';

const SITE = 'https://curebolt.store', UPDATED = '2026-12-26'; // change UPDATED when the wording of the pages changes
const STORE = ['Medical store software', '/medical-store-software/'];

/* title: about 60 letters or fewer. text: about 155 letters or fewer, shown under the title in search results. */
const PAGES = [
  {path: '/', src: 'home', title: 'CureBolt | Medical store and hospital management software', text: 'CureBolt makes billing and stock software for medical stores, and hospital management software. Based in Gorakhpur and Lucknow, Uttar Pradesh.'},
  {path: STORE[1], src: 'medical-stores', name: STORE[0], title: 'Medical store software: Mini, Retail, Wholesale | CureBolt', text: 'Medical store billing software with GST, batch and expiry tracking and a Schedule H1 register. Compare the Mini, Retail and Wholesale editions side by side.'},
  {path: '/medical-store-software/mini/', src: 'edition', edition: 'mini', name: 'CureBolt Mini', up: STORE, title: 'Billing software for a small medical store | CureBolt Mini', text: 'For a medical store with one counter: quick billing, batch and expiry dates, Schedule H1 register, supplier bills, day closing and a GST summary.'},
  {path: '/medical-store-software/retail/', src: 'edition', edition: 'retail', name: 'CureBolt Retail', up: STORE, title: 'Retail pharmacy software for stores and chains | CureBolt', text: 'Pharmacy software for several counters and branches: staff logins, one shared stock, reorder lists, customer credit, expiry returns and GST return data.'},
  {path: '/medical-store-software/wholesale/', src: 'edition', edition: 'wholesale', name: 'CureBolt Wholesale', up: STORE, title: 'Pharma wholesale and distributor software | CureBolt', text: 'For medicine distributors and stockists: party rates, 10+1 schemes, drug licence checks, field orders, dispatch, collections and batch recall.'},
  {path: '/hospital-management-software/', src: 'hospitals', name: 'Hospital management software', title: 'Hospital management software (HMS) | CureBolt', text: 'Hospital management software for nursing homes and hospitals: OPD, beds, nursing, lab, pharmacy, billing, TPA claims and discharge on one patient record.'},
  {path: '/services/', src: 'services', name: 'Website and app development', title: 'Website and app development and management | CureBolt', text: 'We design, build and manage websites and Android and iPhone apps for pharmacies, hospitals and other businesses, from the first plan to regular updates.'},
  {path: '/company/', src: 'company', name: 'Company', title: 'About CureBolt | Software company, Gorakhpur and Lucknow', text: 'CureBolt, based in Gorakhpur and Lucknow, makes software for medical stores and hospitals, and websites and apps. See what you can hold us to.'},
  {path: '/contact/', src: 'contact', name: 'Contact', title: 'Contact CureBolt | Book a demo or ask for a quotation', text: 'Book a demo of medical store or hospital software, or ask about a website or app. Gorakhpur and Lucknow. Call or WhatsApp +91 88400 46842.'},
  {path: '/404.html', src: 'not-found', title: 'Page not found | CureBolt', text: 'This page is not here.', hide: true}
];

const esc = s => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const js = read('public/site.js', 'utf8'), shell = read('src/body.html', 'utf8');
const EMAIL = js.match(/EMAIL = '(.+?)'/)[1], PHONE = js.match(/PHONE = '(.+?)'/)[1];
const org = {'@type': 'Organization', '@id': SITE + '/#company', name: 'CureBolt', alternateName: 'Cure Bolt', url: SITE + '/', logo: SITE + '/logo-square.png', image: SITE + '/share.png', slogan: 'Manage, Sell, Grow', email: EMAIL, telephone: PHONE.replace(/ /g, ''), description: PAGES[0].text,
  address: ['Gorakhpur', 'Lucknow'].map(c => ({'@type': 'PostalAddress', addressLocality: c, addressRegion: 'Uttar Pradesh', addressCountry: 'IN'})),
  contactPoint: {'@type': 'ContactPoint', contactType: 'sales', email: EMAIL, telephone: PHONE.replace(/ /g, ''), areaServed: 'IN'}};

function facts(p) { // the same facts as the page, in the form search engines read. No ratings or prices: CureBolt has not published any.
  const url = SITE + p.path, g = [org];
  if (p.path === '/') g.push({'@type': 'WebSite', '@id': SITE + '/#site', name: 'CureBolt', alternateName: ['Cure Bolt', 'curebolt.store'], url, publisher: {'@id': org['@id']}, inLanguage: 'en-IN'});
  g.push({'@type': p.src === 'contact' ? 'ContactPage' : p.src === 'company' ? 'AboutPage' : 'WebPage', '@id': url + '#page', url, name: p.title, description: p.text, isPartOf: {'@id': SITE + '/#site'}, about: {'@id': org['@id']}, dateModified: UPDATED, inLanguage: 'en-IN'});
  if (['edition', 'medical-stores', 'hospitals', 'services'].includes(p.src)) g.push({'@type': 'Service', name: p.name, serviceType: p.up ? p.up[0] : p.name, description: p.text, url, provider: {'@id': org['@id']}, areaServed: {'@type': 'Country', name: 'India'}});
  if (p.name) g.push({'@type': 'BreadcrumbList', itemListElement: [['Home', '/'], ...(p.up ? [p.up] : []), [p.name, p.path]].map(([name, path], i) => ({'@type': 'ListItem', position: i + 1, name, item: SITE + path}))});
  return JSON.stringify({'@context': 'https://schema.org', '@graph': g}).replace(/</g, '\\u003c');
}

const head = p => `<!DOCTYPE html>
<html lang="en-IN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(p.title)}</title>
<meta name="description" content="${esc(p.text)}">
${p.hide ? '<meta name="robots" content="noindex">' : `<meta name="robots" content="index,follow,max-image-preview:large">
<link rel="canonical" href="${SITE + p.path}">
<meta property="og:type" content="website"><meta property="og:site_name" content="CureBolt"><meta property="og:locale" content="en_IN"><meta property="og:url" content="${SITE + p.path}">
<meta property="og:title" content="${esc(p.title)}"><meta property="og:description" content="${esc(p.text)}">
<meta property="og:image" content="${SITE}/share.png"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="CureBolt: medical store and hospital software"><meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">${facts(p)}</script>`}
<meta name="theme-color" content="#ffffff">
<link rel="icon" href="/favicon.png" type="image/png" sizes="96x96"><link rel="icon" href="/icon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="preload" href="/hanken-grotesk.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/style.css">
<script>${p.path === '/' ? `/* addresses from before each page had its own */(function(){var p={mini:'medical-store-software/mini/',retail:'medical-store-software/retail/',wholesale:'medical-store-software/wholesale/','medical-stores':'medical-store-software/',hospitals:'hospital-management-software/',services:'services/',websites:'services/',company:'company/',contact:'contact/'}[location.hash.slice(1)];if(p)location.replace('/'+p)})();` : ''}try{if(matchMedia('(prefers-reduced-motion:no-preference)').matches&&'IntersectionObserver'in window&&localStorage.getItem('cb-motion')!=='off')document.documentElement.classList.add('fx')}catch(e){document.documentElement.classList.add('fx')}setTimeout(function(){if(!window.cbMotion)document.documentElement.classList.remove('fx')},5000)</script>
</head>
`;

for (const p of PAGES) {
  const body = shell.replace('{{page}}', () => read(`src/pages/${p.src}.html`, 'utf8')).replace('<body>', () => `<body${p.edition ? ` data-edition="${p.edition}"` : ''}>`);
  const dom = new JSDOM(head(p) + body + '</body></html>', {url: SITE + p.path, runScripts: 'outside-only'}), {window: w} = dom, d = w.document;
  if (p.src === 'contact') { d.getElementById('fab').hidden = true; d.getElementById('end').remove(); }
  if (p.src === 'not-found') d.getElementById('end').remove();
  w.eval(js); // fills in the features, tables, demos and questions
  d.querySelectorAll('#nav a').forEach(a => { if (a.getAttribute('href') === p.path) a.setAttribute('aria-current', 'page'); });
  const out = head(p) + d.body.outerHTML.replace(/<\/body>$/, '') + `<script src="/site.js"></script>
<script src="/lenis.min.js"></script>
<script src="/motion.js"></script>
<script type="speculationrules">{"prefetch":[{"where":{"href_matches":"/*"},"eagerness":"moderate"}]}</script>
</body>
</html>
`;
  const file = 'public' + (p.path.endsWith('/') ? p.path + 'index.html' : p.path);
  mkdirSync(dirname(file), {recursive: true}); write(file, out);
  console.log(p.path.padEnd(38), String(p.title.length).padStart(3), String(p.text.length).padStart(4), Math.round(out.length / 1024) + ' KB');
}
write('public/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${PAGES.filter(p => !p.hide).map(p => `<url><loc>${SITE + p.path}</loc><lastmod>${UPDATED}</lastmod></url>`).join('\n')}\n</urlset>\n`);
