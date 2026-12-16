(function (root) {
  const CB = (root.CryoBellows = root.CryoBellows || {});

  function roundRect(ctx, x, y, w, h, r) {
    if (CB.HUD && CB.HUD.roundRectPath) {
      CB.HUD.roundRectPath(ctx, x, y, w, h, r);
      return;
    }
    ctx.beginPath();
    ctx.rect(x, y, w, h);
    ctx.closePath();
  }

  function drawButton(ctx, btn, mouse) {
    const COL = CB.CONSTANTS.COLORS;
    const hovered =
      mouse &&
      mouse.x >= btn.x &&
      mouse.x <= btn.x + btn.w &&
      mouse.y >= btn.y &&
      mouse.y <= btn.y + btn.h;

    roundRect(ctx, btn.x, btn.y, btn.w, btn.h, 8);
    ctx.fillStyle = hovered ? btn.hoverBg || '#1e3a5f' : btn.bg || '#102338';
    ctx.fill();
    ctx.strokeStyle = hovered ? btn.hoverBorder || COL.cryoCyan : btn.border || COL.vaultTrim;
    ctx.lineWidth = hovered ? 2.5 : 1.8;
    ctx.stroke();

    ctx.fillStyle = btn.textColor || COL.textMain;
    ctx.font = btn.font || 'bold 16px "Segoe UI", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(btn.label, btn.x + btn.w / 2, btn.y + btn.h / 2);
    ctx.textBaseline = 'alphabetic';
  }

  function getTitleButtons() {
    return [
      { id: 'start_phase1', x: 440, y: 405, w: 400, h: 52, label: 'ENTER VAULT — START LEVEL 1 (PHASE 1)', border: '#5eead4', hoverBg: '#163a4f' },
      { id: 'open_select', x: 440, y: 472, w: 400, h: 48, label: 'SELECT LEVEL / PHASE (5 LEVELS · 30 PHASES)', border: '#38bdf8' },
      { id: 'jump_level2', x: 440, y: 534, w: 400, h: 44, label: 'JUMP TO LEVEL 2 FINALE (EMP + MOVING FRACTURES)', border: '#a855f7' },
    ];
  }

  function getPhaseSelectButtons(state) {
    const btns = [];
    const levels = CB.Levels ? CB.Levels.getLevelsSummary() : [];
    const startX = 95;
    const startY = 128;
    const rowH = 96;

    for (let li = 0; li < levels.length; li++) {
      const lvl = levels[li];
      const ry = startY + li * rowH;
      for (let pi = 0; pi < lvl.phases.length; pi++) {
        const p = lvl.phases[pi];
        const done = !!state.progress.completedPhases[p.phase];
        btns.push({
          id: 'select_phase_' + p.phase,
          phase: p.phase,
          x: startX + 340 + pi * 124,
          y: ry + 26,
          w: 112,
          h: 48,
          label: 'P' + p.phase + (done ? ' ★' : ''),
          border: done ? '#34d399' : '#38bdf8',
          bg: done ? '#0e2d28' : '#102338',
          hoverBg: '#1b3f5e',
          font: 'bold 15px "Segoe UI", sans-serif',
        });
      }
    }
    btns.push({
      id: 'back_title',
      x: 520,
      y: 632,
      w: 240,
      h: 46,
      label: 'BACK TO TITLE',
      border: '#94a3b8',
    });
    return btns;
  }

  function getPauseButtons() {
    return [
      { id: 'resume', x: 490, y: 295, w: 300, h: 48, label: 'RESUME [P / ESC]', border: '#5eead4' },
      { id: 'restart', x: 490, y: 358, w: 300, h: 48, label: 'INSTANT RESTART [R]', border: '#f59e0b' },
      { id: 'open_select', x: 490, y: 421, w: 300, h: 48, label: 'LEVEL / PHASE SELECT', border: '#38bdf8' },
      { id: 'back_title', x: 490, y: 484, w: 300, h: 48, label: 'RETURN TO TITLE', border: '#94a3b8' },
    ];
  }

  function renderTitleScreen(ctx, state, mouse) {
    const C = CB.CONSTANTS;
    const COL = C.COLORS;

    ctx.fillStyle = 'rgba(5, 11, 19, 0.92)';
    ctx.fillRect(0, 0, C.CANVAS_WIDTH, C.CANVAS_HEIGHT);

    ctx.textAlign = 'center';
    ctx.fillStyle = COL.cryoCyan;
    ctx.font = 'bold 15px "Segoe UI", sans-serif';
    ctx.fillText('CRYOGENIC STORAGE VAULTS · ACTION · 5 LEVELS · 30 PHASES', 640, 108);

    ctx.fillStyle = COL.textMain;
    ctx.font = 'bold 64px "Segoe UI", sans-serif';
    ctx.fillText('CRYO BELLOWS', 640, 178);

    ctx.fillStyle = COL.forgeAmber;
    ctx.font = 'bold 18px "Segoe UI", sans-serif';
    ctx.fillText('COMPRESS AIR BLADDERS · ALIGN FROST-VALVES · SUSTAIN LINKED HEARTHS', 640, 218);

    // Controls legend card
    roundRect(ctx, 210, 246, 860, 134, 10);
    ctx.fillStyle = 'rgba(15, 29, 46, 0.9)';
    ctx.fill();
    ctx.strokeStyle = COL.vaultTrim;
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = COL.cryoFrost;
    ctx.font = 'bold 14px "Segoe UI", sans-serif';
    ctx.fillText('VAULT CONTROLS & MECHANICS', 640, 274);

    ctx.fillStyle = COL.textMain;
    ctx.font = '14px "Segoe UI", sans-serif';
    ctx.fillText('Move: WASD / Arrow Keys (or Right-Click)   ·   Dash: SHIFT   ·   Instant Restart: R', 640, 304);
    ctx.fillText('Compress Bladder: Hold SPACE or Left-Click near Bladder (release on rebound for PERFECT SURGE)', 640, 330);
    ctx.fillText('Switch Frost-Valve: E / F or Left-Click Switch · Watch EMP pulses (locks last-used switch) & Frost Fractures!', 640, 356);

    const buttons = getTitleButtons();
    for (let i = 0; i < buttons.length; i++) {
      drawButton(ctx, buttons[i], mouse);
    }

    ctx.fillStyle = COL.textMuted;
    ctx.font = '13px "Segoe UI", sans-serif';
    const completedCount = Object.keys(state.progress.completedPhases || {}).length;
    ctx.fillText('Vault Stabilization Progress: ' + completedCount + ' / 30 Phases Completed', 640, 628);
  }

  function renderPhaseSelect(ctx, state, mouse) {
    const C = CB.CONSTANTS;
    const COL = C.COLORS;
    const levels = CB.Levels ? CB.Levels.getLevelsSummary() : [];

    ctx.fillStyle = 'rgba(5, 11, 19, 0.95)';
    ctx.fillRect(0, 0, C.CANVAS_WIDTH, C.CANVAS_HEIGHT);

    ctx.textAlign = 'center';
    ctx.fillStyle = COL.cryoCyan;
    ctx.font = 'bold 30px "Segoe UI", sans-serif';
    ctx.fillText('VAULT SECTOR SELECT — 5 LEVELS · 30 PHASES', 640, 68);

    ctx.fillStyle = COL.textMuted;
    ctx.font = '14px "Segoe UI", sans-serif';
    ctx.fillText('Select any phase below to deploy immediately. Completed phases are marked with ★.', 640, 96);

    for (let li = 0; li < levels.length; li++) {
      const lvl = levels[li];
      const ry = 128 + li * 96;
      roundRect(ctx, 82, ry, 1116, 84, 8);
      ctx.fillStyle = 'rgba(13, 25, 41, 0.9)';
      ctx.fill();
      ctx.strokeStyle = COL.vaultTrim;
      ctx.lineWidth = 1.5;
      ctx.stroke();

      ctx.textAlign = 'left';
      ctx.fillStyle = COL.forgeAmber;
      ctx.font = 'bold 15px "Segoe UI", sans-serif';
      ctx.fillText(lvl.levelName, 102, ry + 36);

      ctx.fillStyle = COL.textMuted;
      ctx.font = '12px "Segoe UI", sans-serif';
      const firstPhase = lvl.phases[0] ? lvl.phases[0].phase : 1;
      const lastPhase = lvl.phases[lvl.phases.length - 1] ? lvl.phases[lvl.phases.length - 1].phase : 6;
      ctx.fillText('Phases ' + firstPhase + '–' + lastPhase, 102, ry + 58);
    }

    const buttons = getPhaseSelectButtons(state);
    for (let i = 0; i < buttons.length; i++) {
      drawButton(ctx, buttons[i], mouse);
    }
  }

  function renderPauseOverlay(ctx, state, mouse) {
    const C = CB.CONSTANTS;
    const COL = C.COLORS;
    ctx.fillStyle = 'rgba(4, 9, 16, 0.8)';
    ctx.fillRect(0, 0, C.CANVAS_WIDTH, C.CANVAS_HEIGHT);

    roundRect(ctx, 410, 175, 460, 395, 12);
    ctx.fillStyle = '#0d1b2d';
    ctx.fill();
    ctx.strokeStyle = COL.cryoCyan;
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.textAlign = 'center';
    ctx.fillStyle = COL.cryoCyan;
    ctx.font = 'bold 34px "Segoe UI", sans-serif';
    ctx.fillText('VAULT PAUSED', 640, 232);

    ctx.fillStyle = COL.textMuted;
    ctx.font = '14px "Segoe UI", sans-serif';
    ctx.fillText(state.phaseConfig ? state.phaseConfig.name : '', 640, 264);

    const buttons = getPauseButtons();
    for (let i = 0; i < buttons.length; i++) {
      drawButton(ctx, buttons[i], mouse);
    }
  }

  function getActiveButtons(state) {
    const S = CB.CONSTANTS.SCREENS;
    if (state.screen === S.TITLE) return getTitleButtons();
    if (state.screen === S.PHASE_SELECT) return getPhaseSelectButtons(state);
    if (state.screen === S.PAUSED) return getPauseButtons();
    return [];
  }

  function renderOverlays(ctx, state, mouse) {
    const S = CB.CONSTANTS.SCREENS;
    if (state.screen === S.TITLE) renderTitleScreen(ctx, state, mouse);
    else if (state.screen === S.PHASE_SELECT) renderPhaseSelect(ctx, state, mouse);
    else if (state.screen === S.PAUSED) renderPauseOverlay(ctx, state, mouse);
  }

  CB.Overlays = {
    drawButton,
    getActiveButtons,
    renderOverlays,
    roundRect,
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = CB.Overlays;
  }
})(typeof globalThis !== 'undefined' ? globalThis : window);
