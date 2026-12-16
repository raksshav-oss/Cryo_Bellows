(function (root) {
  const CB = (root.CryoBellows = root.CryoBellows || {});

  function findValveById(state, valveId) {
    for (let i = 0; i < state.valves.length; i++) {
      if (state.valves[i].id === valveId) return state.valves[i];
    }
    return null;
  }

  function emitBlast(state, bladder, surgeAmount, isPerfect) {
    const valve = findValveById(state, bladder.valveId);
    if (!valve) return;

    state.airflows.push({
      bladderId: bladder.id,
      valveId: valve.id,
      stage: 'to_valve', // 'to_valve' -> 'to_hearth'
      x: bladder.x,
      y: bladder.y,
      progress: 0,
      speedToValve: 4.5,
      speedToHearth: 3.1,
      amount: surgeAmount,
      isPerfect: !!isPerfect,
      targetHearthId: null,
    });
  }

  function updateAirflows(state, dt) {
    for (let i = state.airflows.length - 1; i >= 0; i--) {
      const flow = state.airflows[i];
      const valve = findValveById(state, flow.valveId);
      const bladder = state.bladders.find((b) => b.id === flow.bladderId);
      if (!valve || !bladder) {
        state.airflows.splice(i, 1);
        continue;
      }

      if (flow.stage === 'to_valve') {
        flow.progress += flow.speedToValve * dt;
        const t = Math.min(1, flow.progress);
        flow.x = bladder.x + (valve.x - bladder.x) * t;
        flow.y = bladder.y + (valve.y - bladder.y) * t;
        if (flow.progress >= 1) {
          flow.stage = 'to_hearth';
          flow.progress = 0;
          flow.targetHearthId = CB.Valve.getActiveHearthId(valve);
        }
      } else {
        const hearth = state.hearths.find((h) => h.id === flow.targetHearthId);
        if (!hearth) {
          state.airflows.splice(i, 1);
          continue;
        }
        flow.progress += flow.speedToHearth * dt;
        const t = Math.min(1, flow.progress);
        flow.x = valve.x + (hearth.x - valve.x) * t;
        flow.y = valve.y + (hearth.y - valve.y) * t;
        if (flow.progress >= 1) {
          if (CB.Hearth && CB.Hearth.addHeat) {
            CB.Hearth.addHeat(state, hearth, flow.amount, flow.isPerfect);
          }
          state.airflows.splice(i, 1);
        }
      }
    }
  }

  CB.Airflow = {
    emitBlast,
    updateAirflows,
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = CB.Airflow;
  }
})(typeof globalThis !== 'undefined' ? globalThis : window);
