/* ==========================================================================
   FlagCraft — Soothing Wooden Marimba & Kalimba Audio Engine (Web Audio API)
   ========================================================================== */

window.FlagCraft = window.FlagCraft || {};

(function () {
  let ctx = null;
  let muted = false;

  try {
    muted = localStorage.getItem('flagcraft_muted') === '1';
  } catch (e) {}

  function ensureCtx() {
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) ctx = new AudioCtx();
    }
    if (ctx && ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function playTone(freq, startOffset, duration, gainPeak, type) {
    if (muted) return;
    const ac = ensureCtx();
    if (!ac) return;
    const now = ac.currentTime + (startOffset || 0);
    const osc = ac.createOscillator();
    const gain = ac.createGain();

    osc.type = type || 'sine';
    osc.frequency.setValueAtTime(freq, now);

    // Warm marimba envelope: soft instant attack, smooth woody decay
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(gainPeak || 0.12, now + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + (duration || 0.28));

    osc.connect(gain);
    gain.connect(ac.destination);
    osc.start(now);
    osc.stop(now + (duration || 0.28) + 0.02);
  }

  window.FlagCraft.Sound = {
    isMuted: () => muted,
    toggleMute: () => {
      muted = !muted;
      try { localStorage.setItem('flagcraft_muted', muted ? '1' : '0'); } catch (e) {}
      if (!muted) playTone(523.25, 0, 0.18, 0.09, 'sine');
      return muted;
    },
    tap: () => {
      playTone(440, 0, 0.08, 0.05, 'triangle');
    },
    snap: () => {
      playTone(392, 0, 0.09, 0.07, 'sine');
      playTone(587.33, 0.03, 0.14, 0.06, 'sine');
    },
    correct: (combo) => {
      // Gentle ascending pentatonic chime based on combo
      const pentatonic = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5];
      const idx = Math.min((combo || 1) - 1, pentatonic.length - 1);
      const base = pentatonic[Math.max(0, idx)];
      playTone(base, 0, 0.26, 0.11, 'sine');
      playTone(base * 1.25, 0.065, 0.30, 0.08, 'sine');
    },
    wrong: () => {
      // Soft muted woodblock nudge (never harsh buzzer!)
      playTone(220, 0, 0.16, 0.09, 'triangle');
      playTone(196, 0.08, 0.20, 0.07, 'triangle');
    },
    celebrate: () => {
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((n, i) => playTone(n, i * 0.08, 0.38, 0.1, 'sine'));
    }
  };
})();
