(function (root) {
  const CB = (root.CryoBellows = root.CryoBellows || {});

  function createPlayer(x, y, maxHp) {
    const P = CB.CONSTANTS.PLAYER;
    return {
      x: x || 640,
      y: y || 440,
      vx: 0,
      vy: 0,
      radius: P.RADIUS,
      facingAngle: -Math.PI / 2,
      hp: maxHp || P.MAX_HP,
      maxHp: maxHp || P.MAX_HP,
      invulnTimer: 0,
      dashTimer: 0,
      dashCooldown: 0,
      dashDirX: 0,
      dashDirY: -1,
      moveTarget: null,
      isCompressing: false,
      knockVx: 0,
      knockVy: 0,
      walkCycle: 0,
    };
  }

  function updatePlayer(state, input, dt) {
    const player = state.player;
    if (!player) return;
    const C = CB.CONSTANTS;
    const P = C.PLAYER;
    const arena = C.ARENA;

    if (player.invulnTimer > 0) {
      player.invulnTimer = Math.max(0, player.invulnTimer - dt);
    }
    if (player.dashCooldown > 0) {
      player.dashCooldown = Math.max(0, player.dashCooldown - dt);
    }

    const kbVec = input.getMoveVector();
    let dirX = kbVec.x;
    let dirY = kbVec.y;

    if (dirX !== 0 || dirY !== 0) {
      player.moveTarget = null;
    } else if (input.mouse.rightDown || input.mouse.rightJustPressed) {
      player.moveTarget = { x: input.mouse.x, y: input.mouse.y };
    }

    if (dirX === 0 && dirY === 0 && player.moveTarget) {
      const dx = player.moveTarget.x - player.x;
      const dy = player.moveTarget.y - player.y;
      const dist = Math.hypot(dx, dy);
      if (dist > 8) {
        dirX = dx / dist;
        dirY = dy / dist;
      } else {
        player.moveTarget = null;
      }
    }

    if (dirX !== 0 || dirY !== 0) {
      player.facingAngle = Math.atan2(dirY, dirX);
    }

    if (input.wasDashPressed() && player.dashCooldown <= 0 && player.dashTimer <= 0) {
      const dashLen = Math.hypot(dirX, dirY);
      if (dashLen > 0) {
        player.dashDirX = dirX / dashLen;
        player.dashDirY = dirY / dashLen;
      } else {
        player.dashDirX = Math.cos(player.facingAngle);
        player.dashDirY = Math.sin(player.facingAngle);
      }
      player.dashTimer = P.DASH_DURATION;
      player.dashCooldown = P.DASH_COOLDOWN;
      player.moveTarget = null;
      if (CB.Audio && CB.Audio.playDash) CB.Audio.playDash(state);
      if (CB.VFX && CB.VFX.spawnFrostMist) {
        CB.VFX.spawnFrostMist(state, player.x, player.y, 8);
      }
    }

    if (player.dashTimer > 0) {
      player.dashTimer = Math.max(0, player.dashTimer - dt);
      player.vx = player.dashDirX * P.DASH_SPEED;
      player.vy = player.dashDirY * P.DASH_SPEED;
    } else {
      const speedScale = player.isCompressing ? 0.55 : 1;
      player.vx = dirX * P.SPEED * speedScale;
      player.vy = dirY * P.SPEED * speedScale;
    }

    player.x += (player.vx + player.knockVx) * dt;
    player.y += (player.vy + player.knockVy) * dt;

    const decay = Math.exp(-10 * dt);
    player.knockVx *= decay;
    player.knockVy *= decay;

    if (Math.hypot(player.vx, player.vy) > 20) {
      player.walkCycle += dt * 11;
    }

    // Clamp to cryogenic vault arena bounds
    player.x = Math.max(arena.left + player.radius, Math.min(arena.right - player.radius, player.x));
    player.y = Math.max(arena.top + player.radius, Math.min(arena.bottom - player.radius, player.y));

    // Soft collision against solid forge hearths so player walks around them
    for (let i = 0; i < state.hearths.length; i++) {
      const h = state.hearths[i];
      const dx = player.x - h.x;
      const dy = player.y - h.y;
      const dist = Math.hypot(dx, dy);
      const minDist = player.radius + h.radius - 2;
      if (dist > 0 && dist < minDist) {
        const push = minDist - dist;
        player.x += (dx / dist) * push;
        player.y += (dy / dist) * push;
      }
    }
  }

  CB.Player = {
    createPlayer,
    updatePlayer,
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = CB.Player;
  }
})(typeof globalThis !== 'undefined' ? globalThis : window);
