/* ==========================================================================
   FlagCraft — Opt-In Lightweight Usage Patterns Telemetry
   - Strictly dormant unless the user explicitly taps "Yes, share usage patterns"
   - Batches lightweight events in memory & flushes every 15s (or on pagehide)
   - Helps creators see which flags are hardest, which modes players love,
     and how many players use mobile/PWA vs desktop
   ========================================================================== */

window.FlagCraft = window.FlagCraft || {};

(function () {
  const CLIENT_ID_KEY = 'flagcraft_anon_cid_v1';
  let enabled = false;
  let queue = [];
  let flushTimer = null;

  function getAnonClientId() {
    try {
      let id = localStorage.getItem(CLIENT_ID_KEY);
      if (!id) {
        id = (crypto && crypto.randomUUID) ? crypto.randomUUID() : `fc-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
        localStorage.setItem(CLIENT_ID_KEY, id);
      }
      return id;
    } catch (e) {
      return 'ephemeral';
    }
  }

  function flush(useKeepalive) {
    if (!enabled || queue.length === 0) {
      queue = [];
      return;
    }
    const Auth = window.FlagCraft.Auth;
    if (!Auth || !Auth.isCloudflare()) {
      queue = [];
      return;
    }
    const batch = queue.splice(0, 50);
    Auth.sendTelemetry({
      consent: true,
      clientId: getAnonClientId(),
      device: Auth.detectDeviceKind ? Auth.detectDeviceKind() : 'desktop',
      events: batch
    }, Boolean(useKeepalive));
  }

  function scheduleFlush() {
    if (flushTimer) return;
    flushTimer = setTimeout(() => {
      flushTimer = null;
      flush(false);
    }, 15000);
  }

  window.addEventListener('pagehide', () => flush(true));
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') flush(true);
  });

  window.FlagCraft.Telemetry = {
    setEnabled(flag) {
      enabled = flag === true;
      if (!enabled) {
        queue = [];
        if (flushTimer) { clearTimeout(flushTimer); flushTimer = null; }
      }
    },
    isEnabled: () => enabled,
    track(ev) {
      if (!enabled || !ev || typeof ev !== 'object') return;
      queue.push({ ...ev, ts: Date.now() });
      if (queue.length >= 20) {
        if (flushTimer) { clearTimeout(flushTimer); flushTimer = null; }
        flush(false);
      } else {
        scheduleFlush();
      }
    },
    flush
  };
})();
