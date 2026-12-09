/* ==========================================================================
   FlagCraft — Main Application Controller (All 199 World Flags)
   Clear 4-Part Architecture:
   1. 📚 Learn       — Customizable Pace Plan (2/3/5/7/14 Days) + Guided Lessons
   2. 🎯 Practice    — Mistake Review, Sequence Rush, Match Pairs, Twin Showdown, Quiz
   3. 🎨 Flag Studio — Tactile Shape Builder & Lookalike Morpher
   4. 🌍 All Flags   — Searchable Visual Guide to All 195 UN Countries + 4 Territories
   ========================================================================== */

(function () {
  const VL = window.FlagCraft;
  const FLAGS = VL.FLAGS;
  const FAMILIES = VL.FAMILIES;
  const FLAG_MAP = VL.FLAG_MAP;
  const FAMILY_MAP = VL.FAMILY_MAP;
  const Sound = VL.Sound;
  const Auth = VL.Auth;
  const Telemetry = VL.Telemetry;
  const Ins = VL.Insights;
  const Trivia = VL.Trivia;
  const FAMILY_LORE = VL.FAMILY_LORE || {};
  const FLAG_LORE = VL.FLAG_LORE || {};
  const ALMANAC = VL.ALMANAC || { principles: [], glossary: [], oddities: [] };

  const STORAGE_KEY = 'flagcraft_progress_v2';
  const META_KEY = 'flagcraft_meta_v2';
  const THEME_KEY = 'flagcraft_theme_v1';

  const PACE_OPTIONS = [
    { days: 2,  ico: '⚡', label: '2 Days',  tag: 'Intense',  mins: '~35 min/day' },
    { days: 3,  ico: '🔥', label: '3 Days',  tag: 'Brisk',    mins: '~22 min/day' },
    { days: 5,  ico: '🌿', label: '5 Days',  tag: 'Balanced', mins: '~14 min/day' },
    { days: 7,  ico: '☕', label: '7 Days',  tag: 'Relaxed',  mins: '~10 min/day' },
    { days: 14, ico: '🐢', label: '14 Days', tag: 'Casual',   mins: '~5 min/day' }
  ];

  // Mastery per flag: 0 = new, 1 = seen, 2 = familiar, 3 = mastered
  let progress = {};
  let meta = {
    xp: 0, streak: 1, bestStreak: 0, lastDay: '',
    mistakes: {}, stats: {}, planDays: 5, autoAdvanceSec: 5, timerMode: 'standard',
    collapsedGuides: {}, dailyTriviaDone: '',
    analyticsConsent: undefined, dismissedIssueBanner: false
  };

  try {
    progress = JSON.parse(localStorage.getItem(STORAGE_KEY) || localStorage.getItem('vexiloom_progress_v2') || '{}') || {};
  } catch (e) { progress = {}; }

  try {
    const savedMeta = JSON.parse(localStorage.getItem(META_KEY) || localStorage.getItem('vexiloom_meta_v2') || 'null');
    if (savedMeta) meta = { xp: 0, streak: 1, bestStreak: 0, lastDay: '', mistakes: {}, stats: {}, planDays: 5, autoAdvanceSec: 5, timerMode: 'standard', collapsedGuides: {}, dailyTriviaDone: '', analyticsConsent: undefined, dismissedIssueBanner: false, ...savedMeta };
  } catch (e) {}

  if (Telemetry) Telemetry.setEnabled(meta.analyticsConsent === true);

  function todayStr() {
    const d = new Date();
    return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
  }

  function touchDailyStreak() {
    const today = todayStr();
    if (meta.lastDay === today) return;
    if (meta.lastDay) {
      const prev = new Date(meta.lastDay);
      const now = new Date(today);
      const diffDays = Math.round((now - prev) / 86400000);
      meta.streak = diffDays === 1 ? (meta.streak || 1) + 1 : 1;
    } else {
      meta.streak = 1;
    }
    meta.lastDay = today;
    saveMeta();
  }

  function syncAccountIfSignedIn() {
    if (Auth && Auth.getUser()) {
      Auth.syncProgress({ progress, meta });
    }
  }

  function saveProgress() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(progress)); } catch (e) {}
    syncAccountIfSignedIn();
    updateTopChips();
  }

  function saveMeta() {
    try { localStorage.setItem(META_KEY, JSON.stringify(meta)); } catch (e) {}
    syncAccountIfSignedIn();
    updateTopChips();
  }

  function applyLoadedAccountData(data) {
    if (!data) return;
    if (data.progress && typeof data.progress === 'object') {
      progress = { ...data.progress };
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(progress)); } catch (e) {}
    }
    if (data.meta && typeof data.meta === 'object') {
      meta = { xp: 0, streak: 1, bestStreak: 0, lastDay: '', mistakes: {}, stats: {}, planDays: 5, autoAdvanceSec: 5, timerMode: 'standard', collapsedGuides: {}, dailyTriviaDone: '', analyticsConsent: undefined, dismissedIssueBanner: false, ...data.meta };
      try { localStorage.setItem(META_KEY, JSON.stringify(meta)); } catch (e) {}
      if (Telemetry) Telemetry.setEnabled(meta.analyticsConsent === true);
    }
    updateTopChips();
  }

  function updateAccountPill() {
    const btn = document.getElementById('account-btn');
    const av = document.getElementById('account-avatar');
    const lbl = document.getElementById('account-label');
    if (!btn || !av || !lbl) return;
    const user = Auth ? Auth.getUser() : null;
    if (user && user.email) {
      const handle = user.email.split('@')[0];
      btn.classList.add('signed-in');
      av.textContent = handle.charAt(0).toUpperCase();
      lbl.textContent = handle.length > 11 ? handle.slice(0, 10) + '…' : handle;
      btn.title = `Signed in as ${user.email}`;
    } else {
      btn.classList.remove('signed-in');
      av.textContent = '👤';
      lbl.textContent = 'Sign In / Sign Up';
      btn.title = 'Sign in or sign up with email to save progress across devices';
    }
  }

  function showRewardToast(text) {
    const el = document.createElement('div');
    el.className = 'reward-toast';
    el.textContent = text;
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 1200);
  }

  function addXP(amount, label) {
    if (!amount) return;
    meta.xp = (meta.xp || 0) + amount;
    touchDailyStreak();
    saveMeta();
    const chip = document.getElementById('xp-chip');
    if (chip) {
      chip.classList.remove('pop');
      void chip.offsetWidth;
      chip.classList.add('pop');
    }
    if (label) showRewardToast(label);
  }

  function renderPageGuide(id, title, steps) {
    const isCollapsed = !!(meta.collapsedGuides && meta.collapsedGuides[id]);
    return `
      <div class="guide-box ${isCollapsed ? 'collapsed' : ''}" data-guide-id="${id}">
        <div class="guide-header" data-toggle-guide="${id}">
          <span class="guide-title">📖 Quick Guide · ${title}</span>
          <span class="guide-toggle">${isCollapsed ? 'Show guide ▾' : 'Hide ▴'}</span>
        </div>
        <div class="guide-steps">
          ${steps.map((txt, i) => `
            <div class="guide-step">
              <span class="guide-num">${i + 1}</span>
              <span>${txt}</span>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  function recordFlagStat(code, isCorrect) {
    if (!code) return;
    meta.stats = meta.stats || {};
    if (!meta.stats[code]) meta.stats[code] = { right: 0, wrong: 0 };
    if (isCorrect) meta.stats[code].right += 1;
    else meta.stats[code].wrong += 1;
    if (Telemetry) Telemetry.track({ type: 'flag_attempt', code, ok: Boolean(isCorrect) });
    saveMeta();
  }

  function recordMistake(code) {
    meta.mistakes = meta.mistakes || {};
    meta.mistakes[code] = (meta.mistakes[code] || 0) + 1;
    recordFlagStat(code, false);
  }

  function clearMistake(code) {
    if (meta.mistakes && meta.mistakes[code]) {
      meta.mistakes[code] = Math.max(0, meta.mistakes[code] - 1);
      if (meta.mistakes[code] === 0) delete meta.mistakes[code];
    }
    recordFlagStat(code, true);
  }

  function getWeakFlags() {
    const m = meta.mistakes || {};
    return Object.keys(m)
      .filter(code => m[code] > 0 && FLAG_MAP[code])
      .sort((a, b) => m[b] - m[a])
      .map(code => FLAG_MAP[code]);
  }

  function getMastery(code) {
    return progress[code] || 0;
  }

  function bumpMastery(code, delta) {
    const cur = progress[code] || 0;
    progress[code] = Math.max(0, Math.min(3, cur + delta));
    saveProgress();
  }

  function updateTopChips() {
    const learned = FLAGS.filter(f => getMastery(f.code) >= 1).length;
    const chip = document.getElementById('mastery-chip-text');
    if (chip) chip.textContent = `${learned} / ${FLAGS.length}`;
    const xpEl = document.getElementById('xp-text');
    if (xpEl) xpEl.textContent = String(meta.xp || 0);
    const stEl = document.getElementById('streak-text');
    if (stEl) stEl.textContent = String(meta.streak || 1);
  }

  /**
   * Dynamically partitions the 14 Visual Families across the user's chosen
   * number of days (2, 3, 5, 7, or 14) so each day has balanced flag counts.
   */
  function buildDynamicSchedule(days) {
    const numDays = Math.max(1, Math.min(FAMILIES.length, Number(days) || 5));
    const buckets = [];
    let cursor = 0;
    for (let d = 0; d < numDays; d++) {
      const remainingFams = FAMILIES.length - cursor;
      const remainingDays = numDays - d;
      const take = Math.ceil(remainingFams / remainingDays);
      const fams = FAMILIES.slice(cursor, cursor + take);
      cursor += take;
      const flags = fams.flatMap(f => f.flags);
      const estMins = Math.max(4, Math.round(flags.length * 0.35));
      buckets.push({ dayNum: d + 1, fams, flags, estMins });
    }
    return buckets;
  }

  // ==================== CONFETTI PETALS ====================
  function launchConfetti() {
    const canvas = document.getElementById('confetti-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const colors = ['#548A72', '#D86C54', '#DDA03E', '#5A769F', '#F3D4A0', '#A3C9B7'];
    const particles = Array.from({ length: 62 }, () => ({
      x: canvas.width * (0.18 + Math.random() * 0.64),
      y: canvas.height * 0.25,
      vx: (Math.random() - 0.5) * 9.5,
      vy: -Math.random() * 9.5 - 3,
      size: 6 + Math.random() * 6,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 0.25,
      color: colors[Math.floor(Math.random() * colors.length)],
      life: 1
    }));

    function frame() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let alive = false;
      particles.forEach(p => {
        if (p.life <= 0) return;
        alive = true;
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.26;
        p.rot += p.vrot;
        p.life -= 0.015;
        ctx.save();
        ctx.globalAlpha = Math.max(0, p.life);
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.65);
        ctx.restore();
      });
      if (alive) requestAnimationFrame(frame);
      else ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
    requestAnimationFrame(frame);
  }

  // ==================== STATE ====================
  const state = {
    view: 'learn',          // 'learn' | 'lesson' | 'practice' | 'studio' | 'library' | 'family' | 'trivia'
    libraryFilter: 'all',   // 'all' | 'un195'
    libraryMode: 'cards',   // 'cards' | 'tsne'
    libraryQuery: '',
    triviaTab: 'math',      // 'math' | 'people' | 'oddities' | 'rules'
    activeFamilyId: null,
    practicePool: 'all',    // Default to Global Mix (all 199 flags!) for rich worldwide variety!
    sprintLength: 3,        // 2, 3, or 4 flags per sequence
    activeGame: null,
    activeLesson: null,
    friendsMatch: null,     // Active local 2–4 player duel or live/seeded room challenge!
    dailyTrivia: null,      // Current Did You Know? trivia question state
    timerId: null,
    autoNextTimerId: null,
    autoNextActive: false,
    autoNextPaused: false,
    autoNextRemaining: 0,
    timerGen: 0
  };

  function isAnyModalOpen() {
    const fm = document.getElementById('flag-modal');
    if (fm && !fm.classList.contains('hidden')) return true;
    const im = document.getElementById('issue-modal');
    if (im && !im.classList.contains('hidden')) return true;
    return false;
  }

  function clearAutoNext() {
    state.timerGen += 1;
    if (state.autoNextTimerId) {
      clearInterval(state.autoNextTimerId);
      state.autoNextTimerId = null;
    }
    state.autoNextActive = false;
    state.autoNextPaused = false;
    state.autoNextRemaining = 0;
  }

  function clearActiveTimer() {
    if (state.timerId) {
      clearInterval(state.timerId);
      state.timerId = null;
    }
    clearAutoNext();
  }

  function startAutoAdvance(onFire, isStillLockedFn) {
    clearAutoNext();
    const secs = Number(meta.autoAdvanceSec);
    if (!secs || secs <= 0) return;
    const gen = state.timerGen;
    state.autoNextActive = true;
    state.autoNextRemaining = secs;
    state.autoNextPaused = false;
    // Update already-rendered countdown text immediately if present
    const initLbl = document.getElementById('auto-next-countdown');
    if (initLbl) initLbl.textContent = ` (${secs}s)`;
    state.autoNextTimerId = setInterval(() => {
      if (gen !== state.timerGen) { clearAutoNext(); return; }
      if (state.autoNextPaused || isAnyModalOpen() || document.hidden) return;
      if (typeof isStillLockedFn === 'function' && !isStillLockedFn()) {
        clearAutoNext();
        return;
      }
      state.autoNextRemaining -= 1;
      const lbl = document.getElementById('auto-next-countdown');
      if (lbl) lbl.textContent = state.autoNextRemaining > 0 ? ` (${state.autoNextRemaining}s)` : '';
      if (state.autoNextRemaining <= 0) {
        clearAutoNext();
        if (typeof isStillLockedFn !== 'function' || isStillLockedFn()) {
          onFire();
        }
      }
    }, 1000);
  }

  function renderAutoNextControls(btnId, labelText, allowAuto) {
    const secs = Number(meta.autoAdvanceSec);
    const hasAuto = allowAuto !== false && secs > 0;
    return `
      <div class="feedback-actions">
        ${hasAuto ? `<button class="btn btn-soft btn-sm" id="hold-auto-next-btn" title="Pause auto-advance so you can read">${state.autoNextPaused ? '▶ Resume' : '⏸ Hold'}</button>` : ''}
        <button class="btn btn-sage btn-sm" id="${btnId}">
          ${labelText}<span id="auto-next-countdown">${hasAuto && !state.autoNextPaused ? ` (${state.autoNextRemaining || secs}s)` : ''}</span> →
        </button>
      </div>
    `;
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function pickSmartDistractors(target, pool, count) {
    const picked = new Set([target.code]);
    const result = [];
    const twins = (target.twins || []).map(c => FLAG_MAP[c]).filter(Boolean);
    shuffle(twins).forEach(t => {
      if (result.length < count && !picked.has(t.code)) {
        picked.add(t.code);
        result.push(t);
      }
    });
    const sameFam = shuffle(FAMILY_MAP[target.family].flags);
    sameFam.forEach(f => {
      if (result.length < count && !picked.has(f.code)) {
        picked.add(f.code);
        result.push(f);
      }
    });
    shuffle(pool).forEach(f => {
      if (result.length < count && !picked.has(f.code)) {
        picked.add(f.code);
        result.push(f);
      }
    });
    return result;
  }

  // ==================== NAVIGATION & THEME ====================
  function setView(view, opts) {
    clearActiveTimer();
    state.activeGame = null;
    if (view !== 'lesson') state.activeLesson = null;
    state.view = view;
    if (Telemetry) Telemetry.track({ type: 'view', view });
    if (opts && opts.familyId) state.activeFamilyId = opts.familyId;
    if (opts && opts.practicePool) state.practicePool = opts.practicePool;

    document.querySelectorAll('.nav-pill').forEach(btn => {
      const target = btn.dataset.view;
      const isActive =
        target === view ||
        (view === 'lesson' && target === 'learn') ||
        (view === 'family' && target === 'library');
      btn.classList.toggle('active', isActive);
    });

    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    try { localStorage.setItem(THEME_KEY, theme); } catch (e) {}
    document.querySelectorAll('.theme-dot').forEach(d => {
      d.classList.toggle('active', d.dataset.theme === theme);
    });
  }

  // ==================== 1. LEARN PATH (CUSTOMIZABLE PACE) ====================
  function renderLearn() {
    const planDays = meta.planDays || 5;
    const schedule = buildDynamicSchedule(planDays);
    const activePace = PACE_OPTIONS.find(p => p.days === planDays) || PACE_OPTIONS[2];
    const totalExplored = FLAGS.filter(f => getMastery(f.code) >= 1).length;
    const totalMastered = FLAGS.filter(f => getMastery(f.code) >= 2).length;
    const weakFlags = getWeakFlags();
    const nextFam = FAMILIES.find(fam => fam.flags.some(f => getMastery(f.code) < 2)) || FAMILIES[0];

    const renderUnitNodes = (fams) => {
      const offsets = ['', 'offset-left', '', 'offset-right'];
      return `
        <div class="winding-path">
          ${fams.map((fam, idx) => {
            const seen = fam.flags.filter(f => getMastery(f.code) >= 1).length;
            const mastered = fam.flags.filter(f => getMastery(f.code) >= 2).length;
            const pct = Math.round((mastered / fam.flags.length) * 100);
            const isDone = mastered === fam.flags.length;
            const isNext = fam.id === nextFam.id;
            const offCls = offsets[idx % offsets.length];
            const medCls = isDone ? 'done' : (isNext ? 'active' : '');

            return `
              <div class="path-node-row ${offCls} ${isNext ? 'is-next' : ''}">
                <div class="path-medallion ${medCls}">
                  <span>${fam.emoji}</span>
                  <span class="path-crown-badge">${isDone ? '★' : `${mastered}/${fam.flags.length}`}</span>
                </div>
                <div class="path-node-info">
                  <h4>${fam.name}</h4>
                  <p>${fam.tagline}</p>
                  <div class="progress-bar-track">
                    <div class="progress-bar-fill" style="width:${Math.max(pct, seen > 0 ? Math.round((seen / fam.flags.length) * 50) : 0)}%"></div>
                  </div>
                </div>
                <div class="path-node-actions">
                  <button class="btn ${isNext ? 'btn-sage' : 'btn-dusk'} btn-sm" data-start-lesson="${fam.id}">
                    ▶ Start Lesson
                  </button>
                  <button class="btn btn-soft btn-sm" data-open-family="${fam.id}">
                    📖 Study Cards (${fam.flags.length})
                  </button>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      `;
    };

    return `
      ${!meta.dismissedIssueBanner ? `
        <div class="issue-hint-banner" role="region" aria-label="How to report issues">
          <div class="issue-hint-copy">
            <span>🐞</span>
            <span>Spotted a bug, tricky flag, or idea? Tap <strong>Report Issue</strong> in the top bar (or bottom-right) from <em>any</em> page — type or speak with your mic, and it goes straight to our GitHub Issues!</span>
          </div>
          <div class="issue-hint-actions">
            <button class="btn btn-soft btn-sm" id="banner-open-issue">🐞 Try It</button>
            <button class="icon-btn issue-hint-close" id="dismiss-issue-banner" title="Dismiss banner" aria-label="Dismiss banner">✕</button>
          </div>
        </div>
      ` : ''}

      ${renderPageGuide('learn', 'How to Learn All 199 Flags', [
        '<strong>Pick your pace</strong> on the top right (2, 3, 5, 7, or 14 days) — the daily plan below adjusts automatically.',
        'Tap <strong>▶ Start Lesson</strong> on any visual family to learn 4 lookalike flags at a time with memory cues &amp; quick checks.',
        'Earn <strong>⭐ Stars</strong> on every right flag, then switch to <strong>🎯 Practice</strong> to build speed or play with friends!'
      ])}

      <div class="learn-top-grid">
        <section class="hero-banner learn-hero-card">
          <div class="hero-copy">
            <h2>📚 Learn all 195 countries (+ 4 territories) at your own pace.</h2>
            <p>
              Flags are grouped into <strong>14 visual families</strong> so lookalikes are easier to tell apart.
              <strong>${totalExplored}</strong> explored · <strong>${totalMastered}</strong> familiar/mastered.
            </p>
          </div>
          <div class="hero-actions">
            <button class="btn btn-sage" data-start-lesson="${nextFam.id}">▶ Next Lesson: ${nextFam.emoji} ${nextFam.name}</button>
            <button class="btn btn-soft" id="go-practice-btn">🎯 Go to Practice</button>
          </div>
        </section>

        <!-- Customizable Study Pace Selector promoted to top-right -->
        <section class="pace-card pace-card-side">
          <div class="pace-card-top">
            <h3>🗓️ Pick Your Pace</h3>
            <span class="pace-summary-pill">${activePace.ico} ${activePace.label} · ${activePace.mins}</span>
          </div>
          <div class="pace-options pace-options-compact">
            ${PACE_OPTIONS.map(p => `
              <button class="pace-btn ${planDays === p.days ? 'active' : ''}" data-set-pace="${p.days}">
                <span class="pace-btn-title">${p.ico} ${p.label}</span>
                <span class="pace-btn-sub">${p.tag} · ${p.mins}</span>
              </button>
            `).join('')}
          </div>
        </section>
      </div>

      ${meta.analyticsConsent === undefined ? `
        <section class="consent-card" role="region" aria-label="Usage pattern sharing preference">
          <div class="consent-copy">
            <strong>📊 Help us improve FlagCraft?</strong>
            <p>With your permission, we collect anonymous usage patterns (which flags are trickiest, favorite game modes, study pace, and mobile vs. desktop) to make FlagCraft better for everyone. No ads, never sold — and you can change this anytime in Account settings.</p>
          </div>
          <div class="consent-actions">
            <button class="btn btn-sage btn-sm" id="consent-accept-btn">✓ Yes, help improve FlagCraft</button>
            <button class="btn btn-soft btn-sm" id="consent-decline-btn">No thanks</button>
          </div>
        </section>
      ` : ''}

      ${weakFlags.length >= 2 ? `
        <div class="practice-hub-banner">
          <div>
            <h3 style="margin:0 0 3px;">🔁 Mistake Review Ready (${weakFlags.length} tricky flag${weakFlags.length > 1 ? 's' : ''})</h3>
            <p class="muted" style="margin:0;font-size:0.88rem;">Quickly revisit the flags you missed recently to lock them in for +25 bonus XP.</p>
          </div>
          <button class="btn btn-coral btn-sm" id="start-weak-lesson">Review Mistakes Now</button>
        </div>
      ` : ''}

      ${schedule.map(day => {
        const dayExplored = day.flags.filter(f => getMastery(f.code) >= 1).length;
        return `
          <div class="path-section-banner">
            <div>
              <h3>Day ${day.dayNum} of ${planDays} · ${day.flags.length} Flags (${day.fams.length} ${day.fams.length === 1 ? 'family' : 'families'} · ~${day.estMins} min)</h3>
              <p>${day.fams.map(f => `${f.emoji} ${f.name}`).join(' · ')} — <strong>${dayExplored}/${day.flags.length}</strong> explored</p>
            </div>
            <button class="btn btn-soft btn-sm" data-quick-practice="day-${day.dayNum}">🎯 Practice Day ${day.dayNum}</button>
          </div>
          ${renderUnitNodes(day.fams)}
        `;
      }).join('')}

      <div class="text-center mt-18">
        <button class="btn btn-soft btn-sm" id="reset-progress-btn">↺ Reset All Progress</button>
      </div>
    `;
  }

  // ==================== 1B. GUIDED MICRO-LESSON ENGINE ====================
  function startGuidedLesson(familyIdOrWeak) {
    clearActiveTimer();
    let batch = [];
    let title = '';
    let isWeakReview = familyIdOrWeak === '__weak__';

    if (isWeakReview) {
      batch = getWeakFlags().slice(0, 4);
      if (batch.length < 4) {
        const extra = shuffle(FLAGS.filter(f => !batch.some(b => b.code === f.code))).slice(0, 4 - batch.length);
        batch = [...batch, ...extra];
      }
      title = 'Mistake Review';
    } else {
      const fam = FAMILY_MAP[familyIdOrWeak] || FAMILIES[0];
      title = `${fam.emoji} ${fam.name}`;
      const sorted = [...fam.flags].sort((a, b) => {
        const ma = getMastery(a.code), mb = getMastery(b.code);
        if (ma !== mb) return ma - mb;
        return Math.random() - 0.5;
      });
      batch = sorted.slice(0, Math.min(4, sorted.length));
    }

    const steps = [];
    if (!isWeakReview) {
      batch.filter(f => getMastery(f.code) === 0).slice(0, 3).forEach(f => {
        steps.push({ kind: 'intro', flag: f });
      });
    }
    shuffle(batch).forEach(f => {
      const dist = pickSmartDistractors(f, FLAGS, 3);
      steps.push({ kind: 'pick-name', flag: f, choices: shuffle([f, ...dist]) });
    });
    shuffle(batch).slice(0, Math.min(3, batch.length)).forEach(f => {
      const dist = pickSmartDistractors(f, FLAGS, 3);
      steps.push({ kind: 'pick-flag', flag: f, choices: shuffle([f, ...dist]) });
    });
    steps.push({
      kind: 'mini-match',
      flags: batch,
      leftOrder: shuffle(batch),
      rightOrder: shuffle(batch),
      matched: [],
      selectedLeft: null,
      selectedRight: null,
      wrongPair: null
    });

    state.activeLesson = {
      title,
      familyId: isWeakReview ? null : familyIdOrWeak,
      isWeakReview,
      batch,
      steps,
      idx: 0,
      hearts: 5,
      streak: 0,
      xpEarned: 0,
      totalAnswered: 0,
      totalCorrect: 0,
      missedCodes: [],
      redemptionQueued: false,
      locked: false,
      wrongPick: null,
      feedback: null,
      mascotMsg: isWeakReview
        ? 'Let’s gently clear your tricky flags — no rush, take a deep breath!'
        : `Ready to craft ${batch.length} new flags into memory? Watch the shapes first!`,
      finished: false
    };

    setView('lesson');
    if (Telemetry) Telemetry.track({ type: 'session_start', mode: isWeakReview ? 'weak_review' : 'lesson' });
  }

  function advanceLessonStep() {
    clearAutoNext();
    const L = state.activeLesson;
    if (!L) return;
    L.idx += 1;
    L.locked = false;
    L.wrongPick = null;
    L.feedback = null;
    L.allowAutoNext = false;

    if (L.idx >= L.steps.length && L.missedCodes.length > 0 && !L.redemptionQueued) {
      L.redemptionQueued = true;
      const uniqueMissed = [...new Set(L.missedCodes)].map(c => FLAG_MAP[c]).filter(Boolean);
      L.mascotMsg = `Almost done! Let’s review the ${uniqueMissed.length} tricky flag${uniqueMissed.length > 1 ? 's' : ''} you missed so they stick!`;
      uniqueMissed.forEach(f => {
        const dist = pickSmartDistractors(f, FLAGS, 3);
        L.steps.push({ kind: 'pick-name', flag: f, choices: shuffle([f, ...dist]), isRedemption: true });
      });
    }

    if (L.idx >= L.steps.length) {
      L.finished = true;
      const bonus = 15 + (L.isWeakReview ? 10 : 0);
      L.xpEarned += bonus;
      if (Telemetry) Telemetry.track({ type: 'session_complete', mode: L.isWeakReview ? 'weak_review' : 'lesson' });
      addXP(bonus, `🎉 +${bonus} ⭐ Lesson Bonus!`);
      Sound.celebrate();
      launchConfetti();
    }
    render();
  }

  function renderLesson() {
    const L = state.activeLesson;
    if (!L) { setView('learn'); return ''; }

    if (L.finished) {
      const acc = L.totalAnswered ? Math.round((L.totalCorrect / L.totalAnswered) * 100) : 100;
      return `
        <div class="arena-card text-center">
          <div style="font-size:3.2rem;margin-bottom:6px;">🕊️✨</div>
          <h2 style="margin:0 0 6px;">Lesson Complete!</h2>
          <p class="muted" style="margin:0 0 18px;">${L.title}</p>
          <div style="display:flex;justify-content:center;gap:12px;flex-wrap:wrap;margin-bottom:22px;">
            <span class="hud-pill streak">⭐ +${L.xpEarned} XP</span>
            <span class="hud-pill">🎯 ${acc}% Accuracy</span>
            <span class="hud-pill">♥ ${L.hearts}/5 Hearts</span>
          </div>
          <div style="display:flex;justify-content:center;gap:10px;flex-wrap:wrap;">
            ${L.familyId ? `<button class="btn btn-sage" data-start-lesson="${L.familyId}">▶ Next 4 Flags in Family</button>` : ''}
            <button class="btn btn-dusk" id="lesson-back-learn">📚 Back to Learn</button>
          </div>
        </div>
      `;
    }

    const step = L.steps[L.idx];
    const pct = Math.round((L.idx / L.steps.length) * 100);
    const heartsHTML = Array.from({ length: 5 }, (_, i) =>
      `<span class="${i >= L.hearts ? 'heart-lost' : ''}">♥</span>`
    ).join('');

    let bodyHTML = '';

    if (step.kind === 'intro') {
      bodyHTML = `
        <div class="text-center">
          <span class="family-badge" style="margin-bottom:10px;">✨ New Flag Discovery</span>
          <div class="single-flag-stage" style="margin:12px auto 14px;">
            ${VL.renderFlagHTML(step.flag)}
          </div>
          <h2 style="margin:0 0 8px;">${step.flag.name}</h2>
          <div class="secret-callout" style="text-align:left;max-width:520px;margin:0 auto 18px;">
            <div class="secret-ico">💡</div>
            <div>
              <h3>Visual Memory Trick</h3>
              <p>${step.flag.cue}</p>
            </div>
          </div>
          <button class="btn btn-sage" id="lesson-intro-ok">Got it! Let’s continue →</button>
        </div>
      `;
    } else if (step.kind === 'pick-name') {
      bodyHTML = `
        <p class="text-center muted" style="margin:0 0 6px;font-weight:800;">
          ${step.isRedemption ? '🔁 Mistake Redemption — Which country is this?' : 'Which country does this flag belong to?'}
        </p>
        <div class="single-flag-stage">
          ${VL.renderFlagHTML(step.flag, { hideLabel: true })}
        </div>
        <div class="choices-grid">
          ${step.choices.map((c, idx) => {
            let cls = '';
            if (L.locked) {
              if (c.code === step.flag.code) cls = 'correct';
              else if (L.wrongPick === c.code) cls = 'wrong';
            }
            return `
              <button class="choice-btn ${cls}" data-lesson-pick="${c.code}" ${L.locked ? 'disabled' : ''}>
                <span class="keycap">${idx + 1}</span>${c.name}
              </button>
            `;
          }).join('')}
        </div>
      `;
    } else if (step.kind === 'pick-flag') {
      bodyHTML = `
        <h2 class="text-center" style="margin:0 0 6px;">Tap the flag of <span style="color:var(--accent-dusk);">${step.flag.name}</span></h2>
        <p class="text-center muted" style="margin:0 0 10px;font-size:0.88rem;">Use keys 1–4 or click the matching pattern!</p>
        <div class="flag-choices-grid">
          ${step.choices.map((c, idx) => {
            let cls = '';
            if (L.locked) {
              if (c.code === step.flag.code) cls = 'correct';
              else if (L.wrongPick === c.code) cls = 'wrong';
            }
            return `
              <button class="flag-choice-card ${cls}" data-lesson-pick="${c.code}" ${L.locked ? 'disabled' : ''}>
                ${VL.renderFlagHTML(c, { hideLabel: true })}
                <div style="margin-top:8px;font-family:'Fredoka',sans-serif;font-size:0.86rem;color:var(--ink-secondary);text-align:center;">
                  <span class="keycap">${idx + 1}</span>${L.locked ? c.name : ''}
                </div>
              </button>
            `;
          }).join('')}
        </div>
      `;
    } else if (step.kind === 'mini-match') {
      bodyHTML = `
        <h3 class="text-center" style="margin:0 0 6px;">🃏 Final Match! Drag arrows from each flag to its country</h3>
        <p class="text-center muted" style="margin:0 0 12px;font-size:0.86rem;">Drag an arrow across from a flag to its country name (or tap both boxes).</p>
        <div class="match-board" data-match-board="lesson">
          <svg class="match-arrows-svg" id="match-arrows-svg">
            <defs>
              <marker id="arrow-dusk" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
                <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="var(--accent-dusk)"/>
              </marker>
              <marker id="arrow-sage" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
                <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="var(--accent-sage)"/>
              </marker>
              <marker id="arrow-coral" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
                <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="var(--accent-coral)"/>
              </marker>
            </defs>
            <g class="static-arrows"></g>
            <g class="live-arrow"></g>
          </svg>
          <div class="match-col">
            ${step.leftOrder.map(f => {
              const isMatched = step.matched.includes(f.code);
              const isSel = step.selectedLeft === f.code;
              const isWrong = step.wrongPair && step.wrongPair[0] === f.code;
              return `
                <button class="match-tile ${isMatched ? 'matched' : ''} ${isSel ? 'selected' : ''} ${isWrong ? 'wrong' : ''}" data-match-side="left" data-match-code="${f.code}">
                  <div class="match-tile-flag">${VL.renderFlagHTML(f, { hideLabel: true })}</div>
                  <span class="match-peg match-peg-right"></span>
                </button>
              `;
            }).join('')}
          </div>
          <div class="match-col">
            ${step.rightOrder.map(f => {
              const isMatched = step.matched.includes(f.code);
              const isSel = step.selectedRight === f.code;
              const isWrong = step.wrongPair && step.wrongPair[1] === f.code;
              return `
                <button class="match-tile ${isMatched ? 'matched' : ''} ${isSel ? 'selected' : ''} ${isWrong ? 'wrong' : ''}" data-match-side="right" data-match-code="${f.code}">
                  <span class="match-peg match-peg-left"></span>
                  ${f.name}
                </button>
              `;
            }).join('')}
          </div>
        </div>
      `;
    }

    return `
      <div class="arena-card">
        <div class="arena-hud">
          <button class="btn btn-soft btn-sm" id="lesson-back-learn">✕ Exit</button>
          <span class="hud-pill">${L.title}</span>
          <span class="hud-pill streak">🔥 ${L.streak}</span>
          <span class="hearts-bar" title="Calm Hearts (never locks you out!)">${heartsHTML}</span>
        </div>

        <div class="timer-track" style="margin-bottom:16px;">
          <div class="timer-fill" style="width:${pct}%"></div>
        </div>

        <div class="mascot-bubble">
          <div class="mascot-avatar">🕊️</div>
          <div class="mascot-text">${L.mascotMsg}</div>
        </div>

        ${bodyHTML}

        ${L.feedback ? `
          <div class="feedback-strip ${L.feedback.type}">
            <span>${L.feedback.text}</span>
            ${renderAutoNextControls('lesson-next-btn', 'Continue', L.allowAutoNext !== false)}
          </div>
        ` : ''}
      </div>
    `;
  }

  // ==================== 2. PRACTICE HUB (GAMES, SPEED & FRIENDS) ====================
  function getPracticePoolFlags(poolId) {
    if (poolId && Ins && Ins.REGIONS[poolId]) {
      return Ins.REGIONS[poolId].map(c => FLAG_MAP[c]).filter(Boolean);
    }
    if (poolId && poolId.startsWith('day-')) {
      const dayNum = Number(poolId.slice(4));
      const sched = buildDynamicSchedule(meta.planDays || 5);
      const bucket = sched.find(b => b.dayNum === dayNum) || sched[0];
      return bucket ? bucket.flags : FLAGS;
    }
    if (poolId === 'un195') return FLAGS.filter(f => !f.territory);
    if (poolId === 'all') return FLAGS;
    if (poolId === 'twins') {
      const twinCodes = ['ae','kw','ps','jo','sd','ie','ci','ro','td','ml','gn','sn','cm','gh','bo','no','is','dk','se','fi','au','nz','fj','tv','id','mc','pl','nl','lu','ru','sk','si','co','ec','ve','cu','pr','th','cr','bh','qa','ht','li','tw','ws','ga','sl'];
      return twinCodes.map(c => FLAG_MAP[c]).filter(Boolean);
    }
    if (FAMILY_MAP[poolId]) return FAMILY_MAP[poolId].flags;
    return FLAGS;
  }

  function startPracticeGame(mode, customPoolId, extraOpts) {
    clearActiveTimer();
    extraOpts = extraOpts || {};
    const poolId = customPoolId || state.practicePool;
    state.practicePool = poolId;
    const pool = getPracticePoolFlags(poolId);
    const rng = Ins ? Ins.createRng(extraOpts.seed || '') : Math.random;

    state.view = 'practice';
    if (Telemetry) Telemetry.track({ type: 'session_start', mode });
    document.querySelectorAll('.nav-pill').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.view === 'practice');
    });

    const baseGame = {
      mode,
      pool,
      poolId,
      rng,
      seed: extraOpts.seed || `FC-${Date.now().toString(36).toUpperCase()}`,
      sessionLog: [], // [{ code, ok }] for end-of-round historical insights
      score: 0,
      streak: 0,
      locked: false,
      feedback: null,
      finished: false
    };

    if (mode === 'match') {
      const fullDeck = Ins ? Ins.buildVariedDeck(pool, pool.length, rng) : shuffle(pool);
      const initial = fullDeck.slice(0, Math.min(5, fullDeck.length));
      state.activeGame = {
        ...baseGame,
        queue: fullDeck.slice(initial.length),
        leftSlots: Ins.shuffleRng(initial, rng),
        rightSlots: Ins.shuffleRng(initial, rng),
        clearedCodes: [], // Wave-of-3 refill prevents fixed-slot spamming!
        selectedLeft: null,
        selectedRight: null,
        flashGood: null,
        wrongPair: null,
        pairsCleared: 0,
        timeLeft: getRoundDuration('match'),
        maxTime: getRoundDuration('match')
      };
      render();
      startRoundTimer(() => {
        const g = state.activeGame;
        if (!g) return;
        finishPracticeSession();
      });
    } else if (mode === 'sequence') {
      const len = Math.min(state.sprintLength, pool.length);
      const totalRounds = extraOpts.totalRounds || 6;
      const deck = Ins ? Ins.buildVariedDeck(pool, Math.min(pool.length, totalRounds * len + 6), rng) : shuffle(pool);
      state.activeGame = {
        ...baseGame,
        deck,
        deckCursor: 0,
        round: 1,
        totalRounds,
        seqLen: len,
        sequence: [],
        stepIndex: 0,
        choices: [],
        timeLeft: 14,
        maxTime: 14
      };
      nextSequenceRound();
    } else if (mode === 'mystery') {
      const totalRounds = extraOpts.totalRounds || 6;
      const deck = Ins ? Ins.buildVariedDeck(pool, totalRounds, rng) : shuffle(pool).slice(0, totalRounds);
      state.activeGame = {
        ...baseGame,
        deck,
        round: 1,
        totalRounds: deck.length,
        target: null,
        choices: [],
        revealedTiles: [],
        wrongPicks: [],
        timeLeft: 18,
        maxTime: 18
      };
      nextMysteryRound();
    } else if (mode === 'oddone') {
      const totalRounds = extraOpts.totalRounds || 8;
      state.activeGame = {
        ...baseGame,
        round: 1,
        totalRounds,
        puzzle: null,
        timeLeft: 10,
        maxTime: 10
      };
      nextOddOneRound();
    } else if (mode === 'twins') {
      const totalRounds = extraOpts.totalRounds || 10;
      const deck = Ins ? Ins.buildVariedDeck(pool, totalRounds, rng) : shuffle(pool).slice(0, totalRounds);
      state.activeGame = {
        ...baseGame,
        deck,
        round: 1,
        totalRounds: deck.length,
        target: null,
        pair: [],
        timeLeft: 5.5,
        maxTime: 5.5
      };
      nextTwinRound();
    } else {
      const totalRounds = extraOpts.totalRounds || 10;
      const deck = Ins ? Ins.buildVariedDeck(pool, totalRounds, rng) : shuffle(pool).slice(0, totalRounds);
      state.activeGame = {
        ...baseGame,
        deck,
        round: 1,
        totalRounds: deck.length,
        target: null,
        choices: [],
        timeLeft: 8,
        maxTime: 8
      };
      nextBlitzRound();
    }
  }

  function getRoundDuration(mode, seqLen) {
    const tm = meta.timerMode || 'standard';
    if (mode === 'match') return tm === 'relaxed' ? 60.0 : (tm === 'speed' ? 35.0 : 45.0);
    if (tm === 'relaxed') return 0; // Untimed! Never expires mid-answer!
    if (tm === 'speed') {
      if (mode === 'sequence') return (seqLen || 3) * 4.5;
      if (mode === 'mystery') return 14.0;
      if (mode === 'oddone') return 9.0;
      if (mode === 'twins') return 5.5;
      return 8.0;
    }
    // Generous 'standard' timers so calm learners never get cut off mid-thought
    if (mode === 'sequence') return (seqLen || 3) * 7.0;
    if (mode === 'mystery') return 24.0;
    if (mode === 'oddone') return 15.0;
    if (mode === 'twins') return 12.0;
    return 15.0;
  }

  function startRoundTimer(onTimeout) {
    clearActiveTimer();
    const g = state.activeGame;
    if (!g || g.finished || !g.maxTime || g.maxTime <= 0) return;
    const gen = state.timerGen;
    const expectedRound = g.round;
    state.timerId = setInterval(() => {
      if (gen !== state.timerGen) { clearActiveTimer(); return; }
      if (!state.activeGame || state.activeGame.finished || state.activeGame.locked) return;
      if (state.activeGame.round !== expectedRound) { clearActiveTimer(); return; }
      if (isAnyModalOpen() || document.hidden) return;
      state.activeGame.timeLeft = Math.max(0, +(state.activeGame.timeLeft - 0.1).toFixed(1));
      const bar = document.getElementById('arena-timer-fill');
      if (bar) {
        const pct = (state.activeGame.timeLeft / state.activeGame.maxTime) * 100;
        bar.style.width = `${pct}%`;
        bar.classList.toggle('low', pct < 25);
      }
      const txt = document.getElementById('arena-timer-text');
      if (txt) txt.textContent = `${state.activeGame.timeLeft.toFixed(1)}s`;
      if (state.activeGame.timeLeft <= 0) {
        clearActiveTimer();
        onTimeout();
      }
    }, 100);
  }

  function lockRoundWithFeedback(type, text, opts) {
    const g = state.activeGame;
    if (!g) return;
    clearActiveTimer();
    const shouldAuto = !(opts && opts.autoAdvance === false);
    g.locked = true;
    g.allowAutoNext = shouldAuto;
    g.feedback = { type, text };
    render();
    if (shouldAuto) {
      const roundSnap = g.round;
      startAutoAdvance(
        () => advanceGameRound(),
        () => Boolean(state.activeGame && state.activeGame.locked && !state.activeGame.finished && state.activeGame.round === roundSnap)
      );
    }
  }

  function nextSequenceRound() {
    clearActiveTimer();
    const g = state.activeGame;
    const rng = g.rng || Math.random;
    let seq = g.deck.slice(g.deckCursor, g.deckCursor + g.seqLen);
    g.deckCursor += g.seqLen;
    if (seq.length < g.seqLen) {
      g.deck = Ins ? Ins.buildVariedDeck(g.pool, g.pool.length, rng) : shuffle(g.pool);
      g.deckCursor = g.seqLen;
      seq = g.deck.slice(0, g.seqLen);
    }
    const choiceSet = new Map();
    seq.forEach(f => choiceSet.set(f.code, f));
    seq.forEach(f => {
      pickSmartDistractors(f, g.pool, 2).forEach(d => {
        if (choiceSet.size < Math.max(6, g.seqLen + 2)) choiceSet.set(d.code, d);
      });
    });
    g.sequence = seq;
    g.stepIndex = 0;
    g.choices = Ins.shuffleRng(Array.from(choiceSet.values()), rng);
    g.maxTime = getRoundDuration('sequence', g.seqLen);
    g.timeLeft = g.maxTime;
    g.locked = false;
    g.allowAutoNext = false;
    g.feedback = null;
    render();
    startRoundTimer(() => {
      g.streak = 0;
      const missed = g.sequence[g.stepIndex];
      g.sessionLog.push({ code: missed.code, ok: false });
      recordMistake(missed.code);
      Sound.wrong();
      lockRoundWithFeedback('nudge', `Time’s up on #${g.stepIndex + 1} (${missed.name}): ${missed.cue}`, { autoAdvance: false });
    });
  }

  function nextMysteryRound() {
    clearActiveTimer();
    const g = state.activeGame;
    const rng = g.rng || Math.random;
    const target = g.deck[g.round - 1] || g.pool[0];
    const distractors = pickSmartDistractors(target, g.pool, 3);
    g.target = target;
    g.choices = Ins.shuffleRng([target, ...distractors], rng);
    // Start with 1 random tile revealed out of 6!
    g.revealedTiles = [Math.floor(rng() * 6)];
    g.wrongPicks = [];
    g.maxTime = getRoundDuration('mystery');
    g.timeLeft = g.maxTime;
    g.locked = false;
    g.allowAutoNext = false;
    g.feedback = null;
    render();
    startRoundTimer(() => {
      g.streak = 0;
      g.revealedTiles = [0, 1, 2, 3, 4, 5];
      g.sessionLog.push({ code: g.target.code, ok: false });
      recordMistake(g.target.code);
      Sound.wrong();
      lockRoundWithFeedback('nudge', `Time’s up! That was ${g.target.name} — ${g.target.cue}`, { autoAdvance: false });
    });
  }

  function nextOddOneRound() {
    clearActiveTimer();
    const g = state.activeGame;
    g.puzzle = Ins.generateOddOneOutRound(g.rng);
    g.wrongPick = null;
    g.maxTime = getRoundDuration('oddone');
    g.timeLeft = g.maxTime;
    g.locked = false;
    g.allowAutoNext = false;
    g.feedback = null;
    render();
    startRoundTimer(() => {
      g.streak = 0;
      g.sessionLog.push({ code: g.puzzle.oddFlag.code, ok: false });
      recordMistake(g.puzzle.oddFlag.code);
      Sound.wrong();
      lockRoundWithFeedback('nudge', `Time’s up! ${g.puzzle.oddFlag.name} was the odd one out — ${g.puzzle.rule}`, { autoAdvance: false });
    });
  }

  function nextTwinRound() {
    clearActiveTimer();
    const g = state.activeGame;
    const rng = g.rng || Math.random;
    const target = g.deck[g.round - 1] || g.pool[0];
    const distractors = pickSmartDistractors(target, FLAGS, 1);
    g.target = target;
    g.pair = Ins.shuffleRng([target, distractors[0]], rng);
    g.wrongPick = null;
    g.maxTime = getRoundDuration('twins');
    g.timeLeft = g.maxTime;
    g.locked = false;
    g.allowAutoNext = false;
    g.feedback = null;
    render();
    startRoundTimer(() => {
      g.streak = 0;
      g.sessionLog.push({ code: g.target.code, ok: false });
      recordMistake(g.target.code);
      Sound.wrong();
      lockRoundWithFeedback('nudge', `Time’s up! ${g.target.name}: ${g.target.cue}`, { autoAdvance: false });
    });
  }

  function nextBlitzRound() {
    clearActiveTimer();
    const g = state.activeGame;
    const rng = g.rng || Math.random;
    const target = g.deck[g.round - 1] || g.pool[0];
    const distractors = pickSmartDistractors(target, g.pool, 3);
    g.target = target;
    g.choices = Ins.shuffleRng([target, ...distractors], rng);
    g.wrongPick = null;
    g.maxTime = getRoundDuration('blitz');
    g.timeLeft = g.maxTime;
    g.locked = false;
    g.allowAutoNext = false;
    g.feedback = null;
    render();
    startRoundTimer(() => {
      g.streak = 0;
      g.sessionLog.push({ code: g.target.code, ok: false });
      recordMistake(g.target.code);
      Sound.wrong();
      lockRoundWithFeedback('nudge', `Time’s up! That was ${g.target.name} — ${g.target.cue}`, { autoAdvance: false });
    });
  }

  function finishPracticeSession() {
    const g = state.activeGame;
    if (!g) return;
    clearActiveTimer();
    g.finished = true;
    if (Telemetry) Telemetry.track({ type: 'session_complete', mode: g.mode });
    const bonus = g.mode === 'match'
      ? Math.min(40, Math.max(10, g.pairsCleared * 2))
      : Math.max(12, Math.round(g.score / 8));
    addXP(bonus, `🎉 +${bonus} ⭐ Session Bonus!`);
    Sound.celebrate();
    launchConfetti();

    // If playing a Friends / Group session, record this player's score!
    const fm = state.friendsMatch;
    if (fm && fm.active) {
      const ins = Ins.computePlayerInsights(meta.stats, g.sessionLog);
      const curName = fm.players[fm.turnIndex];
      fm.results.push({
        playerName: curName,
        score: g.score,
        accuracy: ins.sessionAcc,
        trait: `${ins.traitEmoji} ${ins.traitTitle}`
      });
      // If connected to a live Cloudflare room, submit score!
      if (fm.liveRoomCode && Auth && Auth.isCloudflare()) {
        Auth.submitLiveScore(fm.liveRoomCode, {
          playerName: curName,
          score: g.score,
          accuracy: ins.sessionAcc,
          trait: `${ins.traitEmoji} ${ins.traitTitle}`
        }).then(updatedRoom => {
          if (updatedRoom && state.friendsMatch) {
            state.friendsMatch.liveLeaderboard = updatedRoom.scores || [];
            render();
          }
        }).catch(() => {});
      }
    }
    render();
  }

  function advanceGameRound() {
    clearAutoNext();
    const g = state.activeGame;
    if (!g) return;
    if (g.round >= g.totalRounds) {
      finishPracticeSession();
      return;
    }
    g.round += 1;
    if (g.mode === 'sequence') nextSequenceRound();
    else if (g.mode === 'mystery') nextMysteryRound();
    else if (g.mode === 'oddone') nextOddOneRound();
    else if (g.mode === 'twins') nextTwinRound();
    else nextBlitzRound();
  }

  function renderPracticeEndReport(g) {
    const ins = Ins.computePlayerInsights(meta.stats, g.sessionLog);
    const fm = state.friendsMatch;

    // 1. Multi-player Pass-and-Play handoff screen if more friends still need their turn!
    if (fm && fm.active && fm.type === 'local' && fm.turnIndex + 1 < fm.players.length) {
      const nextPlayer = fm.players[fm.turnIndex + 1];
      const justPlayed = fm.players[fm.turnIndex];
      return `
        <div class="arena-card text-center">
          <div style="font-size:2.8rem;margin-bottom:6px;">🤝</div>
          <h2 style="margin:0 0 6px;">Nice turn, ${justPlayed}!</h2>
          <p class="muted" style="margin:0 0 18px;">
            You scored <strong>${g.score} pts</strong> (${ins.sessionAcc}% accuracy) · Earned trait: <strong>${ins.traitEmoji} ${ins.traitTitle}</strong>
          </p>
          <div class="secret-callout" style="text-align:left;max-width:480px;margin:0 auto 20px;">
            <div class="secret-ico">👉</div>
            <div>
              <h3>Pass the Device to ${nextPlayer}</h3>
              <p>${nextPlayer} will face the <strong>exact same ${g.totalRounds} flags</strong> in a fair head-to-head showdown!</p>
            </div>
          </div>
          <button class="btn btn-sage" id="friends-next-turn-btn">▶ Start ${nextPlayer}’s Turn</button>
        </div>
      `;
    }

    // 2. Group Podium (Local multi-player finished, Live Cloudflare room, or Async Friend Challenge!)
    let friendsBlock = '';
    if (fm && fm.active) {
      let rows = [];
      if (fm.type === 'live' && fm.liveLeaderboard) {
        rows = fm.liveLeaderboard;
      } else if (fm.type === 'challenge' && fm.hostScore !== null) {
        rows = [
          { playerName: `${fm.hostName} (Challenger)`, score: fm.hostScore, accuracy: null, trait: '🏆 Host Score' },
          ...fm.results
        ].sort((a, b) => b.score - a.score);
      } else {
        rows = [...fm.results].sort((a, b) => b.score - a.score);
      }
      friendsBlock = `
        <div class="insights-box" style="margin-bottom:18px;text-align:left;">
          <h3 style="margin:0 0 8px;">🏆 ${fm.liveRoomCode ? `Live Room ${fm.liveRoomCode} Leaderboard` : 'Friends Showdown Podium'}</h3>
          <div class="podium-list">
            ${rows.map((r, i) => `
              <div class="podium-row ${i === 0 ? 'winner' : ''}">
                <div>
                  <strong>${i === 0 ? '🥇' : (i === 1 ? '🥈' : (i === 2 ? '🥉' : `#${i + 1}`))} ${r.playerName}</strong>
                  <div class="muted" style="font-size:0.8rem;">${r.trait || ''}</div>
                </div>
                <div style="text-align:right;">
                  <strong style="font-family:'Fredoka',sans-serif;font-size:1.05rem;">${r.score} pts</strong>
                  ${r.accuracy !== null && r.accuracy !== undefined ? `<div class="muted" style="font-size:0.78rem;">${r.accuracy}% acc</div>` : ''}
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    }

    // Build Shareable Challenge URL so user can instantly send THIS exact round to friends!
    const shareBtnHTML = `<button class="btn btn-dusk" id="copy-challenge-link-btn">🔗 Challenge a Friend to Beat ${g.score} pts</button>`;

    return `
      <div class="arena-card">
        ${friendsBlock}

        <div class="trait-hero">
          <div style="font-size:2.6rem;line-height:1;">${ins.traitEmoji}</div>
          <h2 style="margin:6px 0 2px;">${ins.traitTitle}</h2>
          <p class="muted" style="margin:0;font-weight:700;">
            ${g.mode === 'match'
              ? `Matched <strong>${g.pairsCleared} pairs</strong> · <strong>${g.score} pts</strong> in 45s`
              : `Scored <strong>${g.score} pts</strong> · <strong>${ins.sessionRight}/${ins.sessionTotal}</strong> right (${ins.sessionAcc}%)`}
          </p>
          <div class="trait-adjectives">
            ${ins.adjectives.map(a => `<span class="trait-adj-pill">✨ ${a}</span>`).join('')}
          </div>
        </div>

        <div class="insights-cols">
          <div class="insights-box">
            <h4>💪 All-Time Strongest Flags</h4>
            ${ins.topRight.length
              ? ins.topRight.map(item => `
                  <div class="insight-flag-row">
                    <div class="insight-mini-flag">${VL.renderFlagHTML(item.flag)}</div>
                    <div style="flex:1;">
                      <strong>${item.flag.name}</strong>
                      <div class="muted" style="font-size:0.76rem;">✓ ${item.right} right · ✕ ${item.wrong} missed</div>
                    </div>
                  </div>
                `).join('')
              : `<p class="muted" style="font-size:0.84rem;margin:0;">Play a few more rounds to unlock your all-time top flags!</p>`}
          </div>

          <div class="insights-box">
            <h4>🎯 Common Mistakes (Historical)</h4>
            ${ins.commonMistakes.length
              ? ins.commonMistakes.map(item => `
                  <div class="insight-flag-row">
                    <div class="insight-mini-flag">${VL.renderFlagHTML(item.flag)}</div>
                    <div style="flex:1;">
                      <strong>${item.flag.name}</strong> <span class="muted">(missed ${item.wrong}×)</span>
                      <div class="muted" style="font-size:0.75rem;line-height:1.3;">${item.flag.cue}</div>
                    </div>
                  </div>
                `).join('')
              : `<p class="muted" style="font-size:0.84rem;margin:0;">Zero historical mistakes so far — spotless record!</p>`}
          </div>
        </div>

        ${ins.objective ? `
          <div class="objective-card">
            <div style="flex:1;min-width:220px;">
              <span class="family-badge" style="margin-bottom:4px;background:var(--bg-card);">🎯 Personalized Next Objective</span>
              <h4 style="margin:2px 0 4px;">${ins.objective.headline}</h4>
              <p class="muted" style="margin:0;font-size:0.84rem;line-height:1.4;">${ins.objective.detail}</p>
            </div>
            <button class="btn btn-sage btn-sm" data-start-lesson="${ins.objective.famId}">${ins.objective.ctaLabel}</button>
          </div>
        ` : ''}

        <div style="display:flex;justify-content:center;gap:10px;flex-wrap:wrap;margin-top:16px;">
          <button class="btn btn-sage" data-start-game="${g.mode}">↻ Play Again (Fresh Mix)</button>
          ${g.mode !== 'match' ? shareBtnHTML : ''}
          <button class="btn btn-soft" id="exit-arena-btn">Back to Practice</button>
        </div>
      </div>
    `;
  }

  function renderPractice() {
    if (!state.activeGame) {
      const schedule = buildDynamicSchedule(meta.planDays || 5);
      const weakFlags = getWeakFlags();
      const day1Flags = schedule[0] ? schedule[0].flags.length : 0;
      const autoSec = Number(meta.autoAdvanceSec);

      return `
        ${renderPageGuide('practice', 'How to Practice & Build Speed', [
          '<strong>Global Mix (all 199 flags)</strong> is selected by default so every round mixes Asia, Americas, Oceania, Africa, Europe &amp; Middle East with zero repeats!',
          'Answers <strong>auto-advance after 5s</strong> so you stay in flow — tap <strong>⏸ Hold</strong> anytime you want to linger on a clue.',
          'Try <strong>🔍 Mystery Reveal</strong>, <strong>🕵️ Odd One Out</strong>, or <strong>🤝 Play With Friends</strong>!'
        ])}

        <section class="friends-banner">
          <div>
            <h3 style="margin:0 0 4px;">🤝 Play With Friends &amp; Group Challenges</h3>
            <p class="muted" style="margin:0;font-size:0.88rem;">
              Challenge 2–4 friends in a Pass-and-Play Duel, share a <strong>Seeded Group Challenge Link</strong>, or join a <strong>Cloudflare Live Room</strong>!
            </p>
          </div>
          <button class="btn btn-dusk" id="open-friends-btn">🤝 Open Friends Mode</button>
        </section>

        ${weakFlags.length > 0 ? `
          <div class="practice-hub-banner">
            <div>
              <h3 style="margin:0 0 3px;">🔁 Review Your Mistakes (${weakFlags.length} flag${weakFlags.length > 1 ? 's' : ''})</h3>
              <p class="muted" style="margin:0;font-size:0.88rem;">Focused drill covering only the exact flags you missed recently.</p>
            </div>
            <button class="btn btn-coral btn-sm" id="start-weak-lesson">Start Mistake Review</button>
          </div>
        ` : ''}

        <div class="filter-row">
          <div class="seg-group" style="flex-wrap:wrap;">
            <button class="seg-btn ${state.practicePool === 'all' ? 'active' : ''}" data-practice-pool="all">🌍 Global Mix (199)</button>
            <button class="seg-btn ${state.practicePool === 'asia-pacific' ? 'active' : ''}" data-practice-pool="asia-pacific">🌏 Asia &amp; Oceania</button>
            <button class="seg-btn ${state.practicePool === 'americas' ? 'active' : ''}" data-practice-pool="americas">🌎 Americas</button>
            <button class="seg-btn ${state.practicePool === 'africa' ? 'active' : ''}" data-practice-pool="africa">🌍 Africa</button>
            <button class="seg-btn ${state.practicePool === 'europe' ? 'active' : ''}" data-practice-pool="europe">🌍 Europe</button>
            <button class="seg-btn ${state.practicePool === 'middle-east' ? 'active' : ''}" data-practice-pool="middle-east">🏜️ Middle East</button>
            <button class="seg-btn ${state.practicePool === 'twins' ? 'active' : ''}" data-practice-pool="twins">👯 Hardest Twins</button>
            <button class="seg-btn ${state.practicePool === 'day-1' ? 'active' : ''}" data-practice-pool="day-1">📅 Day 1 (${day1Flags})</button>
          </div>

          <div class="seg-group" title="Round clock pace (Relaxed = untimed questions!)">
            <button class="seg-btn ${(meta.timerMode || 'standard') === 'relaxed' ? 'active' : ''}" data-timer-mode="relaxed">🌿 Untimed</button>
            <button class="seg-btn ${(meta.timerMode || 'standard') === 'standard' ? 'active' : ''}" data-timer-mode="standard">⏱ Standard</button>
            <button class="seg-btn ${(meta.timerMode || 'standard') === 'speed' ? 'active' : ''}" data-timer-mode="speed">⚡ Speed</button>
          </div>

          <div class="seg-group" title="Auto-advance delay after you answer">
            <button class="seg-btn ${autoSec === 5 ? 'active' : ''}" data-auto-sec="5">Next 5s</button>
            <button class="seg-btn ${autoSec === 8 ? 'active' : ''}" data-auto-sec="8">8s</button>
            <button class="seg-btn ${autoSec === 0 ? 'active' : ''}" data-auto-sec="0">Manual</button>
          </div>
        </div>

        <div class="sprint-lobby-grid">
          <article class="mode-card">
            <div class="mode-card-ico" style="background:var(--accent-honey-soft);">🔍</div>
            <h3>Mystery Reveal (6 Tiles)</h3>
            <p>A flag starts hidden behind 6 wooden shutters — only 1 corner peeks out! Guess early for huge bonus stars, or reveal extra tiles for clues.</p>
            <button class="btn btn-honey" data-start-game="mystery">Play Mystery Reveal</button>
          </article>

          <article class="mode-card">
            <div class="mode-card-ico" style="background:var(--accent-sage-soft);">🕵️</div>
            <h3>Spot the Odd One Out</h3>
            <p>4 flags appear side-by-side: 3 share a hidden geometric or regional rule, and 1 breaks it! Train true pattern vision across all regions.</p>
            <button class="btn btn-sage" data-start-game="oddone">Play Odd One Out</button>
          </article>

          <article class="mode-card">
            <div class="mode-card-ico" style="background:var(--accent-dusk-soft);">🎏</div>
            <h3>Flag Sequence Rush</h3>
            <p>A ribbon of <strong>${state.sprintLength} global flags</strong> appears side-by-side. Decode them in exact left-to-right order within seconds!</p>
            <div style="display:flex;gap:6px;margin-bottom:6px;">
              ${[2, 3, 4].map(n => `<button class="seg-btn ${state.sprintLength === n ? 'active' : ''}" data-seq-len="${n}" style="border:1px solid var(--border-soft);">${n}-Chain</button>`).join('')}
            </div>
            <button class="btn btn-dusk" data-start-game="sequence">Play Sequence Rush</button>
          </article>

          <article class="mode-card">
            <div class="mode-card-ico" style="background:var(--accent-honey-soft);">🃏</div>
            <h3>Match Pairs (45s)</h3>
            <p>Drag curved arrows from flags to their countries! Refills in shuffled 3-flag waves so every board stays fair, fresh, and genuinely tricky.</p>
            <button class="btn btn-honey" data-start-game="match">Play Match Pairs</button>
          </article>

          <article class="mode-card">
            <div class="mode-card-ico" style="background:var(--accent-coral-soft);">👯</div>
            <h3>Twin Showdown</h3>
            <p>Two nearly-identical lookalikes flash head-to-head across the entire globe (zero repeats!). Spot the right country before the clock runs out — or switch to Untimed.</p>
            <button class="btn btn-coral" data-start-game="twins">Play Twin Showdown</button>
          </article>

          <article class="mode-card">
            <div class="mode-card-ico" style="background:var(--accent-sage-soft);">🎯</div>
            <h3>Global 10-Flag Quiz</h3>
            <p>10 non-repeating flags balanced across Asia, Americas, Oceania, Africa &amp; Europe — finishes with your custom Personality Trait &amp; History Report!</p>
            <button class="btn btn-sage" data-start-game="blitz">Play 10-Flag Quiz</button>
          </article>
        </div>
      `;
    }

    const g = state.activeGame;
    if (g.finished) {
      return renderPracticeEndReport(g);
    }

    const isTimed = g.maxTime > 0;
    const pct = isTimed ? Math.round((g.timeLeft / g.maxTime) * 100) : 100;
    const fm = state.friendsMatch;
    const playerTag = fm && fm.active ? `<span class="hud-pill" style="background:var(--accent-dusk-soft);">👤 ${fm.players[fm.turnIndex]}</span>` : '';
    let bodyHTML = '';

    if (g.mode === 'match') {
      bodyHTML = `
        <p class="text-center muted" style="margin:0 0 10px;font-weight:700;">
          Drag an arrow from a flag to its country name (or tap both boxes)! Shuffled 3-flag wave refills automatically. (<strong>${g.pairsCleared}</strong> matched)
        </p>
        <div class="match-board" data-match-board="practice">
          <svg class="match-arrows-svg" id="match-arrows-svg">
            <defs>
              <marker id="arrow-dusk" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
                <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="var(--accent-dusk)"/>
              </marker>
              <marker id="arrow-sage" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
                <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="var(--accent-sage)"/>
              </marker>
              <marker id="arrow-coral" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
                <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="var(--accent-coral)"/>
              </marker>
            </defs>
            <g class="static-arrows"></g>
            <g class="live-arrow"></g>
          </svg>
          <div class="match-col">
            ${g.leftSlots.map(f => {
              const isCleared = g.clearedCodes.includes(f.code);
              const isSel = !isCleared && g.selectedLeft === f.code;
              const isGood = g.flashGood && g.flashGood[0] === f.code;
              const isWrong = g.wrongPair && g.wrongPair[0] === f.code;
              return `
                <button class="match-tile ${isCleared ? 'matched' : ''} ${isSel ? 'selected' : ''} ${isGood ? 'flash-good' : ''} ${isWrong ? 'wrong' : ''}" data-match-side="left" data-match-code="${f.code}">
                  <div class="match-tile-flag">${VL.renderFlagHTML(f, { hideLabel: true })}</div>
                  <span class="match-peg match-peg-right"></span>
                </button>
              `;
            }).join('')}
          </div>
          <div class="match-col">
            ${g.rightSlots.map(f => {
              const isCleared = g.clearedCodes.includes(f.code);
              const isSel = !isCleared && g.selectedRight === f.code;
              const isGood = g.flashGood && g.flashGood[1] === f.code;
              const isWrong = g.wrongPair && g.wrongPair[1] === f.code;
              return `
                <button class="match-tile ${isCleared ? 'matched' : ''} ${isSel ? 'selected' : ''} ${isGood ? 'flash-good' : ''} ${isWrong ? 'wrong' : ''}" data-match-side="right" data-match-code="${f.code}">
                  <span class="match-peg match-peg-left"></span>
                  ${f.name}
                </button>
              `;
            }).join('')}
          </div>
        </div>
      `;
    } else if (g.mode === 'mystery') {
      const potentialPts = Math.max(8, 34 - g.revealedTiles.length * 4);
      bodyHTML = `
        <p class="text-center muted" style="margin:0 0 6px;font-weight:700;">
          Guess early for <strong>+${potentialPts} pts</strong> — or click any tile to peek! (${g.revealedTiles.length}/6 tiles open)
        </p>
        <div class="mystery-stage">
          ${VL.renderFlagHTML(g.target, { hideLabel: true })}
          <div class="mystery-grid-overlay">
            ${[0, 1, 2, 3, 4, 5].map(idx => {
              const isOpen = g.locked || g.revealedTiles.includes(idx);
              return `<button class="mystery-tile ${isOpen ? 'open' : ''}" data-mystery-tile="${idx}" ${isOpen ? 'disabled' : ''}>?</button>`;
            }).join('')}
          </div>
        </div>
        ${!g.locked && g.revealedTiles.length < 6 ? `
          <div class="text-center" style="margin-bottom:14px;">
            <button class="btn btn-soft btn-sm" id="mystery-reveal-btn">👁 Reveal Another Tile</button>
          </div>
        ` : ''}
        <div class="choices-grid">
          ${g.choices.map((c, idx) => {
            let cls = '';
            const wasWrong = g.wrongPicks.includes(c.code);
            if (g.locked && c.code === g.target.code) cls = 'correct';
            else if (wasWrong) cls = 'wrong';
            return `
              <button class="choice-btn ${cls}" data-mystery-pick="${c.code}" ${g.locked || wasWrong ? 'disabled' : ''}>
                <span class="keycap">${idx + 1}</span>${c.name}
              </button>
            `;
          }).join('')}
        </div>
      `;
    } else if (g.mode === 'oddone') {
      bodyHTML = `
        <h2 class="text-center" style="margin:0 0 6px;">🕵️ Spot the <span style="color:var(--accent-coral);">Odd Flag Out</span>!</h2>
        <p class="text-center muted" style="margin:0 0 12px;font-size:0.9rem;">3 of these flags share a visual or regional rule — tap the 1 that breaks it! (Keys 1–4)</p>
        <div class="flag-choices-grid">
          ${g.puzzle.choices.map((c, idx) => {
            let cls = '';
            if (g.locked) {
              if (c.code === g.puzzle.oddFlag.code) cls = 'correct';
              else if (g.wrongPick === c.code) cls = 'wrong';
            }
            return `
              <button class="flag-choice-card ${cls}" data-oddone-pick="${c.code}" ${g.locked ? 'disabled' : ''}>
                ${VL.renderFlagHTML(c, { hideLabel: true })}
                <div style="margin-top:8px;font-family:'Fredoka',sans-serif;font-size:0.86rem;color:var(--ink-secondary);text-align:center;">
                  <span class="keycap">${idx + 1}</span>${g.locked ? c.name : ''}
                </div>
              </button>
            `;
          }).join('')}
        </div>
      `;
    } else if (g.mode === 'sequence') {
      bodyHTML = `
        <p class="text-center muted" style="margin:0 0 8px;font-weight:700;">
          Tap flag <strong>#${g.stepIndex + 1}</strong> in the sequence from left to right (or press 1–${g.choices.length}):
        </p>
        <div class="sequence-stage">
          ${g.sequence.map((flag, idx) => {
            const cls = idx < g.stepIndex ? 'solved' : (idx === g.stepIndex ? 'current' : '');
            return `
              ${idx > 0 ? '<span class="seq-arrow">→</span>' : ''}
              <div class="seq-slot ${cls}">
                <div class="seq-slot-num">${idx < g.stepIndex ? '✓' : `#${idx + 1}`}</div>
                ${VL.renderFlagHTML(flag, { hideLabel: true })}
                <div class="seq-slot-answer">${idx < g.stepIndex ? flag.name : (g.locked ? flag.name : '···')}</div>
              </div>
            `;
          }).join('')}
        </div>
        <div class="choices-grid">
          ${g.choices.map((c, idx) => `
            <button class="choice-btn" data-seq-pick="${c.code}" ${g.locked ? 'disabled' : ''}>
              <span class="keycap">${idx + 1}</span>${c.name}
            </button>
          `).join('')}
        </div>
      `;
    } else if (g.mode === 'twins') {
      bodyHTML = `
        <h2 class="text-center" style="margin:0 0 6px;">Which one is <span style="color:var(--accent-coral);">${g.target.name}</span>?</h2>
        <p class="text-center muted" style="margin:0 0 12px;font-size:0.9rem;">Press 1 or 2, or tap the matching flag!</p>
        <div class="twin-duel-grid">
          ${g.pair.map((flag, idx) => {
            let cls = '';
            if (g.locked) cls = flag.code === g.target.code ? 'correct' : (g.wrongPick === flag.code ? 'wrong' : '');
            return `
              <button class="twin-pick-btn ${cls}" data-twin-pick="${flag.code}" ${g.locked ? 'disabled' : ''}>
                ${VL.renderFlagHTML(flag, { hideLabel: true })}
                <div style="margin-top:10px;font-family:'Fredoka',sans-serif;font-weight:600;color:var(--ink-primary);">
                  <span class="keycap">${idx + 1}</span>${g.locked ? flag.name : ''}
                </div>
              </button>
            `;
          }).join('')}
        </div>
      `;
    } else {
      bodyHTML = `
        <div class="single-flag-stage">${VL.renderFlagHTML(g.target, { hideLabel: true })}</div>
        <div class="choices-grid">
          ${g.choices.map((c, idx) => {
            let cls = '';
            if (g.locked) {
              if (c.code === g.target.code) cls = 'correct';
              else if (g.wrongPick === c.code) cls = 'wrong';
            }
            return `
              <button class="choice-btn ${cls}" data-blitz-pick="${c.code}" ${g.locked ? 'disabled' : ''}>
                <span class="keycap">${idx + 1}</span>${c.name}
              </button>
            `;
          }).join('')}
        </div>
      `;
    }

    return `
      <div class="arena-card">
        <div class="arena-hud">
          <button class="btn btn-soft btn-sm" id="exit-arena-btn">← Exit</button>
          ${playerTag}
          ${g.mode === 'match'
            ? `<span class="hud-pill">🃏 ${g.pairsCleared} pairs</span>`
            : `<span class="hud-pill">Round ${g.round} / ${g.totalRounds}</span>`}
          <span class="hud-pill streak">🔥 Streak: ${g.streak}</span>
          <span class="hud-pill">⭐ ${g.score} pts</span>
          <span class="hud-pill" id="arena-timer-text">${isTimed ? `${g.timeLeft.toFixed(1)}s` : '🌿 Untimed'}</span>
        </div>
        ${isTimed ? `
          <div class="timer-track">
            <div class="timer-fill ${pct < 25 ? 'low' : ''}" id="arena-timer-fill" style="width:${pct}%"></div>
          </div>
        ` : ''}
        ${bodyHTML}
        ${g.feedback ? `
          <div class="feedback-strip ${g.feedback.type}">
            <span>${g.feedback.text}</span>
            ${g.locked ? renderAutoNextControls('next-round-btn', g.round >= g.totalRounds ? 'See Report' : 'Next', g.allowAutoNext !== false) : ''}
          </div>
        ` : ''}
      </div>
    `;
  }

  // ==================== 3. FLAG STUDIO (INTERACTIVE SHAPE BUILDER) ====================
  const STUDIO_COLORS = [
    { id: 'red',    label: 'Red',      hex: '#CE1126' },
    { id: 'green',  label: 'Green',    hex: '#007A3D' },
    { id: 'white',  label: 'White',    hex: '#FFFFFF' },
    { id: 'black',  label: 'Black',    hex: '#111111' },
    { id: 'blue',   label: 'Blue',     hex: '#0038A8' },
    { id: 'sky',    label: 'Sky Blue', hex: '#4AADD6' },
    { id: 'yellow', label: 'Yellow',   hex: '#FCD116' },
    { id: 'orange', label: 'Orange',   hex: '#FF883E' }
  ];
  const COLOR_HEX = Object.fromEntries(STUDIO_COLORS.map(c => [c.id, c.hex]));

  const STUDIO_MATCHES = [
    { code: 'ae', layout: 'hoist-bar',  s: ['green','white','black'], hoist: 'red',    accent: 'none' },
    { code: 'kw', layout: 'hoist-trap', s: ['green','white','red'],   hoist: 'black',  accent: 'none' },
    { code: 'ps', layout: 'hoist-tri',  s: ['black','white','green'], hoist: 'red',    accent: 'none' },
    { code: 'jo', layout: 'hoist-tri',  s: ['black','white','green'], hoist: 'red',    accent: 'star7-white' },
    { code: 'sd', layout: 'hoist-tri',  s: ['red','white','black'],   hoist: 'green',  accent: 'none' },
    { code: 'ye', layout: 'h3',         s: ['red','white','black'],   hoist: 'none',   accent: 'none' },
    { code: 'bs', layout: 'hoist-tri',  s: ['sky','yellow','sky'],    hoist: 'black',  accent: 'none' },
    { code: 'cz', layout: 'hoist-tri',  s: ['white','red','red'],     hoist: 'blue',   accent: 'none' },
    { code: 'fr', layout: 'v3', s: ['blue','white','red'],    hoist: 'none', accent: 'none' },
    { code: 'it', layout: 'v3', s: ['green','white','red'],   hoist: 'none', accent: 'none' },
    { code: 'ie', layout: 'v3', s: ['green','white','orange'],hoist: 'none', accent: 'none' },
    { code: 'ci', layout: 'v3', s: ['orange','white','green'],hoist: 'none', accent: 'none' },
    { code: 'be', layout: 'v3', s: ['black','yellow','red'],  hoist: 'none', accent: 'none' },
    { code: 'ro', layout: 'v3', s: ['blue','yellow','red'],   hoist: 'none', accent: 'none' },
    { code: 'ng', layout: 'v3', s: ['green','white','green'], hoist: 'none', accent: 'none' },
    { code: 'pe', layout: 'v3', s: ['red','white','red'],     hoist: 'none', accent: 'none' },
    { code: 'ml', layout: 'v3', s: ['green','yellow','red'],  hoist: 'none', accent: 'none' },
    { code: 'gn', layout: 'v3', s: ['red','yellow','green'],  hoist: 'none', accent: 'none' },
    { code: 'sn', layout: 'v3', s: ['green','yellow','red'],  hoist: 'none', accent: 'star5-green' },
    { code: 'cm', layout: 'v3', s: ['green','red','yellow'],  hoist: 'none', accent: 'star5-yellow' },
    { code: 'de', layout: 'h3', s: ['black','red','yellow'],  hoist: 'none', accent: 'none' },
    { code: 'nl', layout: 'h3', s: ['red','white','blue'],    hoist: 'none', accent: 'none' },
    { code: 'lu', layout: 'h3', s: ['red','white','sky'],     hoist: 'none', accent: 'none' },
    { code: 'ru', layout: 'h3', s: ['white','blue','red'],    hoist: 'none', accent: 'none' },
    { code: 'at', layout: 'h3', s: ['red','white','red'],     hoist: 'none', accent: 'none' },
    { code: 'hu', layout: 'h3', s: ['red','white','green'],   hoist: 'none', accent: 'none' },
    { code: 'bg', layout: 'h3', s: ['white','green','red'],   hoist: 'none', accent: 'none' },
    { code: 'ee', layout: 'h3', s: ['blue','black','white'],  hoist: 'none', accent: 'none' },
    { code: 'am', layout: 'h3', s: ['red','blue','orange'],   hoist: 'none', accent: 'none' },
    { code: 'ga', layout: 'h3', s: ['green','yellow','blue'], hoist: 'none', accent: 'none' },
    { code: 'sl', layout: 'h3', s: ['green','white','blue'],  hoist: 'none', accent: 'none' },
    { code: 'gh', layout: 'h3', s: ['red','yellow','green'],  hoist: 'none', accent: 'star5-black' },
    { code: 'bo', layout: 'h3', s: ['red','yellow','green'],  hoist: 'none', accent: 'none' },
    { code: 'lt', layout: 'h3', s: ['yellow','green','red'],  hoist: 'none', accent: 'none' },
    { code: 'mm', layout: 'h3', s: ['yellow','green','red'],  hoist: 'none', accent: 'star5-white' },
    { code: 'dk', layout: 'nordic', s: ['red','white','none'],   hoist: 'none', accent: 'none' },
    { code: 'se', layout: 'nordic', s: ['blue','yellow','none'], hoist: 'none', accent: 'none' },
    { code: 'fi', layout: 'nordic', s: ['white','blue','none'],  hoist: 'none', accent: 'none' },
    { code: 'no', layout: 'nordic', s: ['red','blue','white'],   hoist: 'none', accent: 'none' },
    { code: 'is', layout: 'nordic', s: ['blue','red','white'],   hoist: 'none', accent: 'none' },
    { code: 'jp', layout: 'circle', s: ['white','red','none'],   hoist: 'none', accent: 'none' },
    { code: 'bd', layout: 'circle', s: ['green','red','none'],   hoist: 'none', accent: 'none' },
    { code: 'pw', layout: 'circle', s: ['sky','yellow','none'],  hoist: 'none', accent: 'none' },
    { code: 'vn', layout: 'circle', s: ['red','red','none'],     hoist: 'none', accent: 'star5-yellow' },
    { code: 'so', layout: 'circle', s: ['sky','sky','none'],     hoist: 'none', accent: 'star5-white' },
    { code: 'tr', layout: 'circle', s: ['red','red','none'],     hoist: 'none', accent: 'crescent-white' }
  ];

  const studioState = {
    layout: 'hoist-tri',
    s: ['black', 'white', 'green'],
    hoist: 'red',
    accent: 'none',
    activeSlot: 'hoist',
    challengeTarget: null
  };

  function getStudioRecipe() {
    const c = studioState.s.map(id => COLOR_HEX[id] || '#FFFFFF');
    const hHex = COLOR_HEX[studioState.hoist] || '#CE1126';
    const acc = studioState.accent;

    if (studioState.layout === 'h3') {
      const rec = { type: 'h3', colors: c };
      if (acc === 'star5-black') rec.star = { color: '#111111' };
      if (acc === 'star5-white') rec.star = { color: '#FFFFFF', big: true };
      if (acc === 'star5-yellow') rec.star = { color: '#FCD116' };
      if (acc === 'star5-green') rec.star = { color: '#007A3D' };
      if (acc === 'crescent-white') rec.centerCrescent = '#FFFFFF';
      return rec;
    }
    if (studioState.layout === 'v3') {
      const rec = { type: 'v3', colors: c };
      if (acc === 'star5-green') rec.star = { color: '#007A3D' };
      if (acc === 'star5-yellow') rec.star = { color: '#FCD116' };
      if (acc === 'star5-black') rec.star = { color: '#111111' };
      if (acc === 'star5-white') rec.star = { color: '#FFFFFF' };
      return rec;
    }
    if (studioState.layout === 'hoist-bar') return { type: 'hoist-bar', bar: hHex, stripes: c };
    if (studioState.layout === 'hoist-trap') return { type: 'hoist-trap', trap: hHex, stripes: c };
    if (studioState.layout === 'hoist-tri') {
      const rec = { type: 'hoist-tri', tri: hHex, stripes: c };
      if (acc === 'star7-white') rec.star = { color: '#FFFFFF', points: 7 };
      if (acc === 'star5-white') rec.star = { color: '#FFFFFF', points: 5 };
      if (acc === 'star5-yellow') rec.star = { color: '#FCD116', points: 5 };
      return rec;
    }
    if (studioState.layout === 'nordic') {
      const rec = { type: 'nordic', bg: c[0], cross: c[1] };
      if (studioState.s[2] !== 'none' && studioState.s[2] !== studioState.s[1] && studioState.s[2] !== studioState.s[0]) {
        rec.border = c[2];
      }
      return rec;
    }
    if (studioState.layout === 'circle') {
      if (acc === 'crescent-white') return { type: 'crescent', bg: c[0], color: '#FFFFFF' };
      if (acc === 'star5-yellow' || acc === 'star5-white') {
        return { type: 'solid', bg: c[0], star: { color: acc === 'star5-yellow' ? '#FCD116' : '#FFFFFF', big: true } };
      }
      return { type: 'circle', bg: c[0], circle: c[1], cx: 150, cy: 100, r: 54 };
    }
    return { type: 'h3', colors: c };
  }

  function findStudioMatch() {
    return STUDIO_MATCHES.find(m => {
      if (m.layout !== studioState.layout || m.accent !== studioState.accent) return false;
      if (['hoist-bar', 'hoist-tri', 'hoist-trap'].includes(m.layout)) {
        return m.hoist === studioState.hoist && m.s[0] === studioState.s[0] && m.s[1] === studioState.s[1] && m.s[2] === studioState.s[2];
      }
      if (m.layout === 'nordic') {
        const curBorder = (studioState.s[2] === studioState.s[0] || studioState.s[2] === studioState.s[1]) ? 'none' : studioState.s[2];
        return m.s[0] === studioState.s[0] && m.s[1] === studioState.s[1] && m.s[2] === curBorder;
      }
      if (m.layout === 'circle') {
        if (m.accent !== 'none') return m.s[0] === studioState.s[0];
        return m.s[0] === studioState.s[0] && m.s[1] === studioState.s[1];
      }
      return m.s[0] === studioState.s[0] && m.s[1] === studioState.s[1] && m.s[2] === studioState.s[2];
    });
  }

  function loadStudioPreset(code) {
    const m = STUDIO_MATCHES.find(x => x.code === code);
    if (!m) return;
    studioState.layout = m.layout;
    studioState.s = m.s.slice();
    studioState.hoist = m.hoist === 'none' ? 'red' : m.hoist;
    studioState.accent = m.accent;
    studioState.activeSlot = ['hoist-bar', 'hoist-tri', 'hoist-trap'].includes(m.layout) ? 'hoist' : 's0';
    Sound.snap();
    render();
  }

  function startStudioChallenge() {
    const pool = ['ae','kw','ps','jo','sd','ie','ci','ml','gn','sn','cm','gh','no','is','jp','bd','pw','de','nl','ru','ga','sl','am'];
    studioState.challengeTarget = pool[Math.floor(Math.random() * pool.length)];
    studioState.layout = 'h3';
    studioState.s = ['white', 'white', 'white'];
    studioState.hoist = 'red';
    studioState.accent = 'none';
    studioState.activeSlot = 's0';
    Sound.tap();
    render();
  }

  function renderStudio() {
    const match = findStudioMatch();
    const matchedFlag = match ? FLAG_MAP[match.code] : null;
    const isChallengeWin = studioState.challengeTarget && matchedFlag && matchedFlag.code === studioState.challengeTarget;
    if (isChallengeWin) bumpMastery(matchedFlag.code, 1);

    const hasHoist = ['hoist-bar', 'hoist-tri', 'hoist-trap'].includes(studioState.layout);
    const slotDefs = studioState.layout === 'nordic'
      ? [
          { key: 's0', label: 'Background', col: studioState.s[0] },
          { key: 's1', label: 'Inner Cross', col: studioState.s[1] },
          { key: 's2', label: 'Cross Border', col: studioState.s[2] }
        ]
      : studioState.layout === 'circle'
        ? [
            { key: 's0', label: 'Sky / Field', col: studioState.s[0] },
            { key: 's1', label: 'Center Disc', col: studioState.s[1] }
          ]
        : [
            ...(hasHoist ? [{ key: 'hoist', label: 'Left Shape', col: studioState.hoist }] : []),
            { key: 's0', label: studioState.layout === 'v3' ? 'Left Stripe' : 'Top Stripe', col: studioState.s[0] },
            { key: 's1', label: 'Middle Stripe', col: studioState.s[1] },
            { key: 's2', label: studioState.layout === 'v3' ? 'Right Stripe' : 'Bottom Stripe', col: studioState.s[2] }
          ];

    const currentColorId = studioState.activeSlot === 'hoist'
      ? studioState.hoist
      : studioState.s[Number(studioState.activeSlot.slice(1))];
    const challengeFlag = studioState.challengeTarget ? FLAG_MAP[studioState.challengeTarget] : null;

    return `
      ${renderPageGuide('studio', 'How Flag Studio Works', [
        'Tap any country in the <strong>Pan-Arab</strong> or <strong>Nordic</strong> presets to load its exact shape recipe.',
        'Change <strong>1 shape, color, or star</strong> on the right to see how lookalike countries differ (like Palestine → Jordan!).',
        'Hit <strong>🎯 Build-a-Flag Challenge</strong> to test yourself by assembling flags from memory for +15 ⭐!'
      ])}

      <section class="hero-banner" style="padding:18px 24px;margin-bottom:20px;">
        <div class="hero-copy">
          <h2>🎨 Flag Studio — Build &amp; Compare Lookalikes</h2>
          <p>Snap shapes and colors together like wooden blocks! Tap the <strong>Pan-Arab Presets</strong> below to watch Palestine transform into Jordan, Sudan, Kuwait, and UAE in one click.</p>
        </div>
        <div class="hero-actions">
          ${studioState.challengeTarget
            ? `<button class="btn btn-soft" id="studio-exit-challenge">Free Play</button>
               <button class="btn btn-honey" id="studio-new-challenge">🎲 Next Challenge</button>`
            : `<button class="btn btn-coral" id="studio-new-challenge">🎯 Build-a-Flag Challenge</button>`}
        </div>
      </section>

      ${challengeFlag ? `
        <div class="secret-callout" style="margin-bottom:18px;">
          <div class="secret-ico">${isChallengeWin ? '🎉' : '🎯'}</div>
          <div>
            <h3>${isChallengeWin ? `You built ${challengeFlag.name}! (+15 XP)` : `Challenge: Build ${challengeFlag.name}`}</h3>
            <p>${isChallengeWin ? challengeFlag.cue : `Hint: ${challengeFlag.cue}`}</p>
          </div>
        </div>
      ` : ''}

      <div class="loom-layout">
        <div class="loom-canvas-card">
          <div class="loom-stage-flag">
            <div class="flag-svg-wrap">${VL.renderRecipeSVG(getStudioRecipe())}</div>
          </div>

          <div class="loom-match-banner ${matchedFlag ? 'matched' : ''}">
            ${matchedFlag
              ? `<h3 class="loom-match-title">✨ That’s ${matchedFlag.name}!</h3>
                 <p class="loom-match-cue">${matchedFlag.cue}</p>`
              : `<h3 class="loom-match-title">Custom Pattern</h3>
                 <p class="loom-match-cue">Keep tweaking shapes or colors — or tap a preset below to inspect a real flag!</p>`}
          </div>

          <div style="margin-top:18px;">
            <span class="control-label">🏜️ Pan-Arab Presets (tap to compare!)</span>
            <div class="preset-strip">
              ${['ae','kw','ps','jo','sd','ye'].map(c => `<button class="btn btn-soft btn-sm" data-studio-preset="${c}">${FLAG_MAP[c].name}</button>`).join('')}
            </div>
          </div>

          <div style="margin-top:14px;">
            <span class="control-label">❄️ Nordic &amp; Tricolor Presets</span>
            <div class="preset-strip">
              ${['no','is','dk','se','fi','ie','ci','ml','gn','sn','cm','gh','ga','sl','am','jp','bd','pw'].map(c => `<button class="btn btn-soft btn-sm" data-studio-preset="${c}">${FLAG_MAP[c].name}</button>`).join('')}
            </div>
          </div>
        </div>

        <div class="loom-controls-card">
          <div class="control-group">
            <span class="control-label">1. Choose Flag Shape Block</span>
            <div class="shape-picker">
              ${[
                { id: 'hoist-tri',  ico: '▶️', name: 'Left Triangle' },
                { id: 'hoist-bar',  ico: '▮',  name: 'Left Bar' },
                { id: 'hoist-trap', ico: '⏢',  name: 'Trapezoid' },
                { id: 'h3',         ico: '☰',  name: '3 Horizontal' },
                { id: 'v3',         ico: '|||', name: '3 Vertical' },
                { id: 'nordic',     ico: '☩',  name: 'Nordic Cross' },
                { id: 'circle',     ico: '🔴', name: 'Circle / Field' }
              ].map(sh => `
                <button class="shape-btn ${studioState.layout === sh.id ? 'active' : ''}" data-studio-layout="${sh.id}">
                  <span class="shape-btn-ico">${sh.ico}</span>${sh.name}
                </button>
              `).join('')}
            </div>
          </div>

          <div class="control-group">
            <span class="control-label">2. Tap a Part to Paint</span>
            <div class="stripe-slot-row" style="grid-template-columns:repeat(${Math.min(slotDefs.length, 2)}, 1fr);">
              ${slotDefs.map(sl => `
                <button class="slot-pill ${studioState.activeSlot === sl.key ? 'active' : ''}" data-studio-slot="${sl.key}">
                  <span class="slot-color-dot" style="background:${COLOR_HEX[sl.col] || 'transparent'}"></span>
                  ${sl.label}
                </button>
              `).join('')}
            </div>
            <div class="swatch-row">
              ${STUDIO_COLORS.map(col => `
                <button class="swatch ${currentColorId === col.id ? 'active' : ''}"
                        style="background:${col.hex}"
                        title="${col.label}"
                        data-studio-color="${col.id}"></button>
              `).join('')}
              ${studioState.layout === 'nordic' && studioState.activeSlot === 's2'
                ? `<button class="btn btn-soft btn-sm" data-studio-color="none">No Border</button>` : ''}
            </div>
          </div>

          <div class="control-group" style="margin-bottom:0;">
            <span class="control-label">3. Add a Star or Crescent Emblem</span>
            <div class="preset-strip" style="margin-top:0;">
              ${[
                { id: 'none',           label: 'None' },
                { id: 'star7-white',    label: '✳️ White 7★ (Jordan)' },
                { id: 'star5-white',    label: '⭐ White Star' },
                { id: 'star5-black',    label: '★ Black Star' },
                { id: 'star5-green',    label: '★ Green Star' },
                { id: 'star5-yellow',   label: '⭐ Yellow Star' },
                { id: 'crescent-white', label: '☪️ Crescent & Star' }
              ].map(ac => `
                <button class="btn ${studioState.accent === ac.id ? 'btn-sage' : 'btn-soft'} btn-sm" data-studio-accent="${ac.id}">
                  ${ac.label}
                </button>
              `).join('')}
            </div>
          </div>
        </div>
      </div>
    `;
  }

  // ==================== 4. ALL FLAGS (SEARCHABLE VISUAL GUIDE) ====================
  function renderLibraryBody() {
    if (state.libraryMode === 'tsne' && VL.ClusterMap) {
      return VL.ClusterMap.renderHTML();
    }
    const q = state.libraryQuery.trim().toLowerCase();
    if (q) {
      const baseList = state.libraryFilter === 'un195' ? FLAGS.filter(f => !f.territory) : FLAGS;
      const hits = baseList.filter(f =>
        f.name.toLowerCase().includes(q) ||
        f.cue.toLowerCase().includes(q) ||
        (f.shapes || []).some(s => s.toLowerCase().includes(q)) ||
        FAMILY_MAP[f.family].name.toLowerCase().includes(q)
      );
      const masteryLabels = ['New', 'Seen', 'Familiar', 'Mastered ★'];

      return `
        <p class="muted" style="margin:0 0 14px;font-weight:700;">Found <strong>${hits.length}</strong> ${hits.length === 1 ? 'flag' : 'flags'} matching “${state.libraryQuery}”</p>
        <div class="flag-cards-grid">
          ${hits.map(flag => {
            const lvl = getMastery(flag.code);
            return `
              <article class="flag-card" data-open-flag="${flag.code}">
                ${VL.renderFlagHTML(flag)}
                <div class="flag-card-header">
                  <h4 class="flag-card-name">${flag.name}</h4>
                  <span class="mastery-pip lvl-${lvl}">${masteryLabels[lvl]}</span>
                </div>
                <p class="flag-card-cue">${flag.cue}</p>
                <div class="shape-tags">
                  <span class="shape-tag">${FAMILY_MAP[flag.family].emoji} ${FAMILY_MAP[flag.family].name}</span>
                  ${flag.territory ? '<span class="shape-tag">Territory</span>' : ''}
                </div>
              </article>
            `;
          }).join('')}
        </div>
      `;
    }

    return `
      <div class="family-grid">
        ${FAMILIES.map(fam => {
          const famFlags = state.libraryFilter === 'un195' ? fam.flags.filter(f => !f.territory) : fam.flags;
          const learned = famFlags.filter(f => getMastery(f.code) >= 1).length;
          const pct = Math.round((learned / famFlags.length) * 100);
          const previews = famFlags.slice(0, 5).map(f => VL.renderFlagHTML(f)).join('');
          return `
            <article class="family-card" data-open-family="${fam.id}">
              <div class="family-card-top">
                <div>
                  <span class="family-badge">${fam.emoji} ${famFlags.length} flags</span>
                  <h3 class="family-title">${fam.name}</h3>
                  <p class="family-tagline">${fam.tagline}</p>
                </div>
              </div>
              <div class="family-preview-strip">${previews}</div>
              <div>
                <div style="display:flex;justify-content:space-between;font-size:0.78rem;font-weight:800;color:var(--ink-muted);margin-bottom:5px;">
                  <span>${learned} of ${famFlags.length} explored</span>
                  <span>${pct}%</span>
                </div>
                <div class="progress-bar-track">
                  <div class="progress-bar-fill" style="width:${pct}%"></div>
                </div>
              </div>
            </article>
          `;
        }).join('')}
      </div>
    `;
  }

  function renderLibrary() {
    const unCount = FLAGS.filter(f => !f.territory).length;
    const quickChips = ['triangle', 'star', 'cross', 'crescent', 'maroon', 'sun', 'Bhutan'];
    return `
      <section class="hero-banner" style="padding:18px 24px;margin-bottom:16px;">
        <div class="hero-copy">
          <h2>🌍 World Flag Guide (${FLAGS.length} Flags)</h2>
          <p>Browse all <strong>195 UN countries + 4 territories</strong> as visual families, or explore our interactive <strong>2D t-SNE Similarity Cluster Map</strong>!</p>
        </div>
        <div class="hero-actions">
          <button class="btn ${state.libraryMode === 'tsne' ? 'btn-sage' : 'btn-dusk'} btn-sm" id="toggle-tsne-btn">
            ${state.libraryMode === 'tsne' ? '🃏 Back to Family Cards' : '🌌 Visual Cluster Map (t-SNE)'}
          </button>
          <button class="btn btn-soft btn-sm" id="open-almanac-btn">🤓 Flag Trivia</button>
        </div>
      </section>

      <section class="search-panel">
        <div class="search-wrap">
          <span class="search-ico">🔍</span>
          <input id="library-search-input" class="search-input" type="text"
                 placeholder="Search any of ${FLAGS.length} flags by country, shape, or color (e.g. Bhutan, triangle, maroon)..."
                 value="${state.libraryQuery.replace(/"/g, '&quot;')}" />
          ${state.libraryQuery ? `<button class="search-clear-btn" id="library-search-clear" title="Clear search" aria-label="Clear search">✕</button>` : ''}
        </div>
        <div class="search-chips">
          <span class="muted" style="font-size:0.78rem;font-weight:800;">Try:</span>
          ${quickChips.map(term => `<button class="search-chip" data-search-chip="${term}">${term}</button>`).join('')}
        </div>
      </section>

      ${renderPageGuide('library', 'How to Use the World Flag Guide', [
        'Type in the <strong>search box above</strong> (or tap a quick tag like <em>triangle</em> or <em>maroon</em>) to filter all 199 flags live.',
        'Tap any <strong>Visual Family</strong> card below to read its memory secret and inspect all flags in that group.',
        'Click any single flag to open its <strong>Twin Compare</strong> card and optional <strong>Fun With Flags Lore</strong>.'
      ])}

      <div class="filter-row">
        <div class="seg-group">
          <button class="seg-btn ${state.libraryMode === 'cards' ? 'active' : ''}" data-lib-mode="cards">🃏 Family Cards</button>
          <button class="seg-btn ${state.libraryMode === 'tsne' ? 'active' : ''}" data-lib-mode="tsne">🌌 Visual Cluster Map (t-SNE)</button>
        </div>
        <div class="seg-group">
          <button class="seg-btn ${state.libraryFilter === 'all' ? 'active' : ''}" data-filter="all">All 199 Flags</button>
          <button class="seg-btn ${state.libraryFilter === 'un195' ? 'active' : ''}" data-filter="un195">🇺🇳 ${unCount} UN Countries</button>
        </div>
      </div>
      <div id="library-results">${renderLibraryBody()}</div>
    `;
  }

  // ==================== 4B. FAMILY STUDY CARDS VIEW ====================
  function renderFamilyDetail() {
    const fam = FAMILY_MAP[state.activeFamilyId] || FAMILIES[0];
    const masteryLabels = ['New', 'Seen', 'Familiar', 'Mastered ★'];

    return `
      ${renderPageGuide('family', `Studying ${fam.name}`, [
        'Read the golden <strong>Childlike Secret</strong> box first — it gives you the 1-sentence trick to tell this whole group apart.',
        'Tap any flag card below to compare it side-by-side with its closest <strong>Lookalike Twins</strong>.',
        'When ready, click <strong>▶ Start Guided Lesson</strong> or test your speed with <strong>Match Pairs</strong> or <strong>Sequence Rush</strong>!'
      ])}

      <div class="filter-row">
        <button class="btn btn-soft btn-sm" id="back-to-library">← Back to All Flags</button>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button class="btn btn-sage btn-sm" data-start-lesson="${fam.id}">▶ Start Guided Lesson</button>
          <button class="btn btn-honey btn-sm" data-fam-game="match" data-fam-id="${fam.id}">🃏 Match Pairs</button>
          <button class="btn btn-dusk btn-sm" data-fam-game="sequence" data-fam-id="${fam.id}">🎏 Sequence Rush</button>
          <button class="btn btn-coral btn-sm" data-fam-game="twins" data-fam-id="${fam.id}">👯 Twin Showdown</button>
        </div>
      </div>

      <div class="hero-banner" style="padding:20px 24px;margin-bottom:16px;">
        <div class="hero-copy">
          <span class="family-badge" style="margin-bottom:6px;">${fam.emoji} ${fam.flags.length} flags in this family</span>
          <h2>${fam.name}</h2>
          <p>${fam.tagline}</p>
        </div>
      </div>

      <div class="secret-callout">
        <div class="secret-ico">💡</div>
        <div>
          <h3>The Childlike Secret for ${fam.name}</h3>
          <p>${fam.secret}</p>
        </div>
      </div>

      ${FAMILY_LORE[fam.id] ? `
        <details class="lore-drawer">
          <summary><span>🤓 Fun With Flags · History &amp; Design Theory behind ${fam.name}</span></summary>
          <div class="lore-drawer-body">${FAMILY_LORE[fam.id]}</div>
        </details>
      ` : ''}

      <div class="flag-cards-grid">
        ${fam.flags.map(flag => {
          const lvl = getMastery(flag.code);
          return `
            <article class="flag-card" data-open-flag="${flag.code}">
              ${VL.renderFlagHTML(flag)}
              <div class="flag-card-header">
                <h4 class="flag-card-name">${flag.name}</h4>
                <span class="mastery-pip lvl-${lvl}">${masteryLabels[lvl]}</span>
              </div>
              <p class="flag-card-cue">${flag.cue}</p>
              <div class="shape-tags">
                ${(flag.shapes || []).map(s => `<span class="shape-tag">${s}</span>`).join('')}
                ${flag.territory ? '<span class="shape-tag">Territory</span>' : ''}
              </div>
            </article>
          `;
        }).join('')}
      </div>
    `;
  }

  // ==================== FLAG STORY & TWIN MODAL ====================
  function openFlagModal(code) {
    const flag = FLAG_MAP[code];
    if (!flag) return;
    Sound.tap();
    if (getMastery(code) === 0) bumpMastery(code, 1);

    const twins = (flag.twins || []).map(c => FLAG_MAP[c]).filter(Boolean);
    const modal = document.getElementById('flag-modal');
    const content = document.getElementById('flag-modal-content');

    content.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;">
        <span class="family-badge">${FAMILY_MAP[flag.family].emoji} ${FAMILY_MAP[flag.family].name}${flag.territory ? ' · Territory' : ''}</span>
        <button class="icon-btn" id="close-modal-btn" aria-label="Close">✕</button>
      </div>
      <div style="max-width:300px;margin:0 auto 16px;">
        ${VL.renderFlagHTML(flag)}
      </div>
      <h2 class="text-center" style="margin:0 0 8px;">${flag.name}</h2>
      <div class="secret-callout" style="margin-bottom:14px;">
        <div class="secret-ico">✨</div>
        <div>
          <h3>Memory Story</h3>
          <p>${flag.cue}</p>
        </div>
      </div>
      ${(FLAG_LORE[flag.code] || FAMILY_LORE[flag.family]) ? `
        <details class="lore-drawer">
          <summary><span>🤓 Fun With Flags · Vexillology Lore</span></summary>
          <div class="lore-drawer-body">
            ${FLAG_LORE[flag.code] ? `<p style="margin:0 0 8px;">${FLAG_LORE[flag.code]}</p>` : ''}
            ${FAMILY_LORE[flag.family] ? `<p style="margin:0;opacity:0.9;"><strong>Family heritage:</strong> ${FAMILY_LORE[flag.family]}</p>` : ''}
          </div>
        </details>
      ` : ''}
      <div class="shape-tags" style="justify-content:center;margin-bottom:16px;">
        ${(flag.shapes || []).map(s => `<span class="shape-tag">${s}</span>`).join('')}
      </div>
      ${twins.length ? `
        <div>
          <strong style="font-size:0.86rem;color:var(--ink-secondary);">👀 Compare with Lookalike Twins (tap to swap):</strong>
          <div class="twins-strip">
            ${twins.map(t => `
              <div class="twin-mini" data-modal-flag="${t.code}">
                ${VL.renderFlagHTML(t)}
                <div class="twin-mini-name">${t.name}</div>
              </div>
            `).join('')}
          </div>
        </div>
      ` : ''}
      <div style="display:flex;justify-content:center;gap:10px;margin-top:20px;">
        <button class="btn btn-sage" id="mark-mastered-btn" data-code="${flag.code}">
          ${getMastery(flag.code) >= 3 ? '★ Mastered!' : '✓ Got It! (+Mastery)'}
        </button>
        <button class="btn btn-soft" id="close-modal-btn-2">Close</button>
      </div>
    `;

    modal.classList.remove('hidden');

    content.querySelectorAll('#close-modal-btn, #close-modal-btn-2').forEach(b => { b.onclick = closeFlagModal; });
    content.querySelectorAll('[data-modal-flag]').forEach(el => {
      el.onclick = () => openFlagModal(el.dataset.modalFlag);
    });
    const masterBtn = content.querySelector('#mark-mastered-btn');
    if (masterBtn) {
      masterBtn.onclick = () => {
        bumpMastery(flag.code, 2);
        addXP(5);
        Sound.correct(3);
        closeFlagModal();
        if (state.view === 'family' || state.view === 'library') render();
      };
    }
  }

  function closeFlagModal() {
    document.getElementById('flag-modal').classList.add('hidden');
  }

  // ==================== DEDICATED FLAG TRIVIA VIEW ====================
  function buildFlagTriviaTabHTML(tab) {
    if (tab === 'math') {
      return `
        <p class="muted" style="font-size:0.86rem;margin:12px 0 0;">Flags built on real geometry, Golden Ratio proportions, celestial maps &amp; optical physics (tap any flag to inspect!):</p>
        <div class="almanac-list">
          ${(Trivia ? Trivia.MATH_FLAGS : []).map(m => `
            <div class="oddity-row" data-almanac-flag="${m.code}">
              <div class="oddity-flag">${VL.renderFlagHTML(m.code)}</div>
              <div>
                <h4 style="margin:0 0 3px;font-size:0.95rem;">${m.title}</h4>
                <p style="margin:0;font-size:0.83rem;color:var(--ink-secondary);line-height:1.4;">${m.detail}</p>
                ${m.source ? `<p class="citation-line" onclick="event.stopPropagation()">📚 <a href="${m.source.url}" target="_blank" rel="noopener noreferrer">${m.source.label}</a></p>` : ''}
              </div>
            </div>
          `).join('')}
        </div>
      `;
    }
    if (tab === 'people') {
      return `
        <p class="muted" style="font-size:0.86rem;margin:12px 0 0;">Meet the famous vexillologists, historians, and 17-year-olds behind iconic world flags:</p>
        <div class="almanac-list">
          ${(Trivia ? Trivia.VEXILLOLOGISTS : []).map(v => `
            <div class="almanac-item">
              <h4>🎓 ${v.name} <span class="family-badge" style="margin-left:6px;">${v.badge}</span></h4>
              <p>${v.story}</p>
              ${v.source ? `<p class="citation-line">📚 Source: <a href="${v.source.url}" target="_blank" rel="noopener noreferrer">${v.source.label}</a></p>` : ''}
            </div>
          `).join('')}
        </div>
      `;
    }
    if (tab === 'rules') {
      return `
        <p class="muted" style="font-size:0.86rem;margin:12px 0 0;">NAVA’s 5 Principles of <em>Good Flag, Bad Flag</em> + core flag anatomy terms:</p>
        <div class="almanac-list">
          ${ALMANAC.principles.map(p => `
            <div class="almanac-item">
              <h4>${p.num}. ${p.title}</h4>
              <p>${p.desc}</p>
            </div>
          `).join('')}
          ${ALMANAC.glossary.map(g => `
            <div class="almanac-item">
              <h4>📌 ${g.term}</h4>
              <p>${g.def}</p>
            </div>
          `).join('')}
        </div>
      `;
    }
    return `
      <p class="muted" style="font-size:0.86rem;margin:12px 0 0;">Wild real-world flag quirks &amp; pattern trivia (tap any row to inspect the flag!):</p>
      <div class="almanac-list">
        ${ALMANAC.oddities.map(o => `
          <div class="oddity-row" data-almanac-flag="${o.code}">
            <div class="oddity-flag">${VL.renderFlagHTML(o.code)}</div>
            <div>
              <h4 style="margin:0 0 3px;font-size:0.95rem;">${o.title}</h4>
              <p style="margin:0;font-size:0.83rem;color:var(--ink-secondary);line-height:1.4;">${o.fact}</p>
            </div>
          </div>
        `).join('')}
      </div>
    `;
  }

  function renderTrivia() {
    if (!state.dailyTrivia && Trivia) {
      state.dailyTrivia = { q: Trivia.getDailyTrivia(todayStr()), picked: null };
    }
    const dykFact = Trivia ? Trivia.getDailyDidYouKnow(todayStr()) : null;
    const dt = state.dailyTrivia;
    const tab = state.triviaTab || 'math';

    return `
      <section class="trivia-hero">
        <div class="trivia-hero-copy">
          <span class="family-badge">🤓 Deep Dive for the Ultimate Flag Nerds</span>
          <h2>💡 Fun With Flags · Flag Trivia</h2>
          <p>
            Test yourself on <strong>${Trivia ? Trivia.TOTAL_BANK_ESTIMATE.toLocaleString() : '1,600'}+ trivia questions</strong>,
            mathematical flag geometry, famous vexillologists, and unusual world flag stories — all with inline sources.
          </p>
        </div>
        <figure class="fwf-banner trivia-hero-art">
          <div class="fwf-banner-media">
            <img src="assets/fun-with-flags.jpg" alt="Fun With Flags studio illustration inspired by Sheldon and Amy" />
            <span class="fwf-rec-pill" aria-hidden="true">● REC</span>
          </div>
          <figcaption>🎬 Now recording: inspired by Sheldon &amp; Amy’s <em>Fun With Flags</em>!</figcaption>
        </figure>
      </section>

      ${dykFact && dt ? `
        <section class="dyk-card">
          <div class="pace-card-top" style="margin-bottom:12px;">
            <h3>💡 Did You Know? · Daily Flag Trivia (${Trivia.TOTAL_BANK_ESTIMATE.toLocaleString()}+ Questions)</h3>
            <button class="btn btn-soft btn-sm" id="dyk-next-trivia">🎲 Random Trivia</button>
          </div>
          <div class="dyk-grid">
            <div class="dyk-fact-box">
              <span class="family-badge" style="margin-bottom:6px;background:var(--bg-card);">${dykFact.tag}</span>
              <h4 style="margin:2px 0 6px;font-size:1.02rem;">${dykFact.title}</h4>
              <p style="margin:0;font-size:0.86rem;line-height:1.48;color:var(--ink-primary);">${dykFact.body}</p>
              ${dykFact.source ? `<p class="citation-line">📚 Source: <a href="${dykFact.source.url}" target="_blank" rel="noopener noreferrer">${dykFact.source.label}</a></p>` : ''}
              ${dykFact.code ? `<button class="btn btn-soft btn-sm" style="margin-top:8px;" data-open-flag="${dykFact.code}">👀 Inspect Flag</button>` : ''}
            </div>
            <div class="dyk-trivia-box">
              <span class="family-badge" style="margin-bottom:6px;">${dt.q.isDaily ? '📅 Today’s Trivia (+10 ⭐)' : `🎲 ${dt.q.category}`}</span>
              <p style="margin:2px 0 8px;font-weight:800;font-size:0.9rem;line-height:1.4;">${dt.q.question}</p>
              <div class="dyk-choices">
                ${dt.q.choices.map(ch => {
                  let cls = '';
                  if (dt.picked) {
                    if (ch === dt.q.answer) cls = 'correct';
                    else if (ch === dt.picked) cls = 'wrong';
                  }
                  return `<button class="dyk-choice-btn ${cls}" data-dyk-pick="${ch.replace(/"/g, '&quot;')}" ${dt.picked ? 'disabled' : ''}>${ch}</button>`;
                }).join('')}
              </div>
              ${dt.picked ? `
                <p style="margin:10px 0 0;font-size:0.82rem;color:var(--ink-secondary);line-height:1.42;">
                  <strong>${dt.picked === dt.q.answer ? '✓ Correct!' : `Answer: ${dt.q.answer}.`}</strong> ${dt.q.fact}
                </p>
                ${dt.q.source ? `<p class="citation-line">📚 Source: <a href="${dt.q.source.url}" target="_blank" rel="noopener noreferrer">${dt.q.source.label}</a></p>` : ''}
              ` : ''}
            </div>
          </div>
        </section>
      ` : ''}

      <section class="dyk-card">
        <div class="seg-group" style="width:100%;flex-wrap:wrap;">
          <button class="seg-btn ${tab === 'math' ? 'active' : ''}" data-page-trivia-tab="math" style="flex:1;">📐 Math Flags</button>
          <button class="seg-btn ${tab === 'people' ? 'active' : ''}" data-page-trivia-tab="people" style="flex:1;">🎓 Vexillologists</button>
          <button class="seg-btn ${tab === 'oddities' ? 'active' : ''}" data-page-trivia-tab="oddities" style="flex:1;">✨ Oddities</button>
          <button class="seg-btn ${tab === 'rules' ? 'active' : ''}" data-page-trivia-tab="rules" style="flex:1;">📖 Rules &amp; Terms</button>
        </div>
        ${buildFlagTriviaTabHTML(tab)}
      </section>
    `;
  }

  // ==================== OPTIONAL FLAG TRIVIA MODAL ====================
  function openAlmanacModal(activeTab) {
    const tab = activeTab || 'math';
    const modal = document.getElementById('flag-modal');
    const content = document.getElementById('flag-modal-content');
    Sound.tap();
    const bodyHTML = buildFlagTriviaTabHTML(tab);

    content.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
        <div>
          <span class="family-badge">🤓 Deep Dive for the Ultimate Flag Nerds</span>
          <h2 style="margin:4px 0 0;">Flag Trivia</h2>
        </div>
        <button class="icon-btn" id="close-modal-btn" aria-label="Close">✕</button>
      </div>

      <figure class="fwf-banner">
        <div class="fwf-banner-media">
          <img src="assets/fun-with-flags.jpg" alt="Fun With Flags studio illustration inspired by Sheldon and Amy" />
          <span class="fwf-rec-pill" aria-hidden="true">● REC</span>
        </div>
        <figcaption>🎬 Now recording: inspired by Sheldon &amp; Amy’s <em>Fun With Flags</em>!</figcaption>
      </figure>

      <div class="seg-group" style="width:100%;flex-wrap:wrap;">
        <button class="seg-btn ${tab === 'math' ? 'active' : ''}" data-almanac-tab="math" style="flex:1;">📐 Math Flags</button>
        <button class="seg-btn ${tab === 'people' ? 'active' : ''}" data-almanac-tab="people" style="flex:1;">🎓 Vexillologists</button>
        <button class="seg-btn ${tab === 'oddities' ? 'active' : ''}" data-almanac-tab="oddities" style="flex:1;">✨ Oddities</button>
        <button class="seg-btn ${tab === 'rules' ? 'active' : ''}" data-almanac-tab="rules" style="flex:1;">📖 Rules &amp; Terms</button>
      </div>

      ${bodyHTML}
    `;

    modal.classList.remove('hidden');
    content.querySelector('#close-modal-btn').onclick = closeFlagModal;
    content.querySelectorAll('[data-almanac-tab]').forEach(btn => {
      btn.onclick = () => openAlmanacModal(btn.dataset.almanacTab);
    });
    content.querySelectorAll('[data-almanac-flag]').forEach(row => {
      row.onclick = () => openFlagModal(row.dataset.almanacFlag);
    });
  }

  // ==================== PLAY WITH FRIENDS & GROUP ROOMS MODAL ====================
  function openFriendsModal(activeTab, statusMsg) {
    const tab = activeTab || 'local';
    const modal = document.getElementById('flag-modal');
    const content = document.getElementById('flag-modal-content');
    const hasCF = Auth && Auth.isCloudflare();
    const curUser = Auth && Auth.getUser();
    const defaultName = (curUser && curUser.profile && curUser.profile.name) || (curUser && curUser.email ? curUser.email.split('@')[0] : 'Player 1');

    let bodyHTML = '';
    if (tab === 'local') {
      bodyHTML = `
        <p class="muted" style="font-size:0.86rem;margin:12px 0;">
          Pass-and-Play on one device! Every friend plays the <strong>exact same 6 globally-varied flags</strong>, then see the Group Podium &amp; Personality Traits!
        </p>
        <form class="auth-form" id="friends-local-form">
          <label class="control-label" style="margin-bottom:-6px;">Friend Names (2–4 players, comma-separated)</label>
          <input class="auth-input" id="friends-names" type="text" value="${defaultName}, Friend 2" required />
          <label class="control-label" style="margin-bottom:-6px;">Game Mode</label>
          <select class="auth-input" id="friends-mode">
            <option value="blitz">🎯 Global Flag Quiz (6 flags)</option>
            <option value="mystery">🔍 Mystery Reveal 6-Tile (6 flags)</option>
            <option value="oddone">🕵️ Spot the Odd One Out (6 puzzles)</option>
            <option value="twins">👯 Twin Showdown (6 duels)</option>
          </select>
          <button class="btn btn-sage" type="submit">▶ Start Group Showdown!</button>
        </form>
      `;
    } else if (tab === 'link') {
      bodyHTML = `
        <p class="muted" style="font-size:0.86rem;margin:12px 0;">
          Play solo first, then share a <strong>Seeded Group Challenge Link</strong> via text/WhatsApp/Discord! Every friend who opens your link gets the <strong>exact same flags</strong> and races to beat your score — works on GitHub Pages with zero backend!
        </p>
        <form class="auth-form" id="friends-link-form">
          <input class="auth-input" id="challenger-name" type="text" value="${defaultName}" placeholder="Your display name" required />
          <select class="auth-input" id="challenger-mode">
            <option value="blitz">🎯 Global 10-Flag Quiz</option>
            <option value="mystery">🔍 Mystery Reveal (6 Tiles)</option>
            <option value="oddone">🕵️ Spot the Odd One Out</option>
          </select>
          <button class="btn btn-dusk" type="submit">▶ Play &amp; Generate Friend Challenge Link</button>
        </form>
      `;
    } else {
      bodyHTML = `
        <p class="muted" style="font-size:0.86rem;margin:12px 0;">
          ${hasCF
            ? '☁️ <strong>Cloudflare R2 Live Rooms Active!</strong> Create a 6-character room code or join a friend’s room for a live synced group leaderboard.'
            : 'Ready for <strong>Cloudflare Workers + R2 (10 GB free!)</strong>. Once you deploy <code>cloudflare/worker.js</code> and paste its URL in <code>js/config.js</code>, live 6-character rooms activate here automatically!'}
        </p>
        <form class="auth-form" id="friends-live-create">
          <input class="auth-input" id="live-host-name" type="text" value="${defaultName}" placeholder="Your name" required />
          <select class="auth-input" id="live-mode">
            <option value="blitz">🎯 Global 10-Flag Quiz</option>
            <option value="mystery">🔍 Mystery Reveal</option>
            <option value="oddone">🕵️ Odd One Out</option>
          </select>
          <button class="btn btn-sage" type="submit" ${hasCF ? '' : 'disabled'}>☁️ Create Live Room Code</button>
        </form>
        <hr style="border:none;border-top:1px dashed var(--border-strong);margin:14px 0;"/>
        <form class="auth-form" id="friends-live-join" style="margin-top:0;">
          <input class="auth-input" id="live-join-code" type="text" placeholder="Enter 6-char Room Code (e.g. K7M9PQ)" maxlength="8" />
          <button class="btn btn-dusk" type="submit" ${hasCF ? '' : 'disabled'}>→ Join Live Room</button>
        </form>
      `;
    }

    content.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
        <div>
          <span class="family-badge">🤝 Multiplayer &amp; Groups</span>
          <h2 style="margin:4px 0 0;">Play With Friends</h2>
        </div>
        <button class="icon-btn" id="close-modal-btn" aria-label="Close">✕</button>
      </div>

      <div class="seg-group" style="width:100%;">
        <button class="seg-btn ${tab === 'local' ? 'active' : ''}" data-friends-tab="local" style="flex:1;">📱 2–4P Duel</button>
        <button class="seg-btn ${tab === 'link' ? 'active' : ''}" data-friends-tab="link" style="flex:1;">🔗 Challenge Link</button>
        <button class="seg-btn ${tab === 'live' ? 'active' : ''}" data-friends-tab="live" style="flex:1;">☁️ Live Room</button>
      </div>

      ${statusMsg ? `<div class="${statusMsg.type === 'err' ? 'auth-error' : 'auth-success'}" style="margin-top:12px;">${statusMsg.text}</div>` : ''}
      ${bodyHTML}
    `;

    modal.classList.remove('hidden');
    content.querySelector('#close-modal-btn').onclick = closeFlagModal;
    content.querySelectorAll('[data-friends-tab]').forEach(btn => {
      btn.onclick = () => openFriendsModal(btn.dataset.friendsTab);
    });

    const localForm = content.querySelector('#friends-local-form');
    if (localForm) {
      localForm.onsubmit = (e) => {
        e.preventDefault();
        const raw = content.querySelector('#friends-names').value;
        const players = raw.split(',').map(s => s.trim()).filter(Boolean).slice(0, 4);
        if (players.length < 2) {
          openFriendsModal('local', { type: 'err', text: 'Enter at least 2 names separated by a comma (e.g. Alex, Sam).' });
          return;
        }
        const mode = content.querySelector('#friends-mode').value;
        const seed = `DUEL-${Date.now().toString(36).toUpperCase()}`;
        state.friendsMatch = {
          active: true,
          type: 'local',
          players,
          turnIndex: 0,
          mode,
          poolId: state.practicePool || 'all',
          seed,
          totalRounds: 6,
          results: []
        };
        closeFlagModal();
        startPracticeGame(mode, state.friendsMatch.poolId, { seed, totalRounds: 6 });
      };
    }

    const linkForm = content.querySelector('#friends-link-form');
    if (linkForm) {
      linkForm.onsubmit = (e) => {
        e.preventDefault();
        const hostName = content.querySelector('#challenger-name').value.trim() || 'Host';
        const mode = content.querySelector('#challenger-mode').value;
        const seed = `CHAL-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
        state.friendsMatch = {
          active: true,
          type: 'host-link',
          players: [hostName],
          turnIndex: 0,
          hostName,
          hostScore: null,
          mode,
          poolId: state.practicePool || 'all',
          seed,
          results: []
        };
        closeFlagModal();
        startPracticeGame(mode, state.friendsMatch.poolId, { seed });
      };
    }

    const liveCreate = content.querySelector('#friends-live-create');
    if (liveCreate && hasCF) {
      liveCreate.onsubmit = async (e) => {
        e.preventDefault();
        const hostName = content.querySelector('#live-host-name').value.trim() || 'Host';
        const mode = content.querySelector('#live-mode').value;
        try {
          const room = await Auth.createLiveRoom({ mode, pool: state.practicePool || 'all', hostName });
          state.friendsMatch = {
            active: true,
            type: 'live',
            liveRoomCode: room.code,
            liveLeaderboard: room.scores || [],
            players: [hostName],
            turnIndex: 0,
            mode: room.mode,
            poolId: room.pool,
            seed: room.seed,
            results: []
          };
          closeFlagModal();
          showRewardToast(`☁️ Room ${room.code} Created!`);
          startPracticeGame(room.mode, room.pool, { seed: room.seed });
        } catch (err) {
          openFriendsModal('live', { type: 'err', text: err.message });
        }
      };
    }

    const liveJoin = content.querySelector('#friends-live-join');
    if (liveJoin && hasCF) {
      liveJoin.onsubmit = async (e) => {
        e.preventDefault();
        const code = content.querySelector('#live-join-code').value.trim().toUpperCase();
        const playerName = content.querySelector('#live-host-name').value.trim() || defaultName;
        if (!code) return;
        try {
          const room = await Auth.fetchLiveRoom(code);
          state.friendsMatch = {
            active: true,
            type: 'live',
            liveRoomCode: room.code,
            liveLeaderboard: room.scores || [],
            players: [playerName],
            turnIndex: 0,
            mode: room.mode,
            poolId: room.pool,
            seed: room.seed,
            results: []
          };
          closeFlagModal();
          showRewardToast(`☁️ Joined Room ${room.code}!`);
          startPracticeGame(room.mode, room.pool, { seed: room.seed });
        } catch (err) {
          openFriendsModal('live', { type: 'err', text: err.message });
        }
      };
    }
  }

  // ==================== EMAIL SIGN-UP / LOGIN / ACCOUNT MODAL ====================
  function openAccountModal(mode, statusMsg) {
    const modal = document.getElementById('flag-modal');
    const content = document.getElementById('flag-modal-content');
    const user = Auth ? Auth.getUser() : null;
    const isCloud = Auth && Auth.isCloud();
    const tab = mode || 'signin';

    if (user) {
      const explored = FLAGS.filter(f => getMastery(f.code) >= 1).length;
      const mastered = FLAGS.filter(f => getMastery(f.code) >= 2).length;
      content.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;">
          <span class="sync-badge ${isCloud ? 'cloud' : ''}">
            ${isCloud ? '☁️ Cloud Sync Active' : '💾 Local Profile Mode'}
          </span>
          <button class="icon-btn" id="close-modal-btn" aria-label="Close">✕</button>
        </div>

        <h2 style="margin:0 0 4px;">Welcome back!</h2>
        <p class="muted" style="margin:0 0 16px;font-weight:700;">${user.email}</p>

        <div style="display:flex;gap:10px;flex-wrap:wrap;margin-bottom:16px;">
          <span class="hud-pill streak">⭐ ${meta.xp || 0} Stars</span>
          <span class="hud-pill">🔥 ${meta.streak || 1}d Streak</span>
          <span class="hud-pill">🌍 ${explored} / ${FLAGS.length} Explored</span>
          <span class="hud-pill">★ ${mastered} Familiar</span>
        </div>

        ${statusMsg ? `<div class="${statusMsg.type === 'err' ? 'auth-error' : 'auth-success'}" style="margin-bottom:14px;">${statusMsg.text}</div>` : ''}

        <p class="muted" style="font-size:0.84rem;line-height:1.48;margin:0 0 16px;">
          ${isCloud
            ? 'Your stars, streaks, pace plan, and mastery sync automatically to the cloud whenever you play.'
            : 'Your progress is saved under this email profile on this browser. To sync automatically across phones &amp; laptops, connect a free Supabase key in <code>js/config.js</code> — or use Transfer Save Code below!'}
        </p>

        <div class="consent-account-box">
          <div>
            <strong style="font-size:0.88rem;">📊 Share Usage Patterns</strong>
            <p class="muted" style="margin:2px 0 0;font-size:0.78rem;">
              ${meta.analyticsConsent === true
                ? 'Enabled — thank you for helping us spot tricky flags &amp; improve FlagCraft!'
                : 'Off — no usage analytics are sent from your browser.'}
            </p>
          </div>
          <button class="btn btn-soft btn-sm" id="toggle-consent-btn">
            ${meta.analyticsConsent === true ? 'Turn Off' : 'Turn On'}
          </button>
        </div>

        ${Auth && Auth.isAdmin && Auth.isAdmin() ? `
          <div style="margin-bottom:14px;">
            <a class="btn btn-dusk btn-sm" href="creator.html" style="width:100%;text-align:center;text-decoration:none;display:inline-flex;justify-content:center;">
              📊 Open Creator Dashboard (Users, Insights &amp; Issues) →
            </a>
          </div>
        ` : ''}

        <details class="lore-drawer" style="margin-bottom:16px;">
          <summary><span>🔄 Transfer Progress Across Devices (Save Code)</span></summary>
          <div class="lore-drawer-body">
            <div style="display:flex;gap:8px;margin-bottom:10px;flex-wrap:wrap;">
              <button class="btn btn-soft btn-sm" id="copy-save-code-btn">📋 Copy My Save Code</button>
            </div>
            <textarea id="import-save-input" class="auth-input" rows="2" placeholder="Paste a Save Code from another device here..."></textarea>
            <button class="btn btn-dusk btn-sm" id="import-save-code-btn" style="margin-top:8px;">Import Save Code</button>
          </div>
        </details>

        <div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;">
          <button class="btn btn-coral btn-sm" id="auth-signout-btn">Sign Out</button>
          <button class="btn btn-soft btn-sm" id="close-modal-btn-2">Done</button>
        </div>
      `;

      modal.classList.remove('hidden');
      content.querySelectorAll('#close-modal-btn, #close-modal-btn-2').forEach(b => { b.onclick = closeFlagModal; });
      content.querySelector('#auth-signout-btn').onclick = () => {
        Auth.signOut();
        updateAccountPill();
        Sound.tap();
        closeFlagModal();
      };
      const toggleConsentBtn = content.querySelector('#toggle-consent-btn');
      if (toggleConsentBtn) {
        toggleConsentBtn.onclick = () => {
          meta.analyticsConsent = meta.analyticsConsent !== true;
          if (Telemetry) Telemetry.setEnabled(meta.analyticsConsent === true);
          saveMeta();
          Sound.tap();
          openAccountModal('profile', {
            type: 'ok',
            text: meta.analyticsConsent ? 'Usage pattern sharing enabled — thank you!' : 'Usage pattern sharing turned off.'
          });
        };
      }
      content.querySelector('#copy-save-code-btn').onclick = () => {
        const code = Auth.exportSaveCode({ progress, meta });
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(code).then(() => {
            openAccountModal('profile', { type: 'ok', text: 'Save code copied to clipboard! Paste it on any other device.' });
          }).catch(() => {
            openAccountModal('profile', { type: 'ok', text: `Save Code: ${code.slice(0, 42)}…` });
          });
        }
      };
      content.querySelector('#import-save-code-btn').onclick = () => {
        try {
          const val = content.querySelector('#import-save-input').value;
          const imported = Auth.importSaveCode(val);
          applyLoadedAccountData(imported);
          syncAccountIfSignedIn();
          Sound.celebrate();
          openAccountModal('profile', { type: 'ok', text: 'Progress imported successfully!' });
          render();
        } catch (err) {
          openAccountModal('profile', { type: 'err', text: err.message });
        }
      };
      return;
    }

    // Signed-out Sign In / Sign Up View
    content.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
        <span class="sync-badge ${isCloud ? 'cloud' : ''}">
          ${isCloud ? '☁️ Cloud Account' : '💾 Email Profile'}
        </span>
        <button class="icon-btn" id="close-modal-btn" aria-label="Close">✕</button>
      </div>

      <h2 style="margin:0 0 6px;">${tab === 'signup' ? 'Create Your Flag Account' : 'Sign In to FlagCraft'}</h2>
      <p class="muted" style="margin:0 0 14px;font-size:0.88rem;">
        ${tab === 'signup'
          ? 'Save your stars, streak, study pace, and mastered flags with your email. Your current guest progress will be kept automatically!'
          : 'Welcome back! Enter your email and password to load your saved progress.'}
      </p>

      <div class="seg-group" style="width:100%;">
        <button class="seg-btn ${tab === 'signin' ? 'active' : ''}" data-auth-tab="signin" style="flex:1;">Sign In</button>
        <button class="seg-btn ${tab === 'signup' ? 'active' : ''}" data-auth-tab="signup" style="flex:1;">Sign Up</button>
      </div>

      ${statusMsg ? `<div class="${statusMsg.type === 'err' ? 'auth-error' : 'auth-success'}" style="margin-top:12px;">${statusMsg.text}</div>` : ''}

      <form class="auth-form" id="auth-form">
        ${tab === 'signup' ? `
          <input class="auth-input" id="auth-name" type="text" placeholder="Display name (optional, for friend leaderboards)" maxlength="40" />
          <input class="auth-input" id="auth-country" type="text" placeholder="Home country / region (optional)" maxlength="40" />
        ` : ''}
        <input class="auth-input" id="auth-email" type="email" required placeholder="you@example.com" autocomplete="email" />
        <input class="auth-input" id="auth-password" type="password" required minlength="6" placeholder="Password (min. 6 characters)" autocomplete="${tab === 'signup' ? 'new-password' : 'current-password'}" />
        <button class="btn btn-sage" type="submit" id="auth-submit-btn">
          ${tab === 'signup' ? '✨ Create Account & Save Progress' : '→ Sign In'}
        </button>
      </form>

      <p class="muted text-center" style="font-size:0.78rem;margin:14px 0 0;">
        ${isCloud
          ? `Connected to <strong>${Auth.backendLabel()}</strong> with automatic cross-device sync.`
          : 'Playing locally: accounts save on this browser (connect free <strong>Cloudflare R2</strong> in <code>js/config.js</code> for cloud sync &amp; live multiplayer rooms).'}
      </p>
    `;

    modal.classList.remove('hidden');
    content.querySelector('#close-modal-btn').onclick = closeFlagModal;
    content.querySelectorAll('[data-auth-tab]').forEach(btn => {
      btn.onclick = () => openAccountModal(btn.dataset.authTab);
    });

    const form = content.querySelector('#auth-form');
    form.onsubmit = async (e) => {
      e.preventDefault();
      const email = content.querySelector('#auth-email').value;
      const password = content.querySelector('#auth-password').value;
      const submitBtn = content.querySelector('#auth-submit-btn');
      submitBtn.disabled = true;
      submitBtn.textContent = 'Working…';

      try {
        if (tab === 'signup') {
          const nameVal = content.querySelector('#auth-name') ? content.querySelector('#auth-name').value : '';
          const countryVal = content.querySelector('#auth-country') ? content.querySelector('#auth-country').value : '';
          const res = await Auth.signUp(email, password, { progress, meta }, { name: nameVal, country: countryVal, consent: meta.analyticsConsent });
          if (res.needsVerification) {
            openAccountModal('signin', { type: 'ok', text: res.message });
            return;
          }
          Sound.celebrate();
          updateAccountPill();
          showRewardToast('🎉 Account Created!');
          openAccountModal('profile', { type: 'ok', text: 'Signed up and saved your progress!' });
        } else {
          const res = await Auth.signIn(email, password);
          if (res.data) applyLoadedAccountData(res.data);
          Sound.correct(3);
          updateAccountPill();
          showRewardToast('✨ Progress Loaded!');
          closeFlagModal();
          render();
        }
      } catch (err) {
        openAccountModal(tab, { type: 'err', text: err.message });
      }
    };
  }

  // ==================== GLOBAL ISSUE REPORTER (TEXT + SPEECH-TO-TEXT -> GITHUB ISSUES) ====================
  let activeSpeechRec = null;
  let issueTurnstileWidgetId = null;

  function stopVoiceRecognition() {
    if (activeSpeechRec) {
      try { activeSpeechRec.stop(); } catch (e) {}
      activeSpeechRec = null;
    }
  }

  function cleanupIssueTurnstile() {
    if (issueTurnstileWidgetId !== null && window.turnstile && typeof window.turnstile.remove === 'function') {
      try { window.turnstile.remove(issueTurnstileWidgetId); } catch (e) {}
    }
    issueTurnstileWidgetId = null;
  }

  function closeIssueModal() {
    stopVoiceRecognition();
    cleanupIssueTurnstile();
    const modal = document.getElementById('issue-modal');
    if (modal) modal.classList.add('hidden');
  }

  function captureCurrentIssueContext() {
    let gameMode = '';
    let flagCode = '';
    if (state.view === 'practice' && state.activeGame) {
      gameMode = state.activeGame.mode || '';
      if (state.activeGame.target) flagCode = state.activeGame.target.code || '';
      else if (state.activeGame.puzzle && state.activeGame.puzzle.oddFlag) flagCode = state.activeGame.puzzle.oddFlag.code || '';
      else if (state.activeGame.sequence && state.activeGame.sequence[state.activeGame.stepIndex]) {
        flagCode = state.activeGame.sequence[state.activeGame.stepIndex].code || '';
      }
    } else if (state.view === 'lesson' && state.activeLesson) {
      gameMode = state.activeLesson.isWeakReview ? 'weak-review' : 'guided-lesson';
      const st = state.activeLesson.steps[state.activeLesson.idx];
      if (st && st.flag) flagCode = st.flag.code || '';
    } else if (state.view === 'library') {
      gameMode = state.libraryMode || 'cards';
    }
    return {
      view: state.view,
      gameMode,
      flagCode,
      viewport: `${window.innerWidth}x${window.innerHeight}`,
      device: Auth && Auth.detectDeviceKind ? Auth.detectDeviceKind() : 'web',
      url: window.location.href
    };
  }

  function openIssueModal(initialResult) {
    stopVoiceRecognition();
    cleanupIssueTurnstile();
    const modal = document.getElementById('issue-modal');
    const content = document.getElementById('issue-modal-content');
    if (!modal || !content) return;

    const ctx = captureCurrentIssueContext();
    const user = Auth ? Auth.getUser() : null;
    const defaultName = (user && user.profile && user.profile.name) || (user && user.email ? user.email.split('@')[0] : '');
    const defaultEmail = (user && user.email) || '';
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    const speechSupported = Boolean(SpeechRec);

    if (initialResult && initialResult.ok) {
      content.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
          <span class="family-badge">✅ Issue Received</span>
          <button class="icon-btn" id="close-issue-btn" aria-label="Close">✕</button>
        </div>
        <h2 style="margin:0 0 8px;">Thank you for helping improve FlagCraft!</h2>
        <p class="muted" style="margin:0 0 14px;font-size:0.9rem;line-height:1.5;">
          ${initialResult.githubSynced
            ? `Your report has been posted directly to our public GitHub Issues tracker as <strong>Issue #${initialResult.issueNumber}</strong>.`
            : 'Your report has been saved directly for the FlagCraft creators and logged to our issue queue.'}
        </p>
        <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:16px;">
          ${initialResult.issueUrl ? `<a class="btn btn-sage btn-sm" href="${initialResult.issueUrl}" target="_blank" rel="noopener noreferrer" style="text-decoration:none;">🔗 View GitHub Issue #${initialResult.issueNumber} ↗</a>` : ''}
          ${!initialResult.githubSynced && initialResult.fallbackGithubUrl ? `<a class="btn btn-dusk btn-sm" href="${initialResult.fallbackGithubUrl}" target="_blank" rel="noopener noreferrer" style="text-decoration:none;">🐙 Also Open on GitHub Issues ↗</a>` : ''}
          <button class="btn btn-soft btn-sm" id="close-issue-done-btn">Back to FlagCraft</button>
        </div>
      `;
      modal.classList.remove('hidden');
      content.querySelectorAll('#close-issue-btn, #close-issue-done-btn').forEach(b => { b.onclick = closeIssueModal; });
      return;
    }

    let selectedCat = 'bug';
    let usedVoice = false;
    const modalOpenedAt = Date.now();
    const turnstileSitekey = (window.FlagCraftConfig && window.FlagCraftConfig.TURNSTILE_SITEKEY) || '';
    let latestTurnstileToken = '';

    content.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
        <span class="family-badge">🐞 Public GitHub Issue Reporter</span>
        <button class="icon-btn" id="close-issue-btn" aria-label="Close">✕</button>
      </div>
      <h2 style="margin:0 0 4px;">Report an Issue or Idea</h2>
      <p class="muted" style="margin:0 0 14px;font-size:0.86rem;line-height:1.45;">
        Spotted a bug, wrong flag cue, or something that could feel better? Type it below or use your mic — your timer stays paused while this window is open.
      </p>

      <div id="issue-error-slot"></div>

      <form class="auth-form" id="issue-form" style="margin-top:8px;">
        <div class="issue-cat-row" role="radiogroup" aria-label="Issue category">
          <button type="button" class="issue-cat-btn active" data-issue-cat="bug">🐞 Bug</button>
          <button type="button" class="issue-cat-btn" data-issue-cat="flag-error">🚩 Flag / Trivia</button>
          <button type="button" class="issue-cat-btn" data-issue-cat="mobile">📱 Mobile / UI</button>
          <button type="button" class="issue-cat-btn" data-issue-cat="feature">💡 Feature Idea</button>
        </div>

        <input class="auth-input" id="issue-title" type="text" required minlength="3" maxlength="120"
               placeholder="Short summary (e.g. Question skipped before I answered)" />

        <div class="issue-desc-header">
          <label for="issue-desc" style="font-size:0.82rem;font-weight:800;color:var(--ink-secondary);">What happened?</label>
          <button type="button" class="btn btn-soft btn-sm voice-btn" id="issue-voice-btn"
                  ${speechSupported ? '' : 'disabled title="Speech-to-text requires Chrome, Edge, or Safari"'}>
            🎙️ ${speechSupported ? 'Speak (Voice-to-Text)' : 'Mic unavailable in this browser'}
          </button>
        </div>
        <div id="issue-voice-status" class="voice-status hidden"></div>

        <textarea class="auth-input" id="issue-desc" rows="4" required minlength="5" maxlength="4000"
                  placeholder="Describe what you were doing and what happened — or tap Speak above to dictate it with your voice!"></textarea>

        <input class="auth-input" id="issue-name" type="text" maxlength="50"
               value="${defaultName.replace(/"/g, '&quot;')}"
               placeholder="Your name or handle (optional)" />

        <!-- Honeypot anti-spam field -->
        <input type="text" id="issue-website" tabindex="-1" autocomplete="off" style="position:absolute;left:-9999px;opacity:0;height:0;width:0;" />

        <details class="lore-drawer" style="margin:2px 0 4px;">
          <summary><span>🔍 Auto-attached context (view: ${ctx.view}${ctx.gameMode ? ` · ${ctx.gameMode}` : ''})</span></summary>
          <div class="lore-drawer-body" style="font-size:0.78rem;">
            Page: <code>${ctx.view}</code>${ctx.gameMode ? ` · Mode: <code>${ctx.gameMode}</code>` : ''}${ctx.flagCode ? ` · Flag: <code>${ctx.flagCode.toUpperCase()}</code>` : ''}<br/>
            Viewport: <code>${ctx.viewport}</code> · Device: <code>${ctx.device}</code>
          </div>
        </details>

        ${turnstileSitekey ? `
          <div class="turnstile-wrap">
            <div id="issue-turnstile-slot"></div>
            <span class="muted" id="issue-turnstile-note" style="font-size:0.74rem;">🛡️ Protected by Cloudflare Turnstile + rate limiting against bot spam</span>
          </div>
        ` : ''}

        <div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;align-items:center;margin-top:4px;">
          <a href="https://github.com/mvp18/flagcraft/issues" target="_blank" rel="noopener noreferrer" style="font-size:0.8rem;font-weight:700;color:var(--accent-dusk);">
            View all GitHub Issues ↗
          </a>
          <button class="btn btn-sage" type="submit" id="issue-submit-btn">🚀 Submit Issue</button>
        </div>
      </form>
    `;

    modal.classList.remove('hidden');
    content.querySelector('#close-issue-btn').onclick = closeIssueModal;

    content.querySelectorAll('[data-issue-cat]').forEach(btn => {
      btn.onclick = () => {
        Sound.tap();
        selectedCat = btn.dataset.issueCat;
        content.querySelectorAll('[data-issue-cat]').forEach(b => b.classList.toggle('active', b === btn));
      };
    });

    // Speech-to-Text Web Speech API handler
    const voiceBtn = content.querySelector('#issue-voice-btn');
    const voiceStatus = content.querySelector('#issue-voice-status');
    const descEl = content.querySelector('#issue-desc');
    const titleEl = content.querySelector('#issue-title');

    if (voiceBtn && speechSupported) {
      let listening = false;
      let baseText = '';

      voiceBtn.onclick = () => {
        if (listening) {
          stopVoiceRecognition();
          return;
        }
        try {
          const rec = new SpeechRec();
          rec.lang = navigator.language || 'en-US';
          rec.continuous = true;
          rec.interimResults = true;
          activeSpeechRec = rec;
          listening = true;
          usedVoice = true;
          baseText = descEl.value.trim();

          voiceBtn.classList.add('recording');
          voiceBtn.textContent = '⏹ Stop Dictating';
          voiceStatus.classList.remove('hidden');
          voiceStatus.textContent = '🔴 Listening… speak naturally about the issue.';

          let finalTranscript = '';
          rec.onresult = (ev) => {
            let interim = '';
            for (let i = ev.resultIndex; i < ev.results.length; i++) {
              const t = ev.results[i][0].transcript;
              if (ev.results[i].isFinal) finalTranscript += t + ' ';
              else interim += t;
            }
            const combined = [baseText, finalTranscript.trim(), interim.trim()].filter(Boolean).join(' ');
            descEl.value = combined;
            if (!titleEl.value.trim() && finalTranscript.trim().length > 8) {
              const firstSentence = finalTranscript.trim().split(/[.!?\n]/)[0].trim().slice(0, 72);
              if (firstSentence.length >= 5) titleEl.value = firstSentence;
            }
            voiceStatus.textContent = interim ? `🔴 Hearing: "${interim.trim()}"` : '🔴 Listening… tap Stop when done.';
          };

          rec.onerror = (ev) => {
            voiceStatus.textContent = ev.error === 'not-allowed'
              ? '⚠️ Microphone permission denied. Please allow mic access in your browser or type your issue.'
              : `⚠️ Voice dictation paused (${ev.error}). You can edit or try again.`;
          };

          rec.onend = () => {
            listening = false;
            activeSpeechRec = null;
            voiceBtn.classList.remove('recording');
            voiceBtn.textContent = '🎙️ Speak (Voice-to-Text)';
            if (voiceStatus && voiceStatus.textContent.startsWith('🔴')) {
              voiceStatus.textContent = '✓ Voice text added! Feel free to review or edit before submitting.';
            }
          };

          rec.start();
        } catch (err) {
          listening = false;
          voiceStatus.classList.remove('hidden');
          voiceStatus.textContent = '⚠️ Could not start microphone dictation on this browser.';
        }
      };
    }

    const form = content.querySelector('#issue-form');

    // Explicitly render Cloudflare Turnstile widget when available
    if (turnstileSitekey) {
      const mountTurnstile = (attempts) => {
        const slot = content.querySelector('#issue-turnstile-slot');
        if (!slot) return;
        if (window.turnstile && typeof window.turnstile.render === 'function') {
          try {
            const isDark = document.documentElement.getAttribute('data-theme') === 'twilight';
            issueTurnstileWidgetId = window.turnstile.render(slot, {
              sitekey: turnstileSitekey,
              action: 'report_issue',
              theme: isDark ? 'dark' : 'light',
              callback: (token) => { latestTurnstileToken = token || ''; },
              'expired-callback': () => { latestTurnstileToken = ''; },
              'error-callback': () => { latestTurnstileToken = ''; }
            });
          } catch (e) {}
        } else if (attempts < 25) {
          setTimeout(() => mountTurnstile(attempts + 1), 200);
        } else {
          const note = content.querySelector('#issue-turnstile-note');
          if (note) note.textContent = '⚠️ Human verification widget could not load (check network or ad blocker).';
        }
      };
      mountTurnstile(0);
    }

    form.onsubmit = async (e) => {
      e.preventDefault();
      stopVoiceRecognition();
      const errSlot = content.querySelector('#issue-error-slot');
      const submitBtn = content.querySelector('#issue-submit-btn');
      errSlot.innerHTML = '';

      let tsToken = latestTurnstileToken;
      if (!tsToken && issueTurnstileWidgetId !== null && window.turnstile && typeof window.turnstile.getResponse === 'function') {
        tsToken = window.turnstile.getResponse(issueTurnstileWidgetId) || '';
      }
      if (turnstileSitekey && !tsToken) {
        errSlot.innerHTML = `<div class="auth-error" style="margin-bottom:8px;">Please wait a moment for the quick human verification check to finish, then tap Submit.</div>`;
        return;
      }

      submitBtn.disabled = true;
      submitBtn.textContent = 'Submitting…';

      const payload = {
        category: selectedCat,
        title: titleEl.value.trim(),
        description: descEl.value.trim(),
        reporterName: content.querySelector('#issue-name').value.trim() || 'Anonymous Player',
        reporterEmail: defaultEmail,
        website: content.querySelector('#issue-website').value,
        openedAt: modalOpenedAt,
        'cf-turnstile-response': tsToken,
        context: { ...ctx, usedVoice }
      };

      try {
        const res = await Auth.submitIssue(payload);
        Sound.celebrate();
        showRewardToast(res.githubSynced ? `🐙 Posted GitHub Issue #${res.issueNumber}!` : '🐞 Issue Saved!');
        openIssueModal(res);
      } catch (err) {
        submitBtn.disabled = false;
        submitBtn.textContent = '🚀 Submit Issue';
        errSlot.innerHTML = `<div class="auth-error" style="margin-bottom:8px;">${err.message || 'Could not submit right now. Please try again.'}</div>`;
      } finally {
        latestTurnstileToken = '';
        if (issueTurnstileWidgetId !== null && window.turnstile && typeof window.turnstile.reset === 'function') {
          try { window.turnstile.reset(issueTurnstileWidgetId); } catch (ex) {}
        }
      }
    };
  }

  function openInstallGuideModal(isIOS) {
    const modal = document.getElementById('flag-modal');
    const content = document.getElementById('flag-modal-content');
    if (!modal || !content) return;
    content.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
        <span class="family-badge">📲 Install as Phone App (No App Store Needed!)</span>
        <button class="icon-btn" id="close-modal-btn" aria-label="Close">✕</button>
      </div>
      <h2 style="margin:0 0 8px;">Add FlagCraft to Your Home Screen</h2>
      <p class="muted" style="margin:0 0 14px;font-size:0.88rem;line-height:1.5;">
        FlagCraft works like a full-screen offline mobile app straight from your browser — zero App Store or Play Store download needed!
      </p>
      <div class="almanac-list">
        <div class="almanac-item">
          <h4>${isIOS ? '🍎 On iPhone / iPad (Safari)' : '📱 On Android (Chrome / Edge / Samsung)'}</h4>
          <p>${isIOS
            ? '1. Tap the <strong>Share</strong> icon (square with an up arrow <strong>⎋</strong>) at the bottom of Safari.<br/>2. Scroll down and tap <strong>Add to Home Screen</strong>, then tap <strong>Add</strong>!'
            : '1. Tap your browser menu (<strong>⋮</strong>) in the top right.<br/>2. Tap <strong>Install app</strong> or <strong>Add to Home screen</strong> — FlagCraft launches full-screen offline!'}</p>
        </div>
        <div class="almanac-item">
          <h4>${isIOS ? '🤖 On Android' : '🍎 On iPhone / iPad (Safari)'}</h4>
          <p>${isIOS
            ? 'Open in Chrome, tap <strong>⋮ → Install app</strong> (or tap <strong>Install App</strong> right in the FlagCraft header).'
            : 'Open in Safari, tap the <strong>Share ⎋</strong> button at the bottom, and choose <strong>Add to Home Screen</strong>.'}</p>
        </div>
      </div>
      <div style="margin-top:16px;text-align:right;">
        <button class="btn btn-sage btn-sm" id="close-install-ok">Got It!</button>
      </div>
    `;
    modal.classList.remove('hidden');
    content.querySelectorAll('#close-modal-btn, #close-install-ok').forEach(b => { b.onclick = closeFlagModal; });
  }

  // ==================== MATCH CHECK & ANTI-CHEESE WAVE-OF-3 REFILL ====================
  function evaluateMatchMadness() {
    const g = state.activeGame;
    if (!g || g.mode !== 'match' || !g.selectedLeft || !g.selectedRight || g.flashGood) return;
    if (g.clearedCodes.includes(g.selectedLeft) || g.clearedCodes.includes(g.selectedRight)) return;

    if (g.selectedLeft === g.selectedRight) {
      const matchedCode = g.selectedLeft;
      g.pairsCleared += 1;
      g.streak += 1;
      g.score += 10 + Math.min(g.streak * 2, 12);
      g.sessionLog.push({ code: matchedCode, ok: true });
      bumpMastery(matchedCode, 1);
      clearMistake(matchedCode);
      addXP(2, g.streak >= 3 ? `🔥 ${g.streak} Streak! +2 ⭐` : null);
      Sound.correct(g.streak);

      g.flashGood = [matchedCode, matchedCode];
      g.selectedLeft = null;
      g.selectedRight = null;
      g.wrongPair = null;
      render();

      setTimeout(() => {
        if (!state.activeGame || state.activeGame.mode !== 'match' || state.activeGame.finished) return;
        const cur = state.activeGame;
        cur.flashGood = null;
        if (!cur.clearedCodes.includes(matchedCode)) cur.clearedCodes.push(matchedCode);

        // Wave-of-3 Anti-Cheese Refill: wait until 3 pairs are cleared, then refill
        // all 3 cleared left slots + an INDEPENDENTLY SHUFFLED permutation on the right!
        const waveThreshold = Math.min(3, cur.leftSlots.length);
        if (cur.clearedCodes.length >= waveThreshold) {
          const activeStillOnBoard = new Set(
            cur.leftSlots.filter(f => !cur.clearedCodes.includes(f.code)).map(f => f.code)
          );
          const waveSize = cur.clearedCodes.length;
          const freshFlags = [];
          for (let i = 0; i < waveSize; i++) {
            if (cur.queue.length === 0) {
              const remaining = cur.pool.filter(f => !activeStillOnBoard.has(f.code) && !freshFlags.some(x => x.code === f.code));
              cur.queue = Ins ? Ins.buildVariedDeck(remaining.length ? remaining : cur.pool, cur.pool.length, cur.rng) : shuffle(cur.pool);
            }
            const nextF = cur.queue.shift();
            if (nextF) freshFlags.push(nextF);
          }

          const leftIndices = [];
          const rightIndices = [];
          cur.leftSlots.forEach((f, idx) => { if (cur.clearedCodes.includes(f.code)) leftIndices.push(idx); });
          cur.rightSlots.forEach((f, idx) => { if (cur.clearedCodes.includes(f.code)) rightIndices.push(idx); });

          let shuffledRight = Ins.shuffleRng(freshFlags, cur.rng);
          if (shuffledRight.length > 1 && shuffledRight.every((f, idx) => f.code === freshFlags[idx].code)) {
            shuffledRight = [...shuffledRight.slice(1), shuffledRight[0]];
          }

          leftIndices.forEach((slotIdx, i) => { if (freshFlags[i]) cur.leftSlots[slotIdx] = freshFlags[i]; });
          rightIndices.forEach((slotIdx, i) => { if (shuffledRight[i]) cur.rightSlots[slotIdx] = shuffledRight[i]; });
          cur.clearedCodes = [];
        }
        render();
      }, 220);
    } else {
      g.streak = 0;
      g.sessionLog.push({ code: g.selectedLeft, ok: false });
      recordMistake(g.selectedLeft);
      Sound.wrong();
      g.wrongPair = [g.selectedLeft, g.selectedRight];
      render();
      setTimeout(() => {
        if (!state.activeGame || state.activeGame.mode !== 'match') return;
        state.activeGame.selectedLeft = null;
        state.activeGame.selectedRight = null;
        state.activeGame.wrongPair = null;
        render();
      }, 360);
    }
  }

  function curvedArrowPath(x1, y1, x2, y2) {
    const dx = Math.abs(x2 - x1);
    const bend = Math.max(36, dx * 0.45);
    const dir = x2 >= x1 ? 1 : -1;
    const cx1 = x1 + bend * dir;
    const cx2 = x2 - bend * dir;
    return `M ${x1.toFixed(1)} ${y1.toFixed(1)} C ${cx1.toFixed(1)} ${y1.toFixed(1)}, ${cx2.toFixed(1)} ${y2.toFixed(1)}, ${x2.toFixed(1)} ${y2.toFixed(1)}`;
  }

  function getPegPoint(boardEl, tileEl, side) {
    const br = boardEl.getBoundingClientRect();
    const tr = tileEl.getBoundingClientRect();
    const x = side === 'left' ? (tr.right - br.left) : (tr.left - br.left);
    const y = tr.top + tr.height / 2 - br.top;
    return { x, y };
  }

  function drawStaticBoardArrows(boardEl) {
    const svg = boardEl.querySelector('#match-arrows-svg');
    if (!svg) return;
    const group = svg.querySelector('.static-arrows');
    if (!group) return;
    const kind = boardEl.dataset.matchBoard;
    const pairs = [];

    if (kind === 'lesson' && state.activeLesson) {
      const step = state.activeLesson.steps[state.activeLesson.idx];
      if (step && step.kind === 'mini-match') {
        step.matched.forEach(code => pairs.push({ left: code, right: code, color: 'var(--accent-sage)', marker: 'arrow-sage' }));
        if (step.wrongPair) pairs.push({ left: step.wrongPair[0], right: step.wrongPair[1], color: 'var(--accent-coral)', marker: 'arrow-coral' });
      }
    } else if (kind === 'practice' && state.activeGame && state.activeGame.mode === 'match') {
      const g = state.activeGame;
      if (g.flashGood) pairs.push({ left: g.flashGood[0], right: g.flashGood[1], color: 'var(--accent-sage)', marker: 'arrow-sage' });
      if (g.wrongPair) pairs.push({ left: g.wrongPair[0], right: g.wrongPair[1], color: 'var(--accent-coral)', marker: 'arrow-coral' });
    }

    let html = '';
    pairs.forEach(p => {
      const lEl = boardEl.querySelector(`[data-match-side="left"][data-match-code="${p.left}"]`);
      const rEl = boardEl.querySelector(`[data-match-side="right"][data-match-code="${p.right}"]`);
      if (!lEl || !rEl) return;
      const p1 = getPegPoint(boardEl, lEl, 'left');
      const p2 = getPegPoint(boardEl, rEl, 'right');
      html += `<path d="${curvedArrowPath(p1.x, p1.y, p2.x - 4, p2.y)}" fill="none" stroke="${p.color}" stroke-width="4" stroke-linecap="round" marker-end="url(#${p.marker})"/>`;
    });
    group.innerHTML = html;
  }

  function bindMatchBoard(boardEl) {
    const kind = boardEl.dataset.matchBoard;
    const svg = boardEl.querySelector('#match-arrows-svg');
    const liveGroup = svg ? svg.querySelector('.live-arrow') : null;

    // Draw persistent / flash arrows after layout settles
    requestAnimationFrame(() => drawStaticBoardArrows(boardEl));

    function applyPair(leftCode, rightCode) {
      if (kind === 'lesson' && state.activeLesson) {
        const step = state.activeLesson.steps[state.activeLesson.idx];
        if (!step || step.kind !== 'mini-match') return;
        if (step.matched.includes(leftCode) || step.matched.includes(rightCode)) return;
        step.selectedLeft = leftCode;
        step.selectedRight = rightCode;
        evaluateLessonMatch();
      } else if (kind === 'practice' && state.activeGame && state.activeGame.mode === 'match') {
        const g = state.activeGame;
        if (g.finished || g.flashGood) return;
        g.selectedLeft = leftCode;
        g.selectedRight = rightCode;
        evaluateMatchMadness();
      }
    }

    function applyClickSelect(side, code) {
      Sound.tap();
      if (kind === 'lesson' && state.activeLesson) {
        const step = state.activeLesson.steps[state.activeLesson.idx];
        if (!step || step.kind !== 'mini-match' || step.matched.includes(code)) return;
        if (side === 'left') step.selectedLeft = code;
        else step.selectedRight = code;
        render();
        evaluateLessonMatch();
      } else if (kind === 'practice' && state.activeGame && state.activeGame.mode === 'match') {
        const g = state.activeGame;
        if (g.finished || g.flashGood) return;
        if (side === 'left') g.selectedLeft = code;
        else g.selectedRight = code;
        render();
        evaluateMatchMadness();
      }
    }

    boardEl.querySelectorAll('.match-tile').forEach(tile => {
      tile.addEventListener('pointerdown', (e) => {
        if (e.button !== undefined && e.button !== 0) return;
        if (tile.classList.contains('matched')) return;
        const startSide = tile.dataset.matchSide;
        const startCode = tile.dataset.matchCode;
        const targetSide = startSide === 'left' ? 'right' : 'left';
        const startX = e.clientX;
        const startY = e.clientY;
        let dragged = false;
        let hoveredTile = null;

        const pStart = getPegPoint(boardEl, tile, startSide);

        function findOppositeTile(clientX, clientY) {
          const candidates = boardEl.querySelectorAll(`[data-match-side="${targetSide}"]:not(.matched)`);
          for (const cand of candidates) {
            const r = cand.getBoundingClientRect();
            if (clientX >= r.left - 12 && clientX <= r.right + 12 && clientY >= r.top - 6 && clientY <= r.bottom + 6) {
              return cand;
            }
          }
          return null;
        }

        function onMove(ev) {
          const dist = Math.hypot(ev.clientX - startX, ev.clientY - startY);
          if (!dragged && dist > 8) {
            dragged = true;
            tile.classList.add('selected');
            Sound.tap();
          }
          if (!dragged || !liveGroup) return;

          const br = boardEl.getBoundingClientRect();
          const hit = findOppositeTile(ev.clientX, ev.clientY);
          if (hoveredTile && hoveredTile !== hit) hoveredTile.classList.remove('drop-hover');
          hoveredTile = hit;
          if (hoveredTile) hoveredTile.classList.add('drop-hover');

          let endPt;
          if (hoveredTile) {
            endPt = getPegPoint(boardEl, hoveredTile, targetSide);
            endPt.x += targetSide === 'right' ? -4 : 4;
          } else {
            endPt = { x: ev.clientX - br.left, y: ev.clientY - br.top };
          }

          liveGroup.innerHTML = `<path d="${curvedArrowPath(pStart.x, pStart.y, endPt.x, endPt.y)}" fill="none" stroke="var(--accent-dusk)" stroke-width="4" stroke-dasharray="${hoveredTile ? 'none' : '8 6'}" stroke-linecap="round" marker-end="url(#arrow-dusk)"/>`;
        }

        function onUp() {
          window.removeEventListener('pointermove', onMove);
          window.removeEventListener('pointerup', onUp);
          window.removeEventListener('pointercancel', onUp);
          if (liveGroup) liveGroup.innerHTML = '';
          if (hoveredTile) hoveredTile.classList.remove('drop-hover');

          if (dragged) {
            tile.classList.remove('selected');
            if (hoveredTile) {
              const targetCode = hoveredTile.dataset.matchCode;
              const leftCode = startSide === 'left' ? startCode : targetCode;
              const rightCode = startSide === 'right' ? startCode : targetCode;
              applyPair(leftCode, rightCode);
            }
          } else {
            applyClickSelect(startSide, startCode);
          }
        }

        window.addEventListener('pointermove', onMove);
        window.addEventListener('pointerup', onUp);
        window.addEventListener('pointercancel', onUp);
      });
    });
  }

  function evaluateLessonMatch() {
    const L = state.activeLesson;
    if (!L) return;
    const step = L.steps[L.idx];
    if (!step || step.kind !== 'mini-match' || !step.selectedLeft || !step.selectedRight) return;

    if (step.selectedLeft === step.selectedRight) {
      const code = step.selectedLeft;
      step.matched.push(code);
      step.selectedLeft = null;
      step.selectedRight = null;
      step.wrongPair = null;
      L.streak += 1;
      L.xpEarned += 4;
      L.totalAnswered += 1;
      L.totalCorrect += 1;
      bumpMastery(code, 1);
      clearMistake(code);
      addXP(4, L.streak >= 3 ? `🔥 ${L.streak} Streak! +4 ⭐` : '+4 ⭐');
      Sound.correct(L.streak);
      L.mascotMsg = `Nice match! ${FLAG_MAP[code].name} locked in!`;
      if (step.matched.length >= step.flags.length) {
        L.locked = true;
        L.allowAutoNext = false;
        L.feedback = { type: 'good', text: '✨ All 4 pairs matched cleanly!' };
      }
      render();
    } else {
      L.streak = 0;
      L.hearts = Math.max(0, L.hearts - 1);
      L.totalAnswered += 1;
      L.missedCodes.push(step.selectedLeft);
      recordMistake(step.selectedLeft);
      Sound.wrong();
      step.wrongPair = [step.selectedLeft, step.selectedRight];
      L.mascotMsg = `Oops! Hint for that flag: ${FLAG_MAP[step.selectedLeft].cue}`;
      render();
      setTimeout(() => {
        if (!state.activeLesson) return;
        const s = state.activeLesson.steps[state.activeLesson.idx];
        if (s && s.kind === 'mini-match') {
          s.selectedLeft = null;
          s.selectedRight = null;
          s.wrongPair = null;
          render();
        }
      }, 420);
    }
  }

  // ==================== MASTER RENDER & EVENT BINDING ====================
  function render() {
    const stage = document.getElementById('app-stage');
    if (!stage) return;

    const prevFocusId = document.activeElement ? document.activeElement.id : null;
    const prevSelStart = prevFocusId === 'library-search-input' ? document.activeElement.selectionStart : null;

    if (state.view === 'learn') stage.innerHTML = renderLearn();
    else if (state.view === 'lesson') stage.innerHTML = renderLesson();
    else if (state.view === 'practice') stage.innerHTML = renderPractice();
    else if (state.view === 'studio') stage.innerHTML = renderStudio();
    else if (state.view === 'library') stage.innerHTML = renderLibrary();
    else if (state.view === 'family') stage.innerHTML = renderFamilyDetail();
    else if (state.view === 'trivia') stage.innerHTML = renderTrivia();

    bindStageEvents(stage);

    if (prevFocusId === 'library-search-input') {
      const inp = document.getElementById('library-search-input');
      if (inp) {
        inp.focus();
        if (prevSelStart !== null) inp.setSelectionRange(prevSelStart, prevSelStart);
      }
    }
  }

  function bindStageEvents(stage) {
    // Collapsible Quick Guide boxes
    stage.querySelectorAll('[data-toggle-guide]').forEach(hdr => {
      hdr.onclick = () => {
        const id = hdr.dataset.toggleGuide;
        meta.collapsedGuides = meta.collapsedGuides || {};
        meta.collapsedGuides[id] = !meta.collapsedGuides[id];
        saveMeta();
        const box = hdr.closest('.guide-box');
        if (box) {
          box.classList.toggle('collapsed', meta.collapsedGuides[id]);
          const tgl = box.querySelector('.guide-toggle');
          if (tgl) tgl.textContent = meta.collapsedGuides[id] ? 'Show guide ▾' : 'Hide ▴';
        }
      };
    });

    // Pace selector
    stage.querySelectorAll('[data-set-pace]').forEach(btn => {
      btn.onclick = () => {
        Sound.snap();
        meta.planDays = Number(btn.dataset.setPace);
        if (Telemetry) Telemetry.track({ type: 'pace', days: meta.planDays });
        saveMeta();
        render();
      };
    });

    // Landing page issue banner & analytics consent buttons
    const bannerIssueBtn = stage.querySelector('#banner-open-issue');
    if (bannerIssueBtn) bannerIssueBtn.onclick = () => { Sound.tap(); openIssueModal(); };
    const dismissBannerBtn = stage.querySelector('#dismiss-issue-banner');
    if (dismissBannerBtn) {
      dismissBannerBtn.onclick = () => {
        Sound.tap();
        meta.dismissedIssueBanner = true;
        saveMeta();
        render();
      };
    }
    const consentAcceptBtn = stage.querySelector('#consent-accept-btn');
    if (consentAcceptBtn) {
      consentAcceptBtn.onclick = () => {
        Sound.correct(2);
        meta.analyticsConsent = true;
        if (Telemetry) {
          Telemetry.setEnabled(true);
          Telemetry.track({ type: 'view', view: state.view });
        }
        saveMeta();
        showRewardToast('📊 Thanks for helping improve FlagCraft!');
        render();
      };
    }
    const consentDeclineBtn = stage.querySelector('#consent-decline-btn');
    if (consentDeclineBtn) {
      consentDeclineBtn.onclick = () => {
        Sound.tap();
        meta.analyticsConsent = false;
        if (Telemetry) Telemetry.setEnabled(false);
        saveMeta();
        render();
      };
    }

    // Learn shortcuts
    stage.querySelectorAll('[data-start-lesson]').forEach(btn => {
      btn.onclick = () => { Sound.tap(); startGuidedLesson(btn.dataset.startLesson); };
    });
    const weakBtn = stage.querySelector('#start-weak-lesson');
    if (weakBtn) weakBtn.onclick = () => { Sound.tap(); startGuidedLesson('__weak__'); };
    const goPrac = stage.querySelector('#go-practice-btn');
    if (goPrac) goPrac.onclick = () => { Sound.tap(); setView('practice'); };
    stage.querySelectorAll('[data-quick-practice]').forEach(btn => {
      btn.onclick = () => { Sound.tap(); setView('practice', { practicePool: btn.dataset.quickPractice }); };
    });

    // Lesson controls
    const lessonExit = stage.querySelector('#lesson-back-learn');
    if (lessonExit) lessonExit.onclick = () => { Sound.tap(); setView('learn'); };
    const introOk = stage.querySelector('#lesson-intro-ok');
    if (introOk) introOk.onclick = () => {
      const L = state.activeLesson;
      if (L) {
        const st = L.steps[L.idx];
        if (st && st.flag) bumpMastery(st.flag.code, 1);
        L.xpEarned += 3;
      }
      Sound.snap();
      advanceLessonStep();
    };
    const lessonNext = stage.querySelector('#lesson-next-btn');
    if (lessonNext) lessonNext.onclick = () => { Sound.tap(); advanceLessonStep(); };

    stage.querySelectorAll('[data-lesson-pick]').forEach(btn => {
      btn.onclick = () => {
        const L = state.activeLesson;
        if (!L || L.locked) return;
        const step = L.steps[L.idx];
        const code = btn.dataset.lessonPick;
        L.locked = true;
        L.totalAnswered += 1;
        if (code === step.flag.code) {
          L.streak += 1;
          L.totalCorrect += 1;
          L.xpEarned += 6;
          bumpMastery(step.flag.code, 1);
          clearMistake(step.flag.code);
          addXP(6, L.streak >= 3 ? `🔥 ${L.streak} Streak! +6 ⭐` : '+6 ⭐');
          Sound.correct(L.streak);
          const cheers = ['Lovely!', 'Spot on!', 'Your eyes are getting fast!', 'Locked right into memory!'];
          L.mascotMsg = cheers[L.streak % cheers.length];
          L.feedback = { type: 'good', text: `✓ ${step.flag.name}! ${step.flag.cue}` };
        } else {
          L.streak = 0;
          L.hearts = Math.max(0, L.hearts - 1);
          L.wrongPick = code;
          L.missedCodes.push(step.flag.code);
          recordMistake(step.flag.code);
          Sound.wrong();
          L.mascotMsg = 'No worries — we’ll bring this one back at the end so it clicks!';
          L.feedback = { type: 'nudge', text: `That was ${step.flag.name}: ${step.flag.cue}` };
        }
        L.allowAutoNext = true;
        render();
        const stepSnap = L.idx;
        startAutoAdvance(
          () => advanceLessonStep(),
          () => Boolean(state.activeLesson && state.activeLesson.locked && !state.activeLesson.finished && state.activeLesson.idx === stepSnap)
        );
      };
    });

    // Hold / Resume Auto-Advance button (works in both Lesson & Practice!)
    const holdBtn = stage.querySelector('#hold-auto-next-btn');
    if (holdBtn) {
      holdBtn.onclick = () => {
        Sound.tap();
        state.autoNextPaused = !state.autoNextPaused;
        holdBtn.textContent = state.autoNextPaused ? '▶ Resume' : '⏸ Hold';
        const lbl = document.getElementById('auto-next-countdown');
        if (lbl) lbl.textContent = state.autoNextPaused ? ' (held)' : ` (${state.autoNextRemaining}s)`;
      };
    }

    // Daily Did You Know? Trivia interactions
    stage.querySelectorAll('[data-dyk-pick]').forEach(btn => {
      btn.onclick = () => {
        if (!state.dailyTrivia || state.dailyTrivia.picked) return;
        const val = btn.dataset.dykPick;
        state.dailyTrivia.picked = val;
        if (val === state.dailyTrivia.q.answer) {
          const pts = state.dailyTrivia.q.isDaily && meta.dailyTriviaDone !== todayStr() ? 10 : 4;
          if (state.dailyTrivia.q.isDaily) { meta.dailyTriviaDone = todayStr(); saveMeta(); }
          addXP(pts, `💡 Trivia Correct! +${pts} ⭐`);
          Sound.correct(3);
        } else {
          Sound.wrong();
        }
        render();
      };
    });
    const nextTriviaBtn = stage.querySelector('#dyk-next-trivia');
    if (nextTriviaBtn && Trivia) {
      nextTriviaBtn.onclick = () => {
        Sound.tap();
        state.dailyTrivia = { q: Trivia.getRandomTrivia(Math.random()), picked: null };
        render();
      };
    }

    // Bind unified drag-arrow + click-to-pair boards (Lesson Mini-Match & Practice Match Pairs)
    stage.querySelectorAll('[data-match-board]').forEach(boardEl => {
      bindMatchBoard(boardEl);
    });

    // Open Flag Trivia view / tabs
    const almanacBtn = stage.querySelector('#open-almanac-btn');
    if (almanacBtn) almanacBtn.onclick = () => { Sound.tap(); setView('trivia'); };
    stage.querySelectorAll('[data-open-almanac]').forEach(el => {
      el.onclick = () => {
        Sound.tap();
        state.triviaTab = el.dataset.openAlmanac || 'math';
        setView('trivia');
      };
    });
    stage.querySelectorAll('[data-page-trivia-tab]').forEach(btn => {
      btn.onclick = () => {
        Sound.tap();
        state.triviaTab = btn.dataset.pageTriviaTab;
        render();
      };
    });
    stage.querySelectorAll('[data-almanac-flag]').forEach(row => {
      row.onclick = () => openFlagModal(row.dataset.almanacFlag);
    });

    // All Flags view mode (Family Cards vs t-SNE Cluster Map), filter & search
    let mountedClusterApi = null;
    const mountClusterIfActive = () => {
      if (state.view === 'library' && state.libraryMode === 'tsne' && VL.ClusterMap) {
        const resEl = document.getElementById('library-results');
        if (resEl) {
          mountedClusterApi = VL.ClusterMap.mount(resEl, {
            getQuery: () => state.libraryQuery,
            isUnOnly: () => state.libraryFilter === 'un195',
            getMastery: (code) => getMastery(code),
            getStats: (code) => (meta.stats && meta.stats[code]) || null,
            openFlagModal: (code) => openFlagModal(code)
          });
        }
      }
    };
    mountClusterIfActive();

    const tsneBtn = stage.querySelector('#toggle-tsne-btn');
    if (tsneBtn) {
      tsneBtn.onclick = () => {
        Sound.snap();
        state.libraryMode = state.libraryMode === 'tsne' ? 'cards' : 'tsne';
        render();
      };
    }
    stage.querySelectorAll('[data-lib-mode]').forEach(btn => {
      btn.onclick = () => {
        Sound.snap();
        state.libraryMode = btn.dataset.libMode;
        render();
      };
    });
    stage.querySelectorAll('[data-filter]').forEach(btn => {
      btn.onclick = () => { Sound.tap(); state.libraryFilter = btn.dataset.filter; render(); };
    });
    const updateLibraryResultsOnly = () => {
      if (state.libraryMode === 'tsne' && mountedClusterApi) {
        mountedClusterApi.refreshFilter();
        return;
      }
      const resultsEl = document.getElementById('library-results');
      if (resultsEl) {
        resultsEl.innerHTML = renderLibraryBody();
        resultsEl.querySelectorAll('[data-open-family]').forEach(el => {
          el.onclick = () => { Sound.tap(); setView('family', { familyId: el.dataset.openFamily }); };
        });
        resultsEl.querySelectorAll('[data-open-flag]').forEach(el => {
          el.onclick = () => openFlagModal(el.dataset.openFlag);
        });
      }
    };

    const searchInput = stage.querySelector('#library-search-input');
    if (searchInput) {
      searchInput.oninput = (e) => {
        state.libraryQuery = e.target.value;
        updateLibraryResultsOnly();
      };
    }
    const clearSearch = stage.querySelector('#library-search-clear');
    if (clearSearch) {
      clearSearch.onclick = () => {
        Sound.tap();
        state.libraryQuery = '';
        render();
      };
    }
    stage.querySelectorAll('[data-search-chip]').forEach(chip => {
      chip.onclick = () => {
        Sound.tap();
        state.libraryQuery = chip.dataset.searchChip;
        render();
      };
    });

    // Open family / Back / Modal
    stage.querySelectorAll('[data-open-family]').forEach(el => {
      el.onclick = () => { Sound.tap(); setView('family', { familyId: el.dataset.openFamily }); };
    });
    const backLib = stage.querySelector('#back-to-library');
    if (backLib) backLib.onclick = () => { Sound.tap(); setView('library'); };
    stage.querySelectorAll('[data-open-flag]').forEach(el => {
      el.onclick = () => openFlagModal(el.dataset.openFlag);
    });
    stage.querySelectorAll('[data-fam-game]').forEach(btn => {
      btn.onclick = () => { Sound.tap(); startPracticeGame(btn.dataset.famGame, btn.dataset.famId); };
    });

    // Flag Studio controls
    stage.querySelectorAll('[data-studio-preset]').forEach(btn => {
      btn.onclick = () => loadStudioPreset(btn.dataset.studioPreset);
    });
    stage.querySelectorAll('[data-studio-layout]').forEach(btn => {
      btn.onclick = () => {
        Sound.snap();
        studioState.layout = btn.dataset.studioLayout;
        studioState.activeSlot = ['hoist-bar', 'hoist-tri', 'hoist-trap'].includes(studioState.layout) ? 'hoist' : 's0';
        render();
      };
    });
    stage.querySelectorAll('[data-studio-slot]').forEach(btn => {
      btn.onclick = () => { Sound.tap(); studioState.activeSlot = btn.dataset.studioSlot; render(); };
    });
    stage.querySelectorAll('[data-studio-color]').forEach(btn => {
      btn.onclick = () => {
        Sound.snap();
        const col = btn.dataset.studioColor;
        if (studioState.activeSlot === 'hoist') studioState.hoist = col;
        else studioState.s[Number(studioState.activeSlot.slice(1))] = col;
        const m = findStudioMatch();
        if (m) {
          Sound.correct(2);
          if (studioState.challengeTarget && m.code === studioState.challengeTarget) {
            addXP(15);
            Sound.celebrate();
            launchConfetti();
          }
        }
        render();
      };
    });
    stage.querySelectorAll('[data-studio-accent]').forEach(btn => {
      btn.onclick = () => {
        Sound.snap();
        studioState.accent = btn.dataset.studioAccent;
        const m = findStudioMatch();
        if (m) {
          Sound.correct(2);
          if (studioState.challengeTarget && m.code === studioState.challengeTarget) {
            addXP(15);
            Sound.celebrate();
            launchConfetti();
          }
        }
        render();
      };
    });
    const newChall = stage.querySelector('#studio-new-challenge');
    if (newChall) newChall.onclick = startStudioChallenge;
    const exitChall = stage.querySelector('#studio-exit-challenge');
    if (exitChall) exitChall.onclick = () => { studioState.challengeTarget = null; render(); };

    // Practice Hub & Friends controls
    const friendsBtn = stage.querySelector('#open-friends-btn');
    if (friendsBtn) friendsBtn.onclick = () => { Sound.tap(); openFriendsModal('local'); };

    const friendsNextTurn = stage.querySelector('#friends-next-turn-btn');
    if (friendsNextTurn) {
      friendsNextTurn.onclick = () => {
        const fm = state.friendsMatch;
        if (!fm) return;
        Sound.tap();
        fm.turnIndex += 1;
        startPracticeGame(fm.mode, fm.poolId, { seed: fm.seed, totalRounds: fm.totalRounds });
      };
    }

    const copyChallengeBtn = stage.querySelector('#copy-challenge-link-btn');
    if (copyChallengeBtn && state.activeGame) {
      copyChallengeBtn.onclick = () => {
        const g = state.activeGame;
        const fm = state.friendsMatch;
        const curUser = Auth && Auth.getUser();
        const hostName = (fm && fm.hostName) || (curUser && curUser.profile && curUser.profile.name) || (curUser && curUser.email ? curUser.email.split('@')[0] : 'Friend');
        const params = new URLSearchParams({
          room: g.seed,
          mode: g.mode,
          pool: g.poolId || 'all',
          host: hostName,
          score: String(g.score)
        });
        const shareUrl = `${window.location.origin}${window.location.pathname}?${params.toString()}`;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(shareUrl).then(() => {
            showRewardToast('🔗 Challenge Link Copied!');
          }).catch(() => prompt('Copy & share this Challenge Link with friends:', shareUrl));
        } else {
          prompt('Copy & share this Challenge Link with friends:', shareUrl);
        }
      };
    }

    stage.querySelectorAll('[data-practice-pool]').forEach(btn => {
      btn.onclick = () => { Sound.tap(); state.practicePool = btn.dataset.practicePool; render(); };
    });
    stage.querySelectorAll('[data-auto-sec]').forEach(btn => {
      btn.onclick = () => {
        Sound.tap();
        meta.autoAdvanceSec = Number(btn.dataset.autoSec);
        saveMeta();
        render();
      };
    });
    stage.querySelectorAll('[data-timer-mode]').forEach(btn => {
      btn.onclick = () => {
        Sound.tap();
        meta.timerMode = btn.dataset.timerMode;
        saveMeta();
        render();
      };
    });
    stage.querySelectorAll('[data-seq-len]').forEach(btn => {
      btn.onclick = () => { Sound.tap(); state.sprintLength = Number(btn.dataset.seqLen); render(); };
    });
    stage.querySelectorAll('[data-start-game]').forEach(btn => {
      btn.onclick = () => {
        Sound.tap();
        state.friendsMatch = null;
        startPracticeGame(btn.dataset.startGame);
      };
    });
    const exitArena = stage.querySelector('#exit-arena-btn');
    if (exitArena) exitArena.onclick = () => { clearActiveTimer(); state.activeGame = null; state.friendsMatch = null; render(); };
    const nextBtn = stage.querySelector('#next-round-btn');
    if (nextBtn) nextBtn.onclick = () => { Sound.tap(); advanceGameRound(); };

    // Mystery Reveal (6-tile uncover) interactions
    const revealTile = (tileIdx) => {
      const g = state.activeGame;
      if (!g || g.mode !== 'mystery' || g.locked) return;
      if (tileIdx !== undefined) {
        if (!g.revealedTiles.includes(tileIdx)) g.revealedTiles.push(tileIdx);
      } else {
        const closed = [0, 1, 2, 3, 4, 5].filter(i => !g.revealedTiles.includes(i));
        if (closed.length) g.revealedTiles.push(closed[Math.floor(Math.random() * closed.length)]);
      }
      Sound.snap();
      render();
    };
    stage.querySelectorAll('[data-mystery-tile]').forEach(btn => {
      btn.onclick = () => revealTile(Number(btn.dataset.mysteryTile));
    });
    const revealBtn = stage.querySelector('#mystery-reveal-btn');
    if (revealBtn) revealBtn.onclick = () => revealTile();

    stage.querySelectorAll('[data-mystery-pick]').forEach(btn => {
      btn.onclick = () => {
        const g = state.activeGame;
        if (!g || g.locked) return;
        const code = btn.dataset.mysteryPick;
        if (code === g.target.code) {
          const pts = Math.max(8, 34 - g.revealedTiles.length * 4);
          g.streak += 1;
          g.score += pts;
          g.revealedTiles = [0, 1, 2, 3, 4, 5];
          g.sessionLog.push({ code: g.target.code, ok: true });
          bumpMastery(g.target.code, 1);
          clearMistake(g.target.code);
          addXP(Math.round(pts / 4), `🔍 Uncovered! +${Math.round(pts / 4)} ⭐`);
          Sound.correct(g.streak);
          lockRoundWithFeedback('good', `✓ ${g.target.name}! (+${pts} pts) — ${g.target.cue}`);
        } else {
          g.wrongPicks.push(code);
          g.streak = 0;
          Sound.wrong();
          if (g.wrongPicks.length >= 2) {
            g.revealedTiles = [0, 1, 2, 3, 4, 5];
            g.sessionLog.push({ code: g.target.code, ok: false });
            recordMistake(g.target.code);
            lockRoundWithFeedback('nudge', `That was ${g.target.name} — ${g.target.cue}`);
          } else {
            revealTile();
          }
        }
      };
    });

    // Odd One Out (Pattern Detective) pick
    stage.querySelectorAll('[data-oddone-pick]').forEach(btn => {
      btn.onclick = () => {
        const g = state.activeGame;
        if (!g || g.locked) return;
        const code = btn.dataset.oddonePick;
        if (code === g.puzzle.oddFlag.code) {
          g.streak += 1;
          g.score += 16 + Math.round(g.timeLeft);
          g.sessionLog.push({ code, ok: true });
          bumpMastery(code, 1);
          clearMistake(code);
          addXP(5, g.streak >= 3 ? `🕵️ ${g.streak} Streak! +5 ⭐` : '+5 ⭐');
          Sound.correct(g.streak);
          lockRoundWithFeedback('good', `✓ Sharp eye! ${g.puzzle.oddFlag.name} broke the rule: ${g.puzzle.rule}`);
        } else {
          g.streak = 0;
          g.wrongPick = code;
          g.sessionLog.push({ code: g.puzzle.oddFlag.code, ok: false });
          recordMistake(g.puzzle.oddFlag.code);
          Sound.wrong();
          lockRoundWithFeedback('nudge', `${g.puzzle.oddFlag.name} was the odd one out! Rule: ${g.puzzle.rule}`);
        }
      };
    });

    // Sequence pick
    stage.querySelectorAll('[data-seq-pick]').forEach(btn => {
      btn.onclick = () => {
        const g = state.activeGame;
        if (!g || g.locked) return;
        const code = btn.dataset.seqPick;
        const expected = g.sequence[g.stepIndex];
        if (code === expected.code) {
          g.streak += 1;
          g.score += 10 + Math.min(g.streak * 2, 10);
          g.sessionLog.push({ code: expected.code, ok: true });
          bumpMastery(expected.code, 1);
          clearMistake(expected.code);
          addXP(3, g.streak >= 3 ? `🔥 ${g.streak} Streak! +3 ⭐` : '+3 ⭐');
          Sound.correct(g.streak);
          g.stepIndex += 1;
          g.feedback = null;
          if (g.stepIndex >= g.sequence.length) {
            const speedBonus = g.maxTime > 0 ? Math.round(g.timeLeft * 2) : 10;
            g.score += speedBonus;
            lockRoundWithFeedback('good', g.maxTime > 0 ? `✨ Clean sequence decoded! (+${Math.round(g.timeLeft)}s speed bonus)` : '✨ Clean sequence decoded!');
            return;
          }
          render();
        } else {
          g.streak = 0;
          g.sessionLog.push({ code: expected.code, ok: false });
          recordMistake(expected.code);
          Sound.wrong();
          btn.classList.add('wrong');
          g.feedback = { type: 'nudge', text: `Almost! Flag #${g.stepIndex + 1} clue: ${expected.cue}` };
          render();
          setTimeout(() => {
            const el = document.querySelector(`[data-seq-pick="${code}"]`);
            if (el) el.classList.remove('wrong');
          }, 350);
        }
      };
    });

    // Twin Showdown pick
    stage.querySelectorAll('[data-twin-pick]').forEach(btn => {
      btn.onclick = () => {
        const g = state.activeGame;
        if (!g || g.locked) return;
        const code = btn.dataset.twinPick;
        if (code === g.target.code) {
          g.streak += 1;
          g.score += 15 + Math.round(g.timeLeft * 2);
          g.sessionLog.push({ code: g.target.code, ok: true });
          bumpMastery(g.target.code, 1);
          clearMistake(g.target.code);
          addXP(5, g.streak >= 3 ? `🔥 ${g.streak} Streak! +5 ⭐` : '+5 ⭐');
          Sound.correct(g.streak);
          lockRoundWithFeedback('good', `✓ Spot on! ${g.target.cue}`);
        } else {
          g.streak = 0;
          g.wrongPick = code;
          g.sessionLog.push({ code: g.target.code, ok: false });
          recordMistake(g.target.code);
          Sound.wrong();
          lockRoundWithFeedback('nudge', `Tricky twin! ${g.target.name}: ${g.target.cue}`);
        }
      };
    });

    // Quick Quiz pick
    stage.querySelectorAll('[data-blitz-pick]').forEach(btn => {
      btn.onclick = () => {
        const g = state.activeGame;
        if (!g || g.locked) return;
        const code = btn.dataset.blitzPick;
        if (code === g.target.code) {
          g.streak += 1;
          g.score += 12 + Math.round(g.timeLeft);
          g.sessionLog.push({ code: g.target.code, ok: true });
          bumpMastery(g.target.code, 1);
          clearMistake(g.target.code);
          addXP(4, g.streak >= 3 ? `🔥 ${g.streak} Streak! +4 ⭐` : '+4 ⭐');
          Sound.correct(g.streak);
          lockRoundWithFeedback('good', `✓ ${g.target.name}! ${g.target.cue}`);
        } else {
          g.streak = 0;
          g.wrongPick = code;
          g.sessionLog.push({ code: g.target.code, ok: false });
          recordMistake(g.target.code);
          Sound.wrong();
          lockRoundWithFeedback('nudge', `That was ${g.target.name} — ${g.target.cue}`);
        }
      };
    });

    // Reset progress
    const resetBtn = stage.querySelector('#reset-progress-btn');
    if (resetBtn) {
      resetBtn.onclick = () => {
        if (confirm('Reset all flag mastery, XP, and mistake history for a fresh run?')) {
          progress = {};
          meta = { xp: 0, streak: 1, lastDay: '', mistakes: {}, planDays: meta.planDays || 5 };
          saveProgress();
          saveMeta();
          render();
        }
      };
    }
  }

  // ==================== KEYBOARD SHORTCUTS (1-6, Enter, Space) ====================
  document.addEventListener('keydown', (e) => {
    const ae = document.activeElement;
    if (ae && (['INPUT', 'TEXTAREA', 'SELECT'].includes(ae.tagName) || ae.isContentEditable)) return;
    if (isAnyModalOpen()) {
      if (e.key === 'Escape') {
        closeFlagModal();
        if (typeof closeIssueModal === 'function') closeIssueModal();
      }
      return;
    }

    if (e.key === 'Enter' || e.key === ' ') {
      const nextBtn = document.querySelector('#lesson-intro-ok, #lesson-next-btn, #next-round-btn');
      if (nextBtn) {
        e.preventDefault();
        nextBtn.click();
      }
      return;
    }

    const num = Number(e.key);
    if (num >= 1 && num <= 6) {
      const buttons = document.querySelectorAll('[data-lesson-pick], [data-seq-pick], [data-blitz-pick], [data-twin-pick], [data-mystery-pick], [data-oddone-pick]');
      if (buttons[num - 1] && !buttons[num - 1].disabled) {
        e.preventDefault();
        buttons[num - 1].click();
      }
    }
  });

  // ==================== BOOTSTRAP ====================
  document.addEventListener('DOMContentLoaded', () => {
    try {
      const savedTheme = localStorage.getItem(THEME_KEY);
      if (savedTheme) applyTheme(savedTheme);
    } catch (e) {}

    document.querySelectorAll('.nav-pill').forEach(btn => {
      btn.onclick = () => { Sound.tap(); setView(btn.dataset.view); };
    });

    const brand = document.getElementById('brand-home');
    if (brand) brand.onclick = () => { Sound.tap(); setView('learn'); };

    document.querySelectorAll('.theme-dot').forEach(dot => {
      dot.onclick = () => { Sound.tap(); applyTheme(dot.dataset.theme); };
    });

    const soundBtn = document.getElementById('sound-toggle');
    if (soundBtn) {
      soundBtn.textContent = Sound.isMuted() ? '🔇' : '🔊';
      soundBtn.onclick = () => {
        const isMuted = Sound.toggleMute();
        soundBtn.textContent = isMuted ? '🔇' : '🔊';
      };
    }

    const accountBtn = document.getElementById('account-btn');
    if (accountBtn) {
      accountBtn.onclick = () => { Sound.tap(); openAccountModal(); };
    }

    document.querySelectorAll('#report-issue-btn, #floating-issue-btn').forEach(btn => {
      btn.onclick = () => { Sound.tap(); openIssueModal(); };
    });

    const issueModal = document.getElementById('issue-modal');
    if (issueModal) issueModal.onclick = (e) => { if (e.target === issueModal) closeIssueModal(); };

    const modal = document.getElementById('flag-modal');
    if (modal) modal.onclick = (e) => { if (e.target === modal) closeFlagModal(); };

    // ==================== PWA INSTALL & SERVICE WORKER ====================
    if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    }

    let deferredInstallPrompt = null;
    const installBtn = document.getElementById('install-app-btn');
    const isStandalonePWA = (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || window.navigator.standalone === true;
    const isIOS = /iPhone|iPad|iPod/i.test(navigator.userAgent || '');

    if (installBtn && !isStandalonePWA) {
      if (isIOS || /Android|Mobile/i.test(navigator.userAgent || '')) {
        installBtn.classList.remove('hidden');
      }
      window.addEventListener('beforeinstallprompt', (e) => {
        e.preventDefault();
        deferredInstallPrompt = e;
        installBtn.classList.remove('hidden');
      });
      window.addEventListener('appinstalled', () => {
        deferredInstallPrompt = null;
        installBtn.classList.add('hidden');
        showRewardToast('📲 FlagCraft Installed!');
      });
      installBtn.onclick = async () => {
        Sound.tap();
        if (deferredInstallPrompt) {
          deferredInstallPrompt.prompt();
          try {
            const choice = await deferredInstallPrompt.userChoice;
            if (choice && choice.outcome === 'accepted') {
              deferredInstallPrompt = null;
              installBtn.classList.add('hidden');
            }
          } catch (e) {}
          return;
        }
        openInstallGuideModal(isIOS);
      };
    }

    const footerInstallLink = document.getElementById('footer-install-link');
    if (footerInstallLink) {
      footerInstallLink.onclick = async (e) => {
        e.preventDefault();
        Sound.tap();
        if (deferredInstallPrompt) {
          deferredInstallPrompt.prompt();
          try {
            const choice = await deferredInstallPrompt.userChoice;
            if (choice && choice.outcome === 'accepted') deferredInstallPrompt = null;
          } catch (err) {}
          return;
        }
        openInstallGuideModal(isIOS);
      };
    }

    window.addEventListener('resize', () => {
      document.querySelectorAll('[data-match-board]').forEach(drawStaticBoardArrows);
    });

    updateAccountPill();
    updateTopChips();

    const params = new URLSearchParams(window.location.search);
    const roomSeed = params.get('room');
    if (roomSeed) {
      const chMode = params.get('mode') || 'blitz';
      const chPool = params.get('pool') || 'all';
      const hostName = params.get('host') || 'Your Friend';
      const hostScore = params.get('score') !== null ? Number(params.get('score')) : null;
      state.friendsMatch = {
        active: true,
        type: 'challenge',
        players: ['You'],
        turnIndex: 0,
        hostName,
        hostScore,
        mode: chMode,
        poolId: chPool,
        seed: roomSeed,
        results: []
      };
      showRewardToast(`🤝 ${hostName} challenged you!`);
      startPracticeGame(chMode, chPool, { seed: roomSeed });
    } else {
      render();
    }

    // If already signed in, pull latest synced account data seamlessly
    if (Auth && Auth.getUser()) {
      Auth.pullInitialData().then(data => {
        if (data) {
          applyLoadedAccountData(data);
          render();
        }
      }).catch(() => {});
    }
  });
})();
