const P = PropertiesService.getScriptProperties();
const DB = 'https://firestore.googleapis.com/v1/projects/mhw-line4/databases/(default)/documents';
const AKSI = { approve: 'approved', reject: 'rejected', disable: 'disabled', enable: 'approved' };

// Jalankan SEKALI setelah WEB_URL diisi
function pasang() {
  if (!P.getProperty('KUNCI')) P.setProperty('KUNCI', Utilities.getUuid());
  ScriptApp.getProjectTriggers().forEach(t => ScriptApp.deleteTrigger(t));
  ScriptApp.newTrigger('cek').timeBased().everyMinutes(5).create();
  tg('setWebhook', { url: P.getProperty('WEB_URL') + '?k=' + P.getProperty('KUNCI'),
    max_connections: 1, allowed_updates: ['message', 'callback_query'] });
  db('patch', '/config/bot', { fields: { url: { stringValue: P.getProperty('WEB_URL') } } });
  cek();
}

// Dipanggil aplikasi saat ada pendaftar atau pesan baru
function doGet() {
  cek();
  return HtmlService.createHtmlOutput('ok');
}

// Dipanggil Telegram saat ada perintah atau tombol ditekan
function doPost(e) {
  if (e.parameter.k === P.getProperty('KUNCI')) {
    const u = JSON.parse(e.postData.contents);
    const lock = LockService.getScriptLock();
    lock.waitLock(20000);
    try {
      const cache = CacheService.getScriptCache();
      if (!cache.get('u' + u.update_id)) {
        cache.put('u' + u.update_id, '1', 21600);
        proses(u);
      }
    } finally { lock.releaseLock(); }
  }
  return HtmlService.createHtmlOutput('ok');
}

function proses(u) {
  const q = u.callback_query, x = q || u.message;
  if (!x || String(x.from.id) !== P.getProperty('ADMIN_ID')) return;
  try {
    if (q) {
      tg('answerCallbackQuery', { callback_query_id: q.id });
      const [a, id] = q.data.split(':');
      ubah(a, id);
    } else perintah((x.text || '').trim().split(/\s+/));
  } catch (err) { kirim('Gagal: ' + err.message); }
}

function cek() {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const all = users();
    all.filter(u => u.status === 'pending' && !u.notified).forEach(u => {
      kartu(u, '🔔 Pendaftar baru');
      patch(u.id, { notified: { booleanValue: true } });
    });
    (db('get', '/pesan?pageSize=20').documents || []).forEach(m => {
      const u = all.find(x => x.id === m.fields.dari.stringValue);
      if (u) kirim('✉️ ' + u.nama + ' mengirim pesan:\n' + m.fields.teks.stringValue);
      db('delete', '/pesan/' + m.name.split('/').pop());
    });
  } finally { lock.releaseLock(); }
}

function perintah([cmd, arg]) {
  const all = users(), c = cmd.replace('/', '');
  if (c === 'pending') {
    const p = all.filter(u => u.status === 'pending');
    p.forEach(u => kartu(u, '⏳ Menunggu'));
    if (!p.length) kirim('Tidak ada pendaftar.');
  } else if (c === 'users') {
    all.forEach(u => kartu(u, '👤 ' + u.status));
  } else if (c === 'stats') {
    kirim('Total: ' + all.length + '\n' + ['pending', 'approved', 'rejected', 'disabled']
      .map(s => s + ': ' + all.filter(u => u.status === s).length).join('\n'));
  } else if (AKSI[c]) {
    const u = all.find(x => x.email === arg);
    u ? ubah(c, u.id) : kirim('Format: /' + c + ' email@contoh.com');
  } else kirim('/pending /users /stats\n/approve /reject /disable /enable (diikuti email)');
}

function ubah(aksi, id) {
  const u = users().find(x => x.id === id);
  if (!u || !AKSI[aksi]) return kirim('Pengguna tidak ditemukan.');
  if (u.role === 'admin') return kirim('Akun admin tidak bisa diubah lewat bot.');
  patch(id, { status: { stringValue: AKSI[aksi] } });
  kirim('✅ ' + u.nama + ' → ' + AKSI[aksi]);
}

function kartu(u, judul) {
  if (u.role === 'admin') return;
  const b = (t, a) => ({ text: t, callback_data: a + ':' + u.id });
  const tombol = u.status === 'pending' ? [b('Approve', 'approve'), b('Reject', 'reject')]
    : u.status === 'approved' ? [b('Disable', 'disable')] : [b('Enable', 'enable')];
  kirim(judul + '\n' + u.nama + '\n' + u.email + '\n' + u.wa, { inline_keyboard: [tombol] });
}

function kirim(text, markup) {
  tg('sendMessage', { chat_id: P.getProperty('ADMIN_ID'), text: text, reply_markup: markup });
}

function tg(method, body) {
  return JSON.parse(UrlFetchApp.fetch('https://api.telegram.org/bot' + P.getProperty('BOT_TOKEN') + '/' + method,
    { method: 'post', contentType: 'application/json', payload: JSON.stringify(body) }).getContentText());
}

function users() {
  const d = db('get', '/users?pageSize=100');
  return (d.documents || []).map(x => {
    const o = { id: x.name.split('/').pop() };
    for (const k in x.fields) o[k] = Object.values(x.fields[k])[0];
    return o;
  });
}

function patch(id, fields) {
  const mask = Object.keys(fields).map(k => 'updateMask.fieldPaths=' + k).join('&');
  db('patch', '/users/' + id + '?' + mask, { fields: fields });
}

function db(method, path, body) {
  return JSON.parse(UrlFetchApp.fetch(DB + path, {
    method: method, contentType: 'application/json',
    headers: { Authorization: 'Bearer ' + token() },
    payload: body ? JSON.stringify(body) : undefined
  }).getContentText());
}

function token() {
  const cache = CacheService.getScriptCache();
  let t = cache.get('t');
  if (t) return t;
  const sa = JSON.parse(P.getProperty('SA_JSON')), now = Math.floor(Date.now() / 1000);
  const enc = o => Utilities.base64EncodeWebSafe(JSON.stringify(o));
  const isi = enc({ alg: 'RS256', typ: 'JWT' }) + '.' + enc({ iss: sa.client_email,
    scope: 'https://www.googleapis.com/auth/datastore', aud: sa.token_uri, iat: now, exp: now + 3600 });
  const jwt = isi + '.' + Utilities.base64EncodeWebSafe(Utilities.computeRsaSha256Signature(isi, sa.private_key));
  t = JSON.parse(UrlFetchApp.fetch(sa.token_uri, { method: 'post',
    payload: { grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer', assertion: jwt } }).getContentText()).access_token;
  cache.put('t', t, 3000);
  return t;
}
