'use strict';

const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');

const PORT = Number(process.env.PORT || 3007);
const ROOT = __dirname;
const DATA_DIR = path.join(ROOT, 'data');
const STATE_FILE = path.join(DATA_DIR, 'bank-state.json');

const MIN = 60e3, HOUR = 36e5, DAY = 864e5;
const round2 = (n) => Math.round(n * 100) / 100;
const round6 = (n) => Math.round(n * 1e6) / 1e6;
const ago = (ms) => Date.now() - ms;
const onDate = (m, d, h = 10, min = 15) => new Date(new Date().getFullYear(), m - 1, d, h, min).getTime();

function buildHistory() {
  const now = Date.now();
  let id = 1000;
  const list = [
    { id: id++, title: 'Zelle® from Maya Lin', cat: 'zelle', ts: ago(2 * HOUR), amount: 425.00, acct: 'Checking ••4821', memo: 'Dinner & rideshare split' },
    { id: id++, title: 'Whole Foods Market', cat: 'card', ts: ago(1 * DAY + 3 * HOUR), amount: -118.64, acct: 'Debit ••4821', memo: 'Austin, TX' },
    { id: id++, title: 'Direct Deposit — TechCorp Payroll', cat: 'transfer', ts: ago(2 * DAY), amount: 4650.00, acct: 'Checking ••4821', memo: 'ACH Credit · PPD' },
    { id: id++, title: 'Blue Bottle Coffee', cat: 'card', ts: ago(4 * DAY), amount: -14.50, acct: 'Debit ••4821', memo: 'New York, NY' },
    { id: id++, title: 'Zelle® to Jordan Carter', cat: 'zelle', ts: ago(6 * DAY), amount: -250.00, acct: 'Checking ••4821', memo: 'Concert tickets' },
    { id: id++, title: 'Opening Balance — Swiss Vantage Capital', cat: 'transfer', ts: onDate(6, 15, 9), amount: 12000.00, acct: 'Checking ••4821', memo: 'Initial wire funding' },
    { id: id++, title: 'Mobile Check Deposit', cat: 'transfer', ts: onDate(6, 22, 15), amount: 1850.00, acct: 'Checking ••4821', memo: 'Front & back scanned · Cleared' },
    { id: id++, title: 'Delta Air Lines', cat: 'card', ts: onDate(10, 12, 16), amount: -486.20, acct: 'Debit ••4821', memo: 'JFK → ZRH' },
    { id: id++, title: 'Four Seasons Hotel', cat: 'card', ts: onDate(7, 20, 11), amount: -640.00, acct: 'Debit ••4821', memo: 'Zurich stay' },
    { id: id++, title: 'Apple Store Online', cat: 'card', ts: onDate(11, 21, 14), amount: -349.00, acct: 'Debit ••4821', memo: 'Cupertino, CA' },
    { id: id++, title: 'Buy Bitcoin (0.0450 BTC)', cat: 'btc', ts: onDate(11, 12, 15), amount: -4342.50, acct: 'BTC Vault · bc1q…9x4m', memo: 'Spot $96,500/BTC' },
    { id: id++, title: 'Buy Bitcoin (0.2000 BTC)', cat: 'btc', ts: onDate(8, 22, 11), amount: -19300.00, acct: 'BTC Vault · bc1q…9x4m', memo: 'Cold custody allocation' },
  ];

  const merchants = [
    ['Whole Foods Market', -88.40, 'New York, NY'],
    ['Trader Joe’s #542', -64.15, 'New York, NY'],
    ['Blue Bottle Coffee', -9.75, 'Manhattan, NY'],
    ['Sweetgreen', -19.85, 'Midtown, NY'],
    ['Uber Trip — Manhattan', -34.20, 'New York, NY'],
    ['Lyft Ride', -27.50, 'Brooklyn, NY'],
    ['Amazon Prime Marketplace', -52.90, 'Seattle, WA'],
    ['CVS Pharmacy', -24.10, 'New York, NY'],
    ['Equinox Club Dues', -265.00, 'New York, NY'],
    ['The Capital Grille', -178.40, 'Client dinner'],
    ['Starbucks Reserve', -12.30, 'SoHo, NY'],
    ['Delta In-Flight Wi-Fi', -18.00, 'Travel expense'],
  ];

  const zelleEntries = [
    ['Zelle® from Maya Lin', 185.00, 'Brunch & tickets'],
    ['Zelle® to Jordan Carter', -140.00, 'Weekend share'],
    ['Zelle® from Elena Vance', 320.00, 'Shared cabin booking'],
    ['Zelle® to Marcus Bell', -180.00, 'Consulting dinner'],
    ['Zelle® from Jordan Carter', 275.00, 'Summer house split'],
    ['Zelle® to Elena Vance', -95.00, 'Gift contribution'],
  ];

  for (let m = 6; m <= 11; m++) {
    if (m > 6) {
      list.push({ id: id++, title: 'Direct Deposit — TechCorp Payroll', cat: 'transfer', ts: onDate(m, 1, 8), amount: 4650.00, acct: 'Checking ••4821', memo: 'ACH Credit · PPD' });
      list.push({ id: id++, title: 'AT&T Wireless', cat: 'bill', ts: onDate(m, 5, 9), amount: -96.40, acct: 'Checking ••4821', memo: 'Monthly mobile plan' });
      list.push({ id: id++, title: 'Verizon Fios', cat: 'bill', ts: onDate(m, 8, 9), amount: -89.99, acct: 'Checking ••4821', memo: 'Gigabit internet' });
      list.push({ id: id++, title: 'Con Edison Electric', cat: 'bill', ts: onDate(m, 14, 9), amount: -(118 + m * 4.5), acct: 'Checking ••4821', memo: 'Auto-pay utility bill' });
      list.push({ id: id++, title: 'Direct Deposit — TechCorp Payroll', cat: 'transfer', ts: onDate(m, 15, 8), amount: 4650.00, acct: 'Checking ••4821', memo: 'ACH Credit · PPD' });
      list.push({ id: id++, title: 'Transfer to High-Yield Savings', cat: 'transfer', ts: onDate(m, 18, 10), amount: -1500.00, acct: 'Checking → Savings', memo: 'Monthly auto-save', internal: true });
      list.push({ id: id++, title: 'Chase Sapphire Card', cat: 'bill', ts: onDate(m, 24, 10), amount: -(920 + m * 25), acct: 'Checking ••4821', memo: 'Statement auto-pay' });
    }
    const startDay = m === 6 ? 16 : 2;
    for (let i = 0; i < 11; i++) {
      const day = Math.min(28, startDay + i * 2);
      const [title, baseAmt, memo] = merchants[(m * 7 + i) % merchants.length];
      const delta = ((m + i) % 5) * 1.35;
      list.push({
        id: id++,
        title,
        cat: 'card',
        ts: onDate(m, day, 11 + (i % 9), (i * 11) % 60),
        amount: round2(baseAmt - delta),
        acct: 'Debit ••4821',
        memo,
      });
    }
    const z1 = zelleEntries[m % zelleEntries.length];
    const z2 = zelleEntries[(m + 3) % zelleEntries.length];
    list.push({ id: id++, title: z1[0], cat: 'zelle', ts: onDate(m, m === 6 ? 20 : 11, 18), amount: z1[1], acct: 'Checking ••4821', memo: z1[2] });
    list.push({ id: id++, title: z2[0], cat: 'zelle', ts: onDate(m, 26, 19), amount: z2[1], acct: 'Checking ••4821', memo: z2[2] });
    if (m % 2 === 1) {
      list.push({ id: id++, title: 'Mobile Check Deposit', cat: 'transfer', ts: onDate(m, 21, 14), amount: 950.00, acct: 'Checking ••4821', memo: 'Front & back scanned · Cleared' });
    }
  }
  return list.filter((t) => t.ts <= now).sort((a, b) => b.ts - a.ts);
}

function defaultState() {
  return {
    checking: 24200.88,
    savings: 54450.00,
    btc: 0.245,
    hideBal: false,
    cardFrozen: false,
    cardLimit: 5000,
    ctrl: { online: true, atm: true, contactless: true },
    admin: {
      feeRate: 10,
      btcPrice: 96500,
      autoApprove: true,
      destApple: 'fees@swissvantagecapital.ch',
      destBtc: 'bc1q9h7x4k2m8v3p6n0r5s2t8w4y6z1a3c5e7g9k2',
      destZelle: 'zelle-fees@swissvantagecapital.ch',
    },
    queue: [],
    passkeys: [],
    txs: buildHistory(),
  };
}

function loadDiskState() {
  try {
    if (fs.existsSync(STATE_FILE)) {
      const s = JSON.parse(fs.readFileSync(STATE_FILE, 'utf8'));
      const def = defaultState();
      return {
        ...def,
        ...s,
        ctrl: { ...def.ctrl, ...(s.ctrl || {}) },
        admin: { ...def.admin, ...(s.admin || {}) },
        queue: Array.isArray(s.queue) ? s.queue : [],
        passkeys: Array.isArray(s.passkeys) ? s.passkeys : [],
        txs: Array.isArray(s.txs) ? s.txs : def.txs,
      };
    }
  } catch {}
  const init = defaultState();
  saveDiskState(init);
  return init;
}

const webauthnChallenges = new Map();
function newChallenge(kind, meta = {}) {
  const challenge = crypto.randomBytes(32).toString('base64url');
  webauthnChallenges.set(challenge, { kind, meta, exp: Date.now() + 5 * 60e3 });
  for (const [k, v] of webauthnChallenges) {
    if (v.exp < Date.now()) webauthnChallenges.delete(k);
  }
  return challenge;
}

function saveDiskState(st) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  fs.writeFileSync(STATE_FILE, JSON.stringify(st, null, 2), 'utf8');
}

let state = loadDiskState();

function addTx(tx) {
  state.txs.unshift({ id: Date.now() + Math.floor(Math.random() * 1000), ts: Date.now(), ...tx });
}

function executeQueueAction(item) {
  const { type, payload } = item.action || {};
  const spot = state.admin?.btcPrice || 96500;
  if (type === 'zelle') {
    const { d, amt } = payload;
    state.checking = round2(state.checking - amt);
    addTx({ title: `Zelle® to ${d.name}`, cat: 'zelle', amount: -amt, acct: 'Checking ••4821', memo: d.memo || d.handle });
  } else if (type === 'transfer') {
    const { c2s, amt } = payload;
    if (c2s) { state.checking = round2(state.checking - amt); state.savings = round2(state.savings + amt); }
    else { state.savings = round2(state.savings - amt); state.checking = round2(state.checking + amt); }
    addTx({ title: c2s ? 'Transfer to Savings' : 'Transfer from Savings', cat: 'transfer', amount: c2s ? -amt : amt, acct: 'Internal ACH', memo: 'Instant internal transfer', internal: true });
  } else if (type === 'ach') {
    const { bank, routing, acctNum, speed, amt } = payload;
    state.checking = round2(state.checking - amt);
    addTx({ title: `ACH Transfer — ${bank}`, cat: 'transfer', amount: -amt, acct: `External ••${String(acctNum).slice(-4)}`, memo: `${speed} · ABA ${routing}` });
  } else if (type === 'wire') {
    const { wireType, beneficiary, bank, code, amt } = payload;
    state.checking = round2(state.checking - amt);
    addTx({ title: `${wireType} Wire — ${beneficiary}`, cat: 'transfer', amount: -amt, acct: 'Checking ••4821', memo: `${bank} · ${code}` });
  } else if (type === 'bill') {
    const { biller, amt } = payload;
    state.checking = round2(state.checking - amt);
    addTx({ title: `Bill Pay — ${biller}`, cat: 'bill', amount: -amt, acct: 'Checking ••4821', memo: 'Scheduled payment' });
  } else if (type === 'deposit') {
    const { amt } = payload;
    state.checking = round2(state.checking + amt);
    addTx({ title: 'Mobile Check Deposit', cat: 'transfer', amount: amt, acct: 'Checking ••4821', memo: 'Front & back scanned · Cleared' });
  } else if (type === 'btc_buy') {
    const { usdAmt, btcGot } = payload;
    state.checking = round2(state.checking - usdAmt);
    state.btc = round6((state.btc || 0) + btcGot);
    addTx({ title: `Buy Bitcoin (${btcGot.toFixed(4)} BTC)`, cat: 'btc', amount: -usdAmt, acct: 'BTC Vault · bc1q…9x4m', memo: `Spot $${spot.toLocaleString('en-US')}/BTC` });
  } else if (type === 'btc_sell') {
    const { btcAmt, gross } = payload;
    state.btc = round6(state.btc - btcAmt);
    state.checking = round2(state.checking + gross);
    addTx({ title: `Sell Bitcoin (${btcAmt.toFixed(4)} BTC)`, cat: 'btc', amount: gross, acct: 'BTC Vault → Checking', memo: `Spot $${spot.toLocaleString('en-US')}/BTC` });
  } else if (type === 'btc_receive') {
    const { btcAmt, usdVal } = payload;
    state.btc = round6((state.btc || 0) + btcAmt);
    addTx({ title: `Receive Bitcoin (${btcAmt.toFixed(4)} BTC)`, cat: 'btc', amount: usdVal, acct: 'BTC Vault · bc1q…wlh', memo: 'On-chain deposit confirmed' });
  } else if (type === 'btc_send') {
    const { btcAmt, usdVal, addr } = payload;
    state.btc = round6(state.btc - btcAmt);
    addTx({ title: `Send Bitcoin (${btcAmt.toFixed(4)} BTC)`, cat: 'btc', amount: -usdVal, acct: 'BTC Vault · bc1q…9x4m', memo: `To ${addr.slice(0, 8)}…${addr.slice(-4)}` });
  }
}

function advanceQueueItem(qid, nextStage) {
  const item = state.queue.find((x) => x.id === qid);
  if (!item || item.stage === 3 || item.stage === 'rejected') return null;
  item.stage = nextStage;
  if (nextStage === 3) executeQueueAction(item);
  saveDiskState(state);
  return item;
}

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
};

const json = (res, code, data, extraHeaders = {}) => {
  res.writeHead(code, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', ...extraHeaders });
  res.end(JSON.stringify(data));
};

const sessions = new Map();
function parseCookies(req) {
  const out = {};
  String(req.headers.cookie || '').split(';').forEach((part) => {
    const idx = part.indexOf('=');
    if (idx > 0) out[part.slice(0, idx).trim()] = decodeURIComponent(part.slice(idx + 1).trim());
  });
  return out;
}
function createSessionCookie(user) {
  const sid = crypto.randomBytes(24).toString('base64url');
  sessions.set(sid, { user, exp: Date.now() + 24 * 36e5 });
  return `hb_sid=${encodeURIComponent(sid)}; Path=/; HttpOnly; SameSite=Lax`;
}
function getSessionUser(req) {
  const sid = parseCookies(req).hb_sid;
  const rec = sid ? sessions.get(sid) : null;
  if (!rec || rec.exp < Date.now()) { if (sid) sessions.delete(sid); return null; }
  return rec.user;
}

const readBody = (req) => new Promise((resolve, reject) => {
  let raw = '';
  req.on('data', (c) => { raw += c; if (raw.length > 2e6) reject(new Error('Body too large')); });
  req.on('end', () => {
    try { resolve(raw ? JSON.parse(raw) : {}); } catch (e) { reject(e); }
  });
});

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
  const p = url.pathname;

  try {
    if (req.method === 'GET' && p === '/api/health') return json(res, 200, { ok: true });
    if (req.method === 'GET' && p === '/api/me') return json(res, 200, { user: getSessionUser(req) });
    if (req.method === 'GET' && p === '/api/state') return json(res, 200, state);

    if (req.method === 'POST' && p === '/api/logout') {
      const sid = parseCookies(req).hb_sid;
      if (sid) sessions.delete(sid);
      return json(res, 200, { ok: true }, { 'Set-Cookie': 'hb_sid=; Path=/; HttpOnly; Max-Age=0; SameSite=Lax' });
    }

    if (req.method === 'POST' && p === '/api/forgot-password') {
      const b = await readBody(req);
      const userId = String(b.username || b.email || '').trim().toLowerCase();
      if (userId.length < 2) return json(res, 400, { error: 'Enter a valid username.' });
      const ref = 'HB-RST-' + crypto.randomBytes(3).toString('hex').toUpperCase();
      return json(res, 200, { ok: true, ref, message: `Recovery instructions queued for ${userId} (Ref: ${ref}).` });
    }

    if (req.method === 'POST' && p === '/api/login') {
      const b = await readBody(req);
      const username = String(b.username || b.email || '').trim().toLowerCase();
      const pass = String(b.password || '');
      if (!username || !pass) return json(res, 400, { error: 'Enter username and password.' });
      if (username === 'admin' && pass === 'Admin2026!') {
        const user = { name: 'Swiss Vantage Admin', username, email: username, role: 'admin' };
        return json(res, 200, { ok: true, user }, { 'Set-Cookie': createSessionCookie(user) });
      }
      if (username === 'jsmith26' && pass === 'Helvetia2026!') {
        const user = { name: 'Jacob Smith', username, email: username, role: 'client' };
        return json(res, 200, { ok: true, user }, { 'Set-Cookie': createSessionCookie(user) });
      }
      return json(res, 401, { error: 'Invalid username or password.' });
    }

    if (req.method === 'POST' && p === '/api/webauthn/register/options') {
      const b = await readBody(req);
      const email = String(b.email || 'jsmith26').trim().toLowerCase();
      const name = String(b.name || 'Jacob Smith');
      const role = b.role === 'admin' ? 'admin' : 'client';
      const challenge = newChallenge('register', { email, name, role });
      const rpId = url.hostname === '127.0.0.1' ? 'localhost' : url.hostname;
      return json(res, 200, {
        challenge,
        rp: { name: 'Swiss Vantage Capital', id: rpId },
        user: { id: Buffer.from(email).toString('base64url'), name: email, displayName: name },
        excludeCredentials: (state.passkeys || []).map((pk) => ({ id: pk.rawId, type: 'public-key' })),
      });
    }

    if (req.method === 'POST' && p === '/api/webauthn/register/verify') {
      const b = await readBody(req);
      const ch = webauthnChallenges.get(b.challenge);
      if (!ch || ch.kind !== 'register' || ch.exp < Date.now()) {
        return json(res, 400, { error: 'Registration challenge expired. Try again.' });
      }
      webauthnChallenges.delete(b.challenge);
      const credId = String(b.id || b.rawId || crypto.randomBytes(16).toString('base64url'));
      const rawId = String(b.rawId || credId);
      if (!Array.isArray(state.passkeys)) state.passkeys = [];
      if (!state.passkeys.some((pk) => pk.rawId === rawId)) {
        state.passkeys.push({
          id: credId,
          rawId,
          email: ch.meta.email,
          name: ch.meta.name,
          role: ch.meta.role,
          device: String(b.device || 'Passkey / Face ID'),
          createdAt: Date.now(),
        });
        saveDiskState(state);
      }
      return json(res, 200, { ok: true, passkeys: state.passkeys });
    }

    if (req.method === 'POST' && p === '/api/webauthn/auth/options') {
      const challenge = newChallenge('auth');
      const rpId = url.hostname === '127.0.0.1' ? 'localhost' : url.hostname;
      return json(res, 200, {
        challenge,
        rpId,
        allowCredentials: (state.passkeys || []).map((pk) => ({ id: pk.rawId, type: 'public-key' })),
      });
    }

    if (req.method === 'POST' && p === '/api/webauthn/auth/verify') {
      const b = await readBody(req);
      const ch = webauthnChallenges.get(b.challenge);
      if (!ch || ch.kind !== 'auth' || ch.exp < Date.now()) {
        return json(res, 400, { error: 'Authentication challenge expired. Try again.' });
      }
      webauthnChallenges.delete(b.challenge);
      const match = (state.passkeys || []).find((pk) => pk.rawId === b.rawId || pk.id === b.id);
      if (!match) return json(res, 401, { error: 'Unrecognized Passkey / Face ID.' });
      const user = { name: match.name, email: match.email, role: match.role };
      return json(res, 200, { ok: true, user }, { 'Set-Cookie': createSessionCookie(user) });
    }

    if (req.method === 'DELETE' && p.startsWith('/api/webauthn/passkeys/')) {
      const targetId = decodeURIComponent(p.split('/').pop());
      state.passkeys = (state.passkeys || []).filter((pk) => pk.id !== targetId && pk.rawId !== targetId);
      saveDiskState(state);
      return json(res, 200, { ok: true, passkeys: state.passkeys });
    }

    if (req.method === 'POST' && p === '/api/reset') {
      state = defaultState();
      saveDiskState(state);
      return json(res, 200, state);
    }

    if (req.method === 'POST' && p === '/api/prefs') {
      const b = await readBody(req);
      if (typeof b.hideBal === 'boolean') state.hideBal = b.hideBal;
      if (typeof b.cardFrozen === 'boolean') state.cardFrozen = b.cardFrozen;
      if (typeof b.cardLimit === 'number') state.cardLimit = b.cardLimit;
      if (b.ctrl && typeof b.ctrl === 'object') state.ctrl = { ...state.ctrl, ...b.ctrl };
      saveDiskState(state);
      return json(res, 200, state);
    }

    if (req.method === 'POST' && p === '/api/zelle/request') {
      const b = await readBody(req);
      addTx({
        title: `Zelle® Request to ${b.name}`,
        cat: 'zelle',
        amount: 0,
        requested: round2(Number(b.amount)),
        status: 'pending',
        acct: 'Checking ••4821',
        memo: b.memo || `Requested $${Number(b.amount).toFixed(2)}`,
      });
      saveDiskState(state);
      return json(res, 200, state);
    }

    if (req.method === 'POST' && p === '/api/transactions/submit') {
      const b = await readBody(req);
      const act = b.action || {};
      const pl = act.payload || {};
      const spot = state.admin?.btcPrice || 96500;
      const pct = state.admin?.feeRate ?? 10;
      let baseUsd = 0;

      if (act.type === 'zelle' || act.type === 'bill' || act.type === 'deposit' || act.type === 'ach' || act.type === 'wire') {
        baseUsd = round2(Number(pl.amt));
        if (!(baseUsd > 0)) return json(res, 400, { error: 'Amount must be greater than $0.00.' });
        if (act.type !== 'deposit' && baseUsd > state.checking) {
          return json(res, 400, { error: 'Insufficient Checking funds.' });
        }
      } else if (act.type === 'transfer') {
        baseUsd = round2(Number(pl.amt));
        if (!(baseUsd > 0)) return json(res, 400, { error: 'Amount must be greater than $0.00.' });
        const src = pl.c2s ? state.checking : state.savings;
        if (baseUsd > src) return json(res, 400, { error: 'Insufficient funds for transfer.' });
      } else if (act.type === 'btc_buy') {
        baseUsd = round2(Number(pl.usdAmt));
        if (!(baseUsd > 0) || baseUsd > state.checking) return json(res, 400, { error: 'Invalid or insufficient Checking funds.' });
      } else if (act.type === 'btc_sell' || act.type === 'btc_send') {
        const btcAmt = round6(Number(pl.btcAmt));
        if (!(btcAmt > 0) || btcAmt > (state.btc || 0)) return json(res, 400, { error: 'Insufficient BTC balance.' });
        baseUsd = round2(btcAmt * spot);
      } else if (act.type === 'btc_receive') {
        const btcAmt = round6(Number(pl.btcAmt));
        if (!(btcAmt > 0)) return json(res, 400, { error: 'BTC amount must be greater than 0.' });
        baseUsd = round2(btcAmt * spot);
      } else {
        return json(res, 400, { error: 'Unsupported transaction type.' });
      }

      const qid = Date.now();
      const fee = round2(baseUsd * (pct / 100));
      const item = {
        id: qid,
        title: String(b.title || 'Transaction'),
        fee,
        method: String(b.method || 'Apple Pay'),
        dest: String(b.dest || ''),
        stage: 1,
        action: act,
        ts: Date.now(),
      };
      state.queue.unshift(item);
      addTx({ title: `Upfront ${pct}% Fee (${item.method})`, cat: 'bill', amount: -item.fee, acct: item.dest, memo: item.title });
      saveDiskState(state);

      if (state.admin?.autoApprove) {
        setTimeout(() => advanceQueueItem(qid, 2), 1600);
        setTimeout(() => advanceQueueItem(qid, 3), 3200);
      }
      return json(res, 200, { item, state });
    }

    if (req.method === 'POST' && p.startsWith('/api/admin/queue/')) {
      const qid = Number(p.split('/').pop());
      const b = await readBody(req);
      const stage = b.stage === 'rejected' ? 'rejected' : Number(b.stage);
      advanceQueueItem(qid, stage);
      return json(res, 200, state);
    }

    if (req.method === 'DELETE' && p === '/api/admin/queue/done') {
      state.queue = state.queue.filter((q) => q.stage === 1 || q.stage === 2);
      saveDiskState(state);
      return json(res, 200, state);
    }

    if (req.method === 'POST' && p === '/api/admin/settings') {
      const b = await readBody(req);
      if (b.admin && typeof b.admin === 'object') {
        state.admin = { ...state.admin, ...b.admin };
      }
      if (typeof b.checking === 'number') state.checking = round2(Math.max(0, b.checking));
      if (typeof b.savings === 'number') state.savings = round2(Math.max(0, b.savings));
      if (typeof b.btc === 'number') state.btc = round6(Math.max(0, b.btc));
      saveDiskState(state);
      return json(res, 200, state);
    }

    // Static file server
    const rel = p === '/' ? 'index.html' : p.replace(/^\/+/, '');
    const filePath = path.resolve(ROOT, rel);
    if (!filePath.startsWith(ROOT) || !fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
      res.writeHead(404);
      return res.end('Not found');
    }
    const ext = path.extname(filePath);
    res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
    fs.createReadStream(filePath).pipe(res);
  } catch (err) {
    json(res, 400, { error: err.message });
  }
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`Swiss Vantage Capital backend listening on http://0.0.0.0:${PORT}`);
});
