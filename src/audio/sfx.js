(function (root) {
  const CB = (root.CryoBellows = root.CryoBellows || {});
  let ctx = null;

  function ensureContext() {
    if (ctx) return ctx;
    const AudioCtx = root.AudioContext || root.webkitAudioContext;
    if (!AudioCtx) return null;
    try {
      ctx = new AudioCtx();
    } catch (_) {
      ctx = null;
    }
    return ctx;
  }

  function playTone(state, freqStart, freqEnd, duration, type, volume) {
    if (state && state.muted) return;
    const ac = ensureContext();
    if (!ac) return;
    if (ac.state === 'suspended' && ac.resume) {
      ac.resume().catch(() => {});
    }
    const now = ac.currentTime;
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = type || 'sine';
    osc.frequency.setValueAtTime(freqStart, now);
    osc.frequency.exponentialRampToValueAtTime(Math.max(20, freqEnd), now + duration);

    gain.gain.setValueAtTime(volume || 0.12, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    osc.connect(gain);
    gain.connect(ac.destination);
    osc.start(now);
    osc.stop(now + duration);
  }

  CB.Audio = {
    playBellowsBlast(state, isPerfect) {
      playTone(state, isPerfect ? 260 : 190, isPerfect ? 540 : 340, 0.18, 'triangle', 0.14);
    },
    playValveSwitch(state) {
      playTone(state, 480, 720, 0.08, 'square', 0.08);
    },
    playLockedBuzz(state) {
      playTone(state, 130, 95, 0.14, 'sawtooth', 0.11);
    },
    playHearthCharge(state, inZone) {
      playTone(state, inZone ? 520 : 380, inZone ? 780 : 500, 0.15, 'sine', 0.1);
    },
    playEMPPulse(state) {
      playTone(state, 620, 110, 0.36, 'sawtooth', 0.13);
    },
    playFractureHit(state) {
      playTone(state, 240, 65, 0.25, 'sawtooth', 0.16);
    },
    playDash(state) {
      playTone(state, 320, 680, 0.1, 'sine', 0.07);
    },
    playPhaseWin(state) {
      playTone(state, 440, 660, 0.18, 'triangle', 0.12);
      setTimeout(() => playTone(state, 660, 880, 0.28, 'triangle', 0.12), 110);
    },
    playGameOver(state) {
      playTone(state, 220, 80, 0.4, 'sawtooth', 0.15);
    },
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = CB.Audio;
  }
})(typeof globalThis !== 'undefined' ? globalThis : window);
