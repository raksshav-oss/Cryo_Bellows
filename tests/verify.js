const test = require('node:test');
const assert = require('node:assert/strict');

// Load all Cryo Bellows modules in browser script order
require('../src/core/constants.js');
require('../src/core/state.js');
require('../src/core/input.js');
require('../src/core/engine.js');
require('../src/audio/sfx.js');
require('../src/vfx/particles.js');
require('../src/entities/player.js');
require('../src/entities/bladder.js');
require('../src/entities/valve.js');
require('../src/entities/airflow.js');
require('../src/entities/hearth.js');
require('../src/entities/emp.js');
require('../src/entities/fracture.js');
require('../src/systems/collision.js');
require('../src/levels/level1.js');
require('../src/levels/level2.js');
require('../src/levels/level3.js');
require('../src/levels/level4.js');
require('../src/levels/level5.js');
require('../src/levels/registry.js');
require('../src/systems/progression.js');
require('../src/render/sprites.js');
require('../src/render/hud.js');
require('../src/render/overlays.js');
require('../src/main.js');

const CB = globalThis.CryoBellows;

function createMockInput() {
  const pressed = new Set();
  const down = new Set();
  return {
    pressed,
    down,
    mouse: { x: 640, y: 360, leftDown: false, leftJustPressed: false, rightDown: false, rightJustPressed: false, clickX: 0, clickY: 0 },
    isDown: (c) => down.has(c),
    wasPressed: (c) => pressed.has(c),
    getMoveVector: () => ({ x: 0, y: 0 }),
    isCompressing: () => down.has('Space'),
    wasSwitchPressed: () => pressed.has('KeyE'),
    wasDashPressed: () => pressed.has('ShiftLeft'),
    wasRestartPressed: () => pressed.has('KeyR'),
    wasPausePressed: () => pressed.has('Escape'),
    endFrame() {
      pressed.clear();
      this.mouse.leftJustPressed = false;
      this.mouse.rightJustPressed = false;
    },
  };
}

test('5 levels and 30 phases are registered with valid topology', () => {
  const levels = CB.Levels.getLevelsSummary();
  assert.equal(levels.length, 5);
  const all = CB.Levels.getAllPhases();
  assert.equal(all.length, 30);

  for (let i = 0; i < 30; i++) {
    const p = all[i];
    assert.equal(p.phase, i + 1);
    assert.equal(p.level, Math.floor(i / 6) + 1);
    assert.ok(p.hearths.length >= 2, `Phase ${p.phase} should have >=2 hearths`);
    assert.ok(p.valves.length >= 1, `Phase ${p.phase} should have >=1 valve`);
    assert.ok(p.bladders.length >= 1, `Phase ${p.phase} should have >=1 bladder`);

    const hearthIds = new Set(p.hearths.map((h) => h.id));
    const valveIds = new Set(p.valves.map((v) => v.id));

    for (const pair of p.hearthLinks) {
      assert.ok(hearthIds.has(pair[0]) && hearthIds.has(pair[1]), `Invalid hearth link in phase ${p.phase}`);
    }
    for (const v of p.valves) {
      for (const route of v.routes) {
        assert.ok(hearthIds.has(route), `Invalid route ${route} on valve ${v.id} in phase ${p.phase}`);
      }
    }
    for (const b of p.bladders) {
      assert.ok(valveIds.has(b.valveId), `Invalid valveId ${b.valveId} on bladder ${b.id} in phase ${p.phase}`);
    }
  }
});

test('compressing bladder sends airflow through aligned valve to heat hearth', () => {
  const state = CB.State.createGameState();
  const input = createMockInput();
  CB.Progression.loadPhase(state, 1);

  const bladder = state.bladders[0];
  state.player.x = bladder.x;
  state.player.y = bladder.y;
  const initialTemp = state.hearths[0].temp;

  input.down.add('Space');
  for (let step = 0; step < 80; step++) {
    CB.Main.stepSimulation(state, input, 1 / 60);
  }
  input.down.delete('Space');
  for (let step = 0; step < 60; step++) {
    CB.Main.stepSimulation(state, input, 1 / 60);
  }

  assert.ok(state.stats.compressions >= 1, 'Expected at least 1 bellows compression surge');
  assert.ok(state.hearths[0].temp > initialTemp, 'Expected Hearth A temperature to increase after bellows surge');
});

test('EMP pulse locks the most recently used frost-valve switch', () => {
  const state = CB.State.createGameState();
  const input = createMockInput();
  CB.Progression.loadPhase(state, 7);

  const valve1 = state.valves[0];
  state.player.x = valve1.x;
  state.player.y = valve1.y;

  // Toggle valve 1
  input.pressed.add('KeyE');
  CB.Main.stepSimulation(state, input, 1 / 60);
  assert.equal(state.lastUsedValveId, valve1.id);
  const idxAfterSwitch = valve1.activeIndex;

  // Force EMP pulse
  CB.EMP.triggerEMPPulse(state);
  assert.ok(valve1.empLockTimer > 0, 'Most recently used valve should be EMP locked');

  // Attempt to toggle locked valve should fail
  input.pressed.add('KeyE');
  CB.Main.stepSimulation(state, input, 1 / 60);
  assert.equal(valve1.activeIndex, idxAfterSwitch, 'Locked valve must not switch');
});

test('active brittle frost fracture collision reduces HP and triggers GAME_OVER at 0 HP', () => {
  const state = CB.State.createGameState();
  const input = createMockInput();
  CB.Progression.loadPhase(state, 7);

  const f = state.fractures[0];
  f.spawnGrace = 0;
  f.status = 'active';
  state.player.hp = 1;
  state.player.x = f.x;
  state.player.y = f.y;

  CB.Main.stepSimulation(state, input, 1 / 60);
  assert.equal(state.player.hp, 0);
  assert.equal(state.screen, CB.CONSTANTS.SCREENS.GAME_OVER);

  // Instant restart with R
  input.pressed.add('KeyR');
  CB.Main.stepSimulation(state, input, 1 / 60);
  assert.equal(state.screen, CB.CONSTANTS.SCREENS.PLAYING);
  assert.equal(state.player.hp, CB.CONSTANTS.PLAYER.MAX_HP);
});

test('sustaining all hearths wins Phase 1 and completing Phase 30 triggers GAME_WIN', () => {
  const state = CB.State.createGameState();
  const input = createMockInput();

  CB.Progression.loadPhase(state, 1);
  for (const h of state.hearths) h.temp = 95;
  state.sustainTimer = state.sustainTarget - 0.01;
  CB.Main.stepSimulation(state, input, 0.05);
  assert.equal(state.screen, CB.CONSTANTS.SCREENS.PHASE_WIN);

  CB.Progression.loadPhase(state, 30);
  for (const h of state.hearths) h.temp = 95;
  state.sustainTimer = state.sustainTarget - 0.01;
  CB.Main.stepSimulation(state, input, 0.05);
  assert.equal(state.screen, CB.CONSTANTS.SCREENS.GAME_WIN);
});
