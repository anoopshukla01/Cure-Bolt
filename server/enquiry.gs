/* CureBolt website enquiries.
   Runs in the Google account cureboltsupport@gmail.com (script.google.com). For each enquiry it:
   1. saves a row in the Google Sheet "CureBolt enquiries",
   2. sends a WhatsApp message to CureBolt's number (after WA_TOKEN and WA_PHONE_ID are filled in),
   3. sends an email to CureBolt.

   Never write the WhatsApp token in this file. It goes in Project Settings > Script properties. */

const TO_EMAIL = 'cureboltsupport@gmail.com';
const TO_WHATSAPP = '918840046842';
const TEMPLATE = 'new_enquiry', TEMPLATE_LANGUAGE = 'en', API = 'https://graph.facebook.com/v24.0/';
const DAILY_LIMIT = 80; // stops a spammer from using up the day's email allowance
const HEAD = ['Received', 'Name', 'Phone or email', 'Business', 'Interested in', 'Message', 'Email', 'WhatsApp'];

/* Run this once: choose "setup" at the top and press Run. It asks for permission, makes the sheet and sends a test. */
function setup() {
  const r = handle({id: 'setup-' + Date.now(), name: 'Test enquiry', contact: TO_EMAIL, business: 'CureBolt', need: 'Test', message: 'If you can read this, enquiries are working.'});
  console.log('Sheet: ' + sheet().getParent().getUrl());
  console.log('Email: ' + r.email + '. WhatsApp: ' + r.whatsapp);
}

function doPost(e) {
  let out;
  try { out = handle(JSON.parse(e.postData.contents)); } catch (err) { console.error(err); out = {ok: false, error: 'server'}; }
  return ContentService.createTextOutput(JSON.stringify({ok: out.ok, error: out.error})).setMimeType(ContentService.MimeType.JSON);
}
function doGet() { return ContentService.createTextOutput('CureBolt enquiries are running.'); }

function handle(d) {
  const text = (v, max) => String(v == null ? '' : v).replace(/\r/g, '').trim().slice(0, max);
  const q = {name: text(d.name, 100), contact: text(d.contact, 120), business: text(d.business, 150), need: text(d.need, 80), message: text(d.message, 2000)};
  if (d.website) return {ok: true}; // a hidden box that only spam robots fill in
  if (!q.name || !q.contact) return {ok: false, error: 'missing'};

  const lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    const cache = CacheService.getScriptCache(), key = 'q-' + text(d.id, 60);
    if (d.id && cache.get(key)) return {ok: true}; // the same enquiry, sent again after a slow connection
    const props = PropertiesService.getScriptProperties(), day = Utilities.formatDate(new Date(), 'Asia/Kolkata', 'yyyy-MM-dd');
    const used = (props.getProperty('COUNT') || '').split(' '), n = used[0] === day ? Number(used[1]) : 0;
    if (n >= DAILY_LIMIT) return {ok: false, error: 'limit'};
    props.setProperty('COUNT', day + ' ' + (n + 1));

    let row = 0, saved = false;
    try { const s = sheet(); s.appendRow([new Date(), q.name, q.contact, q.business, q.need, q.message].map(plain)); row = s.getLastRow(); saved = true; } catch (err) { console.error(err); }
    const whatsapp = attempt(() => sendWhatsApp(q));
    const email = attempt(() => sendEmail(q, whatsapp));
    try { if (row) sheet().getRange(row, 7, 1, 2).setValues([[email, whatsapp].map(plain)]); } catch (err) { console.error(err); }

    const ok = saved || email === 'Sent' || whatsapp === 'Sent';
    if (ok && d.id) cache.put(key, '1', 21600);
    return {ok: ok, error: ok ? undefined : 'server', email: email, whatsapp: whatsapp};
  } finally { lock.releaseLock(); }
}

function attempt(f) { try { return f(); } catch (err) { console.error(err); return 'Failed: ' + String(err.message || err).slice(0, 200); } }

/* a visitor's text must never run as a formula in the sheet */
function plain(v) { return typeof v === 'string' && /^[=+\-@\t]/.test(v) ? "'" + v : v; }

function sheet() {
  const props = PropertiesService.getScriptProperties(), id = props.getProperty('SHEET_ID');
  if (id) return SpreadsheetApp.openById(id).getSheets()[0];
  const book = SpreadsheetApp.create('CureBolt enquiries'), s = book.getSheets()[0];
  book.setSpreadsheetTimeZone('Asia/Kolkata');
  s.appendRow(HEAD); s.setFrozenRows(1); s.getRange(1, 1, 1, HEAD.length).setFontWeight('bold'); s.getRange('A:A').setNumberFormat('dd mmm yyyy, hh:mm am/pm');
  props.setProperty('SHEET_ID', book.getId());
  return s;
}

function sendEmail(q, whatsapp) {
  const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(q.contact), digits = q.contact.replace(/\D/g, '');
  const mobile = digits.length === 10 ? '91' + digits : digits.length === 11 && digits[0] === '0' ? '91' + digits.slice(1) : digits;
  const lines = ['New enquiry from curebolt.store', '', 'Name: ' + q.name, 'Phone or email: ' + q.contact, 'Business: ' + (q.business || 'Not given'), 'Interested in: ' + (q.need || 'Not given'), '', q.message || 'No message.', ''];
  if (isEmail) lines.push('Press Reply to answer the customer.');
  else if (mobile.length >= 11) lines.push('Answer on WhatsApp: https://wa.me/' + mobile);
  const id = PropertiesService.getScriptProperties().getProperty('SHEET_ID');
  if (id) lines.push('All enquiries: https://docs.google.com/spreadsheets/d/' + id);
  if (whatsapp !== 'Sent') lines.push('', 'WhatsApp alert: ' + whatsapp);
  const mail = {to: TO_EMAIL, subject: ('Enquiry: ' + q.name + ', ' + (q.need || 'website')).replace(/\s+/g, ' '), body: lines.join('\n'), name: 'CureBolt website'};
  if (isEmail) mail.replyTo = q.contact;
  MailApp.sendEmail(mail);
  return 'Sent';
}

/* Uses Meta's official WhatsApp Cloud API. A first message must follow an approved template:
   New website enquiry. Name: {{1}}. Contact: {{2}}. Business: {{3}}. Interested in: {{4}}. Message: {{5}}. Please reply to the customer soon. */
function sendWhatsApp(q) {
  const props = PropertiesService.getScriptProperties(), token = props.getProperty('WA_TOKEN'), from = props.getProperty('WA_PHONE_ID');
  if (!token || !from) return 'Not set up yet';
  const one = (v, max) => ({type: 'text', text: (String(v || '').replace(/\s+/g, ' ').trim() || 'Not given').slice(0, max)});
  const res = UrlFetchApp.fetch(API + from + '/messages', {method: 'post', contentType: 'application/json', headers: {Authorization: 'Bearer ' + token}, muteHttpExceptions: true,
    payload: JSON.stringify({messaging_product: 'whatsapp', to: TO_WHATSAPP, type: 'template', template: {name: TEMPLATE, language: {code: TEMPLATE_LANGUAGE}, components: [{type: 'body', parameters: [one(q.name, 80), one(q.contact, 100), one(q.business, 100), one(q.need, 60), one(q.message, 400)]}]}})});
  if (res.getResponseCode() === 200) return 'Sent';
  let why = ''; try { why = JSON.parse(res.getContentText()).error.message; } catch (err) { why = 'code ' + res.getResponseCode(); }
  throw new Error(why);
}
