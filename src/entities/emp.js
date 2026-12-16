(function (root) {
  const CB = (root.CryoBellows = root.CryoBellows || {});

  function createEMPSystem(config) {
    if (!config || !config.enabled) {
      return {
        enabled: false,
        interval: 10,
        timer: 10,
        lockDuration: 4,
        x: 640,
        y: 380,
        waves: [],
      };
    }
    return {
      enabled: true,
      interval: config.interval || 9.0,
      timer: config.initialDelay !== undefined ? config.initialDelay : config.interval || 9.0,
      lockDuration: config.lockDuration || 4.0,
      x: config.x || 640,
      y: config.y || 380,
      waves: [],
    };
  }

  function triggerEMPPulse(state) {
    const emp = state.emp;
    if (!emp || !emp.enabled) return;

    emp.waves.push({
      x: emp.x,
      y: emp.y,
      radius: 16,
      maxRadius: 760,
      alpha: 1.0,
    });

    state.stats.empHits += 1;

    if (CB.Audio && CB.Audio.playEMPPulse) {
      CB.Audio.playEMPPulse(state);
    }
    if (CB.Engine && CB.Engine.triggerShake) {
      CB.Engine.triggerShake(state, 6, 0.25);
    }

    const targetId = state.lastUsedValveId;
    const targetValve = targetId
      ? state.valves.find((v) => v.id === targetId)
      : null;

    if (targetValve) {
      targetValve.empLockTimer = emp.lockDuration;
      targetValve.empMaxLock = emp.lockDuration;
      if (CB.VFX && CB.VFX.spawnFloatingText) {
        CB.VFX.spawnFloatingText(
          state,
          targetValve.x,
          targetValve.y - 38,
          'EMP LOCKED ' + emp.lockDuration.toFixed(1) + 's',
          CB.CONSTANTS.COLORS.empArc
        );
      }
      if (CB.VFX && CB.VFX.spawnEMPSparks) {
        CB.VFX.spawnEMPSparks(state, targetValve.x, targetValve.y, 16);
      }
    } else if (CB.VFX && CB.VFX.spawnFloatingText) {
      CB.VFX.spawnFloatingText(
        state,
        emp.x,
        emp.y - 32,
        'EMP PULSE — NO SWITCH LOCKED',
        CB.CONSTANTS.COLORS.empViolet
      );
    }
  }

  function updateEMP(state, dt) {
    const emp = state.emp;
    if (!emp) return;

    for (let i = emp.waves.length - 1; i >= 0; i--) {
      const w = emp.waves[i];
      w.radius += 980 * dt;
      w.alpha = Math.max(0, 1 - w.radius / w.maxRadius);
      if (w.radius >= w.maxRadius) {
        emp.waves.splice(i, 1);
      }
    }

    if (!emp.enabled) return;

    emp.timer -= dt;
    if (emp.timer <= 0) {
      emp.timer += emp.interval;
      triggerEMPPulse(state);
    }
  }

  CB.EMP = {
    createEMPSystem,
    triggerEMPPulse,
    updateEMP,
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = CB.EMP;
  }
})(typeof globalThis !== 'undefined' ? globalThis : window);
