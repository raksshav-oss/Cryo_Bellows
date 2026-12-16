(function (root) {
  const CB = (root.CryoBellows = root.CryoBellows || {});

  CB.CONSTANTS = {
    CANVAS_WIDTH: 1280,
    CANVAS_HEIGHT: 720,
    ARENA: {
      left: 72,
      right: 1208,
      top: 108,
      bottom: 652,
    },
    FIXED_DT: 1 / 60,
    MAX_FRAME_DT: 0.05,
    TOTAL_LEVELS: 5,
    PHASES_PER_LEVEL: 6,
    TOTAL_PHASES: 30,
    SCREENS: {
      TITLE: 'title',
      PHASE_SELECT: 'phase_select',
      PLAYING: 'playing',
      PAUSED: 'paused',
      PHASE_WIN: 'phase_win',
      GAME_WIN: 'game_win',
      GAME_OVER: 'game_over',
    },
    COLORS: {
      vaultFloor: '#0b1420',
      vaultGrid: '#132437',
      vaultWall: '#1b3148',
      vaultTrim: '#2d4f73',
      cryoCyan: '#5eead4',
      cryoBlue: '#38bdf8',
      cryoFrost: '#bae6fd',
      forgeAmber: '#f59e0b',
      forgeHot: '#fb923c',
      forgeCore: '#fef08a',
      empViolet: '#a855f7',
      empArc: '#e879f9',
      fractureOuter: '#67e8f9',
      fractureCore: '#f0f9ff',
      dangerRed: '#f43f5e',
      successGreen: '#34d399',
      hudBg: 'rgba(8, 16, 28, 0.88)',
      textMain: '#f1f5f9',
      textMuted: '#94a3b8',
    },
    PLAYER: {
      RADIUS: 18,
      SPEED: 300,
      DASH_SPEED: 620,
      DASH_DURATION: 0.14,
      DASH_COOLDOWN: 0.85,
      MAX_HP: 3,
      INVULN_TIME: 1.05,
    },
    BLADDER: {
      RADIUS: 34,
      INTERACT_RANGE: 86,
      COMPRESS_RATE: 1.55,
      REBOUND_RATE: 1.15,
      PERFECT_MIN_REBOUND: 0.18,
    },
    VALVE: {
      RADIUS: 24,
      INTERACT_RANGE: 86,
    },
    HEARTH: {
      RADIUS: 36,
      MAX_TEMP: 100,
    },
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = CB.CONSTANTS;
  }
})(typeof globalThis !== 'undefined' ? globalThis : window);
