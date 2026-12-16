(function (root) {
  const CB = (root.CryoBellows = root.CryoBellows || {});

  function getAllPhases() {
    const data = CB.LevelsData || {};
    return []
      .concat(data.level1 || [])
      .concat(data.level2 || [])
      .concat(data.level3 || [])
      .concat(data.level4 || [])
      .concat(data.level5 || [])
      .sort((a, b) => a.phase - b.phase);
  }

  function getPhaseConfig(phaseNumber) {
    const all = getAllPhases();
    return all.find((p) => p.phase === phaseNumber) || all[0] || null;
  }

  function getLevelsSummary() {
    const all = getAllPhases();
    const map = {};
    for (let i = 0; i < all.length; i++) {
      const p = all[i];
      if (!map[p.level]) {
        map[p.level] = {
          level: p.level,
          levelName: p.levelName,
          phases: [],
        };
      }
      map[p.level].phases.push(p);
    }
    return Object.keys(map)
      .map((k) => map[k])
      .sort((a, b) => a.level - b.level);
  }

  CB.Levels = {
    getAllPhases,
    getPhaseConfig,
    getLevelsSummary,
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = CB.Levels;
  }
})(typeof globalThis !== 'undefined' ? globalThis : window);
