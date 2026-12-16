(function (root) {
  const CB = (root.CryoBellows = root.CryoBellows || {});

  function circlesOverlap(ax, ay, ar, bx, by, br) {
    const dx = ax - bx;
    const dy = ay - by;
    return dx * dx + dy * dy <= (ar + br) * (ar + br);
  }

  function updateHoveredTarget(state, mouse) {
    if (!mouse) {
      state.hoveredTarget = null;
      return;
    }
    for (let i = 0; i < state.bladders.length; i++) {
      const b = state.bladders[i];
      if (circlesOverlap(mouse.x, mouse.y, 6, b.x, b.y, b.radius + 10)) {
        state.hoveredTarget = { type: 'bladder', id: b.id, inRange: b.inRange };
        return;
      }
    }
    for (let i = 0; i < state.valves.length; i++) {
      const v = state.valves[i];
      if (circlesOverlap(mouse.x, mouse.y, 6, v.x, v.y, v.radius + 10)) {
        state.hoveredTarget = { type: 'valve', id: v.id, inRange: v.inRange };
        return;
      }
    }
    state.hoveredTarget = null;
  }

  function updateCollisions(state, input) {
    const player = state.player;
    if (!player) return;

    updateHoveredTarget(state, input ? input.mouse : null);

    if (player.invulnTimer > 0) return;

    for (let i = 0; i < state.fractures.length; i++) {
      const f = state.fractures[i];
      if (f.status !== 'active') continue;

      const hitRadius = (player.radius + f.radius) * 0.85;
      const dx = player.x - f.x;
      const dy = player.y - f.y;
      const dist = Math.hypot(dx, dy);

      if (dist <= hitRadius) {
        player.hp = Math.max(0, player.hp - 1);
        player.invulnTimer = CB.CONSTANTS.PLAYER.INVULN_TIME;
        state.stats.fractureHits += 1;

        const nx = dist > 0.001 ? dx / dist : 0;
        const ny = dist > 0.001 ? dy / dist : -1;
        player.knockVx = nx * 420;
        player.knockVy = ny * 420;

        if (CB.Engine && CB.Engine.triggerShake) {
          CB.Engine.triggerShake(state, 9, 0.28);
        }
        if (CB.Audio && CB.Audio.playFractureHit) {
          CB.Audio.playFractureHit(state);
        }
        if (CB.VFX && CB.VFX.spawnFractureShatter) {
          CB.VFX.spawnFractureShatter(state, player.x, player.y, 18);
        }
        if (CB.VFX && CB.VFX.spawnFloatingText) {
          CB.VFX.spawnFloatingText(
            state,
            player.x,
            player.y - 30,
            'CRYO SHATTER! -1 SUIT',
            CB.CONSTANTS.COLORS.dangerRed
          );
        }

        if (player.hp <= 0 && CB.Progression && CB.Progression.triggerLose) {
          CB.Progression.triggerLose(
            state,
            'Suit integrity depleted by Brittle Frost Fractures!'
          );
        }
        break;
      }
    }
  }

  CB.Collision = {
    circlesOverlap,
    updateCollisions,
    updateHoveredTarget,
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = CB.Collision;
  }
})(typeof globalThis !== 'undefined' ? globalThis : window);
