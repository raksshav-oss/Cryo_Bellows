(function (root) {
  const CB = (root.CryoBellows = root.CryoBellows || {});

  function triggerShake(state, magnitude, duration) {
    if (!state || !state.camera) return;
    state.camera.shakeMagnitude = Math.max(state.camera.shakeMagnitude, magnitude);
    state.camera.shakeTime = Math.max(state.camera.shakeTime, duration);
  }

  function updateCamera(state, dt) {
    const cam = state.camera;
    if (cam.shakeTime > 0) {
      cam.shakeTime = Math.max(0, cam.shakeTime - dt);
      const decay = cam.shakeTime > 0 ? cam.shakeMagnitude : 0;
      cam.offsetX = (Math.random() * 2 - 1) * decay;
      cam.offsetY = (Math.random() * 2 - 1) * decay;
      if (cam.shakeTime === 0) {
        cam.shakeMagnitude = 0;
        cam.offsetX = 0;
        cam.offsetY = 0;
      }
    } else {
      cam.offsetX = 0;
      cam.offsetY = 0;
    }
  }

  function createLoop(onUpdate, onRender) {
    const C = CB.CONSTANTS;
    let rafId = null;
    let lastTime = 0;
    let accumulator = 0;
    let running = false;

    function frame(timestamp) {
      if (!running) return;
      if (lastTime === 0) lastTime = timestamp;
      let frameDt = (timestamp - lastTime) / 1000;
      lastTime = timestamp;
      if (frameDt > C.MAX_FRAME_DT) frameDt = C.MAX_FRAME_DT;
      if (frameDt < 0) frameDt = 0;

      accumulator += frameDt;
      while (accumulator >= C.FIXED_DT) {
        onUpdate(C.FIXED_DT);
        accumulator -= C.FIXED_DT;
      }

      onRender();
      rafId = root.requestAnimationFrame(frame);
    }

    return {
      start() {
        if (running) return;
        running = true;
        lastTime = 0;
        accumulator = 0;
        rafId = root.requestAnimationFrame(frame);
      },
      stop() {
        running = false;
        if (rafId !== null && root.cancelAnimationFrame) {
          root.cancelAnimationFrame(rafId);
        }
        rafId = null;
      },
    };
  }

  CB.Engine = {
    triggerShake,
    updateCamera,
    createLoop,
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = CB.Engine;
  }
})(typeof globalThis !== 'undefined' ? globalThis : window);
