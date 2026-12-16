(function (root) {
  const CB = (root.CryoBellows = root.CryoBellows || {});

  function createBladder(config) {
    const B = CB.CONSTANTS.BLADDER;
    return {
      id: config.id,
      x: config.x,
      y: config.y,
      radius: config.radius || B.RADIUS,
      valveId: config.valveId,
      label: config.label || 'BLADDER',
      power: config.power || 22,
      compression: 0, // 0 = inflated, 1 = fully compressed
      reboundCooldown: 0,
      strokeStartCompression: 0,
      isActive: false,
      wasActive: false,
      pulseGlow: 0,
      inRange: false,
    };
  }

  function findNearestBladderInRange(state, player, mouse) {
    const B = CB.CONSTANTS.BLADDER;
    let best = null;
    let bestScore = Infinity;

    for (let i = 0; i < state.bladders.length; i++) {
      const b = state.bladders[i];
      const distPlayer = Math.hypot(player.x - b.x, player.y - b.y);
      b.inRange = distPlayer <= B.INTERACT_RANGE;
      if (!b.inRange) continue;

      let score = distPlayer;
      if (mouse && mouse.leftDown) {
        const distMouse = Math.hypot(mouse.x - b.x, mouse.y - b.y);
        if (distMouse <= b.radius + 36) {
          score -= 100;
        }
      }
      if (score < bestScore) {
        bestScore = score;
        best = b;
      }
    }
    return best;
  }

  function releaseBladderBlast(state, bladder, isFullStroke) {
    const charge = bladder.compression;
    if (charge < 0.22) return;

    const cleanRebound = bladder.strokeStartCompression <= CB.CONSTANTS.BLADDER.PERFECT_MIN_REBOUND;
    const isPerfect = isFullStroke && cleanRebound;
    const powerScale = (0.45 + charge * 0.75) * (isPerfect ? 1.35 : 1.0);
    const surgeAmount = bladder.power * powerScale;

    bladder.pulseGlow = 1.0;
    bladder.reboundCooldown = 0.24;
    state.stats.compressions += 1;
    if (isPerfect) {
      state.stats.perfectPumps += 1;
    }

    if (CB.Airflow && CB.Airflow.emitBlast) {
      CB.Airflow.emitBlast(state, bladder, surgeAmount, isPerfect);
    }
    if (CB.Audio && CB.Audio.playBellowsBlast) {
      CB.Audio.playBellowsBlast(state, isPerfect);
    }
    if (CB.VFX && CB.VFX.spawnFloatingText) {
      CB.VFX.spawnFloatingText(
        state,
        bladder.x,
        bladder.y - 42,
        isPerfect ? 'PERFECT SURGE!' : 'SURGE',
        isPerfect ? CB.CONSTANTS.COLORS.forgeCore : CB.CONSTANTS.COLORS.cryoCyan
      );
    }
    if (CB.Engine && CB.Engine.triggerShake) {
      CB.Engine.triggerShake(state, isPerfect ? 4.5 : 2.5, 0.12);
    }
  }

  function updateBladders(state, input, dt) {
    const B = CB.CONSTANTS.BLADDER;
    const player = state.player;
    if (!player) return;

    const nearest = findNearestBladderInRange(state, player, input.mouse);
    const wantsCompress = input.isCompressing();
    player.isCompressing = false;

    for (let i = 0; i < state.bladders.length; i++) {
      const b = state.bladders[i];
      if (b.pulseGlow > 0) {
        b.pulseGlow = Math.max(0, b.pulseGlow - dt * 2.5);
      }
      if (b.reboundCooldown > 0) {
        b.reboundCooldown = Math.max(0, b.reboundCooldown - dt);
      }

      const active = wantsCompress && nearest === b && b.reboundCooldown <= 0;
      if (active && !b.wasActive) {
        b.strokeStartCompression = b.compression;
      }

      b.isActive = active;
      if (active) {
        player.isCompressing = true;
        b.compression = Math.min(1, b.compression + B.COMPRESS_RATE * dt);
        if (b.compression >= 1) {
          releaseBladderBlast(state, b, true);
          b.compression = 0.65;
          b.isActive = false;
        }
      } else {
        if (b.wasActive && b.compression >= 0.25 && b.reboundCooldown <= 0) {
          releaseBladderBlast(state, b, b.compression >= 0.9);
        }
        b.compression = Math.max(0, b.compression - B.REBOUND_RATE * dt);
      }

      b.wasActive = b.isActive;
    }
  }

  CB.Bladder = {
    createBladder,
    updateBladders,
    releaseBladderBlast,
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = CB.Bladder;
  }
})(typeof globalThis !== 'undefined' ? globalThis : window);
