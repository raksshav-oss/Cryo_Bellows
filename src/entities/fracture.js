(function (root) {
  const CB = (root.CryoBellows = root.CryoBellows || {});

  function createFracture(config) {
    return {
      id: config.id || 'frac',
      kind: config.kind || 'moving', // 'cycling' | 'moving' | 'patrol'
      x: config.x,
      y: config.y,
      originX: config.x,
      originY: config.y,
      vx: config.vx || 0,
      vy: config.vy || 0,
      ampX: config.ampX || 0,
      ampY: config.ampY || 0,
      freq: config.freq || 1.2,
      phaseOffset: config.phaseOffset || 0,
      radius: config.radius || 24,
      angle: Math.random() * Math.PI * 2,
      spinSpeed: config.spinSpeed !== undefined ? config.spinSpeed : 1.4,
      // Cycling state parameters
      cyclePeriod: config.cyclePeriod || 6.0,
      telegraphDuration: config.telegraphDuration || 1.4,
      activeDuration: config.activeDuration || 2.6,
      cycleTimer: config.cycleOffset || 0,
      // Spawn grace telegraph for moving/patrol fractures
      spawnGrace: config.spawnGrace !== undefined ? config.spawnGrace : 0.9,
      status: 'telegraph', // 'dormant' | 'telegraph' | 'active'
      time: 0,
    };
  }

  function updateFractures(state, dt) {
    const arena = CB.CONSTANTS.ARENA;
    for (let i = 0; i < state.fractures.length; i++) {
      const f = state.fractures[i];
      f.time += dt;
      f.angle += f.spinSpeed * dt;

      if (f.kind === 'cycling') {
        f.cycleTimer = (f.cycleTimer + dt) % f.cyclePeriod;
        const dormantTime = Math.max(0.2, f.cyclePeriod - f.telegraphDuration - f.activeDuration);
        if (f.cycleTimer < dormantTime) {
          f.status = 'dormant';
        } else if (f.cycleTimer < dormantTime + f.telegraphDuration) {
          f.status = 'telegraph';
        } else {
          f.status = 'active';
        }
      } else {
        if (f.spawnGrace > 0) {
          f.spawnGrace = Math.max(0, f.spawnGrace - dt);
          f.status = 'telegraph';
        } else {
          f.status = 'active';
        }

        if (f.kind === 'moving') {
          f.x += f.vx * dt;
          f.y += f.vy * dt;
          if (f.x - f.radius < arena.left) {
            f.x = arena.left + f.radius;
            f.vx = Math.abs(f.vx);
          } else if (f.x + f.radius > arena.right) {
            f.x = arena.right - f.radius;
            f.vx = -Math.abs(f.vx);
          }
          if (f.y - f.radius < arena.top) {
            f.y = arena.top + f.radius;
            f.vy = Math.abs(f.vy);
          } else if (f.y + f.radius > arena.bottom) {
            f.y = arena.bottom - f.radius;
            f.vy = -Math.abs(f.vy);
          }
        } else if (f.kind === 'patrol') {
          const theta = f.time * f.freq + f.phaseOffset;
          f.x = f.originX + Math.sin(theta) * f.ampX;
          f.y = f.originY + Math.cos(theta) * f.ampY;
        }
      }
    }
  }

  CB.Fracture = {
    createFracture,
    updateFractures,
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = CB.Fracture;
  }
})(typeof globalThis !== 'undefined' ? globalThis : window);
