/* ---- CureBolt's contact details: change them here and they change everywhere ---- */
const EMAIL = 'cureboltsupport@gmail.com', PHONE = '+91 88400 46842';
/* The address of the script that receives enquiries (server/enquiry.gs, see README). Empty means visitors are offered WhatsApp and email instead. */
const ENQUIRY = 'https://script.google.com/macros/s/AKfycbwwPfuLfJ_St1Ha0Gd6TeJtG-J_j1ICIngLkVpkT3v1-M8JfvjrYVOQjkhWe8au1zxJjA/exec';

/* Every page has its own address and loads this one file. Parts that a page does not have are given an empty stand-in. */
const PATH = {home: '/', 'medical-stores': '/medical-store-software/', mini: '/medical-store-software/mini/', retail: '/medical-store-software/retail/', wholesale: '/medical-store-software/wholesale/', hospitals: '/hospital-management-software/', services: '/services/', company: '/company/', contact: '/contact/'};
const slug = t => t.toLowerCase().replace(/[^a-z]+/g, '-'), ask = need => PATH.contact + '#' + slug(need);
const none = {}, $ = i => document.getElementById(i) || (none[i] ||= document.createElement('div')), all = s => [...document.querySelectorAll(s)];
const r0 = n => '₹' + Math.round(n).toLocaleString('en-IN');
const rs = n => '₹' + n.toLocaleString('en-IN', {minimumFractionDigits: 2, maximumFractionDigits: 2});
const now = new Date();
const month = (n, o) => new Date(now.getFullYear(), now.getMonth() + n, 1).toLocaleDateString('en-IN', o || {month: 'short', year: 'numeric'});
const tick = '<svg role="img" aria-label="Yes"><use href="#tick"/></svg>';
const refocus = s => document.querySelector(s)?.focus({preventScroll: true});
$('yr').textContent = now.getFullYear();
all('.c-mail').forEach(a => { a.textContent = EMAIL; a.href = 'mailto:' + EMAIL; });
all('.c-tel').forEach(a => { a.textContent = PHONE; a.href = 'tel:' + PHONE.replace(/\s/g, ''); });

const wa = t => `https://wa.me/${PHONE.replace(/\D/g, '')}?text=${encodeURIComponent(t)}`, HELLO = 'Hello CureBolt, I would like to know more about your services.';
$('fab-wa').href = wa(HELLO); all('.c-wa').forEach(a => { a.textContent = PHONE; a.href = wa(HELLO); });
$('fab-tel').href = 'tel:' + PHONE.replace(/\s/g, ''); $('fab-tel').querySelector('small').textContent = PHONE;
$('fab-mail').href = 'mailto:' + EMAIL; $('fab-mail').querySelector('small').textContent = EMAIL;

/* The host's free plan shows its own badge in the bottom right corner (an iframe; this site has none of its own).
   When it is there, the contact button moves up so that both can be used. */
{ let n = 0; const look = () => { const f = [...document.querySelectorAll('iframe')].some(x => x.offsetHeight > 0); if (f) document.documentElement.style.setProperty('--lift', '54px'); else if (++n < 24) setTimeout(look, 500); }; look(); }

/* Everything a visitor changes in the demos. */
let S = {pane: 'today', no: 1042, bill: {0: 2, 1: 1, 4: 3}, stock: null, hour: 9, exp: 0, paid: [], web: 'Pharmacy', bed: 'G6',
  notes: [18, 10, 10, 5, 100], branch: [42, 6, 23], party: 0, strips: 50};

/* ============ EDITIONS: edit names, wording and features here ============ */
const ED = {
  mini: {name: 'Mini', card: 'One counter, one store. Billing, stock and expiry without the extras.', need: 'Store software, Mini',
    h: 'Billing software for a one-counter medical store', p: 'Everything one counter needs, and nothing it does not. For a new or neighbourhood store where the owner also does the billing. Start with your stock list and make your first bill the same day you are trained.',
    f: 'What Mini gives you', feats: [['Quick billing', 'Search by name or salt, scan a barcode, sell a strip or loose tablets, then print the bill or share it on WhatsApp.'], ['Batch and expiry', 'Every item carries its batch and expiry date. The batch that expires first is offered first.'], ['Schedule H1 register', 'Patient and doctor are asked for at the counter, and the register entry is made from the bill.'], ['Day closing', 'Cash, UPI and card totals at the end of the day, matched with what is in the drawer.'], ['Simple purchases', 'Enter supplier bills with batch, MRP and GST, and see what is still to be paid.'], ['GST summary', 'Sales and purchase totals by tax rate and HSN code for your accountant.']],
    faq: [['Is Mini suitable for a new medical store?', 'Yes. You start with your stock list, and we train you on your own screen. You can make your first bill the same day.'], ['How does it help with medicines close to expiry?', 'Every item carries its batch number and expiry date. At the counter, the batch that expires first is offered first.'], ['Does Mini prepare GST figures?', 'It totals sales and purchases by tax rate and HSN code, ready for your accountant. Registers arranged for GSTR-1 and GSTR-3B come with Retail.'], ['Can I move up to Retail later?', 'Yes. Your medicines, stock and old bills stay in place, and the extra screens are switched on.']],
    nh: 'More counters or another branch?', np: 'Retail adds staff logins, customer credit, reorder lists and branch stock. Your records stay in place.', na: ['See Retail', PATH.retail]},
  retail: {name: 'Retail', card: 'Several counters, staff logins, customer credit and branches working from one stock.', need: 'Store software, Retail',
    h: 'Pharmacy software for a queue at the counter', p: 'For busy medical stores and pharmacy chains. Several people bill at once, stock stays correct, and the owner sees every branch from one screen.',
    f: 'Everything in Mini, and', feats: [['Many counters, many people', 'Separate logins for owner, pharmacist and billing staff. Edited and cancelled bills stay on record with a name and time.'], ['Branches', 'See sales and stock for every branch, move stock between them, and keep one item list for all.'], ['Reorder list', 'Low items are listed with their usual supplier and last purchase rate, ready to become an order.'], ['Customer credit and refills', 'Credit accounts, payment reminders, purchase history and monthly refill reminders.'], ['Supplier returns', 'Expiry and breakage returns, credit notes, schemes and free quantity, all kept in the supplier ledger.'], ['GST return data', 'Sales and purchase registers arranged for GSTR-1 and GSTR-3B, with HSN summary.']],
    faq: [['Can several people bill at the same time?', 'Yes. Each counter bills from the same stock, and each person has a separate login. Edited and cancelled bills stay on record with a name and time.'], ['Can I run more than one branch?', 'Yes. You see sales and stock for every branch from one screen, move stock between branches, and keep one item list for all of them.'], ['Can I move from Marg, Busy, Tally or Excel?', 'Most billing software can export items, parties and stock to Excel. Send us a sample export, and we will tell you what can be moved before you decide.'], ['Does it keep the Schedule H1 register?', 'Yes. When a bill has a Schedule H1 medicine, the patient and prescribing doctor are asked for at the counter, and the register entry is made from that bill.']],
    nh: 'Do you also sell to other stores?', np: 'Wholesale adds party rates, schemes, licence checks, dispatch and collections.', na: ['See Wholesale', PATH.wholesale]},
  wholesale: {name: 'Wholesale', card: 'Party rates, schemes, licence checks, dispatch and collections for distributors and stockists.', need: 'Store software, Wholesale',
    h: 'Pharma wholesale software, from order to payment', p: 'For distributors and stockists who sell to medical stores and hospitals, with many parties, large bills and long credit.',
    f: 'Everything in Retail, and', feats: [['Party rates and schemes', 'PTR, PTS and special rates by party. Schemes such as 10+1 are worked out as you enter the quantity.'], ['Licence check', 'Each party has a drug licence number and expiry date. Billing stops when the licence has expired.'], ['Orders from the field', 'Sales staff send orders from their phone, and the office turns them into bills.'], ['Godown and dispatch', 'Stock by godown and rack, pick lists, route-wise dispatch and delivery status.'], ['Credit and collections', 'Credit limit and days for each party, outstanding by age, and collection lists by route.'], ['E-invoice, e-way bill and recall', 'Data prepared for e-invoices and e-way bills. For a batch recall, find every party that received it.']],
    faq: [['Does it work out schemes such as 10+1?', 'Yes. Enter the quantity ordered, and the free strips, the rate for that party and the amount with GST are worked out for you.'], ['What happens when a party\u2019s drug licence expires?', 'Each party has a drug licence number and expiry date. Billing to that party stops until the renewed licence is entered.'], ['Can I trace a batch that has been recalled?', 'Yes. Search the batch number to see every party that received it.'], ['Can my sales staff send orders from the field?', 'Yes. They send orders from their phone, and the office turns them into bills.']],
    nh: 'Not sure which edition fits?', np: 'See every feature of Mini, Retail and Wholesale side by side.', na: ['Compare the editions', PATH['medical-stores']]}
};
/* ============ OTHER SERVICES: add a line here when CureBolt starts offering something new ============
   [name, what it is, option chosen in the enquiry form] */
const SERVICES = [
  ['Websites', 'Business websites with enquiry forms, booking, catalogues or payments. We can also take over and manage a website you already have.', 'A new website'],
  ['Apps', 'Mobile apps for customers, patients or staff, such as medicine orders, appointments and deliveries.', 'A mobile app']
];
/* comparison table: [feature, Mini, Retail, Wholesale]; 1 = included, 0 = not included, or a short text */
const CMP = {
  'Counter': [['Billing counters', 'One', 'Many', 'Many'], ['Barcode, strip and loose sale', 1, 1, 1], ['Schedule H1 register', 1, 1, 1], ['Day closing', 1, 1, 1], ['Staff logins and edit history', 0, 1, 1]],
  'Stock': [['Batch and expiry', 1, 1, 1], ['Low stock alert', 1, 1, 1], ['Reorder list', 0, 1, 1], ['Stores or godowns', 'One', 'Many', 'Many'], ['Rack locations', 0, 1, 1]],
  'Purchases and accounts': [['Supplier bills and dues', 1, 1, 1], ['Expiry returns, credit notes', 0, 1, 1], ['Customer credit', 0, 1, 1], ['GST summary', 1, 1, 1], ['GSTR-1 and 3B data', 0, 1, 1]],
  'Selling to other stores': [['Party rates and schemes', 0, 0, 1], ['Drug licence check', 0, 0, 1], ['Field orders', 0, 0, 1], ['Dispatch and routes', 0, 0, 1], ['E-invoice, e-way bill data', 0, 0, 1]]
};

/* ---- illustrations: a counter, a shop, a warehouse ---- */
function shelf(x, y, w, rows, gap, pal, seed) {
  let s = '', k = seed, n = 0;
  const rnd = () => (k = (k * 16807) % 2147483647) / 2147483647;
  for (let r = 0; r < rows; r++) {
    const base = y + (r + 1) * gap; let cx = x + 5;
    while (cx < x + w - 18) {
      const bw = 11 + rnd() * 17, bh = gap * (.38 + rnd() * .36), c = pal[Math.floor(rnd() * pal.length)];
      if (cx + bw > x + w - 4) break;
      s += `<g class="it" style="--i:${n++}">` + (rnd() > .6 ? `<rect x="${cx + bw * .22}" y="${base - bh - 5}" width="${bw * .56}" height="6" rx="1.500" fill="${pal[0]}"/><rect x="${cx}" y="${base - bh}" width="${bw}" height="${bh}" rx="3" fill="${c}"/><rect x="${cx}" y="${base - bh * .66}" width="${bw}" height="${bh * .34}" fill="#fff" opacity=".85"/>`
        : `<rect x="${cx}" y="${base - bh}" width="${bw}" height="${bh}" fill="${c}"/><rect x="${cx + bw * .7}" y="${base - bh}" width="${bw * .3}" height="${bh}" fill="#0b2756" opacity=".16"/>`) + '</g>';
      cx += bw + 3 + rnd() * 5;
    }
    s += `<rect x="${x}" y="${base}" width="${w}" height="5" fill="${pal[1]}"/><rect x="${x}" y="${base + 5}" width="${w}" height="5" fill="#0b2756" opacity=".18"/>`;
  }
  return s;
}
const till = (x, y, c, d) => `<path d="M${x} ${y - 38}h50l5 30h-50z" fill="${d}"/><path d="M${x + 4} ${y - 34}h43l3.500 22h-43z" fill="#fff"/><path d="M${x + 9} ${y - 28}h22M${x + 10} ${y - 22}h30" stroke="${c}" stroke-width="3"/><rect x="${x + 16}" y="${y - 8}" width="26" height="8" fill="${d}"/>`;
const SC = [
  `<svg class="sc" viewBox="0 0 400 230" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><rect width="400" height="230" fill="#c8edec"/><path d="M0 0h210L90 230H0z" fill="#dcf3f3"/>${shelf(92, 10, 216, 2, 62, ['#0b2756', '#0b2756', '#02b0af', '#02b0af', '#fff'], 77)}<rect x="60" y="176" width="280" height="54" fill="#0b2756"/><rect x="50" y="168" width="300" height="10" fill="#0b2756"/><rect x="60" y="178" width="280" height="8" fill="#0b2756" opacity=".25"/>${till(176, 168, '#0b2756', '#0b2756')}</svg>`,
  `<svg class="sc" viewBox="0 0 400 310" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><rect width="400" height="310" fill="#7fcfd1"/><path d="M0 0h250L120 310H0z" fill="#97d9db"/><rect x="24" y="62" width="352" height="248" fill="#eefafa"/>${shelf(40, 92, 150, 2, 56, ['#0b2756', '#0b2756', '#02b0af', '#02b0af', '#bfeceb'], 31)}${shelf(210, 92, 150, 2, 56, ['#0b2756', '#0b2756', '#02b0af', '#02b0af', '#bfeceb'], 93)}${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<path d="M${14 + i * 46.500} 34h46.500v40a23.250 16 0 0 1-46.500 0z" class="aw" style="--i:${i * 3 - 30}" fill="${i % 2 ? '#fff' : '#0b2756'}"/>`).join('')}<path d="M14 74h372v10H14z" fill="#0b2756" opacity=".1"/><rect x="24" y="252" width="352" height="58" fill="#0b2756"/><rect x="24" y="244" width="352" height="10" fill="#bfeceb"/>${till(74, 244, '#0b2756', '#081d42')}${till(176, 244, '#0b2756', '#081d42')}${till(278, 244, '#0b2756', '#081d42')}</svg>`,
  (() => { let s = '<svg class="sc" viewBox="0 0 400 390" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs><linearGradient id="wh" x2="0" y2="1"><stop stop-color="#0b2756"/><stop offset="1" stop-color="#1f5190"/></linearGradient></defs><rect width="400" height="390" fill="url(#wh)"/><path d="M120 0h60l60 350H20z" fill="#fff" opacity=".05"/><path d="M270 0h40l70 350H230z" fill="#fff" opacity=".05"/>';
    [[14, 0], [150, 1], [286, 0]].forEach(([x, o], c) => { for (let r = 0; r < 4; r++) { const b = 98 + r * 76; [0, 1].forEach(j => { if ((r * 3 + c * 5 + j * 7) % 6 === 4) return; const h = 40 + ((r * 7 + c * 11 + j * 5) % 3) * 8, col = ['#bfeceb', '#8fdcda', '#e6f7f6'][(r + c + j) % 3]; s += `<g class="it" style="--i:${r * 7 + c * 5 + j * 3}"><rect x="${x + 5 + j * 47}" y="${b - h}" width="42" height="${h}" fill="${col}"/><rect x="${x + 36 + j * 47}" y="${b - h}" width="11" height="${h}" fill="#0b2756" opacity=".14"/><rect x="${x + 22 + j * 47}" y="${b - h}" width="7" height="${h * .42}" fill="#fff" opacity=".8"/></g>`; }); s += `<rect x="${x - 4}" y="${b}" width="108" height="6" fill="#7fcfd1"/>`; } s += `<rect x="${x - 6}" y="30" width="6" height="326" fill="#4f86bd"/><rect x="${x + 102}" y="30" width="6" height="326" fill="#4f86bd"/>`; });
    return s + '<rect y="354" width="400" height="36" fill="#081d42"/><g class="lift"><rect x="196" y="246" width="12" height="112" fill="#fff"/><path d="M196 352h-92v8h92z" fill="#fff"/><rect x="108" y="296" width="40" height="55" fill="#bfeceb"/><rect x="150" y="296" width="40" height="55" fill="#8fdcda"/><rect x="128" y="246" width="44" height="49" fill="#e6f7f6"/><rect x="208" y="292" width="70" height="56" rx="8" fill="#02b0af"/><path d="M214 292l8-52h40l12 52z" fill="none" stroke="#fff" stroke-width="7"/><circle cx="222" cy="352" r="13" fill="#0b2756" stroke="#fff" stroke-width="4"/><circle cx="264" cy="352" r="13" fill="#0b2756" stroke="#fff" stroke-width="4"/></g></svg>'; })()
];
all('[data-eds]').forEach(e => e.innerHTML = Object.keys(ED).map((k, i) => `<a class="ed" style="--i:${i};--k:${i}" href="${PATH[k]}">${SC[i]}<div><h3>${ED[k].name}</h3><p>${ED[k].card}</p><span>See ${ED[k].name}</span></div></a>`).join(''));
$('cmp').innerHTML = '<thead><tr><th scope="col"><span style="position:absolute;clip-path:inset(50%)">Feature</span></th>' + Object.keys(ED).map(k => `<th scope="col"><a href="${PATH[k]}">${ED[k].name}</a></th>`).join('') + '</tr></thead>' + Object.entries(CMP).map(([g, rows]) => `<tbody><tr class="g"><th colspan="4" scope="rowgroup">${g}</th></tr>${rows.map(r => `<tr><td>${r[0]}</td>${r.slice(1).map(c => `<td>${c === 1 ? tick : c === 0 ? '<span class="no" role="img" aria-label="Not included">–</span>' : c}</td>`).join('')}</tr>`).join('')}</tbody>`).join('') + `<tbody><tr class="g"><th colspan="4" scope="rowgroup">Pricing</th></tr><tr><td>Price</td>${Object.keys(ED).map(k => `<td><a href="${ask(ED[k].need)}" aria-label="${ED[k].name} price: click for enquiry">Click for enquiry</a></td>`).join('')}</tr></tbody>`;

$('svc').innerHTML = SERVICES.map(([n, t, need]) => `<a href="${ask(need)}"><h3>${n}</h3><p>${t}</p><span>Click for enquiry</span></a>`).join('') + `<p class="more lead">More services will be added over time. If you need something that is not listed here, <a href="${ask('Another service')}" style="display:inline;padding:0;border:0;color:var(--link);text-decoration:underline">ask us</a>.</p>`;

/* ---- menus ---- */
const topbar = document.querySelector('.top'), ED_HERE = document.body.dataset.edition;
function closeMenus() { topbar.classList.remove('open'); $('menu').setAttribute('aria-expanded', 'false'); $('drop').classList.remove('open'); $('dropb').setAttribute('aria-expanded', 'false'); fab(false); }
function fab(open) { $('fab').classList.toggle('open', open); $('fabb').setAttribute('aria-expanded', open); $('fabb').setAttribute('aria-label', open ? 'Close contact options' : 'Contact CureBolt'); }
addEventListener('pagehide', closeMenus);
$('menu').onclick = () => $('menu').setAttribute('aria-expanded', topbar.classList.toggle('open'));
$('dropb').onclick = () => $('dropb').setAttribute('aria-expanded', $('drop').classList.toggle('open'));
$('fabb').onclick = () => fab(!$('fab').classList.contains('open'));
document.addEventListener('click', e => { if (!$('fab').contains(e.target)) fab(false); if (!$('drop').contains(e.target)) { $('drop').classList.remove('open'); $('dropb').setAttribute('aria-expanded', 'false'); } });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenus(); });

/* ---- console: today ---- */
const hrs = [1850, 2960, 4310, 4820, 3940, 2480, 2260, 3120, 5240, 6830, 6540, 3910], bills = 96, sales = hrs.reduce((a, b) => a + b);
const clock = h => (h % 12 || 12) + (h < 12 ? ' am' : ' pm');
const exp = [[['Amlodipine 5 mg', 'AM2207', 18, 51], ['Cough syrup 100 ml', 'CS118', 9, 98]], [['Pantoprazole 40 mg', 'PT904', 12, 155], ['Eye drops 5 ml', 'ED331', 14, 72]], [['Vitamin D3 60,000 IU', 'VD612', 25, 148]], [['Metformin 500 mg', 'MF450', 22, 42], ['Antacid gel 170 ml', 'AG076', 16, 120]], [['Cefixime 200 mg', 'CX815', 8, 109]], [['Paracetamol 650 mg', 'PC099', 40, 34], ['ORS sachet', 'OR517', 30, 22], ['Calcium tablets', 'CL240', 11, 105]]];
const worth = m => m.reduce((t, b) => t + b[2] * b[3], 0), most = Math.max(...exp.map(worth));
const sup = [['Supplier A', 'Bill 3318', 'Due yesterday', 18640, 1], ['Supplier B', 'Bill 0972', 'Due in 2 days', 12480], ['Supplier C', 'Bill 1156', 'Due in 5 days', 10080], ['Supplier D', 'Bill 4401', 'Due in 19 days', 26350]];
const due = () => sup.reduce((t, s, i) => t + (S.paid.includes(i) ? 0 : s[3]), 0);
function pane(p) { S.pane = p; all('[data-pane]').forEach(x => x.hidden = x.dataset.pane !== p); all('#side button').forEach(b => b.setAttribute('aria-pressed', b.dataset.p === p)); if (p === 'today') today(); }
function today() {
  $('k-sales').textContent = r0(sales); $('k-bills').textContent = bills; $('k-avg').textContent = r0(sales / bills);
  $('hourt').textContent = `${clock(9 + S.hour)} to ${clock(10 + S.hour)}, ${r0(hrs[S.hour])}`;
  $('hours').innerHTML = hrs.map((v, i) => `<button data-h="${i}" aria-pressed="${i === S.hour}" aria-label="${clock(9 + i)}, ${r0(v)}"><i style="--i:${i};height:${v / Math.max(...hrs) * 100}%"></i></button>`).join('');
  $('todo').innerHTML = `<button data-p="expiry"><b class="w">${r0(worth(exp[0]))} of stock expires in ${month(1, {month: 'long'})}</b><span>${exp[0].length} batches to return</span></button><button data-p="suppliers"><b>${due() ? r0(due()) + ' to pay suppliers' : 'All suppliers paid'}</b><span>${S.paid.includes(0) ? 'Nothing overdue' : 'One bill is overdue'}</span></button><button data-p="billing"><b>Bill ${S.no} is ${Object.keys(S.bill).length ? 'waiting to be saved' : 'ready to start'}</b><span>Continue at the counter</span></button>`;
}
$('hours').onclick = e => { const b = e.target.closest('[data-h]'); if (b) { S.hour = +b.dataset.h; today(); refocus(`[data-h="${S.hour}"]`); } };
$('side').onclick = $('todo').onclick = e => { const b = e.target.closest('[data-p]'); if (b) { pane(b.dataset.p); refocus(`#side [data-p="${b.dataset.p}"]`); } };

/* ---- console: billing ---- */
const meds = [['Paracetamol 650 mg', 'Strip of 15', 34, 14, 120], ['Pantoprazole 40 mg', 'Strip of 15', 155, 9, 46], ['Cefixime 200 mg', 'Strip of 10', 109, 11, 30], ['Amlodipine 5 mg', 'Strip of 15', 51, 1, 18], ['ORS sachet, orange', '21 g', 22, 16, 85], ['Metformin 500 mg', 'Strip of 20', 42, 13, 64], ['Vitamin D3 60,000 IU', 'Pack of 4', 148, 7, 25]].map(([n, p, m, e, s], i) => ({i, n, p, m, e, s}));
S.stock = meds.map(m => m.s);
function items() {
  const q = $('find').value.trim().toLowerCase(), list = meds.filter(m => m.n.toLowerCase().includes(q)).slice(0, 6);
  $('items').innerHTML = list.map(m => `<button data-add="${m.i}"><b>${m.n}</b><span>${r0(m.m)}</span><small${m.e < 3 ? ' class="w"' : ''}>Exp ${month(m.e)}</small><small>${S.stock[m.i]} left</small></button>`).join('') || '<p>No sample item with that name. Try “para”.</p>';
}
function bill() {
  const ids = Object.keys(S.bill), total = ids.reduce((t, i) => t + meds[i].m * S.bill[i], 0), base = total / 1.05;
  $('billno').textContent = 'Bill ' + S.no;
  $('lines').innerHTML = ids.map(i => `<li><span>${meds[i].n}<small>${meds[i].p}</small></span><span class="qty"><button data-q="${i},-1" aria-label="One less ${meds[i].n}">−</button><span>${S.bill[i]}</span><button data-q="${i},1" aria-label="One more ${meds[i].n}">+</button></span><span>${rs(meds[i].m * S.bill[i])}</span></li>`).join('') || '<li><span>Add a medicine to start a bill.</span></li>';
  $('rx').hidden = !S.bill[2];
  $('sum').innerHTML = `<dt>Taxable value</dt><dd>${rs(base)}</dd><dt>GST 5%, included in MRP</dt><dd>${rs(total - base)}</dd><dt class="t">Total</dt><dd class="t">${rs(total)}</dd>`;
  $('save').disabled = !ids.length;
}
function add(i, d) {
  const q = (S.bill[i] || 0) + d; $('say').textContent = '';
  if (q > S.stock[i]) { $('say').textContent = `Only ${S.stock[i]} in stock.`; return; }
  if (q < 1) delete S.bill[i]; else S.bill[i] = q;
  bill();
}
$('find').oninput = items;
$('items').onclick = e => { const b = e.target.closest('[data-add]'); if (b) add(b.dataset.add, 1); };
$('lines').onclick = e => { const b = e.target.closest('[data-q]'); if (!b) return; const k = b.dataset.q, [i, d] = k.split(','); add(i, +d); refocus(`[data-q="${k}"]`); };
$('save').onclick = () => {
  if (S.bill[2]) { const miss = ['patient', 'doctor'].find(f => !$(f).value.trim()); if (miss) { $('say').textContent = miss === 'patient' ? 'Enter the patient’s name to save this bill.' : 'Enter the prescribing doctor to save this bill.'; $(miss).focus(); return; } }
  const h1 = S.bill[2]; for (const i in S.bill) S.stock[i] -= S.bill[i];
  $('say').textContent = `Bill ${S.no} saved. Stock updated${h1 ? ' and the H1 register filled' : ''}.`;
  S.no++; S.bill = {}; $('patient').value = $('doctor').value = ''; items(); bill();
};

/* ---- console: expiry and suppliers ---- */
function months(k) {
  S.exp = k;
  $('months').innerHTML = exp.map((m, i) => `<button data-m="${i}" aria-pressed="${i === k}"><span>${month(i + 1)}</span><i style="width:${worth(m) / most * 100}%"></i><span>${r0(worth(m))}</span></button>`).join('');
  $('batch').innerHTML = `<h3>${month(k + 1, {month: 'long', year: 'numeric'})}</h3><ul>${exp[k].map(b => `<li><span>${b[0]}<small>Batch ${b[1]}, ${b[2]} units</small></span><span>${r0(b[2] * b[3])}</span></li>`).join('')}</ul><p>${k < 2 ? 'Send these back to the supplier now.' : 'There is time to sell these first. They move to the front of the batch list.'}</p>`;
}
$('months').onclick = e => { const b = e.target.closest('[data-m]'); if (b) { months(+b.dataset.m); refocus(`[data-m="${S.exp}"]`); } };
function suppliers() {
  $('sup').innerHTML = sup.map((s, i) => { const p = S.paid.includes(i); return `<li><span><b>${s[0]}</b><small>${s[1]}</small></span><span${s[4] && !p ? ' class="w"' : ''}>${p ? 'Paid today' : s[2]}</span><span class="a">${r0(s[3])}</span>${p ? '<span class="paid">Paid</span>' : `<button data-s="${i}" aria-label="Mark ${s[0]} as paid">Mark paid</button>`}</li>`; }).join('');
  $('suptot').innerHTML = due() ? `<b>${r0(due())}</b> left to pay.` : 'All bills are paid. The supplier ledgers are up to date.';
}
$('sup').onclick = e => { const b = e.target.closest('[data-s]'); if (b) { S.paid.push(+b.dataset.s); suppliers(); refocus('[data-s]'); } };

/* ---- edition page and its demo ---- */
let cur = '';
const DEMO = {
  mini() {
    const v = [500, 200, 100, 50, 1], want = 12450, got = v.reduce((t, x, i) => t + x * S.notes[i], 0), d = got - want;
    return `<h3>Close the day</h3><p>Count the drawer. The software knows how much cash should be there.</p><div class="cash"><ul>${v.map((x, i) => `<li><span>${x === 1 ? 'Coins, in ₹50 steps' : '₹' + x + ' notes'}</span><span class="qty"><button data-n="${i},-1" aria-label="Less">−</button><span style="min-width:34px">${S.notes[i]}</span><button data-n="${i},1" aria-label="More">+</button></span><span>${r0(x * S.notes[i])}</span></li>`).join('')}</ul></div><div class="res${d ? ' bad' : ''}" role="status"><span>${d ? (d < 0 ? 'Short by ' : 'Extra ') + r0(Math.abs(d)) : 'The drawer matches'}</span><span>${r0(got)}</span><small>${d ? `Cash bills today come to ${r0(want)}. ${d === -100 ? 'Try adding one ₹100 note.' : 'Check the count again.'}` : 'The day can be closed.'}</small></div>`;
  },
  retail() {
    const n = ['Main store', 'Station road', 'Civil lines'], low = S.branch.map(x => x < 10), i = S.branch.indexOf(Math.min(...S.branch)), j = S.branch.indexOf(Math.max(...S.branch));
    return `<h3>Metformin 500 mg, every branch</h3><p>Strips in stock. Any branch below 10 is marked.</p><ul class="br">${n.map((b, k) => `<li class="${low[k] ? 'low' : ''}"><span>${b}</span><i style="width:${Math.max(2, S.branch[k] / 45 * 100)}%"></i><span>${S.branch[k]}</span></li>`).join('')}</ul><div class="res${low.some(Boolean) ? ' bad' : ''}" role="status"><span>${low.some(Boolean) ? `${n[i]} will run out first` : 'Every branch has enough'}</span><small>${low.some(Boolean) ? `${n[j]} has ${S.branch[j]}. Moving 10 saves a new purchase.` : 'The transfer note is made and both stocks are updated.'}</small></div><div class="acts" style="margin-top:18px">${low.some(Boolean) ? `<button class="btn" data-mv="${j},${i}">Move 10 to ${n[i]}</button>` : '<button class="btn line" data-mv="r">Start again</button>'}</div>`;
  },
  wholesale() {
    const P = [['Medical store A', month(20), 60000, 21400], ['Medical store B', month(-1), 40000, 8200], ['Nursing home C', month(8), 25000, 19600]], p = P[S.party], q = S.strips, free = Math.floor(q / 10), amt = q * 31.5, room = p[2] - p[3], stop = S.party === 1 ? 'Billing stopped: drug licence has expired' : amt * 1.05 > room ? 'Over the credit limit' : '';
    return `<h3>New order</h3><p>Paracetamol 650 mg, scheme 10+1</p><div class="seg">${P.map((x, i) => `<button data-pt="${i}" aria-pressed="${i === S.party}">${x[0]}</button>`).join('')}</div><dl class="ord"><div><dt>Strips ordered</dt><dd class="qty"><button data-st="-10" aria-label="10 fewer strips">−</button><span style="min-width:44px">${q}</span><button data-st="10" aria-label="10 more strips">+</button></dd></div><div><dt>Free under the scheme</dt><dd>${free} strips</dd></div><div><dt>Rate for this party</dt><dd>₹31.50</dd></div><div><dt>Amount with 5% GST</dt><dd class="big">${rs(amt * 1.05)}</dd></div><div><dt>Credit available</dt><dd>${r0(room)}</dd></div><div><dt>Drug licence valid until</dt><dd>${p[1]}</dd></div></dl><div class="res${stop ? ' bad' : ''}" role="status"><span>${stop || 'Ready to bill'}</span><small>${S.party === 1 ? 'Ask the party for the renewed licence, then update the date.' : stop ? 'Collect a payment or reduce the quantity.' : `Send ${q + free} strips and charge for ${q}.`}</small></div>`;
  }
};
function demo() { $('ed-demo').innerHTML = DEMO[cur](); }
$('ed-demo').onclick = e => {
  const b = e.target.closest('button'); if (!b) return; const d = b.dataset; let key = '';
  if (d.n) { const [i, s] = d.n.split(',').map(Number); S.notes[i] = Math.max(0, S.notes[i] + s * (i === 4 ? 50 : 1)); key = `[data-n="${d.n}"]`; }
  if (d.mv) { if (d.mv === 'r') S.branch = [42, 6, 23]; else { const [a, c] = d.mv.split(',').map(Number); S.branch[a] -= 10; S.branch[c] += 10; } key = '[data-mv]'; }
  if (d.pt) { S.party = +d.pt; key = `[data-pt="${d.pt}"]`; }
  if (d.st) { S.strips = Math.min(2000, Math.max(10, S.strips + +d.st)); key = `[data-st="${d.st}"]`; }
  demo(); refocus('#ed-demo ' + key);
};
function edition(k) {
  cur = k; const x = ED[k];
  $('ed-name').textContent = x.name; $('ed-faq').innerHTML = x.faq.map(([q, a], i) => `<details${i ? '' : ' open'}><summary>${q}</summary><p>${a}</p></details>`).join('') + `<details><summary>What does ${x.name} cost?</summary><p><a href="${ask(x.need)}">Click for enquiry</a> and tell us how your business is set up. We will reply with a written quotation.</p></details>`; $('ed-h').textContent = x.h; $('ed-p').textContent = x.p; $('ed-cta').href = $('ed-price').href = ask(x.need);
  $('ed-f').textContent = x.f; $('ed-feat').innerHTML = x.feats.map(f => `<div><h3>${f[0]}</h3><p>${f[1]}</p></div>`).join('');
  $('ed-nh').textContent = x.nh; $('ed-np').textContent = x.np; $('ed-na').textContent = x.na[0]; $('ed-na').href = x.na[1];
  demo();
}

/* ---- moving old records ---- */
const line = '<svg viewBox="0 0 60 12" preserveAspectRatio="none" aria-hidden="true"><path d="M0 6h58" stroke="#02b0af" stroke-width="1.500"/><circle cx="56" cy="6" r="3.500" fill="#02b0af"/></svg>';
$('map').innerHTML = '<li><span>In your old file</span><span></span><span>In CureBolt</span></li>' + [['PCM 650 TAB 15S', 'Paracetamol 650 mg, strip of 15'], ['BATCH PC099', 'Batch PC099'], ['EXP 06/27', 'Expires June 2027'], ['HSN 3004', 'HSN 3004, GST 5%'], ['OP BAL 18640 CR', '₹18,640 to pay the supplier']].map(m => `<li><span>${m[0]}</span>${line}<b>${m[1]}</b></li>`).join('');

/* ---- hospital bed board: u in use, f free, o leaving today, c cleaning ---- */
const wards = [['General ward', 'G', 'uufuuocuuufu'], ['Private rooms', 'P', 'ufuuofuc'], ['ICU', 'I', 'uuufuu'], ['Maternity', 'M', 'uo']];
const st = {u: ['use', 'In use', 'A patient is admitted here. Nursing notes and charges are on the patient’s record.'], f: ['free', 'Free', 'Ready for admission.'], o: ['out', 'Leaving', 'Discharge is planned today. The final bill is being prepared.'], c: ['clean', 'Cleaning', 'Housekeeping will mark this bed free when it is ready.']};
function beds(sel) {
  S.bed = sel;
  let bi = 0;
  $('wards').innerHTML = wards.map(([n, p, b]) => { const c = k => b.split(k).length - 1; return `<div class="ward"><div><h3>${n}</h3><small>${c('f') ? c('f') + ' free' : 'None free'} of ${b.length}${c('o') ? `, ${c('o')} leaving today` : ''}</small></div><div>${[...b].map((k, i) => `<button class="bed ${st[k][0]}" style="--i:${bi++}" data-b="${p}${i + 1}" data-k="${k}" aria-pressed="${sel === p + (i + 1)}"><b>${p}${i + 1}</b>${st[k][1]}</button>`).join('')}</div></div>`; }).join('');
  const s = st[document.querySelector(`[data-b="${sel}"]`).dataset.k];
  $('bedinfo').innerHTML = `<h3>Bed ${sel}</h3><p>${s[2]}</p>`;
}
$('wards').onclick = e => { const b = e.target.closest('[data-b]'); if (b) { beds(b.dataset.b); refocus(`[data-b="${S.bed}"]`); } };

/* ---- website concepts ---- */
const art = {
 Pharmacy:`<rect width="300" height="270" fill="#bfdcd4"/><path d="M0 0h130L0 180z" fill="#d6eae4"/><g fill="#0f4f4a"><rect y="104" width="300" height="7"/><rect y="204" width="300" height="7"/></g><g><rect x="24" y="44" width="38" height="60" rx="4" fill="#fff"/><rect x="24" y="62" width="38" height="22" fill="#e0664a"/><rect x="30" y="34" width="26" height="12" fill="#0f4f4a"/><rect x="74" y="58" width="56" height="46" fill="#f7c9a9"/><rect x="74" y="58" width="16" height="46" fill="#e8ab82"/><rect x="142" y="38" width="30" height="66" rx="5" fill="#2d7f76"/><rect x="142" y="62" width="30" height="20" fill="#fff"/><rect x="184" y="70" width="84" height="34" fill="#fff"/><rect x="184" y="70" width="84" height="9" fill="#e0664a"/><rect x="30" y="152" width="80" height="52" fill="#fff"/><rect x="30" y="152" width="22" height="52" fill="#2d7f76"/><path d="M122 204v-44q0-10 10-10h20q10 0 10 10v44z" fill="#e8ab82"/><rect x="130" y="138" width="24" height="14" fill="#0f4f4a"/><rect x="176" y="160" width="40" height="44" fill="#e0664a"/><rect x="224" y="144" width="40" height="60" rx="4" fill="#fff"/><rect x="224" y="166" width="40" height="20" fill="#2d7f76"/></g><rect y="211" width="300" height="59" fill="#8fbfb3"/>`,
 Hospital:`<defs><linearGradient id="SKY" x2="0" y2="1"><stop stop-color="#a9cdee"/><stop offset="1" stop-color="#f3e3e0"/></linearGradient></defs><rect width="300" height="270" fill="url(#SKY)"/><path d="M0 170q70-34 150-12t150-14v126H0z" fill="#a8bfd8"/><path d="M60 78h130v160H60z" fill="#fff"/><path d="M190 78l40 20v140h-40z" fill="#c4d2e6"/><path d="M20 140h40v98H20z" fill="#e8eef7"/><g fill="#23408e">${[0,1,2,3].map(r=>[0,1,2,3].map(c=>`<rect x="${72+c*29}" y="${94+r*28}" width="19" height="16"/>`).join('')).join('')}<rect x="112" y="208" width="30" height="30"/><rect x="28" y="156" width="24" height="10"/><rect x="28" y="180" width="24" height="10"/></g><rect x="104" y="50" width="42" height="28" fill="#23408e"/><path d="M122 54h6v7h7v6h-7v7h-6v-7h-7v-6h7z" fill="#fff"/><rect y="238" width="300" height="32" fill="#5d7299"/><g fill="#2f6b4f"><circle cx="262" cy="212" r="22"/><rect x="259" y="222" width="6" height="20"/></g>`,
 Manufacturer:`<rect width="300" height="270" fill="#d9c7b0"/><circle cx="216" cy="78" r="38" fill="#f3e2c4"/><path d="M0 236V136l60-36v36l60-36v36l60-36v136z" fill="#7a3b22"/><path d="M180 136h120v100H180z" fill="#94502f"/><path d="M236 136l5-104h20l5 104z" fill="#5a2a18"/><path d="M239 52h24l1 14h-26z" fill="#f3e2c4"/><g fill="#f0c987"><rect x="16" y="162" width="30" height="20"/><rect x="62" y="162" width="30" height="20"/><rect x="108" y="162" width="30" height="20"/><rect x="196" y="156" width="88" height="14"/></g><rect x="200" y="186" width="80" height="50" fill="#3b1a0e"/><path d="M200 196h80M200 206h80M200 216h80" stroke="#5a2a18" stroke-width="2"/><rect y="236" width="300" height="34" fill="#3b1a0e"/>`
};
const kinds = {
  Pharmacy: ['#0f4f4a', '#e3f0ec', 'Your Pharmacy', 'Medicines, Services, Visit us', 'Your medicines, ready when you arrive', 'Send a prescription and we will call to confirm.', 'Upload prescription', [['Licence details', 'Shown clearly on every page'], ['Pharmacist on duty', 'Name and timings'], ['Refill reminders', 'For monthly medicines']]],
  Hospital: ['#23408e', '#eaf0f9', 'Your Hospital', 'Doctors, Departments, Patients', 'Find the right doctor and book a time', 'Choose a department, see who is available, and reserve a visit.', 'Book appointment', [['Emergency', 'Number at the top of each page'], ['Departments', 'Doctors, timings and fees'], ['For patients', 'Reports, insurance and visits']]],
  Manufacturer: ['#7a3b22', '#f5ede3', 'Your Company', 'Products, Capabilities, Quality', 'Parts made to your drawing, delivered on time', 'Send a drawing and quantity to receive a quotation.', 'Request a quotation', [['Products', 'Sizes, grades and downloads'], ['Capabilities', 'Machines and capacity'], ['Quality', 'Inspection and certificates']]]
};
let uid = 0;
const pic = k => `<svg viewBox="0 0 300 270" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${art[k].replaceAll('SKY', 'sky' + ++uid)}</svg>`;
const phone = k => { const [a, b, n, , h, , c] = kinds[k]; return `<div class="phone" aria-hidden="true"><b style="color:${a}">${n}</b>${pic(k)}<div class="pp" style="background:${b}"><h3 style="color:${a}">${h}</h3><span class="cta" style="background:${a}">${c}</span></div></div>`; };
$('phones').innerHTML = Object.keys(kinds).map(phone).join('');
/* app concepts: [accent, tint, app name, line under it, large figure and its label, rows, button] */
const APPS = [
  ['#0f6f69', '#e3f3f1', 'Your Pharmacy', 'Medicines due soon', '', '', [['Metformin 500 mg', '2 strips', '3 days'], ['Amlodipine 5 mg', '1 strip', '3 days'], ['Pantoprazole 40 mg', '1 strip', '9 days']], 'Reorder two medicines'],
  ['#23408e', '#eaf0f9', 'Your Hospital', 'Appointment today', '14', 'Your token. The doctor is seeing token 11.', [['Consultation', 'Room 4', '11:30 am'], ['Blood report', 'Uploaded', 'Ready']], 'Show directions'],
  ['#1c4a86', '#e6edf6', 'Your Deliveries', 'Route for today', '', '', [['Medical store A', '12 cartons', 'Delivered'], ['Nursing home C', '4 cartons', 'Next stop'], ['Medical store D', '7 cartons', '4.2 km']], 'Mark as delivered']
];
$('apps').innerHTML = APPS.map(([a, b, n, t, f, l, rows, c]) => `<div class="phone appx" aria-hidden="true" style="--a:${a};--b:${b}"><header><b>${n}</b>${t}</header>${f ? `<div class="big"><strong>${f}</strong>${l}</div>` : ''}<ul>${rows.map(x => `<li><span>${x[0]}<small>${x[1]}</small></span><em>${x[2]}</em></li>`).join('')}</ul><span class="cta">${c}</span></div>`).join('');
function site(k) {
  S.web = k; const [a, b, n, nav, h, p, c, g] = kinds[k];
  $('tabs').innerHTML = Object.keys(kinds).map(x => `<button data-t="${x}" aria-pressed="${x === k}">${x}</button>`).join('');
  $('show').innerHTML = `<div class="site" style="--a:${a};--b:${b}"><div class="chrome">www.yourbusiness.example</div><header><span>${n}</span><span>${nav}</span></header><div class="h"><div><h3>${h}</h3><p>${p}</p><span class="cta">${c}</span></div>${pic(k)}</div><div class="g">${g.map(x => `<div><b>${x[0]}</b><br>${x[1]}</div>`).join('')}</div></div>${phone(k)}`;
}
$('tabs').onclick = e => { const k = e.target.dataset.t; if (k) { site(k); refocus(`[data-t="${k}"]`); } };

/* ---- enquiry: one press sends it to CureBolt's email and Google Sheet; the visitor can add WhatsApp with a second press ---- */
let ticket = '';
const newTicket = () => ticket = Date.now().toString(36) + Math.random().toString(36).slice(2, 10);
$('form').onsubmit = async e => {
  e.preventDefault(); if ($('send').disabled) return;
  const v = i => $('f-' + i).value.trim(), c = v('phone'), reach = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(c) || (/^[\d\s+().-]+$/.test(c) && /^\d{10,15}$/.test(c.replace(/\D/g, '')));
  $('e-name').textContent = v('name') ? '' : 'Enter your name.'; $('e-phone').textContent = reach ? '' : c ? 'Check this. Enter a 10-digit mobile number or an email address.' : 'Enter a phone number or email so we can reply.';
  ['name', 'phone'].forEach(i => $('f-' + i).setAttribute('aria-invalid', !!$('e-' + i).textContent));
  if (!v('name') || !reach) { $(v('name') ? 'f-phone' : 'f-name').focus(); return; }
  const t = `Name: ${v('name')}\nPhone or email: ${c}\n${v('org') ? `Business: ${v('org')}\n` : ''}Interested in: ${v('need')}${v('msg') ? `\n\n${v('msg')}` : ''}`;
  $('wa').href = $('okwa').href = wa('Hello CureBolt, here is my enquiry.\n\n' + t);
  $('fail').hidden = true; $('send').disabled = true; $('send').textContent = 'Sending…';
  let sent = false; const stop = new AbortController(), timer = setTimeout(() => stop.abort(), 30000);
  if (ENQUIRY) try { // plain text, because the script cannot answer the extra check that browsers make for JSON
    const r = await fetch(ENQUIRY, {method: 'POST', headers: {'Content-Type': 'text/plain;charset=utf-8'}, signal: stop.signal, body: JSON.stringify({id: ticket || newTicket(), name: v('name'), contact: c, business: v('org'), need: v('need'), message: v('msg'), website: $('f-website').value})});
    sent = (await r.json()).ok === true;
  } catch { }
  clearTimeout(timer); $('send').disabled = false; $('send').textContent = 'Submit enquiry';
  if (sent) { $('okt').textContent = 'Thank you, ' + v('name'); $('form').hidden = true; $('ok').hidden = false; $('ok').focus(); ticket = ''; return; }
  $('mail').href = `mailto:${EMAIL}?subject=${encodeURIComponent('Enquiry: ' + v('need'))}&body=${encodeURIComponent(t)}`;
  $('failt').textContent = ENQUIRY ? 'Your enquiry could not be sent. Check your internet connection and press Submit again, or send it yourself:' : 'Send your enquiry to us in one of these ways:';
  $('fail').hidden = false; $('fail').scrollIntoView({block: 'nearest'});
};
$('form').addEventListener('input', () => ticket = '');
$('again').onclick = () => { $('form').reset(); $('ok').hidden = true; $('form').hidden = false; $('f-name').focus(); };

/* ---- start ---- */
if (document.getElementById('console')) { items(); bill(); months(S.exp); suppliers(); pane(S.pane); }
if (document.getElementById('tabs')) site(S.web);
if (document.getElementById('wards')) beds(S.bed);
if (ED_HERE) edition(ED_HERE);
/* a link such as /contact/#store-software-retail opens the form with that choice made */
{ const pick = () => { const o = [...document.querySelectorAll('#f-need option')].find(o => slug(o.textContent) === location.hash.slice(1)); if (o) $('f-need').value = o.textContent; }; pick(); addEventListener('hashchange', pick); }
