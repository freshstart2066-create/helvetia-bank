'use strict';

const KEY = 'helvetia-bank-v9';
const THEME_KEY = 'helvetia-theme';
const SESSION_KEY = 'helvetia-session';
const MIN = 60e3, HOUR = 36e5, DAY = 864e5;
const ZELLE_MAX = 10000;
const DEPOSIT_MAX = 25000;
const BTC_PRICE = 96500;
const feeRate = () => (state?.admin?.feeRate ?? 10) / 100;
const btcSpot = () => state?.admin?.btcPrice ?? BTC_PRICE;
const calcFee = (n) => round2(n * feeRate());

const CONTACTS = [
  { name: 'Maya Lin', handle: 'maya.lin@gmail.com', tag: 'ML' },
  { name: 'Jordan Carter', handle: '(415) 555-0192', tag: 'JC' },
  { name: 'Elena Vance', handle: 'elena.v@outlook.com', tag: 'EV' },
  { name: 'Marcus Bell', handle: '(212) 555-0148', tag: 'MB' },
];
const BILLERS = ['Con Edison Electric', 'AT&T Wireless', 'Verizon Fios', 'Chase Sapphire Card'];
const GLYPH = { zelle: 'Z', transfer: '⇄', card: '▭', bill: '≡', btc: '₿' };
const FILTERS = [['all', 'All'], ['zelle', 'Zelle®'], ['btc', 'Bitcoin'], ['transfer', 'Transfers'], ['card', 'Cards'], ['bill', 'Bills']];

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
    // Bi-weekly payroll & monthly bills/savings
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
        amount: Math.round((baseAmt - delta) * 100) / 100,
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
    txs: buildHistory(),
  };
}

function loadState() {
  try {
    const s = JSON.parse(localStorage.getItem(KEY));
    if (s && typeof s.checking === 'number' && typeof s.savings === 'number' && Array.isArray(s.txs)) {
      const def = defaultState();
      return {
        ...def,
        ...s,
        ctrl: { ...def.ctrl, ...(s.ctrl || {}) },
        admin: { ...def.admin, ...(s.admin || {}) },
        queue: Array.isArray(s.queue) ? s.queue : [],
      };
    }
  } catch {}
  return defaultState();
}

let state = loadState();
let session = (() => { try { return JSON.parse(sessionStorage.getItem(SESSION_KEY)); } catch { return null; } })();
let hasBackend = false;

function saveSession(u) {
  session = u;
  try {
    if (u) sessionStorage.setItem(SESSION_KEY, JSON.stringify(u));
    else sessionStorage.removeItem(SESSION_KEY);
  } catch {}
}

async function api(url, opts = {}) {
  const res = await fetch(url, {
    headers: { 'Content-Type': 'application/json' },
    ...opts,
    body: opts.body ? JSON.stringify(opts.body) : undefined,
  });
  if (!res.ok) throw new Error(`API ${res.status}`);
  hasBackend = true;
  return res.json();
}

async function syncFromServer() {
  try {
    const s = await api('/api/state');
    state = s;
    save();
    syncEye();
    if (progressModalId && modal.open) drawProgressModal(progressModalId);
    render();
  } catch {}
}

function savePrefs() {
  save();
  api('/api/prefs', {
    method: 'POST',
    body: { hideBal: state.hideBal, cardFrozen: state.cardFrozen, cardLimit: state.cardLimit, ctrl: state.ctrl },
  }).catch(() => {});
}
let tab = 'home';
let zelleMode = 'send';
let selectedContact = 0;
let activityFilter = 'all';
let activityQuery = '';
let showCardDetails = false; // session only — never persisted
let detailsTimer = null;
let flashTimer = null;
let stillTimer = null;

const round2 = (n) => Math.round(n * 100) / 100;
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch {} };
const money = (n) => (n < 0 ? '-' : '') + '$' + Math.abs(n).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const usd = (n) => (state.hideBal ? '$••••••' : money(n));
const fmtBtc = (n) => (state.hideBal ? '•••••• BTC' : `${Number(n || 0).toFixed(6)} BTC`);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const app = document.getElementById('app');
const modal = document.getElementById('modal');
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

function fmtDate(ts) {
  const d = new Date(ts), n = new Date();
  if (Math.abs(n - d) < MIN) return 'Just now';
  const t = d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
  const sod = (x) => new Date(x.getFullYear(), x.getMonth(), x.getDate()).getTime();
  const days = Math.round((sod(n) - sod(d)) / DAY);
  if (days === 0) return `Today, ${t}`;
  if (days === 1) return `Yesterday, ${t}`;
  const opts = { month: 'short', day: 'numeric' };
  if (d.getFullYear() !== n.getFullYear()) opts.year = 'numeric';
  return d.toLocaleDateString('en-US', opts);
}

function flash(msg, type = 'ok') {
  document.querySelector('.flash')?.remove();
  clearTimeout(flashTimer);
  app.insertAdjacentHTML('afterbegin', `<div class="notice ${type} flash" role="status">${esc(msg)}</div>`);
  flashTimer = setTimeout(() => document.querySelector('.flash')?.remove(), 6000);
}

function formErr(form, msg) {
  let n = form.querySelector('.err');
  if (!n) {
    n = document.createElement('div');
    n.className = 'notice err';
    n.setAttribute('role', 'alert');
    const h = form.querySelector('h3');
    if (h) h.after(n); else form.prepend(n);
  }
  n.textContent = msg;
}

function openModal(html) {
  modal.innerHTML = html;
  if (!modal.open) modal.showModal();
  modal.querySelectorAll('[data-close]').forEach((b) => b.addEventListener('click', () => modal.close()));
}
// Click on the dimmed backdrop closes the dialog
modal.addEventListener('click', (e) => {
  const r = modal.getBoundingClientRect();
  if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) modal.close();
});

function addTx(tx) {
  state.txs.unshift({ id: Date.now(), ts: Date.now(), ...tx });
}

/* ---------- Rows ---------- */
function txRow(t) {
  const pending = t.status === 'pending';
  const pos = t.amount > 0;
  const right = pending
    ? `<div class="amt">${usd(t.requested)}<small>Pending</small></div>`
    : `<div class="amt ${pos ? 'pos' : ''}">${pos ? '+' : ''}${usd(t.amount)}</div>`;
  return `<div class="tx" role="button" tabindex="0" data-tx="${t.id}">
    <span class="glyph g-${esc(t.cat)}" aria-hidden="true">${GLYPH[t.cat] || '•'}</span>
    <div class="tx-main"><b>${esc(t.title)}</b>${t.cat === 'zelle' ? '<span class="pill zelle">Zelle®</span>' : ''}
      <small>${esc(fmtDate(t.ts))} · ${esc(t.acct)}${t.memo ? ' · ' + esc(t.memo) : ''}</small></div>
    ${right}
  </div>`;
}

function showReceipt(id) {
  const t = state.txs.find((x) => x.id === Number(id));
  if (!t) return;
  const pending = t.status === 'pending';
  openModal(`
    <div class="between"><h3>Transaction Receipt</h3><span class="pill">${esc(pending ? 'PENDING REQUEST' : t.cat.toUpperCase())}</span></div>
    <div class="bal gap">${pending ? usd(t.requested) : (t.amount > 0 ? '+' : '') + usd(t.amount)}</div>
    <p><b>${esc(t.title)}</b><br><span class="sub">${esc(fmtDate(t.ts))} · ${esc(t.acct)}</span></p>
    ${t.memo ? `<p class="gap"><b>Memo:</b> ${esc(t.memo)}</p>` : ''}
    <p class="sub gap">Reference ID: HB-${esc(t.id)}</p>
    <div class="row gap"><button class="btn" data-close type="button" autofocus>Close</button></div>`);
}

// One delegated handler for every transaction row (mouse + keyboard)
app.addEventListener('click', (e) => {
  const el = e.target.closest('[data-tx]');
  if (el) showReceipt(el.dataset.tx);
});
app.addEventListener('keydown', (e) => {
  if (e.key !== 'Enter' && e.key !== ' ') return;
  const el = e.target.closest?.('[data-tx]');
  if (el && e.target === el) { e.preventDefault(); showReceipt(el.dataset.tx); }
});

/* ---------- Motion ---------- */
function countUp() {
  if (state.hideBal || reduceMotion) return;
  app.querySelectorAll('[data-count]').forEach((el) => {
    const to = Number(el.dataset.count), t0 = performance.now(), dur = 650;
    const step = (now) => {
      const p = Math.min(1, (now - t0) / dur);
      el.textContent = money(to * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(step); else el.textContent = money(to);
    };
    requestAnimationFrame(step);
  });
}

/* ---------- Home ---------- */
function renderHome(animate) {
  const since = Date.now() - 30 * DAY;
  const flow = state.txs.filter((t) => t.ts >= since && !t.internal && t.status !== 'pending');
  const inn = round2(flow.filter((t) => t.amount > 0).reduce((s, t) => s + t.amount, 0));
  const out = round2(-flow.filter((t) => t.amount < 0).reduce((s, t) => s + t.amount, 0));
  const peak = Math.max(inn, out, 1);
  const h = new Date().getHours();
  const greet = h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening';
  const total = round2(state.checking + state.savings);

  app.innerHTML = `
    <section class="card hero">
      <div>
        <span class="label">${greet}, Jacob</span>
        <div class="hero-total serif" ${animate ? `data-count="${total}"` : ''}>${usd(total)}</div>
        <div class="sub">Total relationship value · Checking + Savings</div>
      </div>
      <div class="flow">
        <div class="flow-row"><span>In · 30 days</span><div class="bar"><i class="in" style="width:${(inn / peak) * 100}%"></i></div><b class="pos">${usd(inn)}</b></div>
        <div class="flow-row"><span>Out · 30 days</span><div class="bar"><i class="out" style="width:${(out / peak) * 100}%"></i></div><b>${usd(out)}</b></div>
      </div>
    </section>

    <div class="accounts">
      <div class="card acct-card">
        <div class="between"><span class="label">EVERYDAY CHECKING · ••4821</span><button class="ghost sm" id="acctInfoBtn" type="button">Routing #</button></div>
        <div class="bal serif" ${animate ? `data-count="${state.checking}"` : ''}>${usd(state.checking)}</div>
        <div class="sub">Available balance · Routing 021000021</div>
      </div>
      <div class="card acct-card">
        <div class="between"><span class="label">HIGH-YIELD SAVINGS · ••9104</span><span class="pill">4.35% APY</span></div>
        <div class="bal serif" ${animate ? `data-count="${state.savings}"` : ''}>${usd(state.savings)}</div>
        <div class="sub">FDIC insured up to $250,000</div>
      </div>
    </div>

    <div class="card acct-card btc-card" style="margin-bottom:14px">
      <div class="between">
        <span class="label">BITCOIN (BTC) PRIVATE CUSTODY · bc1q…9x4m</span>
        <span class="pill btc">₿ $${btcSpot().toLocaleString('en-US')}/BTC</span>
      </div>
      <div class="between" style="margin-top:6px">
        <div>
          <div class="bal serif">${fmtBtc(state.btc)}</div>
          <div class="sub">≈ ${usd(round2((state.btc || 0) * btcSpot()))} USD</div>
        </div>
        <div class="row">
          <button class="btn sm" id="btcTradeBtn" type="button">Buy / Sell</button>
          <button class="ghost sm" id="btcRecvBtn" type="button">Receive</button>
          <button class="ghost sm" id="btcSendBtn" type="button">Send</button>
        </div>
      </div>
    </div>

    <div class="quick-grid">
      <button class="qbtn z" id="qZelle" type="button">Send with Zelle®</button>
      <button class="qbtn" id="qTransfer" type="button">Transfer / Wire</button>
      <button class="qbtn" id="qBill" type="button">Pay a Bill</button>
      <button class="qbtn" id="qDeposit" type="button">Mobile Deposit</button>
    </div>

    <div class="grid-2">
      <div class="card">
        <div class="between"><h3>Recent Activity</h3><button class="ghost sm" id="allActBtn" type="button">View all</button></div>
        <div class="tx-list">${state.txs.slice(0, 5).map(txRow).join('') || '<p class="sub">No activity yet.</p>'}</div>
      </div>
      <div class="card">
        <h3>Quick Zelle®</h3>
        <p class="sub">Send money in seconds with email or US mobile number.</p>
        <div class="contacts gap">${CONTACTS.map((c, i) => `
          <button type="button" class="contact" data-qc="${i}">
            <div class="avatar">${c.tag}</div><small>${esc(c.name.split(' ')[0])}</small>
          </button>`).join('')}
        </div>
        <button class="btn zelle-btn gap" id="openZelleTab" type="button">Open Zelle® Center</button>
      </div>
    </div>`;

  document.getElementById('qZelle').onclick = () => switchTab('zelle');
  document.getElementById('openZelleTab').onclick = () => switchTab('zelle');
  document.getElementById('allActBtn').onclick = () => switchTab('activity');
  document.getElementById('acctInfoBtn').onclick = () => openModal(`
    <h3>Account &amp; Routing Details</h3>
    <p class="sub gap">Use these for Direct Deposit or ACH transfers:</p>
    <div class="card gap"><b>Bank:</b> Swiss Vantage Capital, N.A.<br><b>Routing (ABA):</b> 021000021<br><b>Checking Account:</b> 8840294821</div>
    <div class="row gap"><button class="btn" data-close type="button">Done</button></div>`);
  document.getElementById('qTransfer').onclick = openTransferModal;
  document.getElementById('qBill').onclick = openBillModal;
  document.getElementById('qDeposit').onclick = openDepositModal;
  document.getElementById('btcTradeBtn').onclick = () => openBtcModal('buy');
  document.getElementById('btcRecvBtn').onclick = () => openBtcModal('receive');
  document.getElementById('btcSendBtn').onclick = () => openBtcModal('send');
  app.querySelectorAll('[data-qc]').forEach((b) => b.onclick = () => { selectedContact = Number(b.dataset.qc); switchTab('zelle'); });
  if (animate) countUp();
}

/* ---------- Zelle ---------- */
const validHandle = (h) => /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(h) || String(h).replace(/\D/g, '').length === 10
  || (String(h).replace(/\D/g, '').length === 11 && String(h).replace(/\D/g, '')[0] === '1');

function renderZelle() {
  const c = CONTACTS[selectedContact];
  app.innerHTML = `
    <div class="grid-2">
      <div class="card">
        <div class="between"><h2>Send &amp; Request with Zelle®</h2><span class="pill zelle">Fast · 10% Fee</span></div>
        <div class="row gap">
          <button type="button" class="${zelleMode === 'send' ? 'btn zelle-btn' : 'ghost'}" id="zSendMode" aria-pressed="${zelleMode === 'send'}">Send Money</button>
          <button type="button" class="${zelleMode === 'req' ? 'btn zelle-btn' : 'ghost'}" id="zReqMode" aria-pressed="${zelleMode === 'req'}">Request Money</button>
        </div>
        <p class="sub gap">Quick contacts</p>
        <div class="contacts">${CONTACTS.map((ct, i) => `
          <button type="button" class="contact ${i === selectedContact ? 'on' : ''}" data-c="${i}" aria-pressed="${i === selectedContact}">
            <div class="avatar">${ct.tag}</div><small>${esc(ct.name)}</small>
          </button>`).join('')}
        </div>
        <form id="zelleForm" novalidate>
          <label>Recipient name<input name="name" required value="${esc(c.name)}" autocomplete="off"></label>
          <label>Email or US mobile<input name="handle" required value="${esc(c.handle)}" autocomplete="off"></label>
          <label>Amount (USD)<input name="amount" type="number" inputmode="decimal" min="0.01" max="${ZELLE_MAX}" step="0.01" required placeholder="125.00"></label>
          <label>Memo (optional)<input name="memo" maxlength="60" placeholder="Rent, dinner, invoice..." autocomplete="off"></label>
          <button class="btn zelle-btn" type="submit">${zelleMode === 'send' ? 'Review payment' : 'Send Zelle® Request'}</button>
        </form>
      </div>
      <div class="card">
        <h3>Recent Zelle® Transfers</h3>
        <div class="tx-list">${state.txs.filter((t) => t.cat === 'zelle').map(txRow).join('') || '<p class="sub">No Zelle® activity yet.</p>'}</div>
      </div>
    </div>`;

  document.getElementById('zSendMode').onclick = () => { zelleMode = 'send'; renderZelle(); };
  document.getElementById('zReqMode').onclick = () => { zelleMode = 'req'; renderZelle(); };
  app.querySelectorAll('[data-c]').forEach((b) => b.onclick = () => { selectedContact = Number(b.dataset.c); renderZelle(); });

  const form = document.getElementById('zelleForm');
  form.onsubmit = (e) => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(form));
    d.name = d.name.trim(); d.handle = d.handle.trim();
    const amt = round2(Number(d.amount));
    if (!d.name) return formErr(form, 'Enter the recipient’s name.');
    if (!validHandle(d.handle)) return formErr(form, 'Enter a valid email address or 10-digit US mobile number.');
    if (!(amt > 0)) return formErr(form, 'Enter an amount greater than $0.00.');
    if (amt > ZELLE_MAX) return formErr(form, `Zelle® transfer limit is ${money(ZELLE_MAX)} per payment.`);
    if (zelleMode === 'send' && amt > state.checking) {
      return formErr(form, `Insufficient funds. Checking balance is ${usd(state.checking)}.`);
    }
    if (zelleMode === 'send') confirmZelle(d, amt); else doZelle(d, amt);
  };
}

function confirmZelle(d, amt) {
  confirmUpfrontFee({
    title: 'Review Zelle® & Upfront Fee',
    fee: calcFee(amt),
    summaryHtml: `<p><b>Send ${money(amt)}</b> to <b>${esc(d.name)}</b><br><span class="sub">${esc(d.handle)}${d.memo ? ' · ' + esc(d.memo) : ''}</span></p>`,
    action: { type: 'zelle', payload: { d, amt } },
  });
}

function doZelle(d, amt, feeMethod = '') {
  const send = zelleMode === 'send';
  if (send) {
    if (amt > state.checking) return flash('Insufficient funds.', 'err');
    state.checking = round2(state.checking - amt);
  }
  addTx({
    title: send ? `Zelle® to ${d.name}` : `Zelle® Request to ${d.name}`,
    cat: 'zelle',
    amount: send ? -amt : 0,
    requested: send ? undefined : amt,
    status: send ? undefined : 'pending',
    acct: 'Checking ••4821',
    memo: d.memo || (send ? d.handle : `Requested ${money(amt)}`),
  });
  save();
  if (!send) {
    api('/api/zelle/request', { method: 'POST', body: { name: d.name, amount: amt, memo: d.memo } })
      .then((s) => { state = s; save(); renderZelle(); })
      .catch(() => {});
  }
  renderZelle();
  flash(send ? `Sent ${money(amt)} to ${d.name} via Zelle® (10% upfront fee paid via ${feeMethod}).` : `Requested ${money(amt)} from ${d.name} via Zelle®.`);
}

/* ---------- Cards ---------- */
function renderCards() {
  const sw = (key, label, hint) => `
    <label class="switch-row">
      <span><b>${label}</b><small>${hint}</small></span>
      <input type="checkbox" data-ctrl="${key}" ${state.ctrl[key] ? 'checked' : ''} role="switch">
    </label>`;
  app.innerHTML = `
    <div class="grid-2">
      <div class="card">
        <h2>Swiss Vantage Visa® Private Debit</h2>
        <div class="debit-card gap ${state.cardFrozen ? 'frozen' : ''}">
          <div class="between">
            <div class="card-brand"><svg viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" rx="8" fill="#c8102e"/><path fill="#fff" d="M13 7h6v6h6v6h-6v6h-6v-6H7v-6h6z"/></svg><strong>SWISS VANTAGE CAPITAL</strong></div>
            <span class="card-tier">VISA PRIVATE</span>
          </div>
          <div class="chip" aria-hidden="true"></div>
          <div class="card-num">${showCardDetails ? '4532  8910  4421  4821' : '••••  ••••  ••••  4821'}</div>
          <div class="between">
            <div><small>CARDHOLDER</small><br><b>JACOB SMITH</b></div>
            <div><small>EXP</small><br><b>08/29</b></div>
            <div><small>CVV</small><br><b>${showCardDetails ? '742' : '•••'}</b></div>
          </div>
          ${state.cardFrozen ? '<div class="frozen-badge">FROZEN</div>' : ''}
        </div>
        <div class="row gap">
          <button class="btn" id="toggleCardNum" type="button">${showCardDetails ? 'Hide details' : 'Show card number'}</button>
          <button class="ghost" id="freezeBtn" type="button">${state.cardFrozen ? 'Unfreeze card' : 'Freeze card'}</button>
        </div>
        ${showCardDetails ? '<p class="sub gap">Details hide automatically after 15 seconds.</p>' : ''}
      </div>
      <div class="card">
        <h3>Card Controls</h3>
        <p class="sub">Daily spending limit: <b id="limitLabel">$${state.cardLimit.toLocaleString('en-US')}</b></p>
        <label class="gap">Adjust daily limit ($500 – $10,000)
          <input id="limitRange" type="range" min="500" max="10000" step="250" value="${state.cardLimit}">
        </label>
        ${sw('online', 'Online purchases', 'E-commerce &amp; in-app')}
        ${sw('atm', 'ATM withdrawals', 'Domestic &amp; international')}
        ${sw('contactless', 'Contactless &amp; Apple Pay', 'Tap to pay')}
        <div class="notice gap" id="cardStatus">${cardStatusText()}</div>
        <div class="between gap" style="border-top:1px solid var(--line);padding-top:14px">
          <div>
            <b>Passkey &amp; Face ID</b>
            <small class="sub" style="display:block">${(state.passkeys || []).length ? `${state.passkeys.length} device(s) enrolled` : 'Sign in faster without typing your password'}</small>
          </div>
          <button class="btn sm" id="enrollPasskeyBtn" type="button">Enroll Face ID / Passkey</button>
        </div>
        ${(state.passkeys || []).length ? `<div class="tx-list gap">${state.passkeys.map((pk) => `
          <div class="between" style="padding:8px 0;border-top:1px solid var(--line)">
            <div><b>${esc(pk.device)}</b><small class="sub" style="display:block">${esc(pk.email)} · ${esc(fmtDate(pk.createdAt))}</small></div>
            <button class="ghost sm" data-rmpk="${esc(pk.rawId)}" type="button">Remove</button>
          </div>`).join('')}</div>` : ''}
      </div>
    </div>`;

  document.getElementById('toggleCardNum').onclick = () => {
    showCardDetails = !showCardDetails;
    clearTimeout(detailsTimer);
    if (showCardDetails) detailsTimer = setTimeout(() => { showCardDetails = false; if (tab === 'cards') renderCards(); }, 15000);
    renderCards();
  };
  document.getElementById('freezeBtn').onclick = () => { state.cardFrozen = !state.cardFrozen; savePrefs(); renderCards(); };
  // Update in place: re-rendering here would drop the slider mid-drag
  document.getElementById('limitRange').oninput = (e) => {
    state.cardLimit = Number(e.target.value);
    document.getElementById('limitLabel').textContent = '$' + state.cardLimit.toLocaleString('en-US');
    savePrefs();
  };
  app.querySelectorAll('[data-ctrl]').forEach((cb) => cb.onchange = () => {
    state.ctrl[cb.dataset.ctrl] = cb.checked; savePrefs();
    document.getElementById('cardStatus').innerHTML = cardStatusText();
  });
  document.getElementById('enrollPasskeyBtn').onclick = enrollPasskey;
  app.querySelectorAll('[data-rmpk]').forEach((b) => {
    b.onclick = async () => {
      try {
        const res = await api(`/api/webauthn/passkeys/${encodeURIComponent(b.dataset.rmpk)}`, { method: 'DELETE' });
        state.passkeys = res.passkeys;
        save(); renderCards(); flash('Passkey removed.');
      } catch {
        flash('Could not remove passkey.', 'err');
      }
    };
  });
}

function cardStatusText() {
  if (state.cardFrozen) return 'Card is currently <b>frozen</b>. New purchases are blocked.';
  const off = [['online', 'online'], ['atm', 'ATM'], ['contactless', 'contactless']].filter(([k]) => !state.ctrl[k]).map(([, l]) => l);
  return off.length ? `Card is <b>active</b>. Blocked: ${off.join(', ')}.` : 'Card is <b>active</b> for Apple Pay, online, and ATM use.';
}

/* ---------- Activity ---------- */
function renderActivity() {
  app.innerHTML = `
    <div class="card">
      <div class="between"><h2>Transaction Activity</h2>
        <div class="row">
          ${FILTERS.map(([k, l]) => `<button type="button" class="${activityFilter === k ? 'btn sm' : 'ghost sm'}" data-af="${k}" aria-pressed="${activityFilter === k}">${l}</button>`).join('')}
        </div>
      </div>
      <label class="gap">Search transactions<input id="txSearch" type="search" placeholder="Merchant, Zelle contact, memo or amount..." value="${esc(activityQuery)}"></label>
      <div class="tx-list" id="txList"></div>
    </div>`;
  const draw = () => {
    const q = activityQuery.trim().toLowerCase();
    const list = state.txs.filter((t) => (activityFilter === 'all' || t.cat === activityFilter)
      && (!q || [t.title, t.memo, t.acct, Math.abs(t.amount || t.requested || 0).toFixed(2)].some((v) => String(v || '').toLowerCase().includes(q))));
    document.getElementById('txList').innerHTML = list.map(txRow).join('') || '<p class="sub">No matching transactions.</p>';
  };
  app.querySelectorAll('[data-af]').forEach((b) => b.onclick = () => { activityFilter = b.dataset.af; renderActivity(); });
  document.getElementById('txSearch').oninput = (e) => { activityQuery = e.target.value; draw(); };
  draw();
}

/* ---------- Modals & Upfront Fee Tracker ---------- */
let progressModalId = null;

function executeQueueAction(item) {
  const { type, payload } = item.action || {};
  const round6 = (n) => Math.round(n * 1e6) / 1e6;
  const spot = btcSpot();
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

async function advanceQueueItem(qid, nextStage) {
  try {
    const s = await api(`/api/admin/queue/${qid}`, { method: 'POST', body: { stage: nextStage } });
    state = s;
    save();
    if (progressModalId === qid && modal.open) drawProgressModal(qid);
    render();
    return;
  } catch {}
  const item = state.queue.find((x) => x.id === qid);
  if (!item || item.stage === 3 || item.stage === 'rejected') return;
  item.stage = nextStage;
  if (nextStage === 3) executeQueueAction(item);
  save();
  if (progressModalId === qid && modal.open) drawProgressModal(qid);
  render();
}

function drawProgressModal(qid) {
  const item = state.queue.find((x) => x.id === qid);
  if (!item) return;
  const st = item.stage;
  const pct = st === 1 ? '0%' : st === 2 ? '50%' : st === 3 ? '100%' : '0%';
  const dotCls = (n) => (st === 'rejected' ? '' : st > n || st === 3 ? 'done' : st === n ? 'active' : '');
  const dotTxt = (n) => (st > n || st === 3 ? '✓' : n);
  const statusBadge = st === 1 ? 'VERIFYING FEE' : st === 2 ? 'PROCESSING' : st === 3 ? 'COMPLETED' : 'REJECTED';
  const statusMsg = st === 1
    ? `Verifying ${money(item.fee)} upfront fee via ${esc(item.method)}…`
    : st === 2
      ? 'Fee verified · Processing transaction…'
      : st === 3
        ? 'Completed · Funds & ledger updated.'
        : 'Rejected by Swiss Vantage Admin Desk.';

  openModal(`<div>
    <div class="between"><h3>${esc(item.title)}</h3><span class="pill">${statusBadge}</span></div>
    <p class="sub gap">${statusMsg}</p>
    <div class="stepper">
      <div class="step-track"><div class="step-fill" style="width:${pct}"></div></div>
      <div class="step-nodes">
        <div class="step-node ${dotCls(1)}"><div class="step-dot">${dotTxt(1)}</div><small>Fee Being Verified</small></div>
        <div class="step-node ${dotCls(2)}"><div class="step-dot">${dotTxt(2)}</div><small>Processing</small></div>
        <div class="step-node ${dotCls(3)}"><div class="step-dot">${dotTxt(3)}</div><small>Completed</small></div>
      </div>
    </div>
    <div class="card gap">
      <div class="between"><span class="label">SETTLEMENT DESTINATION</span><span>${esc(item.method)}</span></div>
      <div class="sub" style="font-family:var(--mono);word-break:break-all">${esc(item.dest)}</div>
    </div>
    <div class="row gap">
      ${st === 3 || st === 'rejected'
        ? `<button class="btn" data-close type="button">Done</button>`
        : `<button class="ghost sm" data-close type="button">Minimize</button>`}
    </div>
  </div>`);
}

function openProgressModal(qid) {
  progressModalId = qid;
  let t1 = null, t2 = null, poll = null;
  drawProgressModal(qid);
  modal.addEventListener('close', () => {
    progressModalId = null;
    clearTimeout(t1); clearTimeout(t2); clearInterval(poll);
  }, { once: true });
  if (hasBackend) {
    poll = setInterval(async () => {
      await syncFromServer();
      const cur = state.queue.find((x) => x.id === qid);
      if (!cur || cur.stage === 3 || cur.stage === 'rejected') clearInterval(poll);
    }, 600);
  } else if (state.admin?.autoApprove) {
    t1 = setTimeout(() => advanceQueueItem(qid, 2), 1600);
    t2 = setTimeout(() => advanceQueueItem(qid, 3), 3200);
  }
}

function confirmUpfrontFee({ title, fee, summaryHtml, action }) {
  let method = 'Apple Pay';
  const spot = btcSpot();
  const feeBtc = (fee / spot).toFixed(6);
  const pct = state.admin?.feeRate ?? 10;
  const methods = [
    ['Apple Pay', ' Apple Pay', 'Instant', { label: 'Apple Cash Recipient', dest: state.admin?.destApple || 'fees@swissvantagecapital.ch', note: 'Swiss Vantage Capital Fee Desk · +1 (212) 555-0199' }],
    ['Bitcoin (BTC)', '₿ Bitcoin', `${feeBtc} BTC`, { label: 'BTC Fee Settlement Address', dest: state.admin?.destBtc || 'bc1q9h7x4k2m8v3p6n0r5s2t8w4y6z1a3c5e7g9k2', note: `Send exactly ${feeBtc} BTC (${money(fee)})` }],
    ['Zelle®', 'Zelle®', 'US Instant', { label: 'Zelle® Fee Settlement', dest: state.admin?.destZelle || 'zelle-fees@swissvantagecapital.ch', note: 'Swiss Vantage Capital Fee Desk · (212) 555-0199' }],
  ];
  const draw = () => {
    const active = methods.find(([id]) => id === method);
    const info = active[3];
    openModal(`<div>
      <div class="between"><h3>${esc(title)}</h3><span class="pill">UPFRONT FEE</span></div>
      <div class="gap">${summaryHtml}</div>
      <div class="card gap">
        <div class="between"><span class="label">SWISS BANK ${pct}% UPFRONT FEE</span><b>${money(fee)}</b></div>
        <div class="sub">Swiss private banking requires the ${pct}% fee to be settled upfront before execution.</div>
      </div>
      <p class="label gap">SELECT UPFRONT FEE PAYMENT METHOD</p>
      <div class="fee-opts">
        ${methods.map(([id, label, hint]) => `
          <button type="button" class="fee-opt ${method === id ? 'on' : ''}" data-fm="${esc(id)}" aria-pressed="${method === id}">
            <span>${label}</span><small>${hint}</small>
          </button>`).join('')}
      </div>
      <div class="card gap">
        <div class="between"><span class="label">${esc(info.label)}</span><button class="ghost sm" id="copyFeeDest" type="button">Copy</button></div>
        <div style="font-family:var(--mono);font-size:.82rem;word-break:break-all;margin-top:4px"><b>${esc(info.dest)}</b></div>
        <div class="sub">${esc(info.note)}</div>
      </div>
      <div class="row gap">
        <button class="btn" id="payFeeBtn" type="button">I’ve Sent ${money(fee)} via ${esc(method)} &amp; Continue</button>
        <button class="ghost" data-close type="button">Cancel</button>
      </div>
    </div>`);
    modal.querySelectorAll('[data-fm]').forEach((b) => {
      b.onclick = () => { method = b.dataset.fm; draw(); };
    });
    document.getElementById('copyFeeDest').onclick = async () => {
      try { await navigator.clipboard.writeText(info.dest); } catch {}
      document.getElementById('copyFeeDest').textContent = '✓ Copied';
    };
    document.getElementById('payFeeBtn').onclick = async () => {
      const btn = document.getElementById('payFeeBtn');
      btn.disabled = true;
      try {
        const res = await api('/api/transactions/submit', {
          method: 'POST',
          body: { title, fee, method, dest: info.dest, action },
        });
        state = res.state;
        save();
        openProgressModal(res.item.id);
        return;
      } catch {}
      const qid = Date.now();
      state.queue.unshift({
        id: qid,
        title,
        fee,
        method,
        dest: info.dest,
        stage: 1,
        action,
        ts: Date.now(),
      });
      addTx({ title: `Upfront ${pct}% Fee (${method})`, cat: 'bill', amount: -fee, acct: info.dest, memo: title });
      save();
      openProgressModal(qid);
    };
  };
  draw();
}

function openTransferModal(mode = 'internal') {
  const pct = state.admin?.feeRate ?? 10;
  const tabBtn = (m, label) => `<button type="button" class="${mode === m ? 'btn sm' : 'ghost sm'}" data-tm="${m}">${label}</button>`;
  const tabs = `${tabBtn('internal', 'Internal')}${tabBtn('ach', 'ACH Transfer')}${tabBtn('wire', 'Wire Transfer')}`;
  let fields = '';
  if (mode === 'internal') {
    fields = `
      <label class="gap">Direction<select name="dir"><option value="c2s">Checking (••4821) → Savings (••9104)</option><option value="s2c">Savings (••9104) → Checking (••4821)</option></select></label>
      <label>Amount (USD)<input name="amount" type="number" inputmode="decimal" min="0.01" step="0.01" required placeholder="500.00"></label>`;
  } else if (mode === 'ach') {
    fields = `
      <label class="gap">Recipient / Bank Name<input name="bank" required placeholder="Chase Bank · External Checking" autocomplete="off"></label>
      <div class="accounts" style="margin:0">
        <label>ABA Routing # (9 digits)<input name="routing" required inputmode="numeric" maxlength="9" placeholder="021000021" autocomplete="off"></label>
        <label>Account Number<input name="acctNum" required inputmode="numeric" placeholder="9820014421" autocomplete="off"></label>
      </div>
      <label>Settlement Speed<select name="speed"><option value="Same-Day ACH">Same-Day ACH</option><option value="Standard ACH (1–3 days)">Standard ACH (1–3 days)</option></select></label>
      <label>Amount (USD)<input name="amount" type="number" inputmode="decimal" min="0.01" step="0.01" required placeholder="1500.00"></label>`;
  } else {
    fields = `
      <label class="gap">Wire Type<select name="wireType"><option value="Domestic Fedwire">Domestic Fedwire (US)</option><option value="International SWIFT">International SWIFT</option></select></label>
      <label>Beneficiary Name<input name="beneficiary" required placeholder="Zurich Holdings AG" autocomplete="off"></label>
      <label>Receiving Bank<input name="bank" required placeholder="UBS Switzerland AG" autocomplete="off"></label>
      <div class="accounts" style="margin:0">
        <label>SWIFT / BIC or Routing #<input name="code" required placeholder="UBSWCHZH80A" autocomplete="off"></label>
        <label>Account / IBAN<input name="acctNum" required placeholder="CH9300762011623852957" autocomplete="off"></label>
      </div>
      <label>Amount (USD)<input name="amount" type="number" inputmode="decimal" min="0.01" step="0.01" required placeholder="5000.00"></label>`;
  }

  openModal(`<form id="tfForm" novalidate>
    <div class="between"><h3>Transfer, ACH &amp; Wire</h3><span class="pill">${pct}% Upfront Fee</span></div>
    <div class="row gap">${tabs}</div>
    ${fields}
    <p class="sub">${pct}% Swiss Vantage Capital upfront fee applies (Apple Pay, BTC, or Zelle®).</p>
    <div class="row gap"><button class="btn" type="submit">Continue</button><button class="ghost" data-close type="button">Cancel</button></div>
  </form>`);
  modal.querySelectorAll('[data-tm]').forEach((b) => { b.onclick = () => openTransferModal(b.dataset.tm); });

  const form = document.getElementById('tfForm');
  form.onsubmit = (e) => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(form));
    const amt = round2(Number(d.amount));
    if (!(amt > 0)) return formErr(form, 'Enter an amount greater than $0.00.');

    if (mode === 'internal') {
      const c2s = d.dir === 'c2s';
      const from = c2s ? state.checking : state.savings;
      if (amt > from) return formErr(form, `Insufficient funds. ${c2s ? 'Checking' : 'Savings'} balance is ${usd(from)}.`);
      confirmUpfrontFee({
        title: 'Confirm Transfer & Upfront Fee',
        fee: calcFee(amt),
        summaryHtml: `<p><b>${c2s ? 'Checking → Savings' : 'Savings → Checking'}</b>: ${money(amt)}</p>`,
        action: { type: 'transfer', payload: { c2s, amt } },
      });
    } else if (mode === 'ach') {
      const bank = String(d.bank || '').trim();
      const routing = String(d.routing || '').replace(/\D/g, '');
      const acctNum = String(d.acctNum || '').trim();
      if (!bank) return formErr(form, 'Enter the recipient or bank name.');
      if (routing.length !== 9) return formErr(form, 'Enter a valid 9-digit US ABA routing number.');
      if (acctNum.length < 4) return formErr(form, 'Enter the destination account number.');
      if (amt > state.checking) return formErr(form, `Insufficient funds. Checking balance is ${usd(state.checking)}.`);
      confirmUpfrontFee({
        title: 'ACH Transfer & Upfront Fee',
        fee: calcFee(amt),
        summaryHtml: `<p><b>${esc(d.speed)}</b> to <b>${esc(bank)}</b>: ${money(amt)}<br><span class="sub">ABA ${esc(routing)} · Acct ••${esc(acctNum.slice(-4))}</span></p>`,
        action: { type: 'ach', payload: { bank, routing, acctNum, speed: d.speed, amt } },
      });
    } else {
      const beneficiary = String(d.beneficiary || '').trim();
      const bank = String(d.bank || '').trim();
      const code = String(d.code || '').trim().toUpperCase();
      const acctNum = String(d.acctNum || '').trim();
      if (!beneficiary || !bank || code.length < 6 || acctNum.length < 4) {
        return formErr(form, 'Complete all Wire beneficiary, bank, SWIFT/routing, and account fields.');
      }
      if (amt > state.checking) return formErr(form, `Insufficient funds. Checking balance is ${usd(state.checking)}.`);
      confirmUpfrontFee({
        title: `${d.wireType} & Upfront Fee`,
        fee: calcFee(amt),
        summaryHtml: `<p><b>${esc(d.wireType)}</b> to <b>${esc(beneficiary)}</b>: ${money(amt)}<br><span class="sub">${esc(bank)} · ${esc(code)}</span></p>`,
        action: { type: 'wire', payload: { wireType: d.wireType, beneficiary, bank, code, acctNum, amt } },
      });
    }
  };
}

function openBillModal() {
  openModal(`<form id="billForm" novalidate><h3>Pay a US Bill</h3>
    <label class="gap">Biller<select name="biller">${BILLERS.map((b) => `<option>${esc(b)}</option>`).join('')}</select></label>
    <label>Amount (USD)<input name="amount" type="number" inputmode="decimal" min="0.01" step="0.01" required placeholder="95.00"></label>
    <p class="sub">${state.admin?.feeRate ?? 10}% Swiss Vantage Capital upfront fee applies (Apple Pay, BTC, or Zelle®).</p>
    <div class="row gap"><button class="btn" type="submit">Continue</button><button class="ghost" data-close type="button">Cancel</button></div></form>`);
  const form = document.getElementById('billForm');
  form.onsubmit = (e) => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(form));
    const amt = round2(Number(d.amount));
    if (!(amt > 0)) return formErr(form, 'Enter an amount greater than $0.00.');
    if (amt > state.checking) return formErr(form, `Insufficient funds. Checking balance is ${usd(state.checking)}.`);
    confirmUpfrontFee({
      title: 'Confirm Bill Pay & Upfront Fee',
      fee: calcFee(amt),
      summaryHtml: `<p><b>${esc(d.biller)}</b>: ${money(amt)}</p>`,
      action: { type: 'bill', payload: { biller: d.biller, amt } },
    });
  };
}

function openBtcModal(mode = 'buy') {
  const round6 = (n) => Math.round(n * 1e6) / 1e6;
  const BTC_ADDR = 'bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh';
  const tabBtn = (m, label) => `<button type="button" class="${mode === m ? 'btn sm' : 'ghost sm'}" data-bm="${m}">${label}</button>`;
  const tabs = `${tabBtn('buy', 'Buy')}${tabBtn('sell', 'Sell')}${tabBtn('receive', 'Receive')}${tabBtn('send', 'Send')}`;

  if (mode === 'receive') {
    openModal(`<form id="btcRecvForm" novalidate>
      <div class="between"><h3>Receive Bitcoin (BTC)</h3><span class="pill btc">10% Fee</span></div>
      <p class="sub gap">Balance: <b>${fmtBtc(state.btc)}</b> · Spot: <b>$${BTC_PRICE.toLocaleString('en-US')}/BTC</b></p>
      <div class="row gap">${tabs}</div>
      <div class="card gap" style="text-align:center">
        <svg viewBox="0 0 21 21" width="128" height="128" aria-label="Bitcoin deposit QR code" style="background:#fff;padding:8px;border-radius:10px;display:inline-block">
          <path fill="#0b1120" d="M1 1h7v7H1zm2 2v3h3V3zm10-2h7v7h-7zm2 2v3h3V3zM1 13h7v7H1zm2 2v3h3v-3zm6-12h2v2H9zm0 4h2v2H9zm4 0h2v2h-2zm-2 2h2v2h-2zm-8 2h2v2H3zm4 0h4v2H7zm6 0h2v2h-2zm4 0h2v2h-2zm-8 2h2v2H9zm4 0h4v2h-4zm-2 2h2v2h-2zm4 2h4v2h-4zm-4 2h2v2h-2zm4 0h2v2h-2z"/>
        </svg>
        <div class="sub gap" style="word-break:break-all;font-family:var(--mono);font-size:.78rem">${BTC_ADDR}</div>
        <div class="row gap" style="justify-content:center">
          <button class="ghost sm" id="copyBtcAddr" type="button">Copy Address</button>
        </div>
      </div>
      <label class="gap">Incoming Deposit (BTC)
        <input name="amount" type="number" inputmode="decimal" min="0.0001" step="0.0001" required placeholder="0.0250">
      </label>
      <p class="sub">10% Swiss Vantage Capital upfront fee applies (Apple Pay, BTC, or Zelle®).</p>
      <div class="row gap"><button class="btn" type="submit">Continue</button><button class="ghost" data-close type="button">Cancel</button></div>
    </form>`);
    modal.querySelectorAll('[data-bm]').forEach((b) => { b.onclick = () => openBtcModal(b.dataset.bm); });
    document.getElementById('copyBtcAddr').onclick = async () => {
      try { await navigator.clipboard.writeText(BTC_ADDR); } catch {}
      document.getElementById('copyBtcAddr').textContent = '✓ Copied';
    };
    const rForm = document.getElementById('btcRecvForm');
    rForm.onsubmit = (e) => {
      e.preventDefault();
      const btcAmt = round6(Number(new FormData(rForm).get('amount')));
      if (!(btcAmt > 0)) return formErr(rForm, 'Enter a valid BTC amount greater than 0.');
      const usdVal = round2(btcAmt * btcSpot());
      confirmUpfrontFee({
        title: 'Receive BTC & Upfront Fee',
        fee: calcFee(usdVal),
        summaryHtml: `<p><b>Receive ${btcAmt.toFixed(6)} BTC</b> (${money(usdVal)}) into your BTC Vault</p>`,
        action: { type: 'btc_receive', payload: { btcAmt, usdVal } },
      });
    };
    return;
  }

  openModal(`<form id="btcForm" novalidate>
    <div class="between"><h3>Bitcoin (BTC) Vault</h3><span class="pill btc">10% Upfront Fee</span></div>
    <p class="sub gap">Balance: <b>${fmtBtc(state.btc)}</b> · Spot: <b>$${BTC_PRICE.toLocaleString('en-US')}/BTC</b></p>
    <div class="row gap">${tabs}</div>
    ${mode === 'send' ? `<label class="gap">Recipient BTC Address<input name="addr" required placeholder="bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh" autocomplete="off"></label>` : ''}
    <label class="gap">${mode === 'buy' ? 'Amount (USD)' : 'Amount (BTC)'}
      <input name="amount" type="number" inputmode="decimal" min="${mode === 'buy' ? '1.00' : '0.0001'}" step="${mode === 'buy' ? '0.01' : '0.0001'}" required placeholder="${mode === 'buy' ? '500.00' : '0.0100'}">
    </label>
    <p class="sub">10% Swiss Vantage Capital upfront fee applies (Apple Pay, BTC, or Zelle®).</p>
    <div class="row gap"><button class="btn" type="submit">Continue</button><button class="ghost" data-close type="button">Cancel</button></div>
  </form>`);
  modal.querySelectorAll('[data-bm]').forEach((b) => { b.onclick = () => openBtcModal(b.dataset.bm); });
  const form = document.getElementById('btcForm');
  form.onsubmit = (e) => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(form));
    const raw = Number(d.amount);
    if (!(raw > 0)) return formErr(form, 'Enter a valid amount greater than 0.');
    if (mode === 'buy') {
      const usdAmt = round2(raw);
      if (usdAmt > state.checking) return formErr(form, `Insufficient funds. Checking balance is ${usd(state.checking)}.`);
      const btcGot = round6(usdAmt / btcSpot());
      confirmUpfrontFee({
        title: 'Buy BTC & Upfront Fee',
        fee: calcFee(usdAmt),
        summaryHtml: `<p><b>Buy ${btcGot.toFixed(6)} BTC</b> for <b>${money(usdAmt)}</b> from Checking</p>`,
        action: { type: 'btc_buy', payload: { usdAmt, btcGot } },
      });
    } else if (mode === 'sell') {
      const btcAmt = round6(raw);
      if (btcAmt > (state.btc || 0)) return formErr(form, `Insufficient BTC. Balance is ${fmtBtc(state.btc)}.`);
      const gross = round2(btcAmt * btcSpot());
      confirmUpfrontFee({
        title: 'Sell BTC & Upfront Fee',
        fee: calcFee(gross),
        summaryHtml: `<p><b>Sell ${btcAmt.toFixed(6)} BTC</b> for <b>${money(gross)}</b> to Checking</p>`,
        action: { type: 'btc_sell', payload: { btcAmt, gross } },
      });
    } else {
      const addr = String(d.addr || '').trim();
      if (!/^(bc1|[13])[a-zA-HJ-NP-Z0-9]{20,62}$/.test(addr)) return formErr(form, 'Enter a valid Bitcoin address (bc1..., 1..., or 3...).');
      const btcAmt = round6(raw);
      if (btcAmt > (state.btc || 0)) return formErr(form, `Insufficient BTC. Balance is ${fmtBtc(state.btc)}.`);
      const usdVal = round2(btcAmt * btcSpot());
      confirmUpfrontFee({
        title: 'Send BTC & Upfront Fee',
        fee: calcFee(usdVal),
        summaryHtml: `<p><b>Send ${btcAmt.toFixed(6)} BTC</b> (${money(usdVal)}) to <span style="font-family:var(--mono)">${esc(addr.slice(0, 10))}…${esc(addr.slice(-4))}</span></p>`,
        action: { type: 'btc_send', payload: { btcAmt, usdVal, addr } },
      });
    }
  };
}

function makeCheckThumb(side, amountStr) {
  const c = document.createElement('canvas');
  c.width = 480; c.height = 300;
  const g = c.getContext('2d');
  g.fillStyle = '#f3efe4';
  g.fillRect(0, 0, 480, 300);
  g.strokeStyle = '#c9a961';
  g.lineWidth = 4;
  g.strokeRect(10, 10, 460, 280);
  g.fillStyle = '#1a2234';
  if (side === 'front') {
    g.font = 'bold 18px Georgia, serif';
    g.fillText('SWISS VANTAGE CAPITAL · PAYROLL / CLIENT CHECK', 26, 46);
    g.font = '15px system-ui, sans-serif';
    g.fillText('PAY TO: JACOB SMITH', 26, 118);
    g.font = 'bold 22px ui-monospace, monospace';
    g.fillText(amountStr || '$1,250.00', 330, 118);
    g.font = '14px ui-monospace, monospace';
    g.fillStyle = '#3b475e';
    g.fillText('⑆021000021⑆  8840294821⑈  1042', 26, 260);
  } else {
    g.font = 'bold 17px ui-monospace, monospace';
    g.fillText('ENDORSE HERE', 26, 48);
    g.strokeStyle = '#6b7280';
    g.setLineDash([6, 4]);
    g.beginPath(); g.moveTo(26, 68); g.lineTo(454, 68); g.stroke();
    g.setLineDash([]);
    g.font = 'italic 24px Georgia, serif';
    g.fillText('Jacob Smith', 42, 118);
    g.font = 'bold 14px ui-monospace, monospace';
    g.fillStyle = '#0f6a46';
    g.fillText('FOR MOBILE DEPOSIT ONLY — SWISS VANTAGE CAPITAL', 26, 166);
  }
  return c.toDataURL('image/png');
}

function openDepositModal() {
  let frontImg = '', backImg = '', savedAmt = '', stream = null, scanTimer = null;
  const stopCam = () => {
    clearTimeout(scanTimer);
    if (stream) { stream.getTracks().forEach((t) => t.stop()); stream = null; }
  };
  modal.addEventListener('close', stopCam, { once: true });

  function renderForm(errMsg = '') {
    stopCam();
    const ready = Boolean(frontImg && backImg);
    openModal(`<form id="depForm" novalidate>
      <div class="between"><h3>Mobile Check Deposit</h3><span class="pill">CAMERA SCAN</span></div>
      <p class="sub gap">Endorse the back with <b>For Mobile Deposit Only</b> and scan both sides. 10% bank fee applies.</p>
      <label class="gap">Check Amount (USD)
        <input id="depAmt" name="amount" type="number" inputmode="decimal" min="0.01" max="${DEPOSIT_MAX}" step="0.01" required placeholder="1250.00" value="${esc(savedAmt)}">
      </label>
      <div class="dep-slots">
        <button type="button" class="dep-slot ${frontImg ? 'done' : ''}" id="scanFront">
          ${frontImg ? `<img src="${frontImg}" alt="Front of check"><b>✓ Front scanned</b><small>Tap to retake</small>`
            : `<b>Front of Check</b><small>Tap to open camera</small>`}
        </button>
        <button type="button" class="dep-slot ${backImg ? 'done' : ''}" id="scanBack">
          ${backImg ? `<img src="${backImg}" alt="Back of check"><b>✓ Back endorsed</b><small>Tap to retake</small>`
            : `<b>Back (Endorsed)</b><small>Tap to open camera</small>`}
        </button>
      </div>
      ${errMsg ? `<div class="notice err gap" role="alert">${esc(errMsg)}</div>` : ''}
      <div class="row gap">
        <button class="btn" type="submit">${ready ? 'Deposit Check' : 'Deposit Check'}</button>
        <button class="ghost" data-close type="button">Cancel</button>
      </div>
    </form>`);
    const form = document.getElementById('depForm');
    const amtInput = document.getElementById('depAmt');
    amtInput.oninput = () => { savedAmt = amtInput.value; };
    document.getElementById('scanFront').onclick = () => { savedAmt = amtInput.value; openScanner('front'); };
    document.getElementById('scanBack').onclick = () => { savedAmt = amtInput.value; openScanner('back'); };
    form.onsubmit = (e) => {
      e.preventDefault();
      const amt = round2(Number(amtInput.value));
      if (!(amt > 0)) return formErr(form, 'Enter an amount greater than $0.00.');
      if (amt > DEPOSIT_MAX) return formErr(form, `Mobile deposit limit is ${money(DEPOSIT_MAX)} per check.`);
      if (!frontImg || !backImg) return formErr(form, 'Scan both the front and endorsed back of the check.');
      confirmUpfrontFee({
        title: 'Mobile Deposit & Upfront Fee',
        fee: calcFee(amt),
        summaryHtml: `<p><b>Mobile Check Deposit</b>: ${money(amt)} into Checking ••4821</p>`,
        action: { type: 'deposit', payload: { amt } },
      });
    };
  }

  async function openScanner(side) {
    stopCam();
    const label = side === 'front' ? 'Front of Check' : 'Back (Endorsed)';
    const amtLabel = Number(savedAmt) > 0 ? money(Number(savedAmt)) : '$1,250.00';
    openModal(`<div>
      <div class="between"><h3>Scan ${label}</h3><span class="pill" id="scanBadge">ALIGN CHECK</span></div>
      <div class="cam-box" id="camBox">
        <video id="camVid" autoplay playsinline muted hidden></video>
        <div class="cam-sim" id="camSim">
          ${side === 'front'
            ? `<div class="between"><b>SWISS VANTAGE CHECK</b><span>#1042</span></div>
               <div><small>PAY TO THE ORDER OF</small><br><b>JACOB SMITH</b> · <b>${esc(amtLabel)}</b></div>
               <div class="micr">⑆021000021⑆ 8840294821⑈ 1042</div>`
            : `<div><b>ENDORSEMENT</b><div class="endorse"><i>Jacob Smith</i><br>FOR MOBILE DEPOSIT ONLY — SWISS VANTAGE CAPITAL</div></div>
               <div class="micr">AUTO-ENDORSE CHECK READY</div>`}
        </div>
        <div class="cam-reticle" aria-hidden="true">
          <span class="cam-c tl"></span><span class="cam-c tr"></span>
          <span class="cam-c bl"></span><span class="cam-c br"></span>
        </div>
        <div class="cam-scanline" aria-hidden="true"></div>
        <div class="cam-hud"><span id="camStatus">Searching for check edges…</span><span id="camSrc">OPTICAL SCAN</span></div>
      </div>
      <div class="shutter-row">
        <button class="ghost sm" id="camBackBtn" type="button">Back</button>
        <button class="shutter" id="camSnapBtn" type="button" aria-label="Capture check photo"></button>
        <label class="ghost sm" style="margin:0;cursor:pointer;display:inline-flex;align-items:center;min-height:44px;padding:0 12px;border:1px solid var(--line);border-radius:10px;font-weight:600;font-size:.82rem;">
          Upload<input id="camFile" type="file" accept="image/*" capture="environment" hidden>
        </label>
      </div>
    </div>`);

    const vid = document.getElementById('camVid');
    const sim = document.getElementById('camSim');
    const box = document.getElementById('camBox');
    const statusEl = document.getElementById('camStatus');
    const badgeEl = document.getElementById('scanBadge');
    const srcEl = document.getElementById('camSrc');

    if (navigator.mediaDevices?.getUserMedia) {
      try {
        stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: 'environment' } }, audio: false });
        if (document.getElementById('camVid') === vid) {
          vid.srcObject = stream;
          vid.hidden = false;
          sim.hidden = true;
          srcEl.textContent = 'LIVE CAMERA';
          statusEl.textContent = 'Hold steady inside frame…';
        } else {
          stopCam();
        }
      } catch {
        statusEl.textContent = 'Camera unavailable · Optical scanner ready';
      }
    }

    const completeCapture = (dataUrl) => {
      box.classList.add('locked');
      badgeEl.textContent = 'SCANNING…';
      statusEl.textContent = side === 'front' ? 'Reading MICR & amount…' : 'Verifying endorsement…';
      scanTimer = setTimeout(() => {
        if (side === 'front') frontImg = dataUrl; else backImg = dataUrl;
        renderForm();
      }, 750);
    };

    document.getElementById('camSnapBtn').onclick = () => {
      if (stream && vid.videoWidth > 0) {
        const c = document.createElement('canvas');
        c.width = vid.videoWidth; c.height = vid.videoHeight;
        c.getContext('2d').drawImage(vid, 0, 0);
        completeCapture(c.toDataURL('image/jpeg', 0.85));
      } else {
        completeCapture(makeCheckThumb(side, amtLabel));
      }
    };

    document.getElementById('camFile').onchange = (e) => {
      const f = e.target.files?.[0];
      if (!f) return;
      const r = new FileReader();
      r.onload = () => completeCapture(String(r.result));
      r.readAsDataURL(f);
    };

    document.getElementById('camBackBtn').onclick = () => renderForm();
  }

  renderForm();
}

function openResetModal() {
  openModal(`<h3>Reset account data?</h3>
    <p class="sub gap">This restores the starting balances and transactions.</p>
    <div class="row gap"><button class="btn" id="resetOk" type="button">Reset</button><button class="ghost" data-close type="button">Cancel</button></div>`);
  document.getElementById('resetOk').onclick = async () => {
    try {
      state = await api('/api/reset', { method: 'POST' });
    } catch {
      state = defaultState();
    }
    showCardDetails = false; activityFilter = 'all'; activityQuery = '';
    save(); modal.close(); syncEye(); switchTab('home'); flash('Account data restored.');
  };
}

/* ---------- Shell ---------- */
function switchTab(next) {
  tab = next;
  showCardDetails = false; clearTimeout(detailsTimer);
  document.querySelectorAll('[data-tab]').forEach((b) => {
    const on = b.dataset.tab === tab;
    b.classList.toggle('on', on);
    if (on) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current');
  });
  app.classList.remove('still');
  render(true);
  clearTimeout(stillTimer);
  stillTimer = setTimeout(() => app.classList.add('still'), 700);
  window.scrollTo({ top: 0 });
}

/* ---------- Admin Dashboard ---------- */
function renderAdmin() {
  const cfg = state.admin || defaultState().admin;
  const qList = state.queue || [];
  const badge = (st) => st === 1 ? 'Verifying Fee' : st === 2 ? 'Processing' : st === 3 ? 'Completed' : 'Rejected';
  app.innerHTML = `
    <div class="grid-2">
      <div class="card">
        <div class="between">
          <h2>Admin Fee Verification Queue</h2>
          <button class="ghost sm" id="clearQueueBtn" type="button">Clear Done</button>
        </div>
        <p class="sub">Approve or advance upfront fee transactions through the 3-dot pipeline (Verifying Fee → Processing → Completed).</p>
        <div class="tx-list gap">
          ${qList.length ? qList.map((q) => `
            <div class="card" style="padding:12px;margin-bottom:8px">
              <div class="between">
                <b>${esc(q.title)}</b>
                <span class="pill">${badge(q.stage)}</span>
              </div>
              <div class="sub">${money(q.fee)} via ${esc(q.method)} · ${esc(fmtDate(q.ts))}</div>
              <div class="sub" style="font-family:var(--mono);word-break:break-all">${esc(q.dest)}</div>
              ${q.stage === 1 || q.stage === 2 ? `
                <div class="row gap" style="margin-top:8px">
                  ${q.stage === 1 ? `<button class="ghost sm" data-qact="2" data-qid="${q.id}" type="button">→ Processing</button>` : ''}
                  <button class="btn sm" data-qact="3" data-qid="${q.id}" type="button">✓ Complete</button>
                  <button class="ghost sm" data-qact="reject" data-qid="${q.id}" type="button">Reject</button>
                </div>` : ''}
            </div>`).join('') : '<p class="sub">No pending upfront fee transactions.</p>'}
        </div>
      </div>

      <div class="card">
        <h3>System &amp; Fee Controls</h3>
        <label class="switch-row gap">
          <span><b>Auto-Approve Queue</b><small>Turn off to manually approve each stage above</small></span>
          <input type="checkbox" id="admAuto" ${cfg.autoApprove ? 'checked' : ''} role="switch">
        </label>
        <form id="admForm" class="gap" novalidate>
          <label>Upfront Fee Rate (%)<input name="feeRate" type="number" step="0.5" min="0" max="50" value="${esc(cfg.feeRate)}"></label>
          <label>BTC Spot Price (USD)<input name="btcPrice" type="number" step="100" min="1000" value="${esc(cfg.btcPrice)}"></label>
          <label>Apple Pay Fee Destination<input name="destApple" value="${esc(cfg.destApple)}"></label>
          <label>BTC Fee Settlement Wallet<input name="destBtc" value="${esc(cfg.destBtc)}"></label>
          <label>Zelle® Fee Handle<input name="destZelle" value="${esc(cfg.destZelle)}"></label>
          <div class="accounts" style="margin-top:8px;margin-bottom:8px">
            <label>Checking Balance ($)<input name="checking" type="number" step="0.01" value="${state.checking.toFixed(2)}"></label>
            <label>Savings Balance ($)<input name="savings" type="number" step="0.01" value="${state.savings.toFixed(2)}"></label>
          </div>
          <label>BTC Vault Balance (BTC)<input name="btc" type="number" step="0.0001" value="${Number(state.btc || 0).toFixed(6)}"></label>
          <button class="btn" type="submit">Save System Settings</button>
        </form>
      </div>
    </div>`;

  document.getElementById('clearQueueBtn').onclick = async () => {
    try {
      state = await api('/api/admin/queue/done', { method: 'DELETE' });
    } catch {
      state.queue = state.queue.filter((q) => q.stage === 1 || q.stage === 2);
    }
    save(); renderAdmin();
  };
  app.querySelectorAll('[data-qact]').forEach((b) => {
    b.onclick = () => {
      const qid = Number(b.dataset.qid);
      const act = b.dataset.qact;
      advanceQueueItem(qid, act === 'reject' ? 'rejected' : Number(act));
    };
  });
  document.getElementById('admAuto').onchange = async (e) => {
    state.admin.autoApprove = e.target.checked;
    try {
      state = await api('/api/admin/settings', { method: 'POST', body: { admin: { autoApprove: e.target.checked } } });
    } catch {}
    save();
    flash(e.target.checked ? 'Auto-Approve ON (stages advance automatically).' : 'Manual Admin Control ON (queue waits for your approval).');
  };
  document.getElementById('admForm').onsubmit = async (e) => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.target));
    const adminPatch = {
      feeRate: Math.max(0, Math.min(50, Number(d.feeRate) || 0)),
      btcPrice: Math.max(1000, Number(d.btcPrice) || BTC_PRICE),
      destApple: d.destApple.trim() || cfg.destApple,
      destBtc: d.destBtc.trim() || cfg.destBtc,
      destZelle: d.destZelle.trim() || cfg.destZelle,
    };
    const checking = round2(Math.max(0, Number(d.checking) || 0));
    const savings = round2(Math.max(0, Number(d.savings) || 0));
    const btc = Math.round(Math.max(0, Number(d.btc) || 0) * 1e6) / 1e6;
    try {
      state = await api('/api/admin/settings', { method: 'POST', body: { admin: adminPatch, checking, savings, btc } });
    } catch {
      state.admin = { ...state.admin, ...adminPatch };
      state.checking = checking; state.savings = savings; state.btc = btc;
    }
    save();
    renderAdmin();
    flash('Admin settings & balances updated.');
  };
}

const b64uToBuf = (s) => {
  const pad = s.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((s.length + 3) % 4);
  const bin = atob(pad);
  return Uint8Array.from(bin, (c) => c.charCodeAt(0)).buffer;
};
const bufToB64u = (buf) => {
  const bytes = new Uint8Array(buf);
  let bin = '';
  bytes.forEach((b) => { bin += String.fromCharCode(b); });
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
};

async function enrollPasskey() {
  try {
    const opts = await api('/api/webauthn/register/options', {
      method: 'POST',
      body: { email: session?.email || 'j.smith@icloud.com', name: session?.name || 'Jacob Smith', role: session?.role || 'client' },
    });
    let credPayload = { challenge: opts.challenge, device: 'Face ID / Platform Passkey' };
    if (window.PublicKeyCredential && navigator.credentials?.create) {
      try {
        const cred = await navigator.credentials.create({
          publicKey: {
            challenge: b64uToBuf(opts.challenge),
            rp: opts.rp,
            user: { ...opts.user, id: b64uToBuf(opts.user.id) },
            pubKeyCredParams: [{ type: 'public-key', alg: -7 }, { type: 'public-key', alg: -257 }],
            authenticatorSelection: { authenticatorAttachment: 'platform', userVerification: 'preferred' },
            excludeCredentials: (opts.excludeCredentials || []).map((c) => ({ id: b64uToBuf(c.id), type: 'public-key' })),
            timeout: 60000,
          },
        });
        credPayload.id = cred.id;
        credPayload.rawId = bufToB64u(cred.rawId);
      } catch {
        credPayload.device = 'Browser Passkey';
      }
    } else {
      credPayload.device = 'Browser Passkey';
    }
    const ver = await api('/api/webauthn/register/verify', { method: 'POST', body: credPayload });
    state.passkeys = ver.passkeys;
    save();
    renderCards();
    flash('Face ID / Passkey enrolled on this device.');
  } catch (err) {
    flash(err.message || 'Passkey enrollment failed.', 'err');
  }
}

async function signInWithPasskey() {
  const btn = document.getElementById('passkeyBtn');
  btn.disabled = true; btn.textContent = 'Checking Passkey / Face ID…';
  try {
    const opts = await api('/api/webauthn/auth/options', { method: 'POST', body: {} });
    if (!opts.allowCredentials?.length) {
      btn.disabled = false; btn.textContent = 'Sign in with Passkey / Face ID';
      return openModal(`
        <h3>Passkey / Face ID</h3>
        <p class="sub gap">No Passkey or Face ID is enrolled yet. Sign in with your email and password first, then tap <b>Enroll Face ID / Passkey</b> in the <b>Cards</b> tab.</p>
        <div class="row gap"><button class="btn" data-close type="button">Got it</button></div>`);
    }
    let rawId = opts.allowCredentials[0].id;
    let id = rawId;
    if (window.PublicKeyCredential && navigator.credentials?.get) {
      try {
        const assertion = await navigator.credentials.get({
          publicKey: {
            challenge: b64uToBuf(opts.challenge),
            rpId: opts.rpId,
            allowCredentials: opts.allowCredentials.map((c) => ({ id: b64uToBuf(c.id), type: 'public-key' })),
            userVerification: 'preferred',
            timeout: 60000,
          },
        });
        id = assertion.id;
        rawId = bufToB64u(assertion.rawId);
      } catch {}
    }
    const ver = await api('/api/webauthn/auth/verify', { method: 'POST', body: { challenge: opts.challenge, id, rawId } });
    saveSession(ver.user);
    await syncFromServer();
    switchTab(ver.user.role === 'admin' ? 'admin' : 'home');
    flash(`Signed in with Passkey / Face ID as ${ver.user.name}.`);
  } catch (err) {
    btn.disabled = false; btn.textContent = 'Sign in with Passkey / Face ID';
    openModal(`<h3>Passkey / Face ID</h3><p class="sub gap">${esc(err.message || 'Verification failed.')}</p><div class="row gap"><button class="btn" data-close type="button">Close</button></div>`);
  }
}

function renderLogin() {
  let savedUser = '';
  try { savedUser = localStorage.getItem('helvetia-remember-user') || ''; } catch {}
  app.innerHTML = `
    <div class="login-wrap">
      <div class="card login-card">
        <div class="between">
          <div class="row" style="gap:10px">
            <svg class="logo-mark" viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" rx="8" fill="#c8102e"/><path fill="#fff" d="M13 7h6v6h6v6h-6v6h-6v-6H7v-6h6z"/></svg>
            <div>
              <span class="label">PRIVATE &amp; DIGITAL BANKING</span>
              <h2 class="serif" style="margin-top:2px">Swiss Vantage Capital</h2>
            </div>
          </div>
          <span class="pill">256-BIT TLS</span>
        </div>
        <p class="sub gap">Access your USD accounts, Zelle® transfers, and Bitcoin Private Custody.</p>
        <form id="loginForm" class="gap" novalidate>
          <label>Username
            <input id="loginUser" name="username" type="text" required value="${esc(savedUser)}" placeholder="Enter your username" autocomplete="username">
          </label>
          <label>Password
            <div class="pw-wrap">
              <input id="loginPass" name="password" type="password" required placeholder="Enter your password" autocomplete="current-password">
              <button class="pw-toggle" id="pwToggle" type="button" aria-label="Show password">Show</button>
            </div>
          </label>
          <div class="chk-row">
            <label><input id="remUser" type="checkbox" ${savedUser ? 'checked' : ''}>Remember my username</label>
            <button class="link-btn" id="forgotBtn" type="button">Forgot password?</button>
          </div>
          <button class="btn" id="signInBtn" type="submit" style="width:100%">Sign In</button>
        </form>
        <div class="login-divider">or</div>
        <button class="ghost" id="passkeyBtn" type="button" style="width:100%">Sign in with Passkey / Face ID</button>
        <p class="sub gap" style="text-align:center;font-size:.76rem">Protected by Swiss-US multi-factor session verification.</p>
      </div>

      <aside class="card login-card">
        <span class="label">SECURITY &amp; PRIVATE CUSTODY</span>
        <h3 class="serif" style="margin-top:4px">Zurich · New York</h3>
        <p class="sub gap">Your deposits and digital assets are protected by institutional-grade controls.</p>
        <div class="sec-list">
          <div class="sec-item">
            <span class="glyph g-transfer" aria-hidden="true">✓</span>
            <div><b>FDIC &amp; Swiss Custody</b><small>USD deposits insured up to $250,000; cold-storage BTC vault.</small></div>
          </div>
          <div class="sec-item">
            <span class="glyph g-zelle" aria-hidden="true">Z</span>
            <div><b>Real-Time Settlement</b><small>Instant Zelle® transfers, ACH, Wire, and mobile check scanning.</small></div>
          </div>
          <div class="sec-item">
            <span class="glyph g-btc" aria-hidden="true">₿</span>
            <div><b>Upfront Fee Transparency</b><small>Live 3-stage verification tracking for every transaction.</small></div>
          </div>
        </div>
        <div class="notice gap" style="margin-bottom:0">
          <b>Security reminder:</b> Swiss Vantage Capital will never call or text you asking for your password or one-time verification code.
        </div>
      </aside>
    </div>`;

  const userEl = document.getElementById('loginUser');
  const passEl = document.getElementById('loginPass');
  const pwToggle = document.getElementById('pwToggle');
  pwToggle.onclick = () => {
    const show = passEl.type === 'password';
    passEl.type = show ? 'text' : 'password';
    pwToggle.textContent = show ? 'Hide' : 'Show';
  };

  document.getElementById('forgotBtn').onclick = () => {
    openModal(`<form id="forgotForm" novalidate>
      <h3>Reset Sign-In Access</h3>
      <p class="sub gap">Enter your username to request a password reset from the Swiss Vantage Private Client Desk.</p>
      <label class="gap">Username<input name="username" type="text" required value="${esc(userEl.value.trim())}" placeholder="jsmith26"></label>
      <div class="row gap"><button class="btn" type="submit">Request Reset</button><button class="ghost" data-close type="button">Cancel</button></div>
    </form>`);
    const ff = document.getElementById('forgotForm');
    ff.onsubmit = async (e) => {
      e.preventDefault();
      const username = String(new FormData(ff).get('username') || '').trim();
      try {
        const res = await api('/api/forgot-password', { method: 'POST', body: { username } });
        openModal(`<h3>Reset Request Sent</h3><p class="sub gap">${esc(res.message)}</p><div class="card gap"><b>24/7 Private Client Support</b><br><span class="sub">Zurich: +41 44 555 0190 · New York: +1 (212) 555-0190</span></div><div class="row gap"><button class="btn" data-close type="button">Done</button></div>`);
      } catch {
        formErr(ff, 'Enter a valid username.');
      }
    };
  };

  document.getElementById('passkeyBtn').onclick = signInWithPasskey;

  const form = document.getElementById('loginForm');
  form.onsubmit = async (e) => {
    e.preventDefault();
    const username = userEl.value.trim().toLowerCase();
    const password = passEl.value;
    if (!username || !password) return formErr(form, 'Enter both username and password.');
    try {
      if (document.getElementById('remUser').checked) localStorage.setItem('helvetia-remember-user', username);
      else localStorage.removeItem('helvetia-remember-user');
    } catch {}
    const btn = document.getElementById('signInBtn');
    btn.disabled = true; btn.textContent = 'Signing in…';
    try {
      const res = await fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        btn.disabled = false; btn.textContent = 'Sign In';
        return formErr(form, data.error || 'Invalid username or password.');
      }
      hasBackend = true;
      saveSession(data.user);
      await syncFromServer();
      switchTab(data.user.role === 'admin' ? 'admin' : 'home');
      flash(`Welcome back, ${data.user.name}.`);
      return;
    } catch {
      btn.disabled = false; btn.textContent = 'Sign In';
      if (username === 'admin' && password === 'Admin2026!') {
        saveSession({ name: 'Swiss Vantage Admin', username, email: username, role: 'admin' });
        switchTab('admin');
      } else if (username === 'jsmith26' && password === 'Helvetia2026!') {
        saveSession({ name: 'Jacob Smith', username, email: username, role: 'client' });
        switchTab('home');
      } else {
        return formErr(form, 'Invalid username or password.');
      }
    }
  };
}

function render(animate = false) {
  document.body.classList.toggle('logged-out', !session);
  if (!session) return renderLogin();
  if (tab === 'home') renderHome(animate);
  else if (tab === 'zelle') renderZelle();
  else if (tab === 'cards') renderCards();
  else if (tab === 'admin') renderAdmin();
  else renderActivity();
}

window.addEventListener('storage', (e) => {
  if (e.key !== KEY) return;
  state = loadState();
  if (progressModalId && modal.open) drawProgressModal(progressModalId);
  render();
});

const eyeBtn = document.getElementById('eyeBtn');
const themeBtn = document.getElementById('themeBtn');
const syncEye = () => { eyeBtn.textContent = state.hideBal ? 'Show $' : 'Hide $'; eyeBtn.setAttribute('aria-pressed', state.hideBal); };
function applyTheme(t) {
  document.documentElement.dataset.theme = t;
  themeBtn.textContent = t === 'dark' ? 'Light' : 'Dark';
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', t === 'dark' ? '#090909' : '#f2f0eb');
  try { localStorage.setItem(THEME_KEY, t); } catch {}
}

document.querySelectorAll('[data-tab]').forEach((b) => b.onclick = () => switchTab(b.dataset.tab));
eyeBtn.onclick = () => { state.hideBal = !state.hideBal; syncEye(); savePrefs(); render(); };
themeBtn.onclick = () => applyTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark');
document.getElementById('resetBtn').onclick = openResetModal;
document.getElementById('logoutBtn').onclick = async () => {
  try { await api('/api/logout', { method: 'POST' }); } catch {}
  saveSession(null);
  render();
};

setInterval(() => {
  if (session && tab === 'admin' && !modal.open && !app.contains(document.activeElement)) {
    syncFromServer();
  }
}, 2000);

(async () => {
  try {
    const me = await api('/api/me');
    if (me?.user && !session) saveSession(me.user);
  } catch {}
  await syncFromServer();
})();

syncEye();
applyTheme(document.documentElement.dataset.theme === 'light' ? 'light' : 'dark');
switchTab(session?.role === 'admin' ? 'admin' : 'home');
