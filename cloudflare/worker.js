/* ==========================================================================
   FlagCraft — Cloudflare Worker Backend using Cloudflare R2 (10 GB Free!)
   Endpoints:
     GET  /api/health            — Service health & capabilities check
     POST /api/auth/signup       — Create email account + profile in R2 (IP rate-limited)
     POST /api/auth/login        — Verify email/password & issue signed token
     GET  /api/progress          — Load user's synced progress, stats & traits
     PUT  /api/progress          — Save user's progress & profile metadata to R2
     POST /api/rooms             — Create a live multiplayer room in R2
     GET  /api/rooms/:code       — Get live room config & friend leaderboard
     POST /api/rooms/:code/score — Submit a friend's score & trait badge
     POST /api/issues            — Turnstile + IP rate-limit + dedupe + global GitHub cap -> R2 + GitHub Issues
     POST /api/telemetry         — Opt-in aggregated usage patterns -> R2
     GET  /api/admin/overview    — Creator Dashboard (users, telemetry, issues)

   Secrets (set via `wrangler secret put <NAME>`):
     TOKEN_SECRET         — Required random string for signing auth tokens
     TURNSTILE_SECRET     — Cloudflare Turnstile widget secret (server-side siteverify)
     ADMIN_SECRET         — Optional Creator Passkey for creator.html access
     GITHUB_ISSUES_TOKEN  — Optional fine-grained PAT (mvp18/flagcraft Issues:Write)
   ========================================================================== */

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, PUT, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Creator-Key'
};

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json', ...CORS_HEADERS }
  });
}

async function sha256Hex(input) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(input));
  return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('');
}

function timingSafeEqualStr(a, b) {
  const enc = new TextEncoder();
  const ba = enc.encode(String(a || ''));
  const bb = enc.encode(String(b || ''));
  if (ba.byteLength !== bb.byteLength) return false;
  if (typeof crypto.subtle.timingSafeEqual === 'function') {
    return crypto.subtle.timingSafeEqual(ba, bb);
  }
  let diff = 0;
  for (let i = 0; i < ba.length; i++) diff |= ba[i] ^ bb[i];
  return diff === 0;
}

async function hashPassword(email, password, salt) {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey('raw', enc.encode(password), 'PBKDF2', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits(
    { name: 'PBKDF2', salt: enc.encode(`${salt}::${email}`), iterations: 100000, hash: 'SHA-256' },
    key,
    256
  );
  return Array.from(new Uint8Array(bits)).map(b => b.toString(16).padStart(2, '0')).join('');
}

async function signToken(payloadObj, secret) {
  const payload = btoa(JSON.stringify(payloadObj));
  const sig = await sha256Hex(`${payload}.${secret}`);
  return `${payload}.${sig}`;
}

async function verifyToken(authHeader, secret) {
  if (!authHeader || !authHeader.startsWith('Bearer ')) return null;
  const token = authHeader.slice(7).trim();
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const expected = await sha256Hex(`${parts[0]}.${secret}`);
  if (!timingSafeEqualStr(expected, parts[1])) return null;
  try {
    const parsed = JSON.parse(atob(parts[0]));
    if (parsed.exp && Date.now() > parsed.exp) return null;
    return parsed;
  } catch {
    return null;
  }
}

function getAdminEmails(env) {
  return String(env.ADMIN_EMAILS || '')
    .split(',')
    .map(s => s.trim().toLowerCase())
    .filter(Boolean);
}

function isAdminEmail(email, env) {
  if (!email) return false;
  return getAdminEmails(env).includes(String(email).trim().toLowerCase());
}

async function isCreatorAuthorized(request, env, secret) {
  const keyHeader = request.headers.get('X-Creator-Key');
  if (keyHeader && env.ADMIN_SECRET && timingSafeEqualStr(keyHeader.trim(), env.ADMIN_SECRET.trim())) {
    return { ok: true, via: 'passkey', actor: 'creator-passkey' };
  }
  const auth = await verifyToken(request.headers.get('Authorization'), secret);
  if (auth && isAdminEmail(auth.email, env)) {
    return { ok: true, via: 'admin-account', actor: auth.email };
  }
  return { ok: false };
}

async function readR2Json(bucket, key) {
  const obj = await bucket.get(key);
  if (!obj) return null;
  try {
    return await obj.json();
  } catch {
    return null;
  }
}

async function writeR2Json(bucket, key, value) {
  await bucket.put(key, JSON.stringify(value), {
    httpMetadata: { contentType: 'application/json' }
  });
}

function getClientIp(request) {
  return (
    request.headers.get('CF-Connecting-IP') ||
    (request.headers.get('X-Forwarded-For') || '').split(',')[0].trim() ||
    'unknown'
  );
}

function getExpectedTurnstileHostnames(env) {
  return new Set(
    String(env.TURNSTILE_HOSTNAMES || '')
      .split(',')
      .map(h => h.trim().toLowerCase())
      .filter(Boolean)
  );
}

// Canonical Cloudflare Turnstile server-side Siteverify (fails closed!)
async function verifyTurnstileToken({ token, expectedAction, clientIp, env }) {
  const expectedHostnames = getExpectedTurnstileHostnames(env);
  if (!env.TURNSTILE_SECRET || expectedHostnames.size === 0) {
    return { ok: false, reason: 'Turnstile server configuration missing.' };
  }
  if (typeof token !== 'string' || token.length === 0 || token.length > 2048) {
    return { ok: false, reason: 'Please complete the quick human check before submitting.' };
  }
  let result;
  try {
    const r = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      signal: AbortSignal.timeout(10_000),
      body: new URLSearchParams({
        secret: env.TURNSTILE_SECRET,
        response: token,
        remoteip: clientIp
      })
    });
    if (!r.ok) return { ok: false, reason: 'Bot verification service unavailable. Please retry.' };
    result = await r.json();
  } catch {
    return { ok: false, reason: 'Bot verification failed. Please retry.' };
  }

  const returnedHost = String(result.hostname || '').toLowerCase();
  if (
    result.success !== true ||
    result.action !== expectedAction ||
    !expectedHostnames.has(returnedHost)
  ) {
    return {
      ok: false,
      reason: expectedHostnames.has(returnedHost)
        ? 'Human verification expired or failed — please try again.'
        : 'Submissions are only accepted from the live FlagCraft site (https://mvp18.github.io/flagcraft/).'
    };
  }
  return { ok: true, hostname: returnedHost };
}

// Privacy-friendly per-IP sliding-window rate limiter stored in R2 (salted SHA-256 IP hash only)
async function checkSlidingWindowLimit(bucket, key, limits) {
  const now = Date.now();
  const maxWindowMs = Math.max(...limits.map(l => l.windowMs));
  const rec = (await readR2Json(bucket, key)) || { timestamps: [] };
  const fresh = (rec.timestamps || []).filter(ts => now - ts < maxWindowMs);
  for (const lim of limits) {
    const count = fresh.filter(ts => now - ts < lim.windowMs).length;
    if (count >= lim.max) {
      return { allowed: false, count, limit: lim };
    }
  }
  return { allowed: true, timestamps: fresh };
}

async function recordSlidingWindowHit(bucket, key, existingTimestamps, maxWindowMs) {
  const now = Date.now();
  const next = [...(existingTimestamps || []).filter(ts => now - ts < maxWindowMs), now];
  await writeR2Json(bucket, key, { timestamps: next, updatedAt: new Date(now).toISOString() });
}

function makeRoomCode() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const bytes = new Uint8Array(6);
  crypto.getRandomValues(bytes);
  let out = '';
  for (let i = 0; i < 6; i++) out += chars[bytes[i] % chars.length];
  return out;
}

function summarizeUserRecord(record, userHash) {
  const data = record.data || {};
  const progress = data.progress || {};
  const meta = data.meta || {};
  const profile = record.profile || {};
  const codes = Object.keys(progress);
  const explored = codes.filter(c => Number(progress[c]) >= 1).length;
  const mastered = codes.filter(c => Number(progress[c]) >= 2).length;
  const mistakes = meta.mistakes || {};
  const topMistakes = Object.entries(mistakes)
    .filter(([, count]) => Number(count) > 0)
    .sort((a, b) => Number(b[1]) - Number(a[1]))
    .slice(0, 5)
    .map(([code, count]) => ({ code, count: Number(count) }));

  let consent = 'unset';
  if (meta.analyticsConsent === true || profile.consent === true) consent = 'accepted';
  else if (meta.analyticsConsent === false || profile.consent === false) consent = 'declined';

  return {
    id: userHash,
    email: record.email,
    name: String(profile.name || record.email.split('@')[0]).slice(0, 48),
    country: String(profile.country || '').slice(0, 48),
    device: String(profile.device || 'unknown').slice(0, 32),
    consent,
    xp: Number(meta.xp) || 0,
    streak: Number(meta.streak) || 1,
    planDays: Number(meta.planDays) || 5,
    timerMode: String(meta.timerMode || 'standard'),
    explored,
    mastered,
    topMistakes,
    createdAt: record.createdAt || null,
    updatedAt: record.updatedAt || record.createdAt || null
  };
}

async function upsertUserIndex(bucket, userHash, record) {
  const index = (await readR2Json(bucket, 'meta/users-index.json')) || {};
  index[userHash] = summarizeUserRecord(record, userHash);
  await writeR2Json(bucket, 'meta/users-index.json', index);
  return index;
}

function buildGithubFallbackUrl(repo, title, body, labels) {
  const params = new URLSearchParams({
    title: String(title || '').slice(0, 120),
    body: String(body || '').slice(0, 2800),
    labels: (labels || []).join(',')
  });
  return `https://github.com/${repo}/issues/new?${params.toString()}`;
}

export default {
  async fetch(request, env, ctx) {
    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: CORS_HEADERS });
    }

    const url = new URL(request.url);
    const path = url.pathname.replace(/\/+$/, '');
    const secret = env.TOKEN_SECRET || 'change-me-in-wrangler-secret';
    const bucket = env.FLAGCRAFT_R2;
    const githubRepo = env.GITHUB_REPO || 'mvp18/flagcraft';
    const clientIp = getClientIp(request);

    if (!bucket) {
      return json({ error: 'R2 bucket FLAGCRAFT_R2 is not bound in wrangler.toml.' }, 500);
    }

    try {
      // ---- Health Check ----
      if ((path === '' || path === '/api/health') && request.method === 'GET') {
        return json({
          ok: true,
          service: 'flagcraft-cloudflare-r2',
          features: {
            auth: true,
            rooms: true,
            issues: true,
            githubAutoSync: Boolean(env.GITHUB_ISSUES_TOKEN),
            turnstileProtected: Boolean(env.TURNSTILE_SECRET),
            rateLimited: true,
            telemetry: true,
            creatorDashboard: true
          }
        });
      }

      // ---- Sign Up (Per-IP Rate Limited: max 10/hr per IP) ----
      if (path === '/api/auth/signup' && request.method === 'POST') {
        const ipHash = await sha256Hex(`signup::${secret}::${clientIp}`);
        const signupRlKey = `ratelimit/signup-${ipHash.slice(0, 24)}.json`;
        const rl = await checkSlidingWindowLimit(bucket, signupRlKey, [
          { windowMs: 3600_000, max: 10, label: '10 signups per hour' }
        ]);
        if (!rl.allowed) {
          return json({ error: 'Too many signup attempts from this connection. Please try again later.' }, 429);
        }

        const body = await request.json();
        const email = String(body.email || '').trim().toLowerCase();
        const password = String(body.password || '');
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return json({ error: 'Invalid email address.' }, 400);
        if (password.length < 6) return json({ error: 'Password must be at least 6 characters.' }, 400);

        const userHash = await sha256Hex(email);
        const userKey = `users/${userHash}.json`;
        const existing = await readR2Json(bucket, userKey);
        if (existing) return json({ error: 'An account with this email already exists. Try signing in!' }, 409);

        const salt = crypto.randomUUID();
        const pwHash = await hashPassword(email, password, salt);
        const profile = {
          name: String(body.name || email.split('@')[0]).trim().slice(0, 40),
          country: String(body.country || '').trim().slice(0, 40),
          device: String(body.device || 'web').slice(0, 32),
          consent: typeof body.consent === 'boolean' ? body.consent : undefined
        };
        const record = {
          email,
          salt,
          pwHash,
          profile,
          data: body.data || { progress: {}, meta: {} },
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        };
        await writeR2Json(bucket, userKey, record);
        ctx.waitUntil(
          Promise.all([
            upsertUserIndex(bucket, userHash, record),
            recordSlidingWindowHit(bucket, signupRlKey, rl.timestamps, 3600_000)
          ]).catch(() => {})
        );

        const token = await signToken({ email, userKey, userHash, exp: Date.now() + 30 * 86400000 }, secret);
        return json({ token, email, profile, data: record.data, isAdmin: isAdminEmail(email, env) }, 201);
      }

      // ---- Sign In ----
      if (path === '/api/auth/login' && request.method === 'POST') {
        const body = await request.json();
        const email = String(body.email || '').trim().toLowerCase();
        const password = String(body.password || '');
        const userHash = await sha256Hex(email);
        const userKey = `users/${userHash}.json`;
        const record = await readR2Json(bucket, userKey);
        if (!record) return json({ error: 'No account found for that email.' }, 401);

        const pwHash = await hashPassword(email, password, record.salt);
        if (!timingSafeEqualStr(pwHash, record.pwHash)) return json({ error: 'Incorrect password.' }, 401);

        record.updatedAt = new Date().toISOString();
        ctx.waitUntil(
          writeR2Json(bucket, userKey, record)
            .then(() => upsertUserIndex(bucket, userHash, record))
            .catch(() => {})
        );

        const token = await signToken({ email, userKey, userHash, exp: Date.now() + 30 * 86400000 }, secret);
        return json({ token, email, profile: record.profile || {}, data: record.data || null, isAdmin: isAdminEmail(email, env) });
      }

      // ---- Progress Sync (GET / PUT) ----
      if (path === '/api/progress') {
        const auth = await verifyToken(request.headers.get('Authorization'), secret);
        if (!auth) return json({ error: 'Unauthorized.' }, 401);
        const record = await readR2Json(bucket, auth.userKey);
        if (!record) return json({ error: 'User not found.' }, 404);

        if (request.method === 'GET') {
          return json({
            email: record.email,
            profile: record.profile || {},
            data: record.data || {},
            isAdmin: isAdminEmail(record.email, env)
          });
        }
        if (request.method === 'PUT') {
          const body = await request.json();
          if (body.data) record.data = body.data;
          if (body.profile) record.profile = { ...(record.profile || {}), ...body.profile };
          record.updatedAt = new Date().toISOString();
          await writeR2Json(bucket, auth.userKey, record);
          const userHash = auth.userHash || auth.userKey.replace(/^users\//, '').replace(/\.json$/, '');
          ctx.waitUntil(upsertUserIndex(bucket, userHash, record).catch(() => {}));
          return json({ ok: true, updatedAt: record.updatedAt });
        }
      }

      // ---- Create Live Multiplayer Room ----
      if (path === '/api/rooms' && request.method === 'POST') {
        const body = await request.json();
        const code = makeRoomCode();
        const room = {
          code,
          seed: `ROOM-${code}-${Date.now().toString(36)}`,
          mode: body.mode || 'blitz',
          pool: body.pool || 'all',
          hostName: String(body.hostName || 'Host').slice(0, 28),
          createdAt: new Date().toISOString(),
          scores: []
        };
        await writeR2Json(bucket, `rooms/${code}.json`, room);
        return json(room, 201);
      }

      // ---- Get Room or Submit Score ----
      const roomMatch = path.match(/^\/api\/rooms\/([A-Z0-9]{4,8})(\/score)?$/i);
      if (roomMatch) {
        const code = roomMatch[1].toUpperCase();
        const isScore = Boolean(roomMatch[2]);
        const key = `rooms/${code}.json`;
        const room = await readR2Json(bucket, key);
        if (!room) return json({ error: `Room ${code} not found.` }, 404);

        if (!isScore && request.method === 'GET') {
          return json(room);
        }
        if (isScore && request.method === 'POST') {
          const body = await request.json();
          const playerName = String(body.playerName || 'Player').slice(0, 28);
          const entry = {
            playerName,
            score: Number(body.score) || 0,
            accuracy: Number(body.accuracy) || 0,
            trait: String(body.trait || 'World Flag Explorer').slice(0, 48),
            submittedAt: new Date().toISOString()
          };
          room.scores = (room.scores || []).filter(s => s.playerName.toLowerCase() !== playerName.toLowerCase());
          room.scores.push(entry);
          room.scores.sort((a, b) => b.score - a.score || b.accuracy - a.accuracy);
          await writeR2Json(bucket, key, room);
          return json(room);
        }
      }

      // ---- Submit Bug / Feature Issue (Turnstile + IP Rate Limit + Dedupe + Global GitHub Circuit Breaker) ----
      if (path === '/api/issues' && request.method === 'POST') {
        const body = await request.json();

        // Layer 1: Honeypot check against dumb spam bots
        if (body.website && String(body.website).trim() !== '') {
          return json({ ok: true, id: 'ignored', githubSynced: false });
        }

        // Layer 2: Minimum dwell time (block instantaneous <1.5s script fills)
        const openedAt = Number(body.openedAt || 0);
        if (openedAt > 0 && Date.now() - openedAt < 1500) {
          return json({ error: 'Please take a moment to describe your issue before submitting.' }, 400);
        }

        // Layer 3: Strict Origin allowlist (when Origin header is present)
        const expectedHostnames = getExpectedTurnstileHostnames(env);
        const originHeader = request.headers.get('Origin');
        if (originHeader && expectedHostnames.size > 0) {
          try {
            const originHost = new URL(originHeader).hostname.toLowerCase();
            if (!expectedHostnames.has(originHost)) {
              return json({ error: 'Issue submissions are only accepted from the live FlagCraft site (https://mvp18.github.io/flagcraft/).' }, 403);
            }
          } catch {
            return json({ error: 'Invalid request origin.' }, 403);
          }
        }

        // Layer 4: Canonical Cloudflare Turnstile Server-Side Siteverify (mandatory, fail closed!)
        const tsToken = body['cf-turnstile-response'] || body.turnstileToken || '';
        const tsCheck = await verifyTurnstileToken({
          token: tsToken,
          expectedAction: 'report_issue',
          clientIp,
          env
        });
        if (!tsCheck.ok) {
          return json({ error: tsCheck.reason || 'Human verification failed.' }, 403);
        }

        // Layer 5: Per-IP Rate Limit (max 3/hour and 6/day per IP)
        const ipHash = await sha256Hex(`issues::${secret}::${clientIp}`);
        const ipRlKey = `ratelimit/issue-ip-${ipHash.slice(0, 24)}.json`;
        const ipRl = await checkSlidingWindowLimit(bucket, ipRlKey, [
          { windowMs: 3600_000, max: 3, label: '3 reports per hour' },
          { windowMs: 86400_000, max: 6, label: '6 reports per day' }
        ]);
        if (!ipRl.allowed) {
          return json({
            error: `Rate limit reached (max ${ipRl.limit.label} per connection). Please wait before submitting another report.`
          }, 429);
        }

        // Validate payload fields
        const title = String(body.title || '').trim().slice(0, 120);
        const description = String(body.description || '').trim().slice(0, 4000);
        const allowedCats = ['bug', 'flag-error', 'feature', 'mobile'];
        const category = allowedCats.includes(body.category) ? body.category : 'bug';
        if (title.length < 3) return json({ error: 'Please add a short title (at least 3 characters).' }, 400);
        if (description.length < 5) return json({ error: 'Please describe the issue or idea (at least 5 characters).' }, 400);

        // Layer 6: 24-hour Duplicate Content Filter
        const normContent = `${title.toLowerCase().replace(/\s+/g, ' ')}::${description.toLowerCase().replace(/\s+/g, ' ')}`;
        const contentHash = (await sha256Hex(normContent)).slice(0, 24);
        const nowMs = Date.now();
        const dedupeRec = (await readR2Json(bucket, 'ratelimit/issue-dedupe.json')) || {};
        const cleanDedupe = {};
        for (const [k, ts] of Object.entries(dedupeRec)) {
          if (nowMs - Number(ts) < 86400_000) cleanDedupe[k] = ts;
        }
        if (cleanDedupe[contentHash]) {
          return json({ error: 'This exact issue was already submitted recently — thank you!' }, 409);
        }

        const reporterName = String(body.reporterName || 'Anonymous Player').trim().slice(0, 50) || 'Anonymous Player';
        const reporterEmail = String(body.reporterEmail || '').trim().slice(0, 80);
        const context = body.context && typeof body.context === 'object' ? body.context : {};
        const safeContext = {
          view: String(context.view || 'unknown').slice(0, 40),
          gameMode: String(context.gameMode || '').slice(0, 40),
          flagCode: String(context.flagCode || '').slice(0, 16),
          viewport: String(context.viewport || '').slice(0, 32),
          device: String(context.device || 'unknown').slice(0, 32),
          url: String(context.url || '').slice(0, 200),
          usedVoice: Boolean(context.usedVoice)
        };

        const catPrefix = {
          bug: '[Bug]',
          'flag-error': '[Flag/Trivia]',
          feature: '[Feature]',
          mobile: '[Mobile]'
        }[category];
        const ghTitle = title.startsWith('[') ? title : `${catPrefix} ${title}`;
        const ghLabels = ['user-report', category === 'feature' ? 'enhancement' : 'bug'];

        const mdLines = [
          description,
          '',
          '---',
          '### Submitted via FlagCraft In-App Reporter (Turnstile Verified)',
          `- **Category:** \`${category}\``,
          `- **Reported by:** ${reporterName}`,
          `- **Page / View:** \`${safeContext.view}\`${safeContext.gameMode ? ` (mode: \`${safeContext.gameMode}\`)` : ''}`,
          safeContext.flagCode ? `- **Active Flag:** \`${safeContext.flagCode}\`` : null,
          `- **Device / Viewport:** \`${safeContext.device}\` (${safeContext.viewport || 'unknown'})`,
          safeContext.usedVoice ? `- **Input Method:** Speech-to-Text voice dictation` : null,
          safeContext.url ? `- **Page URL:** ${safeContext.url}` : null
        ].filter(Boolean);
        const ghBody = mdLines.join('\n');

        const issueId = `${Date.now().toString(36)}-${crypto.randomUUID().slice(0, 8)}`;
        let githubSynced = false;
        let issueUrl = null;
        let issueNumber = null;
        let githubError = null;
        let circuitBreakerTripped = false;

        // Layer 7: Global GitHub Issue Circuit Breaker (max 15/hr & 30/24h globally across ALL IPs!)
        if (env.GITHUB_ISSUES_TOKEN) {
          const ghGlobalKey = 'ratelimit/github-global.json';
          const ghRl = await checkSlidingWindowLimit(bucket, ghGlobalKey, [
            { windowMs: 3600_000, max: 15, label: '15 GitHub issues per hour globally' },
            { windowMs: 86400_000, max: 30, label: '30 GitHub issues per day globally' }
          ]);
          if (!ghRl.allowed) {
            circuitBreakerTripped = true;
            githubError = `Global circuit breaker active (${ghRl.limit.label}); saved safely to R2 queue.`;
          } else {
            try {
              const headers = {
                Authorization: `Bearer ${env.GITHUB_ISSUES_TOKEN}`,
                Accept: 'application/vnd.github+json',
                'Content-Type': 'application/json',
                'User-Agent': 'FlagCraft-Worker/1.0',
                'X-GitHub-Api-Version': '2022-11-28'
              };
              const ghRes = await fetch(`https://api.github.com/repos/${githubRepo}/issues`, {
                method: 'POST',
                headers,
                body: JSON.stringify({ title: ghTitle, body: ghBody, labels: ghLabels })
              });
              const ghData = await ghRes.json().catch(() => ({}));
              if (ghRes.ok && ghData.html_url) {
                githubSynced = true;
                issueUrl = ghData.html_url;
                issueNumber = ghData.number;
              } else {
                const retryRes = await fetch(`https://api.github.com/repos/${githubRepo}/issues`, {
                  method: 'POST',
                  headers,
                  body: JSON.stringify({ title: ghTitle, body: ghBody })
                });
                const retryData = await retryRes.json().catch(() => ({}));
                if (retryRes.ok && retryData.html_url) {
                  githubSynced = true;
                  issueUrl = retryData.html_url;
                  issueNumber = retryData.number;
                } else {
                  githubError = retryData.message || ghData.message || `GitHub HTTP ${retryRes.status}`;
                }
              }
              if (githubSynced) {
                await recordSlidingWindowHit(bucket, ghGlobalKey, ghRl.timestamps, 86400_000);
              }
            } catch (e) {
              githubError = e.message || 'GitHub network error';
            }
          }
        }

        const record = {
          id: issueId,
          category,
          title: ghTitle,
          description,
          reporterName,
          reporterEmail,
          context: safeContext,
          turnstileVerified: true,
          githubSynced,
          issueUrl,
          issueNumber,
          githubError,
          circuitBreakerTripped,
          createdAt: new Date().toISOString()
        };

        await writeR2Json(bucket, `issues/${issueId}.json`, record);
        const issueIndex = (await readR2Json(bucket, 'meta/issues-index.json')) || [];
        issueIndex.unshift(record);
        if (issueIndex.length > 500) issueIndex.length = 500;

        cleanDedupe[contentHash] = nowMs;
        await Promise.all([
          writeR2Json(bucket, 'meta/issues-index.json', issueIndex),
          recordSlidingWindowHit(bucket, ipRlKey, ipRl.timestamps, 86400_000),
          writeR2Json(bucket, 'ratelimit/issue-dedupe.json', cleanDedupe)
        ]);

        const fallbackGithubUrl = buildGithubFallbackUrl(githubRepo, ghTitle, ghBody, ghLabels);
        return json({
          ok: true,
          id: issueId,
          githubSynced,
          issueUrl,
          issueNumber,
          circuitBreakerTripped,
          fallbackGithubUrl
        }, 201);
      }

      // ---- Opt-In Usage Telemetry ----
      if (path === '/api/telemetry' && request.method === 'POST') {
        const body = await request.json();
        if (body.consent !== true) {
          return json({ error: 'Consent is required before storing usage telemetry.' }, 400);
        }
        const events = Array.isArray(body.events) ? body.events.slice(0, 50) : [];
        if (events.length === 0) return json({ ok: true, accepted: 0 });

        const device = ['mobile_browser', 'installed_pwa', 'desktop'].includes(body.device) ? body.device : 'desktop';
        const today = new Date().toISOString().slice(0, 10);

        const summary = (await readR2Json(bucket, 'telemetry/summary.json')) || {
          totalEvents: 0,
          devices: {},
          views: {},
          paces: {},
          modesStarted: {},
          modesCompleted: {},
          flagStats: {},
          dailyEvents: {},
          updatedAt: null
        };

        summary.devices[device] = (summary.devices[device] || 0) + 1;
        summary.dailyEvents[today] = (summary.dailyEvents[today] || 0) + events.length;
        const dayKeys = Object.keys(summary.dailyEvents).sort();
        while (dayKeys.length > 90) {
          delete summary.dailyEvents[dayKeys.shift()];
        }

        for (const ev of events) {
          if (!ev || typeof ev !== 'object') continue;
          summary.totalEvents += 1;
          if (ev.type === 'view' && ev.view) {
            const v = String(ev.view).slice(0, 24);
            summary.views[v] = (summary.views[v] || 0) + 1;
          } else if (ev.type === 'pace' && ev.days) {
            const d = String(ev.days).slice(0, 8);
            summary.paces[d] = (summary.paces[d] || 0) + 1;
          } else if (ev.type === 'session_start' && ev.mode) {
            const m = String(ev.mode).slice(0, 24);
            summary.modesStarted[m] = (summary.modesStarted[m] || 0) + 1;
          } else if (ev.type === 'session_complete' && ev.mode) {
            const m = String(ev.mode).slice(0, 24);
            summary.modesCompleted[m] = (summary.modesCompleted[m] || 0) + 1;
          } else if (ev.type === 'flag_attempt' && ev.code) {
            const c = String(ev.code).toLowerCase().slice(0, 8);
            const cur = summary.flagStats[c] || { ok: 0, miss: 0 };
            if (ev.ok) cur.ok += 1;
            else cur.miss += 1;
            summary.flagStats[c] = cur;
          }
        }
        summary.updatedAt = new Date().toISOString();
        await writeR2Json(bucket, 'telemetry/summary.json', summary);
        return json({ ok: true, accepted: events.length });
      }

      // ---- Creator Admin Overview (Protected!) ----
      if (path === '/api/admin/overview' && request.method === 'GET') {
        const gate = await isCreatorAuthorized(request, env, secret);
        if (!gate.ok) {
          return json({ error: 'Creator authorization required. Sign in with a creator account or provide your Creator Passkey.' }, 403);
        }

        let userIndex = (await readR2Json(bucket, 'meta/users-index.json')) || {};
        let cursor;
        let backfilled = false;
        let listedObjects = 0;
        let totalBucketBytes = 0;
        do {
          const page = await bucket.list({ prefix: 'users/', cursor, limit: 500 });
          for (const obj of page.objects || []) {
            listedObjects += 1;
            totalBucketBytes += obj.size || 0;
            const hash = obj.key.replace(/^users\//, '').replace(/\.json$/, '');
            if (!userIndex[hash]) {
              const rec = await readR2Json(bucket, obj.key);
              if (rec && rec.email) {
                userIndex[hash] = summarizeUserRecord(rec, hash);
                backfilled = true;
              }
            }
          }
          cursor = page.truncated ? page.cursor : undefined;
        } while (cursor);

        if (backfilled) {
          ctx.waitUntil(writeR2Json(bucket, 'meta/users-index.json', userIndex).catch(() => {}));
        }

        const users = Object.values(userIndex).sort((a, b) => {
          const ta = Date.parse(b.updatedAt || b.createdAt || 0) || 0;
          const tb = Date.parse(a.updatedAt || a.createdAt || 0) || 0;
          return ta - tb;
        });

        const now = Date.now();
        const active7d = users.filter(u => u.updatedAt && (now - Date.parse(u.updatedAt)) <= 7 * 86400000).length;
        const consentCounts = { accepted: 0, declined: 0, unset: 0 };
        users.forEach(u => {
          consentCounts[u.consent] = (consentCounts[u.consent] || 0) + 1;
        });

        const issues = (await readR2Json(bucket, 'meta/issues-index.json')) || [];
        const telemetry = (await readR2Json(bucket, 'telemetry/summary.json')) || {
          totalEvents: 0, devices: {}, views: {}, paces: {}, modesStarted: {}, modesCompleted: {}, flagStats: {}, dailyEvents: {}
        };

        const hardestFlags = Object.entries(telemetry.flagStats || {})
          .map(([code, st]) => {
            const total = (st.ok || 0) + (st.miss || 0);
            return { code, ok: st.ok || 0, miss: st.miss || 0, total, missRate: total > 0 ? Math.round((st.miss / total) * 100) : 0 };
          })
          .filter(x => x.miss > 0)
          .sort((a, b) => b.miss - a.miss || b.missRate - a.missRate)
          .slice(0, 20);

        return json({
          ok: true,
          actor: gate.actor,
          githubRepo,
          githubAutoSyncEnabled: Boolean(env.GITHUB_ISSUES_TOKEN),
          turnstileProtected: Boolean(env.TURNSTILE_SECRET),
          kpis: {
            totalUsers: users.length,
            active7d,
            consentCounts,
            totalIssues: issues.length,
            githubSyncedIssues: issues.filter(i => i.githubSynced).length,
            totalTelemetryEvents: telemetry.totalEvents || 0,
            userObjectsCount: listedObjects,
            userStorageBytes: totalBucketBytes,
            avgBytesPerUser: listedObjects > 0 ? Math.round(totalBucketBytes / listedObjects) : 0
          },
          users,
          telemetry: {
            ...telemetry,
            hardestFlags
          },
          issues
        });
      }

      return json({ error: 'Not found.' }, 404);
    } catch (err) {
      return json({ error: err.message || 'Server error.' }, 500);
    }
  }
};
