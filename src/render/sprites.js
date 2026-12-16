(function (root) {
  const CB = (root.CryoBellows = root.CryoBellows || {});

  function renderArena(ctx, state) {
    const C = CB.CONSTANTS;
    const COL = C.COLORS;
    const A = C.ARENA;

    ctx.fillStyle = COL.vaultFloor;
    ctx.fillRect(0, 0, C.CANVAS_WIDTH, C.CANVAS_HEIGHT);

    // Subtle steel floor plates
    ctx.strokeStyle = COL.vaultGrid;
    ctx.lineWidth = 1;
    for (let x = A.left; x <= A.right; x += 64) {
      ctx.beginPath();
      ctx.moveTo(x, A.top);
      ctx.lineTo(x, A.bottom);
      ctx.stroke();
    }
    for (let y = A.top; y <= A.bottom; y += 64) {
      ctx.beginPath();
      ctx.moveTo(A.left, y);
      ctx.lineTo(A.right, y);
      ctx.stroke();
    }

    // Chamber border
    ctx.strokeStyle = COL.vaultTrim;
    ctx.lineWidth = 4;
    ctx.strokeRect(A.left, A.top, A.right - A.left, A.bottom - A.top);

    // EMP central emitter coil (if enabled)
    if (state.emp && state.emp.enabled) {
      const emp = state.emp;
      const pulseRatio = 1 - emp.timer / emp.interval;
      ctx.save();
      ctx.translate(emp.x, emp.y);
      ctx.beginPath();
      ctx.arc(0, 0, 18, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(168, 85, 247, 0.16)';
      ctx.fill();
      ctx.strokeStyle = pulseRatio > 0.78 ? COL.empArc : COL.empViolet;
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(0, 0, 24, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * pulseRatio);
      ctx.strokeStyle = COL.empArc;
      ctx.lineWidth = 3;
      ctx.stroke();
      ctx.restore();
    }
  }

  function renderConduits(ctx, state) {
    const COL = CB.CONSTANTS.COLORS;

    // Thermal bridge links between hearths
    const links = state.hearthLinks || [];
    for (let i = 0; i < links.length; i++) {
      const pair = links[i];
      const hA = state.hearths.find((h) => h.id === pair[0]);
      const hB = state.hearths.find((h) => h.id === pair[1]);
      if (!hA || !hB) continue;

      ctx.save();
      ctx.strokeStyle = 'rgba(245, 158, 11, 0.25)';
      ctx.lineWidth = 8;
      ctx.beginPath();
      ctx.moveTo(hA.x, hA.y);
      ctx.lineTo(hB.x, hB.y);
      ctx.stroke();

      ctx.setLineDash([8, 8]);
      ctx.strokeStyle = 'rgba(254, 240, 138, 0.45)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(hA.x, hA.y);
      ctx.lineTo(hB.x, hB.y);
      ctx.stroke();
      ctx.restore();
    }

    // Bladder -> Valve intake hoses
    for (let i = 0; i < state.bladders.length; i++) {
      const b = state.bladders[i];
      const v = state.valves.find((vl) => vl.id === b.valveId);
      if (!v) continue;
      ctx.save();
      ctx.strokeStyle = b.isActive || b.pulseGlow > 0.1 ? COL.cryoCyan : '#23425c';
      ctx.lineWidth = 7;
      ctx.beginPath();
      ctx.moveTo(b.x, b.y);
      ctx.lineTo(v.x, v.y);
      ctx.stroke();
      ctx.restore();
    }

    // Valve -> Hearth bellows pipes
    for (let i = 0; i < state.valves.length; i++) {
      const v = state.valves[i];
      const activeId = CB.Valve.getActiveHearthId(v);
      for (let r = 0; r < v.routes.length; r++) {
        const hId = v.routes[r];
        const h = state.hearths.find((ht) => ht.id === hId);
        if (!h) continue;
        const isActive = hId === activeId;
        ctx.save();
        if (isActive) {
          ctx.strokeStyle = v.empLockTimer > 0 ? COL.empViolet : COL.cryoBlue;
          ctx.lineWidth = 6;
          ctx.beginPath();
          ctx.moveTo(v.x, v.y);
          ctx.lineTo(h.x, h.y);
          ctx.stroke();
        } else {
          ctx.setLineDash([6, 8]);
          ctx.strokeStyle = 'rgba(100, 116, 139, 0.4)';
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.moveTo(v.x, v.y);
          ctx.lineTo(h.x, h.y);
          ctx.stroke();
        }
        ctx.restore();
      }
    }
  }

  function renderHearths(ctx, state) {
    const COL = CB.CONSTANTS.COLORS;
    for (let i = 0; i < state.hearths.length; i++) {
      const h = state.hearths[i];
      const tempRatio = Math.max(0, Math.min(1, h.temp / 100));
      const targetRatio = h.targetMin / 100;

      ctx.save();
      ctx.translate(h.x, h.y);

      // Outer glow
      const glowRadius = h.radius + 14 + h.heatPulse * 12;
      const grad = ctx.createRadialGradient(0, 0, h.radius * 0.4, 0, 0, glowRadius);
      grad.addColorStop(0, h.inZone ? 'rgba(52, 211, 153, 0.42)' : h.critical ? 'rgba(244, 63, 94, 0.45)' : 'rgba(245, 158, 11, 0.35)');
      grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(0, 0, glowRadius, 0, Math.PI * 2);
      ctx.fill();

      // Armored octagonal casing
      ctx.beginPath();
      for (let k = 0; k < 8; k++) {
        const a = (k * Math.PI) / 4 + Math.PI / 8;
        const px = Math.cos(a) * h.radius;
        const py = Math.sin(a) * h.radius;
        if (k === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fillStyle = '#132030';
      ctx.fill();
      ctx.strokeStyle = h.inZone ? COL.successGreen : h.critical ? COL.dangerRed : COL.forgeAmber;
      ctx.lineWidth = 3;
      ctx.stroke();

      // Inner molten core scaled by temp
      ctx.beginPath();
      ctx.arc(0, 0, Math.max(6, (h.radius - 10) * tempRatio), 0, Math.PI * 2);
      ctx.fillStyle = h.inZone ? COL.forgeCore : h.critical ? COL.dangerRed : COL.forgeHot;
      ctx.fill();

      // Radial temperature arc
      ctx.beginPath();
      ctx.arc(0, 0, h.radius + 7, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * tempRatio);
      ctx.strokeStyle = h.inZone ? COL.successGreen : h.critical ? COL.dangerRed : COL.forgeAmber;
      ctx.lineWidth = 4;
      ctx.stroke();

      // Target temperature tick
      const tickAngle = -Math.PI / 2 + Math.PI * 2 * targetRatio;
      ctx.beginPath();
      ctx.moveTo(Math.cos(tickAngle) * (h.radius + 2), Math.sin(tickAngle) * (h.radius + 2));
      ctx.lineTo(Math.cos(tickAngle) * (h.radius + 12), Math.sin(tickAngle) * (h.radius + 12));
      ctx.strokeStyle = COL.forgeCore;
      ctx.lineWidth = 2.5;
      ctx.stroke();

      ctx.textAlign = 'center';
      ctx.fillStyle = '#0f172a';
      ctx.font = 'bold 14px "Segoe UI", sans-serif';
      ctx.fillText(h.id, 0, 5);

      ctx.fillStyle = COL.textMain;
      ctx.font = 'bold 12px "Segoe UI", sans-serif';
      ctx.fillText(Math.round(h.temp) + '%', 0, -h.radius - 14);

      if (state.colorblindMode) {
        ctx.fillStyle = h.inZone ? COL.successGreen : h.critical ? COL.dangerRed : COL.forgeAmber;
        ctx.font = 'bold 11px "Segoe UI", sans-serif';
        ctx.fillText(h.inZone ? '[OK]' : h.critical ? '[CRIT!]' : '[LOW]', 0, h.radius + 18);
      }
      ctx.restore();
    }
  }

  function renderBladders(ctx, state) {
    const COL = CB.CONSTANTS.COLORS;
    for (let i = 0; i < state.bladders.length; i++) {
      const b = state.bladders[i];
      const squash = 1 - b.compression * 0.42;

      ctx.save();
      ctx.translate(b.x, b.y);

      if (b.inRange) {
        ctx.beginPath();
        ctx.arc(0, 0, b.radius + 12, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(94, 234, 212, 0.55)';
        ctx.lineWidth = 2;
        ctx.setLineDash([5, 5]);
        ctx.stroke();
        ctx.setLineDash([]);
      }

      // Ribbed bellows bladder
      ctx.save();
      ctx.scale(1 + b.compression * 0.14, squash);
      for (let ring = 2; ring >= 0; ring--) {
        const r = b.radius - ring * 7;
        ctx.beginPath();
        ctx.arc(0, 0, r, 0, Math.PI * 2);
        ctx.fillStyle = ring === 0 ? '#0f293d' : ring === 1 ? '#16425b' : '#1e5b78';
        ctx.fill();
        ctx.strokeStyle = b.isActive || b.pulseGlow > 0.2 ? COL.cryoCyan : '#38bdf8';
        ctx.lineWidth = 2;
        ctx.stroke();
      }
      // Inner pressure core
      ctx.beginPath();
      ctx.arc(0, 0, 8 + b.compression * 10, 0, Math.PI * 2);
      ctx.fillStyle = b.compression > 0.85 ? COL.forgeCore : COL.cryoCyan;
      ctx.fill();
      ctx.restore();

      // Compression arc gauge
      if (b.compression > 0.02) {
        ctx.beginPath();
        ctx.arc(0, 0, b.radius + 6, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * b.compression);
        ctx.strokeStyle = b.compression >= 0.9 ? COL.forgeCore : COL.cryoCyan;
        ctx.lineWidth = 3.5;
        ctx.stroke();
      }

      ctx.textAlign = 'center';
      ctx.fillStyle = COL.cryoFrost;
      ctx.font = 'bold 11px "Segoe UI", sans-serif';
      ctx.fillText(b.label, 0, b.radius + 18);

      if (b.inRange) {
        ctx.fillStyle = COL.cryoCyan;
        ctx.font = 'bold 11px "Segoe UI", sans-serif';
        ctx.fillText('[SPACE / HOLD CLICK]', 0, -b.radius - 14);
      }
      ctx.restore();
    }
  }

  function renderValves(ctx, state) {
    const COL = CB.CONSTANTS.COLORS;
    for (let i = 0; i < state.valves.length; i++) {
      const v = state.valves[i];
      const locked = v.empLockTimer > 0;
      const activeHearth = CB.Valve.getActiveHearthId(v);

      ctx.save();
      ctx.translate(v.x, v.y);

      if (v.inRange) {
        ctx.beginPath();
        ctx.arc(0, 0, v.radius + 11, 0, Math.PI * 2);
        ctx.strokeStyle = locked ? COL.empArc : COL.forgeAmber;
        ctx.lineWidth = 2;
        ctx.setLineDash([4, 4]);
        ctx.stroke();
        ctx.setLineDash([]);
      }

      const isEmpTarget =
        !locked &&
        state.emp &&
        state.emp.enabled &&
        state.emp.timer <= 2.2 &&
        state.lastUsedValveId === v.id;
      if (isEmpTarget) {
        ctx.beginPath();
        ctx.arc(0, 0, v.radius + 15, 0, Math.PI * 2);
        ctx.strokeStyle = COL.empArc;
        ctx.lineWidth = 2.5;
        ctx.stroke();
        ctx.textAlign = 'center';
        ctx.fillStyle = COL.empArc;
        ctx.font = 'bold 10px "Segoe UI", sans-serif';
        ctx.fillText('EMP TARGET', 0, -v.radius - 26);
      }

      // Rotating bellows nozzle pointing at target hearth
      ctx.save();
      ctx.rotate(v.nozzleAngle);
      ctx.fillStyle = locked ? COL.empViolet : COL.cryoBlue;
      ctx.fillRect(4, -7, v.radius + 8, 14);
      ctx.strokeStyle = COL.textMain;
      ctx.lineWidth = 1.5;
      ctx.strokeRect(4, -7, v.radius + 8, 14);
      ctx.restore();

      // Valve hub
      ctx.beginPath();
      ctx.arc(0, 0, v.radius, 0, Math.PI * 2);
      ctx.fillStyle = locked ? '#2b123d' : v.switchFlash > 0.1 ? '#1e4b66' : '#13263b';
      ctx.fill();
      ctx.strokeStyle = locked ? COL.empArc : v.deniedFlash > 0 ? COL.dangerRed : COL.cryoCyan;
      ctx.lineWidth = 2.8;
      ctx.stroke();

      // EMP lock timer arc
      if (locked && v.empMaxLock > 0) {
        const lockRatio = v.empLockTimer / v.empMaxLock;
        ctx.beginPath();
        ctx.arc(0, 0, v.radius + 6, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * lockRatio);
        ctx.strokeStyle = COL.empArc;
        ctx.lineWidth = 4;
        ctx.stroke();
      }

      ctx.textAlign = 'center';
      ctx.fillStyle = COL.textMain;
      ctx.font = 'bold 12px "Segoe UI", sans-serif';
      ctx.fillText('→' + (activeHearth || '?'), 0, 4);

      ctx.fillStyle = locked ? COL.empArc : COL.textMuted;
      ctx.font = 'bold 11px "Segoe UI", sans-serif';
      ctx.fillText(locked ? 'LOCKED ' + v.empLockTimer.toFixed(1) + 's' : v.label, 0, v.radius + 18);

      if (v.inRange && !locked) {
        ctx.fillStyle = COL.forgeCore;
        ctx.font = 'bold 11px "Segoe UI", sans-serif';
        ctx.fillText('[E / CLICK]', 0, -v.radius - 13);
      }
      ctx.restore();
    }
  }

  function renderAirflows(ctx, state) {
    const COL = CB.CONSTANTS.COLORS;
    for (let i = 0; i < state.airflows.length; i++) {
      const f = state.airflows[i];
      ctx.save();
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.isPerfect ? 10 : 7, 0, Math.PI * 2);
      ctx.fillStyle = f.isPerfect ? COL.forgeCore : COL.cryoCyan;
      ctx.fill();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.restore();
    }
  }

  function renderFractures(ctx, state) {
    const COL = CB.CONSTANTS.COLORS;
    for (let i = 0; i < state.fractures.length; i++) {
      const f = state.fractures[i];
      ctx.save();
      ctx.translate(f.x, f.y);

      if (f.status === 'dormant') {
        ctx.beginPath();
        ctx.arc(0, 0, f.radius * 0.7, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(103, 232, 249, 0.2)';
        ctx.lineWidth = 1.5;
        ctx.setLineDash([4, 6]);
        ctx.stroke();
      } else if (f.status === 'telegraph') {
        ctx.beginPath();
        ctx.arc(0, 0, f.radius, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(103, 232, 249, 0.14)';
        ctx.fill();
        ctx.strokeStyle = COL.fractureOuter;
        ctx.lineWidth = 2;
        ctx.setLineDash([6, 4]);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.textAlign = 'center';
        ctx.fillStyle = COL.fractureCore;
        ctx.font = 'bold 14px "Segoe UI", sans-serif';
        ctx.fillText('!', 0, 5);
      } else {
        // Active jagged crystalline brittle frost fracture
        ctx.rotate(f.angle);
        ctx.beginPath();
        const spikes = 6;
        for (let k = 0; k < spikes * 2; k++) {
          const r = k % 2 === 0 ? f.radius + 3 : f.radius * 0.48;
          const a = (k * Math.PI) / spikes;
          const px = Math.cos(a) * r;
          const py = Math.sin(a) * r;
          if (k === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fillStyle = 'rgba(103, 232, 249, 0.45)';
        ctx.fill();
        ctx.strokeStyle = COL.fractureCore;
        ctx.lineWidth = 2.2;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(0, 0, f.radius * 0.35, 0, Math.PI * 2);
        ctx.fillStyle = COL.fractureCore;
        ctx.fill();

        if (state.colorblindMode) {
          ctx.rotate(-f.angle);
          ctx.textAlign = 'center';
          ctx.fillStyle = COL.dangerRed;
          ctx.font = 'bold 10px "Segoe UI", sans-serif';
          ctx.fillText('ICE!', 0, f.radius + 14);
        }
      }

      ctx.restore();
    }
  }

  function renderPlayer(ctx, state) {
    const p = state.player;
    if (!p) return;
    const COL = CB.CONSTANTS.COLORS;

    if (p.invulnTimer > 0 && Math.floor(p.invulnTimer * 16) % 2 === 0) {
      ctx.save();
      ctx.globalAlpha = 0.45;
      drawPlayerBody(ctx, p, COL);
      ctx.restore();
    } else {
      drawPlayerBody(ctx, p, COL);
    }
  }

  function drawPlayerBody(ctx, p, COL) {
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.facingAngle);

    // Pressurized cryo tank on back
    ctx.fillStyle = '#0ea5e9';
    ctx.fillRect(-15, -10, 9, 20);
    ctx.strokeStyle = '#bae6fd';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(-15, -10, 9, 20);

    // Armored suit body
    ctx.beginPath();
    ctx.arc(0, 0, p.radius, 0, Math.PI * 2);
    ctx.fillStyle = p.dashTimer > 0 ? COL.cryoCyan : '#1e3a5f';
    ctx.fill();
    ctx.strokeStyle = COL.cryoCyan;
    ctx.lineWidth = 2.8;
    ctx.stroke();

    // Glowing helmet visor facing forward
    ctx.beginPath();
    ctx.arc(6, 0, 8, -Math.PI / 2, Math.PI / 2);
    ctx.fillStyle = COL.forgeCore;
    ctx.fill();

    ctx.restore();
  }

  function renderEffects(ctx, state) {
    const COL = CB.CONSTANTS.COLORS;

    // EMP shockwave rings
    if (state.emp && state.emp.waves) {
      for (let i = 0; i < state.emp.waves.length; i++) {
        const w = state.emp.waves[i];
        ctx.save();
        ctx.globalAlpha = w.alpha;
        ctx.beginPath();
        ctx.arc(w.x, w.y, w.radius, 0, Math.PI * 2);
        ctx.strokeStyle = COL.empArc;
        ctx.lineWidth = 5;
        ctx.stroke();
        ctx.restore();
      }
    }

    // Particles
    for (let i = 0; i < state.particles.length; i++) {
      const pt = state.particles[i];
      ctx.save();
      ctx.globalAlpha = Math.max(0, pt.life / pt.maxLife);
      ctx.fillStyle = pt.color;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, pt.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // Floating combat/action texts
    for (let i = 0; i < state.floatingTexts.length; i++) {
      const ft = state.floatingTexts[i];
      ctx.save();
      ctx.globalAlpha = Math.max(0, ft.life / ft.maxLife);
      ctx.textAlign = 'center';
      ctx.font = 'bold 13px "Segoe UI", sans-serif';
      ctx.fillStyle = ft.color;
      ctx.fillText(ft.text, ft.x, ft.y);
      ctx.restore();
    }
  }

  function renderWorld(ctx, state) {
    ctx.save();
    if (state.camera) {
      ctx.translate(state.camera.offsetX, state.camera.offsetY);
    }
    renderArena(ctx, state);
    renderConduits(ctx, state);
    renderHearths(ctx, state);
    renderBladders(ctx, state);
    renderValves(ctx, state);
    renderAirflows(ctx, state);
    renderFractures(ctx, state);
    renderPlayer(ctx, state);
    renderEffects(ctx, state);
    ctx.restore();
  }

  CB.Sprites = {
    renderWorld,
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = CB.Sprites;
  }
})(typeof globalThis !== 'undefined' ? globalThis : window);
