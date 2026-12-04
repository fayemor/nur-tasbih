'use strict';

const http = require('http');
const crypto = require('crypto');
const fs = require('fs');
const webpush = require('web-push');

const PORT = process.env.PORT || 3000;
const ALLOWED_ORIGIN = process.env.ALLOWED_ORIGIN || '*';
const DATA_FILE = process.env.DATA_FILE || './subscriptions.json';
const SUBJECT = process.env.VAPID_SUBJECT || 'mailto:contact@example.com';
let PUBLIC_KEY = process.env.VAPID_PUBLIC_KEY;
let PRIVATE_KEY = process.env.VAPID_PRIVATE_KEY;

/* Plus simple : un seul mot de passe secret (VAPID_SECRET) suffit, les deux clés en sont déduites.
   Ne le changez jamais ensuite, sinon tous les abonnements deviennent invalides. */
if ((!PUBLIC_KEY || !PRIVATE_KEY) && process.env.VAPID_SECRET) {
  const seed = crypto.createHash('sha256').update(process.env.VAPID_SECRET).digest();
  const curve = crypto.createECDH('prime256v1');
  curve.setPrivateKey(seed);
  PRIVATE_KEY = seed.toString('base64url');
  PUBLIC_KEY = curve.getPublicKey().toString('base64url');
}
const MAX_SUBSCRIPTIONS = 50000;
const SEND_WINDOW_SECONDS = 600;

if (!PUBLIC_KEY || !PRIVATE_KEY) {
  console.error('Clés VAPID manquantes. Définissez VAPID_SECRET (un long mot de passe) ou VAPID_PUBLIC_KEY et VAPID_PRIVATE_KEY.');
  process.exit(1);
}
webpush.setVapidDetails(SUBJECT, PUBLIC_KEY, PRIVATE_KEY);

const REGIONS = {
  'Dakar': [14.6928, -17.4467], 'Thiès': [14.7910, -16.9359], 'Touba / Diourbel': [14.8500, -15.8833],
  'Saint-Louis': [16.0179, -16.4896], 'Kaolack': [14.1652, -16.0753], 'Ziguinchor': [12.5681, -16.2719],
  'Louga': [15.6144, -16.2240], 'Tambacounda': [13.7707, -13.6673], 'Kolda': [12.8830, -14.9500],
  'Fatick': [14.3390, -16.4111], 'Kaffrine': [14.1059, -15.5508], 'Kédougou': [12.5579, -12.1743],
  'Matam': [15.6559, -13.2554], 'Sédhiou': [12.7080, -15.5569]
};
const PRAYERS = [
  { key: 'Fajr', wolof: 'Subh' }, { key: 'Dhuhr', wolof: 'Tisbar' }, { key: 'Asr', wolof: 'Takusaan' },
  { key: 'Maghrib', wolof: 'Timis' }, { key: 'Isha', wolof: 'Guéwé' }
];

const REFERENCE = {
  /* Calendrier Baxdaad TV : Subh, Tisbar, Takusaan, Timis, Guéwé. Le jour affiché sur l'image était « Jeudi 02 », mais le 2 décembre 2026 est un mercredi : date prise = jeudi 3 décembre. À corriger ici si besoin. */
  date: '2026-12-03',
  times: {
    'Touba / Diourbel': ['05:58', '13:23', '16:23', '18:40', '19:51'],
    'Dakar': ['06:04', '13:29', '16:29', '18:46', '19:57'],
    'Fatick': ['06:00', '13:25', '16:25', '18:42', '19:53'],
    'Louga': ['05:56', '13:21', '16:21', '18:38', '19:49'],
    'Kaolack': ['06:00', '13:25', '16:25', '18:42', '19:53'],
    'Kolda': ['05:53', '13:18', '16:18', '18:35', '19:46'],
    'Matam': ['05:53', '13:18', '16:18', '18:35', '19:46'],
    'Saint-Louis': ['05:56', '13:21', '16:21', '18:38', '19:48'],
    'Tambacounda': ['05:50', '13:15', '16:15', '18:32', '19:43'],
    'Thiès': ['06:02', '13:27', '16:27', '18:44', '19:55'],
    'Ziguinchor': ['06:00', '13:25', '16:25', '18:42', '19:53']
  }
};
/* Régions absentes du tableau : on reprend le décalage de la ville voisine. */
const REFERENCE_FALLBACK = { 'Kaffrine': 'Kaolack', 'Kédougou': 'Tambacounda', 'Sédhiou': 'Kolda' };

/* ---------- Stockage des abonnements (fichier JSON, écriture atomique) ---------- */
let subscriptions = {};
try { subscriptions = JSON.parse(fs.readFileSync(DATA_FILE, 'utf8')); } catch (e) { subscriptions = {}; }
function persist() {
  const temporary = DATA_FILE + '.tmp';
  fs.writeFileSync(temporary, JSON.stringify(subscriptions));
  fs.renameSync(temporary, DATA_FILE);
}

/* ---------- Horaires du jour (Aladhan), en UTC : le Sénégal est sur GMT toute l'année ---------- */
const timesCache = {};
const failures = {};
function toSeconds(text) {
  const match = /(\d{1,2}):(\d{2})/.exec(text || '');
  return match ? parseInt(match[1], 10) * 3600 + parseInt(match[2], 10) * 60 : null;
}
const calibrations = {};
async function fetchTimings(coords, day, month, year) {
  const url = 'https://api.aladhan.com/v1/timings/' + day + '-' + month + '-' + year
    + '?latitude=' + coords[0] + '&longitude=' + coords[1] + '&method=3';
  const response = await fetch(url);
  const json = await response.json();
  if (json.code !== 200) throw new Error('réponse invalide');
  const times = {};
  PRAYERS.forEach((p) => { times[p.key] = toSeconds(json.data.timings[p.key]); });
  if (Object.values(times).some((v) => v === null)) throw new Error('horaires incomplets');
  return times;
}
/* Décalage (en secondes) entre le calendrier de référence et le calcul d'Aladhan, calculé une fois par région. */
async function getCalibration(region) {
  if (calibrations[region]) return calibrations[region];
  const referenceRegion = REFERENCE.times[region] ? region : REFERENCE_FALLBACK[region];
  const [year, month, day] = REFERENCE.date.split('-');
  const api = await fetchTimings(REGIONS[referenceRegion], day, month, year);
  const offsets = {};
  PRAYERS.forEach((p, i) => { offsets[p.key] = toSeconds(REFERENCE.times[referenceRegion][i]) - api[p.key]; });
  calibrations[region] = offsets;
  return offsets;
}
async function getTimes(region, date) {
  const key = region + '|' + date;
  if (timesCache[key]) return timesCache[key];
  if (failures[key] && Date.now() - failures[key] < 60000) return null;
  try {
    const offsets = await getCalibration(region);
    const [year, month, day] = date.split('-');
    const api = await fetchTimings(REGIONS[region], day, month, year);
    const times = {};
    PRAYERS.forEach((p) => { times[p.key] = api[p.key] + offsets[p.key]; });
    Object.keys(timesCache).forEach((k) => { if (k.split('|')[1] !== date) delete timesCache[k]; });
    timesCache[key] = times;
    return times;
  } catch (error) {
    failures[key] = Date.now();
    console.error('Aladhan indisponible pour', region, ':', error.message);
    return null;
  }
}

/* ---------- Planificateur : envoie le rappel quand « heure + délai » est atteint ---------- */
let running = false;
async function runScheduler() {
  if (running) return;
  running = true;
  try {
    const now = new Date();
    const date = now.toISOString().slice(0, 10);
    const secondsNow = now.getUTCHours() * 3600 + now.getUTCMinutes() * 60 + now.getUTCSeconds();
    const regionsInUse = Array.from(new Set(Object.values(subscriptions).map((s) => s.region)));
    const times = {};
    for (const region of regionsInUse) times[region] = await getTimes(region, date);
    let changed = false;
    for (const endpoint of Object.keys(subscriptions)) {
      const sub = subscriptions[endpoint];
      const regionTimes = times[sub.region];
      if (!regionTimes) continue;
      for (const prayer of PRAYERS) {
        const due = regionTimes[prayer.key] + sub.delay * 60;
        const id = date + '-' + prayer.key;
        if (secondsNow < due || secondsNow >= due + SEND_WINDOW_SECONDS || sub.sent[id]) continue;
        Object.keys(sub.sent).forEach((k) => { if (k.indexOf(date) !== 0) delete sub.sent[k]; });
        sub.sent[id] = 1;
        changed = true;
        const payload = JSON.stringify({
          title: 'Nûr Tasbih',
          body: "C'est l'heure de ton Wird après " + prayer.wolof + ' 📿',
          tag: 'wird-' + prayer.key,
          duaId: sub.duaId,
          goal: sub.goal
        });
        try {
          await webpush.sendNotification(sub.subscription, payload, { TTL: 600, urgency: 'high' });
        } catch (error) {
          if (error.statusCode === 404 || error.statusCode === 410) { delete subscriptions[endpoint]; changed = true; break; }
          console.error('Envoi échoué (' + (error.statusCode || error.message) + ')');
        }
      }
    }
    if (changed) persist();
  } finally {
    running = false;
  }
}
setInterval(runScheduler, 20000);
runScheduler();

/* ---------- API HTTP ---------- */
function send(response, status, body) {
  response.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': ALLOWED_ORIGIN,
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type'
  });
  response.end(JSON.stringify(body));
}
function readJson(request) {
  return new Promise((resolve, reject) => {
    let raw = '';
    request.on('data', (chunk) => { raw += chunk; if (raw.length > 20000) { reject(new Error('trop volumineux')); request.destroy(); } });
    request.on('end', () => { try { resolve(JSON.parse(raw || '{}')); } catch (e) { reject(e); } });
    request.on('error', reject);
  });
}
function validSubscription(s) {
  return s && typeof s.endpoint === 'string' && s.endpoint.startsWith('https://') && s.endpoint.length < 1000
    && s.keys && typeof s.keys.p256dh === 'string' && typeof s.keys.auth === 'string';
}

const server = http.createServer(async (request, response) => {
  if (request.method === 'OPTIONS') { send(response, 204, {}); return; }
  const path = request.url.split('?')[0];
  try {
    if (request.method === 'GET' && path === '/health') { send(response, 200, { ok: true, abonnements: Object.keys(subscriptions).length }); return; }
    if (request.method === 'GET' && path === '/api/key') { send(response, 200, { key: PUBLIC_KEY }); return; }
    if (request.method === 'POST' && path === '/api/subscribe') {
      const body = await readJson(request);
      if (!validSubscription(body.subscription)) { send(response, 400, { error: 'abonnement invalide' }); return; }
      const endpoint = body.subscription.endpoint;
      if (!subscriptions[endpoint] && Object.keys(subscriptions).length >= MAX_SUBSCRIPTIONS) { send(response, 503, { error: 'capacité atteinte' }); return; }
      const previous = subscriptions[endpoint];
      const goal = parseInt(body.goal, 10);
      subscriptions[endpoint] = {
        subscription: { endpoint: endpoint, keys: { p256dh: body.subscription.keys.p256dh, auth: body.subscription.keys.auth } },
        region: REGIONS[body.region] ? body.region : 'Dakar',
        delay: [10, 15, 20].includes(parseInt(body.delay, 10)) ? parseInt(body.delay, 10) : 15,
        duaId: typeof body.duaId === 'string' && /^[\w-]{1,80}$/.test(body.duaId) ? body.duaId : 'hasbunallah',
        goal: goal >= 1 && goal <= 100000 ? goal : 0,
        sent: previous ? previous.sent : {}
      };
      persist();
      send(response, 200, { ok: true });
      return;
    }
    if (request.method === 'POST' && path === '/api/unsubscribe') {
      const body = await readJson(request);
      if (typeof body.endpoint === 'string' && subscriptions[body.endpoint]) { delete subscriptions[body.endpoint]; persist(); }
      send(response, 200, { ok: true });
      return;
    }
    send(response, 404, { error: 'introuvable' });
  } catch (error) {
    send(response, 400, { error: 'requête invalide' });
  }
});
server.listen(PORT, () => console.log('Serveur push Nûr Tasbih prêt sur le port ' + PORT));
