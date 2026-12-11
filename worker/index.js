/* Persona Worker: serves the static site and the /api for accounts and the Qard pool.
   Everything under /api is handled here, every other path goes to the static assets.
   Storage: D1 (binding DB). Login: Google Identity Services ID token, checked here.
   Persona only keeps a ledger. It never holds or sends money. */

const DAY = 86400000;
const SESSION_DAYS = 30;
const CATS = ['education', 'health', 'work', 'family', 'home', 'other'];
const STATUSES = ['pending', 'approved', 'rejected', 'released', 'repaid', 'cancelled'];
const OPEN = ['pending', 'approved', 'released'];

const json = (data, status = 200, headers = {}) =>
  new Response(JSON.stringify(data), { status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', ...headers } });
const fail = (status, msg) => json({ error: msg }, status);

const b64u = (buf) => btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const unb64u = (s) => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/').padEnd(Math.ceil(s.length / 4) * 4, '=')), (c) => c.charCodeAt(0));
const sha256 = async (s) => b64u(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)));
const rid = (n = 12) => b64u(crypto.getRandomValues(new Uint8Array(n)));
const clean = (s, max) => String(s ?? '').replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, '').trim().slice(0, max);

/* ---------- Google ID token check ---------- */
let jwks = { at: 0, keys: [] };
async function googleKeys() {
  if (Date.now() - jwks.at < 3600000 && jwks.keys.length) return jwks.keys;
  const r = await fetch('https://www.googleapis.com/oauth2/v3/certs');
  if (!r.ok) throw new Error('google keys unavailable');
  jwks = { at: Date.now(), keys: (await r.json()).keys || [] };
  return jwks.keys;
}
async function verifyGoogle(idToken, clientId) {
  const parts = String(idToken || '').split('.');
  if (parts.length !== 3) throw new Error('bad token');
  const head = JSON.parse(new TextDecoder().decode(unb64u(parts[0])));
  const body = JSON.parse(new TextDecoder().decode(unb64u(parts[1])));
  if (head.alg !== 'RS256') throw new Error('bad alg');
  const jwk = (await googleKeys()).find((k) => k.kid === head.kid);
  if (!jwk) throw new Error('unknown key');
  const key = await crypto.subtle.importKey('jwk', jwk, { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }, false, ['verify']);
  const ok = await crypto.subtle.verify('RSASSA-PKCS1-v1_5', key, unb64u(parts[2]), new TextEncoder().encode(parts[0] + '.' + parts[1]));
  if (!ok) throw new Error('bad signature');
  if (!['accounts.google.com', 'https://accounts.google.com'].includes(body.iss)) throw new Error('bad issuer');
  if (body.aud !== clientId) throw new Error('bad audience');
  if (!body.exp || body.exp * 1000 < Date.now()) throw new Error('expired');
  if (!body.email_verified) throw new Error('email not verified');
  return body;
}

/* ---------- sessions ---------- */
const cookieOf = (req, name) => {
  const m = (req.headers.get('cookie') || '').split(/;\s*/).find((c) => c.startsWith(name + '='));
  return m ? m.slice(name.length + 1) : '';
};
async function startSession(env, req, userId) {
  const tok = rid(32), now = Date.now();
  await env.DB.prepare('INSERT INTO sessions(id_hash,user_id,created_at,expires_at) VALUES(?,?,?,?)').bind(await sha256(tok), userId, now, now + SESSION_DAYS * DAY).run();
  await env.DB.prepare('DELETE FROM sessions WHERE expires_at < ?').bind(now).run();
  const secure = new URL(req.url).protocol === 'https:' ? '; Secure' : '';
  return `persona_sid=${tok}; HttpOnly; SameSite=Lax; Path=/; Max-Age=${SESSION_DAYS * 86400}${secure}`;
}
async function currentUser(env, req) {
  const tok = cookieOf(req, 'persona_sid');
  if (!tok) return null;
  return env.DB.prepare('SELECT u.* FROM sessions s JOIN users u ON u.id=s.user_id WHERE s.id_hash=? AND s.expires_at>?').bind(await sha256(tok), Date.now()).first();
}
const adminList = (env) => String(env.ADMIN_EMAILS || '').toLowerCase().split(/[,\s]+/).filter(Boolean);
const publicUser = (u) => u && { id: u.id, name: u.name, email: u.email, picture: u.picture, role: u.role };

async function upsertUser(env, p) {
  const now = Date.now(), role = adminList(env).includes(String(p.email).toLowerCase()) ? 'admin' : 'member';
  const old = await env.DB.prepare('SELECT id FROM users WHERE google_sub=?').bind(p.sub).first();
  if (old) {
    await env.DB.prepare('UPDATE users SET email=?,name=?,picture=?,role=?,last_login=? WHERE id=?').bind(p.email, p.name, p.picture || null, role, now, old.id).run();
    return old.id;
  }
  const id = 'u_' + rid(9);
  await env.DB.prepare('INSERT INTO users(id,google_sub,email,name,picture,role,created_at,last_login) VALUES(?,?,?,?,?,?,?,?)').bind(id, p.sub, p.email, p.name, p.picture || null, role, now, now).run();
  return id;
}

/* ---------- pool maths (all from the ledger) ---------- */
async function poolTotals(env) {
  const r = await env.DB.prepare(
    `SELECT COALESCE(SUM(CASE WHEN kind='deposit' THEN amount END),0) AS deposited,
            COALESCE(SUM(CASE WHEN kind='repay' THEN amount END),0) AS repaid,
            COALESCE(SUM(CASE WHEN kind='release' THEN amount END),0) AS released FROM ledger`).first();
  const c = await env.DB.prepare(
    `SELECT SUM(status='pending') AS pending, SUM(status='approved') AS approved, SUM(status='released') AS active, SUM(status='repaid') AS done FROM loans`).first();
  const owed = await env.DB.prepare(
    `SELECT COALESCE(SUM(l.amount - COALESCE((SELECT SUM(amount) FROM ledger r WHERE r.loan_id=l.id AND r.kind='repay'),0)),0) AS n FROM loans l WHERE l.status='released'`).first();
  const reserved = await env.DB.prepare(`SELECT COALESCE(SUM(amount),0) AS n FROM loans WHERE status='approved'`).first();
  return {
    deposited: r.deposited, repaid: r.repaid, released: r.released,
    available: r.deposited + r.repaid - r.released,
    outstanding: owed.n, approvedWaiting: reserved.n,
    pending: c.pending || 0, approved: c.approved || 0, active: c.active || 0, done: c.done || 0,
  };
}
async function recentPublic(env) {
  const { results } = await env.DB.prepare(
    `SELECT g.kind, g.amount, g.created_at AS at, l.category FROM ledger g LEFT JOIN loans l ON l.id=g.loan_id ORDER BY g.id DESC LIMIT 12`).all();
  return results;
}
const loanRow = (l, repaid = 0) => ({
  id: l.id, amount: l.amount, category: l.category, reason: l.reason, months: l.months, payout: l.payout, status: l.status,
  adminNote: l.admin_note, createdAt: l.created_at, decidedAt: l.decided_at, releasedAt: l.released_at, closedAt: l.closed_at,
  repaid, owed: l.status === 'released' ? l.amount - repaid : 0,
});
async function withRepaid(env, rows) {
  if (!rows.length) return [];
  const ids = rows.map((r) => r.id);
  const { results } = await env.DB.prepare(`SELECT loan_id, SUM(amount) AS n FROM ledger WHERE kind='repay' AND loan_id IN (${ids.map(() => '?').join(',')}) GROUP BY loan_id`).bind(...ids).all();
  const m = Object.fromEntries(results.map((x) => [x.loan_id, x.n]));
  return rows.map((r) => loanRow(r, m[r.id] || 0));
}

/* ---------- routes ---------- */
async function api(req, env, url) {
  const path = url.pathname.replace(/\/+$/, '');
  const method = req.method;
  if (!env.DB) return fail(503, 'The database is not connected yet.');

  if (method === 'POST') {
    const o = req.headers.get('origin');
    if (o && new URL(o).host !== url.host) return fail(403, 'Wrong origin.');
    if (!(req.headers.get('content-type') || '').includes('application/json')) return fail(415, 'Send JSON.');
  }
  const body = method === 'POST' ? await req.json().catch(() => ({})) : {};

  if (path === '/api/config' && method === 'GET') {
    return json({
      googleClientId: env.GOOGLE_CLIENT_ID || '', devLogin: env.DEV_LOGIN === '1',
      currency: env.POOL_CURRENCY || 'BDT', minLoan: +env.MIN_LOAN || 500, maxLoan: +env.MAX_LOAN || 20000, maxMonths: +env.MAX_MONTHS || 12, cats: CATS,
    });
  }
  if (path === '/api/pool' && method === 'GET') return json({ ...(await poolTotals(env)), recent: await recentPublic(env), asOf: Date.now() });

  if (path === '/api/auth/google' && method === 'POST') {
    if (!env.GOOGLE_CLIENT_ID) return fail(503, 'Google sign in is not set up yet.');
    let p;
    try { p = await verifyGoogle(body.credential, env.GOOGLE_CLIENT_ID); } catch (e) { return fail(401, 'Google sign in failed: ' + e.message); }
    const id = await upsertUser(env, { sub: p.sub, email: p.email, name: clean(p.name || p.email, 80), picture: p.picture });
    const u = await env.DB.prepare('SELECT * FROM users WHERE id=?').bind(id).first();
    return json({ user: publicUser(u) }, 200, { 'set-cookie': await startSession(env, req, id) });
  }
  if (path === '/api/auth/dev' && method === 'POST') {
    if (env.DEV_LOGIN !== '1') return fail(404, 'Not found.');
    const email = clean(body.email, 120).toLowerCase();
    if (!/^\S+@\S+$/.test(email)) return fail(400, 'Email needed.');
    const id = await upsertUser(env, { sub: 'dev:' + email, email, name: clean(body.name || email.split('@')[0], 80) });
    const u = await env.DB.prepare('SELECT * FROM users WHERE id=?').bind(id).first();
    return json({ user: publicUser(u) }, 200, { 'set-cookie': await startSession(env, req, id) });
  }
  if (path === '/api/auth/logout' && method === 'POST') {
    const tok = cookieOf(req, 'persona_sid');
    if (tok) await env.DB.prepare('DELETE FROM sessions WHERE id_hash=?').bind(await sha256(tok)).run();
    return json({ ok: true }, 200, { 'set-cookie': 'persona_sid=; HttpOnly; SameSite=Lax; Path=/; Max-Age=0' });
  }

  const user = await currentUser(env, req);

  if (path === '/api/me' && method === 'GET') {
    if (!user) return json({ user: null, loans: [] });
    const { results } = await env.DB.prepare('SELECT * FROM loans WHERE user_id=? ORDER BY created_at DESC').bind(user.id).all();
    return json({ user: publicUser(user), loans: await withRepaid(env, results) });
  }
  if (!user) return fail(401, 'Sign in first.');

  if (path === '/api/loans' && method === 'POST') {
    const min = +env.MIN_LOAN || 500, max = +env.MAX_LOAN || 20000, maxM = +env.MAX_MONTHS || 12;
    const amount = Math.floor(+body.amount), months = Math.floor(+body.months);
    const reason = clean(body.reason, 600), category = CATS.includes(body.category) ? body.category : 'other', payout = clean(body.payout, 160);
    if (body.adult !== true) return fail(400, 'You must confirm you are 18 or older.');
    if (!(amount >= min && amount <= max)) return fail(400, `Amount must be between ${min} and ${max}.`);
    if (!(months >= 1 && months <= maxM)) return fail(400, `Repayment time must be 1 to ${maxM} months.`);
    if (reason.length < 20) return fail(400, 'Please explain the reason in at least 20 characters.');
    if (payout.length < 4) return fail(400, 'Tell us how to reach you to send the money.');
    const open = await env.DB.prepare(`SELECT COUNT(*) AS n FROM loans WHERE user_id=? AND status IN ('pending','approved','released')`).bind(user.id).first();
    if (open.n > 0) return fail(409, 'You already have an open request or loan. Finish it first.');
    const id = 'l_' + rid(9);
    await env.DB.prepare('INSERT INTO loans(id,user_id,amount,category,reason,months,payout,status,created_at) VALUES(?,?,?,?,?,?,?,?,?)').bind(id, user.id, amount, category, reason, months, payout, 'pending', Date.now()).run();
    return json({ ok: true, id });
  }
  let m = path.match(/^\/api\/loans\/([\w-]+)\/cancel$/);
  if (m && method === 'POST') {
    const r = await env.DB.prepare(`UPDATE loans SET status='cancelled', closed_at=? WHERE id=? AND user_id=? AND status IN ('pending','approved')`).bind(Date.now(), m[1], user.id).run();
    return r.meta.changes ? json({ ok: true }) : fail(409, 'This request cannot be cancelled now.');
  }

  /* ----- admin ----- */
  if (!path.startsWith('/api/admin/')) return fail(404, 'Not found.');
  if (user.role !== 'admin') return fail(403, 'Admins only.');

  if (path === '/api/admin/loans' && method === 'GET') {
    const { results } = await env.DB.prepare(
      `SELECT l.*, u.name AS uname, u.email AS uemail FROM loans l JOIN users u ON u.id=l.user_id ORDER BY CASE l.status WHEN 'pending' THEN 0 WHEN 'approved' THEN 1 WHEN 'released' THEN 2 ELSE 3 END, l.created_at DESC LIMIT 200`).all();
    const rows = await withRepaid(env, results);
    return json({ loans: rows.map((r, i) => ({ ...r, name: results[i].uname, email: results[i].uemail })) });
  }
  if (path === '/api/admin/ledger' && method === 'GET') {
    const { results } = await env.DB.prepare(`SELECT g.*, u.name AS bname FROM ledger g LEFT JOIN loans l ON l.id=g.loan_id LEFT JOIN users u ON u.id=l.user_id ORDER BY g.id DESC LIMIT 100`).all();
    return json({ ledger: results.map((g) => ({ id: g.id, kind: g.kind, amount: g.amount, loanId: g.loan_id, donor: g.donor, note: g.note, borrower: g.bname, at: g.created_at })) });
  }
  if (path === '/api/admin/deposit' && method === 'POST') {
    const amount = Math.floor(+body.amount);
    if (!(amount > 0 && amount <= 1e9)) return fail(400, 'Enter an amount above zero.');
    await env.DB.prepare(`INSERT INTO ledger(kind,amount,donor,note,by_user,created_at) VALUES('deposit',?,?,?,?,?)`).bind(amount, clean(body.donor, 80) || null, clean(body.note, 200) || null, user.id, Date.now()).run();
    return json({ ok: true, pool: await poolTotals(env) });
  }
  m = path.match(/^\/api\/admin\/loans\/([\w-]+)\/(decide|release|repay)$/);
  if (m && method === 'POST') {
    const [, id, act] = m, now = Date.now();
    const loan = await env.DB.prepare('SELECT * FROM loans WHERE id=?').bind(id).first();
    if (!loan) return fail(404, 'No such request.');
    if (act === 'decide') {
      const to = body.action === 'approve' ? 'approved' : body.action === 'reject' ? 'rejected' : '';
      if (!to) return fail(400, 'Choose approve or reject.');
      const r = await env.DB.prepare(`UPDATE loans SET status=?, admin_note=?, decided_at=? WHERE id=? AND status='pending'`).bind(to, clean(body.note, 300) || null, now, id).run();
      return r.meta.changes ? json({ ok: true }) : fail(409, 'This request was already decided.');
    }
    if (act === 'release') {
      /* One transaction: take the money out of the pool only if it is there, then mark released. */
      const res = await env.DB.batch([
        env.DB.prepare(
          `INSERT INTO ledger(kind,amount,loan_id,note,by_user,created_at)
           SELECT 'release', l.amount, l.id, ?, ?, ? FROM loans l
           WHERE l.id=? AND l.status='approved'
             AND l.amount <= (SELECT COALESCE(SUM(CASE kind WHEN 'release' THEN -amount ELSE amount END),0) FROM ledger)`).bind(clean(body.note, 200) || null, user.id, now, id),
        env.DB.prepare(`UPDATE loans SET status='released', released_at=? WHERE id=? AND status='approved' AND EXISTS (SELECT 1 FROM ledger WHERE loan_id=? AND kind='release')`).bind(now, id, id),
      ]);
      if (!res[0].meta.changes) return fail(409, loan.status !== 'approved' ? 'Only approved requests can be released.' : 'The pool does not have enough money for this.');
      return json({ ok: true, pool: await poolTotals(env) });
    }
    if (act === 'repay') {
      const amount = Math.floor(+body.amount);
      if (!(amount > 0)) return fail(400, 'Enter an amount above zero.');
      const res = await env.DB.batch([
        env.DB.prepare(
          `INSERT INTO ledger(kind,amount,loan_id,note,by_user,created_at)
           SELECT 'repay', ?, l.id, ?, ?, ? FROM loans l
           WHERE l.id=? AND l.status='released'
             AND ? <= l.amount - COALESCE((SELECT SUM(amount) FROM ledger r WHERE r.loan_id=l.id AND r.kind='repay'),0)`).bind(amount, clean(body.note, 200) || null, user.id, now, id, amount),
        env.DB.prepare(
          `UPDATE loans SET status='repaid', closed_at=? WHERE id=? AND status='released'
             AND amount <= (SELECT COALESCE(SUM(amount),0) FROM ledger WHERE loan_id=? AND kind='repay')`).bind(now, id, id),
      ]);
      if (!res[0].meta.changes) return fail(409, 'That is more than is still owed, or the money was not released yet.');
      return json({ ok: true, pool: await poolTotals(env) });
    }
  }
  return fail(404, 'Not found.');
}

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    if (url.pathname.startsWith('/api/')) {
      try { return await api(req, env, url); } catch (e) { return fail(500, 'Something went wrong on the server.'); }
    }
    return env.ASSETS.fetch(req);
  },
};
