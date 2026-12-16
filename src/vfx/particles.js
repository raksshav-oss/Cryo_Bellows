(function (root) {
  const CB = (root.CryoBellows = root.CryoBellows || {});

  function spawnBurst(state, x, y, count, color, speedMin, speedMax, sizeMin, sizeMax, life) {
    if (!state || !state.particles) return;
    for (let i = 0; i < count; i++) {
      const ang = Math.random() * Math.PI * 2;
      const spd = speedMin + Math.random() * (speedMax - speedMin);
      state.particles.push({
        x,
        y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        size: sizeMin + Math.random() * (sizeMax - sizeMin),
        color,
        life,
        maxLife: life,
      });
    }
  }

  function spawnFrostMist(state, x, y, count) {
    spawnBurst(state, x, y, count || 10, CB.CONSTANTS.COLORS.cryoFrost, 30, 120, 2, 5, 0.45);
  }

  function spawnEmbers(state, x, y, count) {
    spawnBurst(state, x, y, count || 12, CB.CONSTANTS.COLORS.forgeHot, 50, 160, 2.5, 5.5, 0.55);
  }

  function spawnValveSparks(state, x, y) {
    spawnBurst(state, x, y, 10, CB.CONSTANTS.COLORS.cryoCyan, 60, 150, 2, 4, 0.35);
  }

  function spawnEMPSparks(state, x, y, count) {
    spawnBurst(state, x, y, count || 14, CB.CONSTANTS.COLORS.empArc, 70, 190, 2, 5, 0.5);
  }

  function spawnFractureShatter(state, x, y, count) {
    spawnBurst(state, x, y, count || 16, CB.CONSTANTS.COLORS.fractureOuter, 80, 220, 3, 6.5, 0.55);
  }

  function spawnFloatingText(state, x, y, text, color) {
    if (!state || !state.floatingTexts) return;
    state.floatingTexts.push({
      x,
      y,
      text,
      color: color || CB.CONSTANTS.COLORS.textMain,
      life: 1.05,
      maxLife: 1.05,
    });
  }

  function updateVFX(state, dt) {
    for (let i = state.particles.length - 1; i >= 0; i--) {
      const p = state.particles[i];
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vx *= Math.exp(-3.5 * dt);
      p.vy *= Math.exp(-3.5 * dt);
      p.life -= dt;
      if (p.life <= 0) {
        state.particles.splice(i, 1);
      }
    }

    for (let i = state.floatingTexts.length - 1; i >= 0; i--) {
      const ft = state.floatingTexts[i];
      ft.y -= 28 * dt;
      ft.life -= dt;
      if (ft.life <= 0) {
        state.floatingTexts.splice(i, 1);
      }
    }
  }

  CB.VFX = {
    spawnFrostMist,
    spawnEmbers,
    spawnValveSparks,
    spawnEMPSparks,
    spawnFractureShatter,
    spawnFloatingText,
    updateVFX,
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = CB.VFX;
  }
})(typeof globalThis !== 'undefined' ? globalThis : window);
