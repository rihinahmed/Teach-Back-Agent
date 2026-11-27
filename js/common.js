/**
 * Teach-Back Common Utilities & Shared Shell
 * Handles Low-Data Mode, Audio Feedback (Web Audio API Chimes),
 * Active Navbar states, and Mobile Drawer navigation.
 */
const TeachBackApp = (function () {
  const LOW_DATA_KEY = 'teachback_low_data';
  let lowData = localStorage.getItem(LOW_DATA_KEY) === 'true';

  // Web Audio Context for zero-bandwidth celebratory chimes
  let audioCtx = null;

  function initAudio() {
    if (!audioCtx && (window.AudioContext || window.webkitAudioContext)) {
      const AudioClass = window.AudioContext || window.webkitAudioContext;
      audioCtx = new AudioClass();
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
  }

  function playSuccessChime() {
    if (lowData) return; // Do not consume audio resources in low-data mode
    try {
      initAudio();
      if (!audioCtx) return;

      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();

      osc.type = 'sine';
      // Pleasant upward arpeggio frequencies (C5 -> E5 -> G5)
      osc.frequency.setValueAtTime(523.25, now);
      osc.frequency.setValueAtTime(659.25, now + 0.08);
      osc.frequency.setValueAtTime(783.99, now + 0.16);

      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.45);

      osc.connect(gain);
      gain.connect(audioCtx.destination);

      osc.start(now);
      osc.stop(now + 0.46);
    } catch (e) {
      // Audio not supported or blocked, fail silently
    }
  }

  function playAhaFanfare() {
    if (lowData) return;
    try {
      initAudio();
      if (!audioCtx) return;

      const now = audioCtx.currentTime;
      [
        { freq: 523.25, time: 0 },
        { freq: 659.25, time: 0.1 },
        { freq: 783.99, time: 0.2 },
        { freq: 1046.50, time: 0.32 }
      ].forEach((note) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(note.freq, now + note.time);
        gain.gain.setValueAtTime(0.09, now + note.time);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + note.time + 0.35);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now + note.time);
        osc.stop(now + note.time + 0.36);
      });
    } catch (e) {}
  }

  function applyLowDataMode(state) {
    lowData = state;
    localStorage.setItem(LOW_DATA_KEY, String(lowData));
    document.body.classList.toggle('low-data', lowData);

    const lowDataBtn = document.getElementById('lowDataBtn');
    if (lowDataBtn) {
      lowDataBtn.setAttribute('aria-pressed', String(lowData));
      lowDataBtn.classList.toggle('bg-light-primary', lowData);
      lowDataBtn.classList.toggle('text-light-on-primary', lowData);
      lowDataBtn.classList.toggle('bg-light-surface-container-low', !lowData);
      lowDataBtn.classList.toggle('text-light-on-surface', !lowData);
    }

    // Also update any indicator badges if present
    document.querySelectorAll('.low-data-badge').forEach((badge) => {
      badge.classList.toggle('hidden', !lowData);
    });

    document.dispatchEvent(new CustomEvent('teachback:lowdatachange', { detail: { lowData } }));
  }

  function toggleLowData() {
    applyLowDataMode(!lowData);
  }

  function isLowData() {
    return lowData;
  }

  // Setup Mobile Nav and Shared Shell
  function initShell() {
    applyLowDataMode(lowData);

    const lowDataBtn = document.getElementById('lowDataBtn');
    if (lowDataBtn) {
      lowDataBtn.addEventListener('click', toggleLowData);
    }

    // Mobile menu toggle
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileDrawer = document.getElementById('mobileDrawer');
    if (mobileMenuBtn && mobileDrawer) {
      mobileMenuBtn.addEventListener('click', () => {
        const isExpanded = mobileMenuBtn.getAttribute('aria-expanded') === 'true';
        mobileMenuBtn.setAttribute('aria-expanded', String(!isExpanded));
        mobileDrawer.classList.toggle('hidden');
      });
    }

    // Highlight current active link
    const currentPath = window.location.pathname.split('/').pop() || 'teach_back_landing.html';
    document.querySelectorAll('nav a, #mobileDrawer a').forEach((link) => {
      const href = link.getAttribute('href');
      if (href && (href === currentPath || (currentPath === '' && href === 'teach_back_landing.html'))) {
        link.classList.add('text-light-primary', 'font-semibold');
        link.setAttribute('aria-current', 'page');
      }
    });

    // Unlock audio on first user touch / click
    document.addEventListener('click', initAudio, { once: true });
  }

  document.addEventListener('DOMContentLoaded', initShell);

  return {
    isLowData,
    toggleLowData,
    applyLowDataMode,
    playSuccessChime,
    playAhaFanfare
  };
})();

globalThis.TeachBackApp = TeachBackApp;
