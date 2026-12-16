(function (root) {
  const CB = (root.CryoBellows = root.CryoBellows || {});

  function createInputController(canvas) {
    const keysDown = new Set();
    const justPressed = new Set();
    const mouse = {
      x: 640,
      y: 360,
      leftDown: false,
      leftJustPressed: false,
      rightDown: false,
      rightJustPressed: false,
      clickX: 0,
      clickY: 0,
    };

    function mapClientToCanvas(clientX, clientY) {
      if (!canvas || !canvas.getBoundingClientRect) {
        return { x: clientX, y: clientY };
      }
      const rect = canvas.getBoundingClientRect();
      const scaleX = CB.CONSTANTS.CANVAS_WIDTH / Math.max(1, rect.width);
      const scaleY = CB.CONSTANTS.CANVAS_HEIGHT / Math.max(1, rect.height);
      return {
        x: (clientX - rect.left) * scaleX,
        y: (clientY - rect.top) * scaleY,
      };
    }

    function onKeyDown(e) {
      const code = e.code;
      if (
        code === 'Space' ||
        code === 'ArrowUp' ||
        code === 'ArrowDown' ||
        code === 'ArrowLeft' ||
        code === 'ArrowRight'
      ) {
        e.preventDefault();
      }
      if (!keysDown.has(code)) {
        justPressed.add(code);
      }
      keysDown.add(code);
    }

    function onKeyUp(e) {
      keysDown.delete(e.code);
    }

    function onMouseMove(e) {
      const pos = mapClientToCanvas(e.clientX, e.clientY);
      mouse.x = pos.x;
      mouse.y = pos.y;
    }

    function onMouseDown(e) {
      const pos = mapClientToCanvas(e.clientX, e.clientY);
      mouse.x = pos.x;
      mouse.y = pos.y;
      if (e.button === 0) {
        if (!mouse.leftDown) {
          mouse.leftJustPressed = true;
          mouse.clickX = pos.x;
          mouse.clickY = pos.y;
        }
        mouse.leftDown = true;
      } else if (e.button === 2) {
        if (!mouse.rightDown) {
          mouse.rightJustPressed = true;
        }
        mouse.rightDown = true;
      }
    }

    function onMouseUp(e) {
      if (e.button === 0) mouse.leftDown = false;
      if (e.button === 2) mouse.rightDown = false;
    }

    function onContextMenu(e) {
      e.preventDefault();
    }

    function onBlur() {
      keysDown.clear();
      justPressed.clear();
      mouse.leftDown = false;
      mouse.rightDown = false;
    }

    if (typeof root.addEventListener === 'function') {
      root.addEventListener('keydown', onKeyDown);
      root.addEventListener('keyup', onKeyUp);
      root.addEventListener('blur', onBlur);
    }
    if (canvas && typeof canvas.addEventListener === 'function') {
      canvas.addEventListener('mousemove', onMouseMove);
      canvas.addEventListener('mousedown', onMouseDown);
      root.addEventListener('mouseup', onMouseUp);
      canvas.addEventListener('contextmenu', onContextMenu);
    }

    return {
      isDown(code) {
        return keysDown.has(code);
      },
      wasPressed(code) {
        return justPressed.has(code);
      },
      getMoveVector() {
        let dx = 0;
        let dy = 0;
        if (keysDown.has('KeyW') || keysDown.has('ArrowUp')) dy -= 1;
        if (keysDown.has('KeyS') || keysDown.has('ArrowDown')) dy += 1;
        if (keysDown.has('KeyA') || keysDown.has('ArrowLeft')) dx -= 1;
        if (keysDown.has('KeyD') || keysDown.has('ArrowRight')) dx += 1;
        if (dx !== 0 && dy !== 0) {
          const inv = 1 / Math.SQRT2;
          dx *= inv;
          dy *= inv;
        }
        return { x: dx, y: dy };
      },
      isCompressing() {
        return keysDown.has('Space') || mouse.leftDown;
      },
      wasSwitchPressed() {
        return justPressed.has('KeyE') || justPressed.has('KeyF');
      },
      wasDashPressed() {
        return justPressed.has('ShiftLeft') || justPressed.has('ShiftRight');
      },
      wasRestartPressed() {
        return justPressed.has('KeyR');
      },
      wasPausePressed() {
        return justPressed.has('Escape') || justPressed.has('KeyP');
      },
      mouse,
      endFrame() {
        justPressed.clear();
        mouse.leftJustPressed = false;
        mouse.rightJustPressed = false;
      },
      destroy() {
        if (typeof root.removeEventListener === 'function') {
          root.removeEventListener('keydown', onKeyDown);
          root.removeEventListener('keyup', onKeyUp);
          root.removeEventListener('blur', onBlur);
          root.removeEventListener('mouseup', onMouseUp);
        }
        if (canvas && typeof canvas.removeEventListener === 'function') {
          canvas.removeEventListener('mousemove', onMouseMove);
          canvas.removeEventListener('mousedown', onMouseDown);
          canvas.removeEventListener('contextmenu', onContextMenu);
        }
      },
    };
  }

  CB.Input = {
    createInputController,
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = CB.Input;
  }
})(typeof globalThis !== 'undefined' ? globalThis : window);
