(function (root) {
  const CB = (root.CryoBellows = root.CryoBellows || {});

  function createValve(config) {
    const V = CB.CONSTANTS.VALVE;
    return {
      id: config.id,
      x: config.x,
      y: config.y,
      radius: config.radius || V.RADIUS,
      label: config.label || 'VALVE',
      routes: (config.routes || ['A', 'B']).slice(),
      activeIndex: config.initialIndex || 0,
      empLockTimer: 0,
      empMaxLock: 0,
      switchFlash: 0,
      deniedFlash: 0,
      inRange: false,
      nozzleAngle: 0,
    };
  }

  function getActiveHearthId(valve) {
    if (!valve || !valve.routes || valve.routes.length === 0) return null;
    return valve.routes[valve.activeIndex % valve.routes.length];
  }

  function findTargetHearth(state, valve) {
    const targetId = getActiveHearthId(valve);
    for (let i = 0; i < state.hearths.length; i++) {
      if (state.hearths[i].id === targetId) return state.hearths[i];
    }
    return null;
  }

  function toggleValve(state, valve) {
    if (!valve) return false;
    if (valve.empLockTimer > 0) {
      valve.deniedFlash = 0.45;
      if (CB.Audio && CB.Audio.playLockedBuzz) CB.Audio.playLockedBuzz(state);
      if (CB.VFX && CB.VFX.spawnFloatingText) {
        CB.VFX.spawnFloatingText(
          state,
          valve.x,
          valve.y - 34,
          'EMP LOCKED!',
          CB.CONSTANTS.COLORS.empArc
        );
      }
      return false;
    }

    valve.activeIndex = (valve.activeIndex + 1) % valve.routes.length;
    valve.switchFlash = 1.0;
    state.lastUsedValveId = valve.id;
    state.stats.valveSwitches += 1;

    if (CB.Audio && CB.Audio.playValveSwitch) CB.Audio.playValveSwitch(state);
    if (CB.VFX && CB.VFX.spawnValveSparks) {
      CB.VFX.spawnValveSparks(state, valve.x, valve.y);
    }
    return true;
  }

  function updateValves(state, input, dt) {
    const V = CB.CONSTANTS.VALVE;
    const player = state.player;
    if (!player) return;

    let nearestValve = null;
    let nearestDist = Infinity;
    let clickedValve = null;

    for (let i = 0; i < state.valves.length; i++) {
      const v = state.valves[i];
      if (v.empLockTimer > 0) {
        v.empLockTimer = Math.max(0, v.empLockTimer - dt);
      }
      if (v.switchFlash > 0) {
        v.switchFlash = Math.max(0, v.switchFlash - dt * 3);
      }
      if (v.deniedFlash > 0) {
        v.deniedFlash = Math.max(0, v.deniedFlash - dt * 3);
      }

      const targetHearth = findTargetHearth(state, v);
      if (targetHearth) {
        const desiredAngle = Math.atan2(targetHearth.y - v.y, targetHearth.x - v.x);
        v.nozzleAngle = desiredAngle;
      }

      const dist = Math.hypot(player.x - v.x, player.y - v.y);
      v.inRange = dist <= V.INTERACT_RANGE;
      if (v.inRange && dist < nearestDist) {
        nearestDist = dist;
        nearestValve = v;
      }

      if (v.inRange && input.mouse.leftJustPressed) {
        const mouseDist = Math.hypot(input.mouse.x - v.x, input.mouse.y - v.y);
        if (mouseDist <= v.radius + 22) {
          clickedValve = v;
        }
      }
    }

    if (clickedValve) {
      toggleValve(state, clickedValve);
    } else if (input.wasSwitchPressed() && nearestValve) {
      toggleValve(state, nearestValve);
    }
  }

  CB.Valve = {
    createValve,
    getActiveHearthId,
    findTargetHearth,
    toggleValve,
    updateValves,
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = CB.Valve;
  }
})(typeof globalThis !== 'undefined' ? globalThis : window);
