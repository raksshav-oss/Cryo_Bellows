(function (root) {
  const CB = (root.CryoBellows = root.CryoBellows || {});

  function loadPhase(state, phaseNumber) {
    const C = CB.CONSTANTS;
    const clamped = Math.max(1, Math.min(C.TOTAL_PHASES, phaseNumber || 1));
    const cfg = CB.Levels.getPhaseConfig(clamped);
    if (!cfg) return;

    state.currentPhaseNumber = cfg.phase;
    state.currentLevelNumber = cfg.level;
    state.phaseConfig = cfg;
    state.elapsedTime = 0;
    state.sustainTimer = 0;
    state.sustainTarget = cfg.sustainTarget || 8;
    state.allHearthsInZone = false;
    state.loseReason = '';
    state.lastUsedValveId = null;
    state.hoveredTarget = null;
    state.stats = {
      compressions: 0,
      perfectPumps: 0,
      valveSwitches: 0,
      empHits: 0,
      fractureHits: 0,
    };

    const spawn = cfg.playerSpawn || { x: 640, y: 460 };
    state.player = CB.Player.createPlayer(spawn.x, spawn.y, C.PLAYER.MAX_HP);
    state.bladders = (cfg.bladders || []).map((b) => CB.Bladder.createBladder(b));
    state.valves = (cfg.valves || []).map((v) => CB.Valve.createValve(v));
    state.hearths = (cfg.hearths || []).map((h) => CB.Hearth.createHearth(h));
    state.hearthLinks = (cfg.hearthLinks || []).map((pair) => pair.slice());
    state.airflows = [];
    state.fractures = (cfg.fractures || []).map((f) => CB.Fracture.createFracture(f));
    state.particles = [];
    state.floatingTexts = [];
    state.emp = CB.EMP.createEMPSystem(cfg.emp);
    state.screen = C.SCREENS.PLAYING;
  }

  function triggerWin(state) {
    const C = CB.CONSTANTS;
    const p = state.currentPhaseNumber;
    state.progress.completedPhases[p] = true;
    const prevBest = state.progress.bestTimes[p];
    if (prevBest === undefined || state.elapsedTime < prevBest) {
      state.progress.bestTimes[p] = Number(state.elapsedTime.toFixed(2));
    }
    if (p >= state.progress.highestUnlockedPhase && p < C.TOTAL_PHASES) {
      state.progress.highestUnlockedPhase = p + 1;
    }
    CB.State.saveProgress(state.progress);

    if (CB.Audio && CB.Audio.playPhaseWin) {
      CB.Audio.playPhaseWin(state);
    }

    if (p >= C.TOTAL_PHASES) {
      state.screen = C.SCREENS.GAME_WIN;
    } else {
      state.screen = C.SCREENS.PHASE_WIN;
    }
  }

  function triggerLose(state, reason) {
    if (state.screen !== CB.CONSTANTS.SCREENS.PLAYING) return;
    state.loseReason = reason || 'Cryogenic containment failed.';
    state.screen = CB.CONSTANTS.SCREENS.GAME_OVER;
    if (CB.Audio && CB.Audio.playGameOver) {
      CB.Audio.playGameOver(state);
    }
  }

  function updateProgression(state, dt) {
    if (state.screen !== CB.CONSTANTS.SCREENS.PLAYING) return;
    state.elapsedTime += dt;

    if (state.allHearthsInZone) {
      state.sustainTimer = Math.min(state.sustainTarget, state.sustainTimer + dt);
      if (state.sustainTimer >= state.sustainTarget) {
        triggerWin(state);
      }
    } else {
      state.sustainTimer = Math.max(0, state.sustainTimer - dt * 0.45);
    }
  }

  CB.Progression = {
    loadPhase,
    triggerWin,
    triggerLose,
    updateProgression,
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = CB.Progression;
  }
})(typeof globalThis !== 'undefined' ? globalThis : window);
