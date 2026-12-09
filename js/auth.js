/* ==========================================================================
   FlagCraft — Accounts, Progress Sync & Live Multiplayer Rooms Client
   Priority order:
     1. Cloudflare Worker + R2 (`CLOUDFLARE_API_URL` in js/config.js)
        -> Powers Email Auth, optional profile metadata, Progress Sync AND
           Live Multiplayer Group Rooms on Cloudflare's 10 GB Free R2 tier!
     2. Supabase Free Tier (`SUPABASE_URL` + `SUPABASE_ANON_KEY`)
     3. Out-of-the-Box Local Profile Mode + Shareable Seeded Friend Links
   ========================================================================== */

window.FlagCraft = window.FlagCraft || {};

(function () {
  const SESSION_KEY = 'flagcraft_session_v1';
  const LOCAL_USERS_KEY = 'flagcraft_local_users_v1';

  const cfg = window.FlagCraftConfig || {};
  const cfUrl = (cfg.CLOUDFLARE_API_URL || '').replace(/\/+$/, '');
  const isCloudflare = Boolean(cfUrl);
  const isSupabase = Boolean(!isCloudflare && cfg.SUPABASE_URL && cfg.SUPABASE_ANON_KEY);
  const isCloudConfigured = isCloudflare || isSupabase;

  let session = null; // { email, userId, accessToken, profile, mode: 'cloudflare'|'supabase'|'local' }
  try {
    session = JSON.parse(localStorage.getItem(SESSION_KEY) || 'null');
    if (session && session.mode === 'cloudflare' && !isCloudflare) session = null;
    if (session && session.mode === 'supabase' && !isSupabase) session = null;
  } catch (e) { session = null; }

  function saveSession(s) {
    session = s;
    try {
      if (s) localStorage.setItem(SESSION_KEY, JSON.stringify(s));
      else localStorage.removeItem(SESSION_KEY);
    } catch (e) {}
  }

  function loadLocalUsers() {
    try { return JSON.parse(localStorage.getItem(LOCAL_USERS_KEY) || '{}') || {}; }
    catch (e) { return {}; }
  }

  function saveLocalUsers(users) {
    try { localStorage.setItem(LOCAL_USERS_KEY, JSON.stringify(users)); } catch (e) {}
  }

  async function hashPassword(email, password) {
    const raw = `flagcraft::${email.toLowerCase()}::${password}`;
    if (window.crypto && window.crypto.subtle) {
      const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(raw));
      return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('');
    }
    let h = 2166136261;
    for (let i = 0; i < raw.length; i++) {
      h ^= raw.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return String(h >>> 0);
  }

  function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email || '').trim());
  }

  async function apiFetch(baseUrl, path, opts) {
    const res = await fetch(`${baseUrl}${path}`, {
      ...opts,
      headers: {
        'Content-Type': 'application/json',
        ...(opts && opts.headers ? opts.headers : {})
      }
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      throw new Error(data.error || data.msg || data.error_description || data.message || `Request failed (${res.status})`);
    }
    return data;
  }

  function detectDeviceKind() {
    const isStandalone = (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || window.navigator.standalone === true;
    if (isStandalone) return 'installed_pwa';
    const mobileUA = /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent || '');
    const smallViewport = window.innerWidth <= 768;
    return (mobileUA || smallViewport) ? 'mobile_browser' : 'desktop';
  }

  let syncTimer = null;
  let pendingPayload = null;

  window.addEventListener('pagehide', () => {
    if (pendingPayload && session && session.mode === 'cloudflare' && isCloudflare) {
      try {
        fetch(`${cfUrl}/api/progress`, {
          method: 'PUT',
          keepalive: true,
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${session.accessToken}`
          },
          body: JSON.stringify({ data: pendingPayload, profile: { ...(session.profile || {}), device: detectDeviceKind() } })
        }).catch(() => {});
        pendingPayload = null;
      } catch (e) {}
    }
  });

  window.FlagCraft.Auth = {
    isCloud: () => isCloudConfigured,
    isCloudflare: () => isCloudflare,
    backendLabel: () => isCloudflare ? 'Cloudflare R2 Cloud' : (isSupabase ? 'Supabase Cloud' : 'Local Profile'),
    getUser: () => session,
    isAdmin: () => Boolean(session && session.isAdmin),
    detectDeviceKind,

    async signUp(email, password, currentGuestPayload, profileInfo) {
      const cleanEmail = String(email || '').trim().toLowerCase();
      if (!validateEmail(cleanEmail)) throw new Error('Please enter a valid email address.');
      if (!password || password.length < 6) throw new Error('Password must be at least 6 characters.');

      const profile = {
        name: String((profileInfo && profileInfo.name) || cleanEmail.split('@')[0]).trim().slice(0, 40),
        country: String((profileInfo && profileInfo.country) || '').trim().slice(0, 40),
        device: detectDeviceKind(),
        consent: typeof (profileInfo && profileInfo.consent) === 'boolean' ? profileInfo.consent : undefined
      };

      if (isCloudflare) {
        const res = await apiFetch(cfUrl, '/api/auth/signup', {
          method: 'POST',
          body: JSON.stringify({
            email: cleanEmail,
            password,
            name: profile.name,
            country: profile.country,
            device: profile.device,
            consent: profile.consent,
            data: currentGuestPayload
          })
        });
        const sess = {
          email: cleanEmail,
          userId: cleanEmail,
          accessToken: res.token,
          profile: res.profile || profile,
          isAdmin: Boolean(res.isAdmin),
          mode: 'cloudflare'
        };
        saveSession(sess);
        return { user: sess, data: res.data || currentGuestPayload };
      }

      if (isSupabase) {
        const sbBase = cfg.SUPABASE_URL.replace(/\/$/, '');
        const res = await apiFetch(sbBase, '/auth/v1/signup', {
          method: 'POST',
          headers: { apikey: cfg.SUPABASE_ANON_KEY },
          body: JSON.stringify({ email: cleanEmail, password })
        });
        if (!res.access_token) {
          return { needsVerification: true, message: 'Account created! Please confirm your email inbox, then sign in.' };
        }
        const sess = { email: cleanEmail, userId: res.user.id, accessToken: res.access_token, profile, mode: 'supabase' };
        saveSession(sess);
        return { user: sess, data: currentGuestPayload };
      }

      // Local Profile Mode
      const users = loadLocalUsers();
      if (users[cleanEmail]) throw new Error('An account with this email already exists on this browser. Try Signing In!');
      const pwHash = await hashPassword(cleanEmail, password);
      users[cleanEmail] = {
        email: cleanEmail,
        pwHash,
        profile,
        createdAt: new Date().toISOString(),
        data: currentGuestPayload || { progress: {}, meta: {} }
      };
      saveLocalUsers(users);
      const sess = { email: cleanEmail, userId: cleanEmail, profile, mode: 'local' };
      saveSession(sess);
      return { user: sess, data: users[cleanEmail].data };
    },

    async signIn(email, password) {
      const cleanEmail = String(email || '').trim().toLowerCase();
      if (!validateEmail(cleanEmail)) throw new Error('Please enter a valid email address.');
      if (!password) throw new Error('Please enter your password.');

      if (isCloudflare) {
        const res = await apiFetch(cfUrl, '/api/auth/login', {
          method: 'POST',
          body: JSON.stringify({ email: cleanEmail, password })
        });
        const sess = {
          email: cleanEmail,
          userId: cleanEmail,
          accessToken: res.token,
          profile: res.profile || {},
          isAdmin: Boolean(res.isAdmin),
          mode: 'cloudflare'
        };
        saveSession(sess);
        return { user: sess, data: res.data || null };
      }

      if (isSupabase) {
        const sbBase = cfg.SUPABASE_URL.replace(/\/$/, '');
        const res = await apiFetch(sbBase, '/auth/v1/token?grant_type=password', {
          method: 'POST',
          headers: { apikey: cfg.SUPABASE_ANON_KEY },
          body: JSON.stringify({ email: cleanEmail, password })
        });
        const sess = { email: cleanEmail, userId: res.user.id, accessToken: res.access_token, profile: { name: cleanEmail.split('@')[0] }, mode: 'supabase' };
        saveSession(sess);
        return { user: sess, data: null };
      }

      const users = loadLocalUsers();
      const rec = users[cleanEmail];
      if (!rec) throw new Error('No account found for that email on this browser. Try Sign Up!');
      const pwHash = await hashPassword(cleanEmail, password);
      if (rec.pwHash !== pwHash) throw new Error('Incorrect password. Please try again.');
      const sess = { email: cleanEmail, userId: cleanEmail, profile: rec.profile || {}, mode: 'local' };
      saveSession(sess);
      return { user: sess, data: rec.data || null };
    },

    signOut() {
      saveSession(null);
    },

    syncProgress(payload) {
      if (!session) return;
      if (session.mode === 'local') {
        const users = loadLocalUsers();
        if (users[session.email]) {
          users[session.email].data = payload;
          saveLocalUsers(users);
        }
        return;
      }
      if (session.mode === 'cloudflare' && isCloudflare) {
        pendingPayload = payload;
        clearTimeout(syncTimer);
        syncTimer = setTimeout(() => {
          const toSend = pendingPayload;
          pendingPayload = null;
          if (!toSend || !session) return;
          const profilePatch = {
            ...(session.profile || {}),
            device: detectDeviceKind(),
            consent: typeof (toSend.meta && toSend.meta.analyticsConsent) === 'boolean' ? toSend.meta.analyticsConsent : (session.profile && session.profile.consent)
          };
          apiFetch(cfUrl, '/api/progress', {
            method: 'PUT',
            headers: { Authorization: `Bearer ${session.accessToken}` },
            body: JSON.stringify({ data: toSend, profile: profilePatch })
          }).catch(() => {});
        }, 2500);
      }
    },

    async pullInitialData() {
      if (!session) return null;
      if (session.mode === 'local') {
        const users = loadLocalUsers();
        return users[session.email] ? users[session.email].data : null;
      }
      if (session.mode === 'cloudflare' && isCloudflare) {
        const res = await apiFetch(cfUrl, '/api/progress', {
          method: 'GET',
          headers: { Authorization: `Bearer ${session.accessToken}` }
        }).catch(() => null);
        if (res && typeof res.isAdmin === 'boolean') {
          session.isAdmin = res.isAdmin;
          if (res.profile) session.profile = { ...(session.profile || {}), ...res.profile };
          saveSession(session);
        }
        return res ? res.data : null;
      }
      return null;
    },

    // ==================== ISSUES, TELEMETRY & CREATOR ADMIN ====================
    async submitIssue(payload) {
      if (!isCloudflare) throw new Error('Cloud backend is not configured.');
      return await apiFetch(cfUrl, '/api/issues', {
        method: 'POST',
        body: JSON.stringify(payload)
      });
    },

    sendTelemetry(payload, useKeepalive) {
      if (!isCloudflare || !payload || payload.consent !== true) return;
      try {
        fetch(`${cfUrl}/api/telemetry`, {
          method: 'POST',
          keepalive: Boolean(useKeepalive),
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        }).catch(() => {});
      } catch (e) {}
    },

    async fetchAdminOverview(creatorKey) {
      if (!isCloudflare) throw new Error('Cloud backend is not configured.');
      const headers = {};
      if (creatorKey) headers['X-Creator-Key'] = creatorKey;
      else if (session && session.accessToken) headers.Authorization = `Bearer ${session.accessToken}`;
      return await apiFetch(cfUrl, '/api/admin/overview', { method: 'GET', headers });
    },

    // ==================== LIVE CLOUDFLARE R2 ROOMS ====================
    async createLiveRoom({ mode, pool, hostName }) {
      if (!isCloudflare) return null;
      return await apiFetch(cfUrl, '/api/rooms', {
        method: 'POST',
        body: JSON.stringify({ mode, pool, hostName })
      });
    },

    async fetchLiveRoom(code) {
      if (!isCloudflare) return null;
      return await apiFetch(cfUrl, `/api/rooms/${encodeURIComponent(code.toUpperCase())}`, { method: 'GET' });
    },

    async submitLiveScore(code, { playerName, score, accuracy, trait }) {
      if (!isCloudflare) return null;
      return await apiFetch(cfUrl, `/api/rooms/${encodeURIComponent(code.toUpperCase())}/score`, {
        method: 'POST',
        body: JSON.stringify({ playerName, score, accuracy, trait })
      });
    },

    exportSaveCode(payload) {
      const json = JSON.stringify({ v: 2, p: payload.progress || {}, m: payload.meta || {} });
      return btoa(unescape(encodeURIComponent(json)));
    },

    importSaveCode(code) {
      const raw = decodeURIComponent(escape(atob(String(code || '').trim())));
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object' || !parsed.p) throw new Error('Invalid FlagCraft save code.');
      return { progress: parsed.p, meta: parsed.m || {} };
    }
  };
})();
