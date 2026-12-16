(function (root) {
  const CB = (root.CryoBellows = root.CryoBellows || {});

  function roundRectPath(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }

  function renderTopBar(ctx, state) {
    const C = CB.CONSTANTS;
    const COL = C.COLORS;
    const cfg = state.phaseConfig;

    ctx.fillStyle = COL.hudBg;
    ctx.fillRect(0, 0, C.CANVAS_WIDTH, 88);
    ctx.strokeStyle = COL.vaultTrim;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, 88);
    ctx.lineTo(C.CANVAS_WIDTH, 88);
    ctx.stroke();

    // Left block: Level / Phase + Suit Integrity
    ctx.fillStyle = COL.cryoCyan;
    ctx.font = 'bold 14px "Segoe UI", sans-serif';
    ctx.textAlign = 'left';
    const levelTitle = cfg ? 'LVL ' + cfg.level + '/5 · PHASE ' + cfg.phase + '/30' : 'CRYO BELLOWS';
    ctx.fillText(levelTitle, 24, 26);

    ctx.fillStyle = COL.textMain;
    ctx.font = 'bold 18px "Segoe UI", sans-serif';
    ctx.fillText(cfg ? cfg.name : '', 24, 49);

    // Suit integrity pips
    const player = state.player;
    const maxHp = player ? player.maxHp : 3;
    const hp = player ? player.hp : 3;
    ctx.fillStyle = COL.textMuted;
    ctx.font = '12px "Segoe UI", sans-serif';
    ctx.fillText('SUIT', 24, 73);
    for (let i = 0; i < maxHp; i++) {
      const px = 64 + i * 26;
      const py = 62;
      roundRectPath(ctx, px, py, 20, 12, 3);
      ctx.fillStyle = i < hp ? COL.cryoCyan : '#1e293b';
      ctx.fill();
      ctx.strokeStyle = i < hp ? '#99f6e4' : '#334155';
      ctx.lineWidth = 1.5;
      ctx.stroke();
    }

    // Center block: Forge Sustain Bar
    const barW = 380;
    const barH = 22;
    const barX = (C.CANVAS_WIDTH - barW) / 2;
    const barY = 38;
    const sustainRatio = Math.min(1, state.sustainTimer / Math.max(0.1, state.sustainTarget));

    ctx.textAlign = 'center';
    ctx.font = 'bold 13px "Segoe UI", sans-serif';
    ctx.fillStyle = state.allHearthsInZone ? COL.successGreen : COL.forgeAmber;
    const sustainLabel = state.allHearthsInZone
      ? 'FORGE EQUILIBRIUM ACTIVE — SUSTAINING (' +
        state.sustainTimer.toFixed(1) +
        's / ' +
        state.sustainTarget.toFixed(1) +
        's)'
      : 'BRING ALL LINKED HEARTHS TO TARGET TEMP (' +
        state.sustainTimer.toFixed(1) +
        's / ' +
        state.sustainTarget.toFixed(1) +
        's)';
    ctx.fillText(sustainLabel, C.CANVAS_WIDTH / 2, 26);

    roundRectPath(ctx, barX, barY, barW, barH, 6);
    ctx.fillStyle = '#0f172a';
    ctx.fill();
    ctx.strokeStyle = state.allHearthsInZone ? COL.successGreen : '#334155';
    ctx.lineWidth = 2;
    ctx.stroke();

    if (sustainRatio > 0) {
      roundRectPath(ctx, barX + 2, barY + 2, Math.max(8, (barW - 4) * sustainRatio), barH - 4, 4);
      const grad = ctx.createLinearGradient(barX, barY, barX + barW, barY);
      grad.addColorStop(0, COL.forgeAmber);
      grad.addColorStop(1, COL.successGreen);
      ctx.fillStyle = grad;
      ctx.fill();
    }

    ctx.fillStyle = COL.textMuted;
    ctx.font = '11px "Segoe UI", sans-serif';
    ctx.fillText('WASD/Arrows: Move · Space/Click: Compress · E/Click: Switch Valve · Shift: Dash · R: Restart', C.CANVAS_WIDTH / 2, 77);

    // Right block: EMP Pulse Meter
    ctx.textAlign = 'right';
    if (state.emp && state.emp.enabled) {
      const emp = state.emp;
      const ratio = Math.max(0, Math.min(1, 1 - emp.timer / emp.interval));
      const ex = C.CANVAS_WIDTH - 244;
      const ey = 36;
      const ew = 220;
      const eh = 16;

      ctx.font = 'bold 13px "Segoe UI", sans-serif';
      ctx.fillStyle = ratio > 0.78 ? COL.empArc : COL.empViolet;
      const targetText = state.lastUsedValveId ? 'NEXT LOCK: ' + state.lastUsedValveId : 'NO SWITCH USED';
      ctx.fillText('EMP PULSE IN ' + emp.timer.toFixed(1) + 's · ' + targetText, C.CANVAS_WIDTH - 24, 26);

      roundRectPath(ctx, ex, ey, ew, eh, 5);
      ctx.fillStyle = '#130f26';
      ctx.fill();
      ctx.strokeStyle = COL.empViolet;
      ctx.lineWidth = 1.5;
      ctx.stroke();

      roundRectPath(ctx, ex + 2, ey + 2, Math.max(4, (ew - 4) * ratio), eh - 4, 3);
      ctx.fillStyle = ratio > 0.78 ? COL.empArc : COL.empViolet;
      ctx.fill();
    } else {
      ctx.fillStyle = COL.textMuted;
      ctx.font = 'bold 13px "Segoe UI", sans-serif';
      ctx.fillText('EMP COILS: OFFLINE', C.CANVAS_WIDTH - 24, 34);
    }

    ctx.fillStyle = COL.textMuted;
    ctx.font = '12px "Segoe UI", sans-serif';
    const soundLabel = state.muted ? '[M] Muted' : '[M] Audio On';
    const cbLabel = state.colorblindMode ? '[C] CB Symbols' : '[C] Standard';
    ctx.fillText('[R] Restart · [P] Pause · ' + soundLabel + ' · ' + cbLabel, C.CANVAS_WIDTH - 24, 75);
  }

  function renderBottomBar(ctx, state) {
    const C = CB.CONSTANTS;
    const COL = C.COLORS;
    const y = 668;

    ctx.fillStyle = COL.hudBg;
    ctx.fillRect(0, y, C.CANVAS_WIDTH, C.CANVAS_HEIGHT - y);
    ctx.strokeStyle = COL.vaultTrim;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(C.CANVAS_WIDTH, y);
    ctx.stroke();

    const hearths = state.hearths || [];
    const count = hearths.length;
    const cardW = 210;
    const gap = 18;
    const totalW = count * cardW + Math.max(0, count - 1) * gap;
    const startX = (C.CANVAS_WIDTH - totalW) / 2;

    for (let i = 0; i < count; i++) {
      const h = hearths[i];
      const cx = startX + i * (cardW + gap);
      const cy = y + 10;
      const ch = 32;

      roundRectPath(ctx, cx, cy, cardW, ch, 6);
      ctx.fillStyle = '#0f172a';
      ctx.fill();
      ctx.strokeStyle = h.inZone ? COL.successGreen : h.critical ? COL.dangerRed : '#334155';
      ctx.lineWidth = 1.8;
      ctx.stroke();

      const fillRatio = Math.max(0, Math.min(1, h.temp / 100));
      if (fillRatio > 0) {
        roundRectPath(ctx, cx + 2, cy + 2, Math.max(6, (cardW - 4) * fillRatio), ch - 4, 4);
        ctx.fillStyle = h.inZone ? 'rgba(52, 211, 153, 0.35)' : h.critical ? 'rgba(244, 63, 94, 0.45)' : 'rgba(245, 158, 11, 0.35)';
        ctx.fill();
      }

      // Target temperature marker line
      const targetX = cx + 2 + (cardW - 4) * (h.targetMin / 100);
      ctx.strokeStyle = COL.forgeCore;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(targetX, cy + 2);
      ctx.lineTo(targetX, cy + ch - 2);
      ctx.stroke();

      ctx.textAlign = 'left';
      ctx.font = 'bold 13px "Segoe UI", sans-serif';
      ctx.fillStyle = COL.textMain;
      ctx.fillText('HEARTH ' + h.id, cx + 10, cy + 21);

      ctx.textAlign = 'right';
      ctx.fillStyle = h.inZone ? COL.successGreen : h.critical ? COL.dangerRed : COL.forgeAmber;
      ctx.fillText(Math.round(h.temp) + '% / ' + h.targetMin + '%', cx + cardW - 10, cy + 21);
    }

    // Contextual tutorial hint on left side if configured
    if (state.phaseConfig && state.phaseConfig.hint) {
      ctx.textAlign = 'left';
      ctx.fillStyle = COL.cryoFrost;
      ctx.font = '12px "Segoe UI", sans-serif';
      ctx.fillText(state.phaseConfig.hint, 22, y + 31);
    }
  }

  function renderHUD(ctx, state) {
    renderTopBar(ctx, state);
    renderBottomBar(ctx, state);
  }

  CB.HUD = {
    renderHUD,
    roundRectPath,
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = CB.HUD;
  }
})(typeof globalThis !== 'undefined' ? globalThis : window);
