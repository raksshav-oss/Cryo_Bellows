(function (root) {
  const CB = (root.CryoBellows = root.CryoBellows || {});

  function handleButtonAction(state, btn) {
    const S = CB.CONSTANTS.SCREENS;
    if (!btn) return;
    if (btn.id === 'start_phase1') {
      CB.Progression.loadPhase(state, 1);
    } else if (btn.id === 'jump_level2') {
      CB.Progression.loadPhase(state, 12);
    } else if (btn.id === 'open_select') {
      state.screen = S.PHASE_SELECT;
    } else if (btn.id === 'back_title') {
      state.screen = S.TITLE;
    } else if (btn.id === 'resume') {
      state.screen = S.PLAYING;
    } else if (btn.id === 'restart') {
      CB.Progression.loadPhase(state, state.currentPhaseNumber);
    } else if (btn.id === 'next_phase') {
      CB.Progression.loadPhase(state, state.currentPhaseNumber + 1);
    } else if (btn.phase) {
      CB.Progression.loadPhase(state, btn.phase);
    }
  }

  function handleGlobalShortcuts(state, input) {
    const S = CB.CONSTANTS.SCREENS;

    if (input.wasPressed('KeyM')) {
      state.muted = !state.muted;
    }
    if (input.wasPressed('KeyC')) {
      state.colorblindMode = !state.colorblindMode;
    }

    if (
      input.wasRestartPressed() &&
      (state.screen === S.PLAYING ||
        state.screen === S.PAUSED ||
        state.screen === S.PHASE_WIN ||
        state.screen === S.GAME_OVER)
    ) {
      CB.Progression.loadPhase(state, state.currentPhaseNumber);
      return;
    }

    if (input.wasPausePressed()) {
      if (state.screen === S.PLAYING) {
        state.screen = S.PAUSED;
        return;
      }
      if (state.screen === S.PAUSED) {
        state.screen = S.PLAYING;
        return;
      }
      if (state.screen === S.PHASE_SELECT) {
        state.screen = S.TITLE;
        return;
      }
    }

    if (state.screen === S.TITLE && (input.wasPressed('Enter') || input.wasPressed('Space'))) {
      CB.Progression.loadPhase(state, 1);
      return;
    }

    if (state.screen === S.PHASE_WIN && (input.wasPressed('Enter') || input.wasPressed('Space'))) {
      CB.Progression.loadPhase(state, state.currentPhaseNumber + 1);
      return;
    }

    if (state.screen === S.GAME_OVER && (input.wasPressed('Enter') || input.wasPressed('Space'))) {
      CB.Progression.loadPhase(state, state.currentPhaseNumber);
      return;
    }

    if (state.screen !== S.PLAYING && input.mouse.leftJustPressed) {
      const buttons = CB.Overlays.getActiveButtons(state);
      for (let i = 0; i < buttons.length; i++) {
        const b = buttons[i];
        if (
          input.mouse.clickX >= b.x &&
          input.mouse.clickX <= b.x + b.w &&
          input.mouse.clickY >= b.y &&
          input.mouse.clickY <= b.y + b.h
        ) {
          handleButtonAction(state, b);
          break;
        }
      }
    }
  }

  function stepSimulation(state, input, dt) {
    handleGlobalShortcuts(state, input);

    if (state.screen === CB.CONSTANTS.SCREENS.PLAYING) {
      CB.Player.updatePlayer(state, input, dt);
      CB.Bladder.updateBladders(state, input, dt);
      CB.Valve.updateValves(state, input, dt);
      CB.Airflow.updateAirflows(state, dt);
      CB.Hearth.updateHearths(state, dt);
      CB.EMP.updateEMP(state, dt);
      CB.Fracture.updateFractures(state, dt);
      CB.Collision.updateCollisions(state, input);
      CB.VFX.updateVFX(state, dt);
      CB.Engine.updateCamera(state, dt);
      CB.Progression.updateProgression(state, dt);
    }

    input.endFrame();
  }

  function renderGame(ctx, state, input) {
    const S = CB.CONSTANTS.SCREENS;
    if (state.screen === S.TITLE || state.screen === S.PHASE_SELECT) {
      CB.Overlays.renderOverlays(ctx, state, input.mouse);
      return;
    }

    CB.Sprites.renderWorld(ctx, state);
    CB.HUD.renderHUD(ctx, state);

    if (state.screen !== S.PLAYING) {
      CB.Overlays.renderOverlays(ctx, state, input.mouse);
    }
  }

  function bootstrap() {
    if (typeof document === 'undefined') return null;
    const canvas = document.getElementById('gameCanvas');
    if (!canvas) return null;
    const ctx = canvas.getContext('2d');
    const state = CB.State.createGameState();
    const input = CB.Input.createInputController(canvas);

    // Pre-load phase 1 behind the title screen for crisp backdrop if desired
    CB.Progression.loadPhase(state, 1);
    state.screen = CB.CONSTANTS.SCREENS.TITLE;

    const loop = CB.Engine.createLoop(
      (dt) => stepSimulation(state, input, dt),
      () => renderGame(ctx, state, input)
    );
    loop.start();

    root.__CRYO_BELLOWS__ = { state, input, loop };
    return root.__CRYO_BELLOWS__;
  }

  CB.Main = {
    stepSimulation,
    renderGame,
    handleButtonAction,
    bootstrap,
  };

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', bootstrap);
    } else {
      bootstrap();
    }
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = CB.Main;
  }
})(typeof globalThis !== 'undefined' ? globalThis : window);
