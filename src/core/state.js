(function (root) {
  const CB = (root.CryoBellows = root.CryoBellows || {});

  function createInitialProgress() {
    return {
      highestUnlockedPhase: 1,
      completedPhases: {},
      bestTimes: {},
    };
  }

  function loadProgress() {
    try {
      if (typeof localStorage !== 'undefined') {
        const raw = localStorage.getItem('cryo_bellows_progress_v1');
        if (raw) {
          const parsed = JSON.parse(raw);
          return {
            highestUnlockedPhase: Math.max(1, Number(parsed.highestUnlockedPhase) || 1),
            completedPhases: parsed.completedPhases || {},
            bestTimes: parsed.bestTimes || {},
          };
        }
      }
    } catch (_) {
      // Ignore storage failures in sandboxed contexts
    }
    return createInitialProgress();
  }

  function saveProgress(progress) {
    try {
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem('cryo_bellows_progress_v1', JSON.stringify(progress));
      }
    } catch (_) {
      // Ignore storage failures
    }
  }

  function createGameState() {
    const C = CB.CONSTANTS;
    return {
      screen: C.SCREENS.TITLE,
      currentPhaseNumber: 1,
      currentLevelNumber: 1,
      phaseConfig: null,
      elapsedTime: 0,
      sustainTimer: 0,
      sustainTarget: 8,
      allHearthsInZone: false,
      loseReason: '',
      stats: {
        compressions: 0,
        perfectPumps: 0,
        valveSwitches: 0,
        empHits: 0,
        fractureHits: 0,
      },
      camera: {
        shakeTime: 0,
        shakeMagnitude: 0,
        offsetX: 0,
        offsetY: 0,
      },
      player: null,
      bladders: [],
      valves: [],
      hearths: [],
      hearthLinks: [],
      airflows: [],
      fractures: [],
      particles: [],
      floatingTexts: [],
      emp: null,
      lastUsedValveId: null,
      colorblindMode: false,
      muted: false,
      hoveredTarget: null,
      progress: loadProgress(),
    };
  }

  CB.State = {
    createGameState,
    createInitialProgress,
    loadProgress,
    saveProgress,
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = CB.State;
  }
})(typeof globalThis !== 'undefined' ? globalThis : window);
