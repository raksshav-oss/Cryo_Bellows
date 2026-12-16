(function (root) {
  const CB = (root.CryoBellows = root.CryoBellows || {});
  CB.LevelsData = CB.LevelsData || {};

  CB.LevelsData.level1 = [
    {
      level: 1,
      phase: 1,
      levelName: 'Level 1: Controlled Tutorial Vault',
      name: 'Phase 1 — First Compression',
      hint: 'Stand by BLADDER-1, hold SPACE or Left-Click to pump heat, then press E at VALVE-1 to switch hearths.',
      sustainTarget: 6,
      linkTransferRate: 0.08,
      playerSpawn: { x: 640, y: 470 },
      hearths: [
        { id: 'A', x: 380, y: 215, initialTemp: 48, targetMin: 60, coolRate: 1.8 },
        { id: 'B', x: 900, y: 215, initialTemp: 44, targetMin: 60, coolRate: 1.8 },
      ],
      hearthLinks: [['A', 'B']],
      valves: [
        { id: 'V1', x: 640, y: 345, routes: ['A', 'B'], initialIndex: 0, label: 'VALVE-1' },
      ],
      bladders: [
        { id: 'B1', x: 640, y: 545, valveId: 'V1', power: 26, label: 'BLADDER-1' },
      ],
      emp: { enabled: false },
      fractures: [],
    },
    {
      level: 1,
      phase: 2,
      levelName: 'Level 1: Controlled Tutorial Vault',
      name: 'Phase 2 — Rhythmic Rebound',
      hint: 'Release after full pump and let the bladder rebound for a PERFECT SURGE (+35% heat).',
      sustainTarget: 7,
      linkTransferRate: 0.09,
      playerSpawn: { x: 640, y: 475 },
      hearths: [
        { id: 'A', x: 350, y: 215, initialTemp: 45, targetMin: 62, coolRate: 2.3 },
        { id: 'B', x: 930, y: 215, initialTemp: 42, targetMin: 62, coolRate: 2.3 },
      ],
      hearthLinks: [['A', 'B']],
      valves: [
        { id: 'V1', x: 640, y: 350, routes: ['A', 'B'], initialIndex: 0, label: 'VALVE-1' },
      ],
      bladders: [
        { id: 'B1', x: 640, y: 550, valveId: 'V1', power: 25, label: 'BLADDER-1' },
      ],
      emp: { enabled: false },
      fractures: [],
    },
    {
      level: 1,
      phase: 3,
      levelName: 'Level 1: Controlled Tutorial Vault',
      name: 'Phase 3 — Twin Bellows Array',
      hint: 'Two bladders and two cross-routed valves! Align both valves to sustain the twin hearths.',
      sustainTarget: 8,
      linkTransferRate: 0.1,
      playerSpawn: { x: 640, y: 455 },
      hearths: [
        { id: 'A', x: 360, y: 210, initialTemp: 46, targetMin: 64, coolRate: 2.7 },
        { id: 'B', x: 920, y: 210, initialTemp: 44, targetMin: 64, coolRate: 2.7 },
      ],
      hearthLinks: [['A', 'B']],
      valves: [
        { id: 'V1', x: 430, y: 360, routes: ['A', 'B'], initialIndex: 1, label: 'VALVE-1' },
        { id: 'V2', x: 850, y: 360, routes: ['B', 'A'], initialIndex: 1, label: 'VALVE-2' },
      ],
      bladders: [
        { id: 'B1', x: 360, y: 545, valveId: 'V1', power: 24, label: 'BLADDER-1' },
        { id: 'B2', x: 920, y: 545, valveId: 'V2', power: 24, label: 'BLADDER-2' },
      ],
      emp: { enabled: false },
      fractures: [],
    },
    {
      level: 1,
      phase: 4,
      levelName: 'Level 1: Controlled Tutorial Vault',
      name: 'Phase 4 — Cycling Frost Cracks',
      hint: 'Watch the floor! Brittle frost fractures telegraph with ice rings before crystallizing.',
      sustainTarget: 8,
      linkTransferRate: 0.1,
      playerSpawn: { x: 640, y: 450 },
      hearths: [
        { id: 'A', x: 360, y: 210, initialTemp: 48, targetMin: 64, coolRate: 2.6 },
        { id: 'B', x: 920, y: 210, initialTemp: 48, targetMin: 64, coolRate: 2.6 },
      ],
      hearthLinks: [['A', 'B']],
      valves: [
        { id: 'V1', x: 430, y: 355, routes: ['A', 'B'], initialIndex: 0, label: 'VALVE-1' },
        { id: 'V2', x: 850, y: 355, routes: ['B', 'A'], initialIndex: 0, label: 'VALVE-2' },
      ],
      bladders: [
        { id: 'B1', x: 360, y: 545, valveId: 'V1', power: 24, label: 'BLADDER-1' },
        { id: 'B2', x: 920, y: 545, valveId: 'V2', power: 24, label: 'BLADDER-2' },
      ],
      emp: { enabled: false },
      fractures: [
        { id: 'F1', kind: 'cycling', x: 520, y: 450, radius: 26, cyclePeriod: 5.8, telegraphDuration: 1.5, activeDuration: 2.4, cycleOffset: 0.5 },
        { id: 'F2', kind: 'cycling', x: 760, y: 450, radius: 26, cyclePeriod: 5.8, telegraphDuration: 1.5, activeDuration: 2.4, cycleOffset: 3.1 },
      ],
    },
    {
      level: 1,
      phase: 5,
      levelName: 'Level 1: Controlled Tutorial Vault',
      name: 'Phase 5 — Corridor Fissures',
      hint: 'Cycling frost fractures guard the valve lanes. Use SHIFT to dash cleanly across.',
      sustainTarget: 9,
      linkTransferRate: 0.1,
      playerSpawn: { x: 640, y: 545 },
      hearths: [
        { id: 'A', x: 340, y: 205, initialTemp: 46, targetMin: 65, coolRate: 2.8 },
        { id: 'B', x: 940, y: 205, initialTemp: 46, targetMin: 65, coolRate: 2.8 },
      ],
      hearthLinks: [['A', 'B']],
      valves: [
        { id: 'V1', x: 420, y: 350, routes: ['A', 'B'], initialIndex: 1, label: 'VALVE-1' },
        { id: 'V2', x: 860, y: 350, routes: ['B', 'A'], initialIndex: 1, label: 'VALVE-2' },
      ],
      bladders: [
        { id: 'B1', x: 340, y: 545, valveId: 'V1', power: 24, label: 'BLADDER-1' },
        { id: 'B2', x: 940, y: 545, valveId: 'V2', power: 24, label: 'BLADDER-2' },
      ],
      emp: { enabled: false },
      fractures: [
        { id: 'F1', kind: 'cycling', x: 640, y: 355, radius: 28, cyclePeriod: 5.2, telegraphDuration: 1.4, activeDuration: 2.3, cycleOffset: 0 },
        { id: 'F2', kind: 'cycling', x: 410, y: 445, radius: 24, cyclePeriod: 5.4, telegraphDuration: 1.4, activeDuration: 2.4, cycleOffset: 2.2 },
        { id: 'F3', kind: 'cycling', x: 870, y: 445, radius: 24, cyclePeriod: 5.4, telegraphDuration: 1.4, activeDuration: 2.4, cycleOffset: 4.0 },
      ],
    },
    {
      level: 1,
      phase: 6,
      levelName: 'Level 1: Controlled Tutorial Vault',
      name: 'Phase 6 — Tri-Hearth Vault Exam',
      hint: 'Final Tutorial Chamber: 3 linked hearths! Route Valve-1 & Valve-2 to feed Center Hearth B.',
      sustainTarget: 10,
      linkTransferRate: 0.11,
      playerSpawn: { x: 640, y: 495 },
      hearths: [
        { id: 'A', x: 270, y: 215, initialTemp: 48, targetMin: 64, coolRate: 2.5 },
        { id: 'B', x: 640, y: 195, initialTemp: 44, targetMin: 64, coolRate: 2.6 },
        { id: 'C', x: 1010, y: 215, initialTemp: 48, targetMin: 64, coolRate: 2.5 },
      ],
      hearthLinks: [
        ['A', 'B'],
        ['B', 'C'],
      ],
      valves: [
        { id: 'V1', x: 430, y: 360, routes: ['A', 'B'], initialIndex: 0, label: 'VALVE-1' },
        { id: 'V2', x: 850, y: 360, routes: ['C', 'B'], initialIndex: 0, label: 'VALVE-2' },
      ],
      bladders: [
        { id: 'B1', x: 350, y: 550, valveId: 'V1', power: 26, label: 'BLADDER-1' },
        { id: 'B2', x: 930, y: 550, valveId: 'V2', power: 26, label: 'BLADDER-2' },
      ],
      emp: { enabled: false },
      fractures: [
        { id: 'F1', kind: 'cycling', x: 640, y: 360, radius: 26, cyclePeriod: 5.0, telegraphDuration: 1.3, activeDuration: 2.2, cycleOffset: 0.4 },
        { id: 'F2', kind: 'cycling', x: 460, y: 465, radius: 24, cyclePeriod: 5.4, telegraphDuration: 1.4, activeDuration: 2.2, cycleOffset: 2.1 },
        { id: 'F3', kind: 'cycling', x: 820, y: 465, radius: 24, cyclePeriod: 5.4, telegraphDuration: 1.4, activeDuration: 2.2, cycleOffset: 3.8 },
      ],
    },
  ];

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = CB.LevelsData.level1;
  }
})(typeof globalThis !== 'undefined' ? globalThis : window);
