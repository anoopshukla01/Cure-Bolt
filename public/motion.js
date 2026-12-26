/* Motion for the whole site. Nothing here is needed to read or use a page: without the .fx class everything is simply still. */
window.cbMotion = true;
{
const spare = {}, root = document.documentElement, byId = i => document.getElementById(i) || (spare[i] ||= document.createElement('canvas')), clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const can = matchMedia('(prefers-reduced-motion:no-preference)').matches && 'IntersectionObserver' in window;
let on = root.classList.contains('fx'), lenis = null, view = null, dirty = true;

/* ---- smooth wheel scrolling; touch screens keep their own ---- */
function smooth(yes) {
  if (yes && !lenis && window.Lenis) { lenis = window.cbLenis = new Lenis({lerp: .11, wheelMultiplier: 1}); }
  if (!yes && lenis) { lenis.destroy(); lenis = window.cbLenis = null; }
}

/* ---- things that play once, when they come into view ---- */
const seen = new IntersectionObserver(es => {
  let n = 0;
  es.filter(e => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top || a.boundingClientRect.left - b.boundingClientRect.left).forEach(e => {
    if (e.target.classList.contains('up')) e.target.style.setProperty('--d', Math.min(n++, 9) * 75 + 'ms');
    e.target.classList.add('on'); seen.unobserve(e.target);
    if (e.target.id === 'hours') count();
  });
}, {threshold: .12, rootMargin: '0px 0px -7% 0px'});
function split(h) {
  let i = 0; const words = h.textContent.trim().split(/\s+/);
  h.classList.remove('on'); h.textContent = '';
  words.forEach(w => { const a = document.createElement('span'), b = document.createElement('span'); a.className = 'wd'; b.textContent = w; b.style.setProperty('--i', i++); a.append(b); h.append(a, ' '); });
}
const UP = '.lead,.acts,.ready li,.ready .in>div>p,.feat>div,.steps li,.path li,.map li,.two li,.two p,.faq details,.tabs,.cmp tbody tr,.reach dl,.card,.svc a,.svc .more,.edp .name,.next p';
function scan(box) {
  box.querySelectorAll('h1,h2').forEach(h => { if (!h.querySelector('.wd')) { split(h); seen.observe(h); } });
  box.querySelectorAll(UP).forEach(e => { if (e.closest('.demo,.console,.card .card')) return; if (!e.classList.contains('up')) { e.classList.add('up'); seen.observe(e); } });
  box.querySelectorAll('.eds,.beds,.demo,.hours').forEach(e => { if (!e.dataset.fx) { e.dataset.fx = 1; seen.observe(e); } });
}
function count() { // the day's figures run up once
  const t0 = performance.now(), run = t => { const k = 1 - Math.pow(1 - clamp((t - t0) / 1300), 4); byId('k-sales').textContent = r0(sales * k); byId('k-bills').textContent = Math.round(bills * k); if (k < 1) requestAnimationFrame(run); };
  if (on) requestAnimationFrame(run);
}

/* ---- the logo in 3D: 90 rendered frames. 0 to 55 play once, 55 to 89 follow the scroll ---- */
const REST = 55, LAST = 89, capw = byId('capw'), cv = byId('capc'), cx = cv.getContext('2d');
const small = innerWidth < 700 || (navigator.deviceMemory || 8) <= 3, W = small ? 640 : 1000, H = Math.round(W * 858 / 1000), STEP = small ? 2 : 1;
const blobs = [], maps = new Map(), busy = new Set(), IDX = []; for (let i = REST % STEP; i <= LAST; i += STEP) IDX.push(i);
let cur = IDX[0], drawn = -1, playing = false, rested = false, got = 0, started = false, restAt = 0;
cv.width = W; cv.height = H;
async function load() {
  if (started) return; started = true;
  let next = 0; const failed = () => capw.classList.add('fail');
  const worker = async () => { while (next < IDX.length) { const i = IDX[next++]; try { const r = await fetch(`/frames/${String(i).padStart(2, '0')}.webp`); if (!r.ok) throw 0; blobs[i] = await r.blob(); got++; } catch { if (i < REST) failed(); } } };
  setTimeout(() => { if (drawn < 0) failed(); }, 6000);
  await Promise.all([1, 2, 3, 4, 5, 6].map(worker));
}
function want(i) { // decode off the main thread, a little ahead of time
  if (maps.has(i) || busy.has(i) || !blobs[i]) return; busy.add(i);
  createImageBitmap(blobs[i], {resizeWidth: W, resizeHeight: H, resizeQuality: 'high'}).then(b => { maps.set(i, b); drawn = drawn < 0 ? -1 : drawn; dirty = true; }).catch(() => {}).finally(() => busy.delete(i));
}
function prepare(f) {
  const a = IDX.findIndex(i => i >= f - STEP), from = Math.max(0, a - 1);
  for (let k = from; k < Math.min(IDX.length, from + 12); k++) want(IDX[k]);
  if (rested) { for (const i of IDX) if (i >= REST - 8) want(i); for (const [i, b] of maps) if (i < REST - 8) { b.close(); maps.delete(i); } }
}
const sh = byId('caps'), s2 = sh.getContext('2d'), tiny = document.createElement('canvas'), s1 = tiny.getContext('2d');
tiny.width = 30; tiny.height = 26; sh.width = 120; sh.height = 104;
function shade() { // a soft shadow: the picture shrunk to a few pixels, tinted navy and stretched back
  s1.globalCompositeOperation = 'source-over'; s1.clearRect(0, 0, 30, 26); s1.imageSmoothingQuality = 'high'; s1.drawImage(cv, 0, 0, 30, 26);
  s1.globalCompositeOperation = 'source-in'; s1.fillStyle = '#0b2756'; s1.fillRect(0, 0, 30, 26);
  s2.clearRect(0, 0, 120, 104); s2.imageSmoothingQuality = 'high'; s2.drawImage(tiny, 0, 0, 120, 104);
}
function paint(f) {
  let lo = IDX[0]; for (const i of IDX) if (i <= f + 1e-6) lo = i; const hi = Math.min(lo + STEP, IDX[IDX.length - 1]), A = maps.get(lo), B = maps.get(hi);
  if (!A && !B) return false;
  const k = (rested || STEP > 1) && A && B && hi !== lo ? (f - lo) / STEP : 0;
  cx.globalCompositeOperation = 'source-over'; cx.clearRect(0, 0, W, H); cx.globalAlpha = 1 - k; cx.drawImage(A || B, 0, 0);
  if (k > .02) { cx.globalCompositeOperation = 'lighter'; cx.globalAlpha = k; cx.drawImage(B, 0, 0); }
  cx.globalAlpha = 1; shade();
  return true;
}

/* ---- everything tied to the scroll position ---- */
const stage = byId('stage'), intro = byId('intro'), desk = byId('desk'), con = byId('console'), end = byId('end');
let q = 0, mx = 0, my = 0, px = 0, py = 0, last = 0, lastY = -1, barH = 76;
const fine = matchMedia('(hover:hover) and (pointer:fine)').matches;
if (fine) addEventListener('pointermove', e => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; }, {passive: true});
const touch = matchMedia('(pointer:coarse)').matches; let VH = innerHeight, VW = innerWidth;
function measure() { if (!touch || innerWidth !== VW) { VH = innerHeight; VW = innerWidth; } barH = document.querySelector('.top').offsetHeight; if (stage.offsetHeight) stage.style.setProperty('--st', Math.min(barH, VH - stage.offsetHeight) + 'px'); dirty = true; }
addEventListener('resize', measure, {passive: true}); document.fonts?.ready.then(measure);
const set = (e, k, v) => { v = v.toFixed(4); if (e['_' + k] !== v) { e['_' + k] = v; e.style.setProperty('--' + k, v); } };
function linked(y) {
  const vh = innerHeight, near = r => r.bottom > -vh * .3 && r.top < vh * 1.3;
  const enter = (r, a, b) => clamp((vh * a - r.top) / (vh * (a - b)));
  view.querySelectorAll('.light').forEach(e => { const r = e.getBoundingClientRect(); if (near(r)) set(e, 'q', 1 - enter(r, 1, .3)); });
  view.querySelectorAll('.slips,.show').forEach(e => { const r = e.getBoundingClientRect(); if (near(r)) { const p = enter(r, .98, .32); set(e, 'p', 1 - Math.pow(1 - p, 2)); } });
  view.querySelectorAll('.phones').forEach(e => { const r = e.getBoundingClientRect(); if (near(r)) set(e, 'c', clamp((vh - r.top) / (vh + r.height))); });
  if (end.isConnected) { const r = end.getBoundingClientRect(); if (near(r)) set(end, 'c', clamp((vh - r.top) / (vh * .9))); }
  view.querySelectorAll('.abt').forEach(e => set(e, 's', clamp(y / 900)));
}
function hero(t, dt, y) {
  const h = stage.offsetHeight || 700, goal = clamp((y - Math.max(0, h + barH - VH) * .8) / (h * .72)), p = clamp(y / (VH * .62));
  if (dirty || lastY !== y) { set(con, 'p', 1 - Math.pow(1 - p, 2)); con.classList.toggle('flat', p >= 1); }
  if (y > h * 1.5) return; // covered by the console
  q += (goal - q) * Math.min(1, dt * 9); if (Math.abs(goal - q) < .0005) q = goal;
  let f;
  if (!rested) {
    if (!playing && maps.has(IDX[0]) && got > 8) playing = true;
    if (playing) { let ready = cur; for (const i of IDX) if (i > cur && i <= cur + STEP * 2) { if (maps.has(i)) ready = i; else break; } cur = Math.min(cur + dt * 25, ready, REST); if (cur >= REST || q > .3 && maps.has(REST)) { rested = true; restAt = t; cur = REST; } }
    if (cur > 26 || t > 2600) desk.classList.add('on');
    f = cur;
  } else { desk.classList.add('on'); const calm = clamp((t - restAt) / 1800) * (1 - clamp(q * 3)); f = REST + Math.sin((t - restAt) / 1500) * 4.5 * calm + q * (LAST - REST); f = Math.min(f, LAST); }
  prepare(f);
  if (Math.abs(f - drawn) > .015 && paint(f)) drawn = f;
  px += (mx - px) * Math.min(1, dt * 4); py += (my - py) * Math.min(1, dt * 4);
  capw.style.transform = `translate3d(${(px * -26 - q * (small ? 0 : 60)).toFixed(2)}px,${(py * -20 + Math.sin(t / 1900) * 7 + q * 30).toFixed(2)}px,0) scale(${(1 + q * .16).toFixed(4)})`;
  capw.style.opacity = (1 - clamp((q - .78) / .22)).toFixed(3);
  intro.style.opacity = (1 - clamp((q - .18) / .5)).toFixed(3); intro.style.transform = `translate3d(0,${(-q * 80).toFixed(2)}px,0)`;
}
function frame(t) {
  if (!on) return; requestAnimationFrame(frame);
  lenis?.raf(t); const dt = Math.min(.05, (t - last) / 1000 || .016), y = scrollY; last = t;
  if (!view) return;
  if (view.dataset.view === 'home') hero(t, dt, y);
  if (dirty || y !== lastY) { linked(y); lastY = y; dirty = false; }
}

/* ---- pages, and the pause button in the footer ---- */
function show(v) {
  view = v; dirty = true; lastY = -1; scan(v); if (end.isConnected) scan(end); measure();
  if (v.dataset.view === 'home') load();
}
const btn = byId('mot'); btn.hidden = !can;
function go() { on = true; root.classList.add('fx'); capw.classList.remove('fail'); smooth(true); btn.textContent = 'Pause animation'; show(document.querySelector('.view')); last = 0; requestAnimationFrame(frame); }
function halt() {
  on = false; root.classList.remove('fx'); smooth(false); btn.textContent = 'Play animation';
  [capw, intro].forEach(e => { e.style.transform = e.style.opacity = ''; }); byId('k-sales').textContent = r0(sales); byId('k-bills').textContent = bills;
  capw.classList.add('fail'); cx.clearRect(0, 0, W, H); s2.clearRect(0, 0, 120, 104); drawn = -1;
}
btn.onclick = () => { const y = scrollY; on ? halt() : go(); try { localStorage.setItem('cb-motion', on ? 'on' : 'off'); } catch {} scrollTo(0, y); };
if (on && can) go(); else { on = false; root.classList.remove('fx'); btn.textContent = 'Play animation'; }
}

/* ---- the logo stays readable when a browser or extension turns the white page dark: the navy part becomes white ---- */
{
const logos = [...document.querySelectorAll('.logo img')].map(img => [img, img.getAttribute('src')]), page = document.querySelector('.foot');
const suit = () => {
  const c = (getComputedStyle(page).backgroundColor.match(/[\d.]+/g) || []).map(Number), dark = c.length > 2 && c[3] !== 0 && .3 * c[0] + .59 * c[1] + .11 * c[2] < 110;
  for (const [img, src] of logos) { const want = dark ? src.replace('.svg', '-light.svg') : src; if (img.getAttribute('src') !== want) img.setAttribute('src', want); }
};
if (page) {
  let wait; const soon = () => { clearTimeout(wait); wait = setTimeout(suit, 60); };
  suit(); addEventListener('load', soon);
  const watch = new MutationObserver(soon); watch.observe(document.documentElement, {attributes: true}); watch.observe(document.head, {childList: true});
}
}
