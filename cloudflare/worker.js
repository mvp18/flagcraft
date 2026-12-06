/* ==========================================================================
   FlagCraft — Cloudflare Worker Backend using Cloudflare R2 (10 GB Free!)
   Endpoints:
     POST /api/auth/signup       — Create email account + optional profile in R2
     POST /api/auth/login        — Verify email/password & issue signed token
     GET  /api/progress          — Load user's synced progress, stats & traits
     PUT  /api/progress          — Save user's progress & profile metadata to R2
     POST /api/rooms             — Create a live multiplayer room in R2
     GET  /api/rooms/:code       — Get live room config & friend leaderboard
     POST /api/rooms/:code/score — Submit a friend's score & trait badge

   Deploy in 60 seconds:
     cd cloudflare
     npx wrangler r2 bucket create flagcraft-data
     npx wrangler secret put TOKEN_SECRET   # enter any long random string
     npx wrangler deploy
   ========================================================================== */

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, PUT, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization'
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
  if (expected !== parts[1]) return null;
  try {
    const parsed = JSON.parse(atob(parts[0]));
    if (parsed.exp && Date.now() > parsed.exp) return null;
    return parsed;
  } catch {
    return null;
  }
}

async function readR2Json(bucket, key) {
  const obj = await bucket.get(key);
  if (!obj) return null;
  return await obj.json();
}

async function writeR2Json(bucket, key, value) {
  await bucket.put(key, JSON.stringify(value), {
    httpMetadata: { contentType: 'application/json' }
  });
}

function makeRoomCode() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let out = '';
  for (let i = 0; i < 6; i++) out += chars[Math.floor(Math.random() * chars.length)];
  return out;
}

export default {
  async fetch(request, env) {
    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: CORS_HEADERS });
    }

    const url = new URL(request.url);
    const path = url.pathname.replace(/\/+$/, '');
    const secret = env.TOKEN_SECRET || 'change-me-in-wrangler-secret';
    const bucket = env.FLAGCRAFT_R2;

    if (!bucket) {
      return json({ error: 'R2 bucket FLAGCRAFT_R2 is not bound in wrangler.toml.' }, 500);
    }

    try {
      // ---- Health Check ----
      if ((path === '' || path === '/api/health') && request.method === 'GET') {
        return json({ ok: true, service: 'flagcraft-cloudflare-r2' });
      }

      // ---- Sign Up ----
      if (path === '/api/auth/signup' && request.method === 'POST') {
        const body = await request.json();
        const email = String(body.email || '').trim().toLowerCase();
        const password = String(body.password || '');
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return json({ error: 'Invalid email address.' }, 400);
        if (password.length < 6) return json({ error: 'Password must be at least 6 characters.' }, 400);

        const userKey = `users/${await sha256Hex(email)}.json`;
        const existing = await readR2Json(bucket, userKey);
        if (existing) return json({ error: 'An account with this email already exists. Try signing in!' }, 409);

        const salt = crypto.randomUUID();
        const pwHash = await hashPassword(email, password, salt);
        const profile = {
          name: String(body.name || email.split('@')[0]).slice(0, 40),
          country: String(body.country || '').slice(0, 40)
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

        const token = await signToken({ email, userKey, exp: Date.now() + 30 * 86400000 }, secret);
        return json({ token, email, profile, data: record.data }, 201);
      }

      // ---- Sign In ----
      if (path === '/api/auth/login' && request.method === 'POST') {
        const body = await request.json();
        const email = String(body.email || '').trim().toLowerCase();
        const password = String(body.password || '');
        const userKey = `users/${await sha256Hex(email)}.json`;
        const record = await readR2Json(bucket, userKey);
        if (!record) return json({ error: 'No account found for that email.' }, 401);

        const pwHash = await hashPassword(email, password, record.salt);
        if (pwHash !== record.pwHash) return json({ error: 'Incorrect password.' }, 401);

        const token = await signToken({ email, userKey, exp: Date.now() + 30 * 86400000 }, secret);
        return json({ token, email, profile: record.profile || {}, data: record.data || null });
      }

      // ---- Progress Sync (GET / PUT) ----
      if (path === '/api/progress') {
        const auth = await verifyToken(request.headers.get('Authorization'), secret);
        if (!auth) return json({ error: 'Unauthorized.' }, 401);
        const record = await readR2Json(bucket, auth.userKey);
        if (!record) return json({ error: 'User not found.' }, 404);

        if (request.method === 'GET') {
          return json({ email: record.email, profile: record.profile || {}, data: record.data || {} });
        }
        if (request.method === 'PUT') {
          const body = await request.json();
          if (body.data) record.data = body.data;
          if (body.profile) record.profile = { ...(record.profile || {}), ...body.profile };
          record.updatedAt = new Date().toISOString();
          await writeR2Json(bucket, auth.userKey, record);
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

      return json({ error: 'Not found.' }, 404);
    } catch (err) {
      return json({ error: err.message || 'Server error.' }, 500);
    }
  }
};
