(function (root) {
  const CB = (root.CryoBellows = root.CryoBellows || {});

  function createHearth(config) {
    const H = CB.CONSTANTS.HEARTH;
    return {
      id: config.id,
      x: config.x,
      y: config.y,
      radius: config.radius || H.RADIUS,
      temp: config.initialTemp !== undefined ? config.initialTemp : 52,
      targetMin: config.targetMin !== undefined ? config.targetMin : 60,
      coolRate: config.coolRate !== undefined ? config.coolRate : 3.2,
      label: config.label || 'HEARTH ' + config.id,
      heatPulse: 0,
      inZone: false,
      critical: false,
    };
  }

  function addHeat(state, hearth, amount, isPerfect) {
    if (!hearth) return;
    hearth.temp = Math.min(CB.CONSTANTS.HEARTH.MAX_TEMP, hearth.temp + amount);
    hearth.heatPulse = 1.0;
    if (CB.VFX && CB.VFX.spawnEmbers) {
      CB.VFX.spawnEmbers(state, hearth.x, hearth.y, isPerfect ? 16 : 10);
    }
    if (CB.Audio && CB.Audio.playHearthCharge) {
      CB.Audio.playHearthCharge(state, hearth.temp >= hearth.targetMin);
    }
  }

  function updateHearths(state, dt) {
    const hearths = state.hearths;
    if (!hearths || hearths.length === 0) return;

    // Thermal coupling between linked hearths
    const links = state.hearthLinks || [];
    const linkRate = (state.phaseConfig && state.phaseConfig.linkTransferRate) || 0.08;
    for (let i = 0; i < links.length; i++) {
      const pair = links[i];
      const hA = hearths.find((h) => h.id === pair[0]);
      const hB = hearths.find((h) => h.id === pair[1]);
      if (hA && hB) {
        const delta = (hA.temp - hB.temp) * linkRate * dt;
        hA.temp -= delta;
        hB.temp += delta;
      }
    }

    let allInZone = true;
    let frozenHearth = null;

    for (let i = 0; i < hearths.length; i++) {
      const h = hearths[i];
      if (h.heatPulse > 0) {
        h.heatPulse = Math.max(0, h.heatPulse - dt * 2.5);
      }

      h.temp = Math.max(0, h.temp - h.coolRate * dt);
      h.inZone = h.temp >= h.targetMin;
      h.critical = h.temp <= 22;

      if (!h.inZone) allInZone = false;
      if (h.temp <= 0 && !frozenHearth) {
        frozenHearth = h;
      }
    }

    state.allHearthsInZone = allInZone;

    if (frozenHearth && CB.Progression && CB.Progression.triggerLose) {
      CB.Progression.triggerLose(
        state,
        'Forge Hearth ' + frozenHearth.id + ' dropped to 0% — Cryogenic Freeze-Out!'
      );
    }
  }

  CB.Hearth = {
    createHearth,
    addHeat,
    updateHearths,
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = CB.Hearth;
  }
})(typeof globalThis !== 'undefined' ? globalThis : window);
