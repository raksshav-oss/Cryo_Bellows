(function (root) {
  const CB = (root.CryoBellows = root.CryoBellows || {});
  CB.LevelsData = CB.LevelsData || {};

  CB.LevelsData.level2 = [
    {
      level: 2,
      phase: 7,
      levelName: 'Level 2: High-Pressure EMP Vault',
      name: 'Phase 7 — EMP Coil Activation',
      hint: 'EMP Pulses temporarily lock your MOST RECENTLY USED valve switch! Plan your flips carefully.',
      sustainTarget: 8,
      linkTransferRate: 0.1,
      playerSpawn: { x: 640, y: 470 },
      hearths: [
        { id: 'A', x: 350, y: 210, initialTemp: 46, targetMin: 64, coolRate: 2.5 },
        { id: 'B', x: 930, y: 210, initialTemp: 46, targetMin: 64, coolRate: 2.5 },
      ],
      hearthLinks: [['A', 'B']],
      valves: [
        { id: 'V1', x: 430, y: 355, routes: ['A', 'B'], initialIndex: 0, label: 'VALVE-1' },
        { id: 'V2', x: 850, y: 355, routes: ['B', 'A'], initialIndex: 0, label: 'VALVE-2' },
      ],
      bladders: [
        { id: 'B1', x: 350, y: 545, valveId: 'V1', power: 25, label: 'BLADDER-1' },
        { id: 'B2', x: 930, y: 545, valveId: 'V2', power: 25, label: 'BLADDER-2' },
      ],
      emp: { enabled: true, interval: 9.5, initialDelay: 6.5, lockDuration: 3.5, x: 640, y: 355 },
      fractures: [
        { id: 'F1', kind: 'moving', x: 640, y: 290, vx: 130, vy: 55, radius: 22 },
      ],
    },
    {
      level: 2,
      phase: 8,
      levelName: 'Level 2: High-Pressure EMP Vault',
      name: 'Phase 8 — Drifting Frost Shards',
      hint: 'Moving brittle frost fractures patrol the bellows floor. Keep moving between pump strokes.',
      sustainTarget: 9,
      linkTransferRate: 0.1,
      playerSpawn: { x: 640, y: 510 },
      hearths: [
        { id: 'A', x: 340, y: 205, initialTemp: 46, targetMin: 65, coolRate: 2.7 },
        { id: 'B', x: 940, y: 205, initialTemp: 46, targetMin: 65, coolRate: 2.7 },
      ],
      hearthLinks: [['A', 'B']],
      valves: [
        { id: 'V1', x: 420, y: 350, routes: ['A', 'B'], initialIndex: 1, label: 'VALVE-1' },
        { id: 'V2', x: 860, y: 350, routes: ['B', 'A'], initialIndex: 1, label: 'VALVE-2' },
      ],
      bladders: [
        { id: 'B1', x: 340, y: 545, valveId: 'V1', power: 25, label: 'BLADDER-1' },
        { id: 'B2', x: 940, y: 545, valveId: 'V2', power: 25, label: 'BLADDER-2' },
      ],
      emp: { enabled: true, interval: 9.0, initialDelay: 6.0, lockDuration: 3.8, x: 640, y: 350 },
      fractures: [
        { id: 'F1', kind: 'moving', x: 250, y: 300, vx: 145, vy: 80, radius: 22 },
        { id: 'F2', kind: 'moving', x: 1030, y: 420, vx: -145, vy: -80, radius: 22 },
      ],
    },
    {
      level: 2,
      phase: 9,
      levelName: 'Level 2: High-Pressure EMP Vault',
      name: 'Phase 9 — Cross-Lane Surge',
      hint: 'Touch a low-priority switch right before EMP triggers so your primary switch stays free!',
      sustainTarget: 9,
      linkTransferRate: 0.1,
      playerSpawn: { x: 640, y: 460 },
      hearths: [
        { id: 'A', x: 330, y: 205, initialTemp: 45, targetMin: 66, coolRate: 2.8 },
        { id: 'B', x: 950, y: 205, initialTemp: 45, targetMin: 66, coolRate: 2.8 },
      ],
      hearthLinks: [['A', 'B']],
      valves: [
        { id: 'V1', x: 450, y: 345, routes: ['A', 'B'], initialIndex: 0, label: 'VALVE-1' },
        { id: 'V2', x: 830, y: 345, routes: ['B', 'A'], initialIndex: 0, label: 'VALVE-2' },
      ],
      bladders: [
        { id: 'B1', x: 300, y: 535, valveId: 'V1', power: 25, label: 'BLADDER-1' },
        { id: 'B2', x: 980, y: 535, valveId: 'V2', power: 25, label: 'BLADDER-2' },
      ],
      emp: { enabled: true, interval: 8.5, initialDelay: 5.5, lockDuration: 4.0, x: 640, y: 345 },
      fractures: [
        { id: 'F1', kind: 'moving', x: 480, y: 270, vx: 155, vy: 95, radius: 23 },
        { id: 'F2', kind: 'moving', x: 800, y: 510, vx: -155, vy: -95, radius: 23 },
        { id: 'F3', kind: 'cycling', x: 640, y: 490, radius: 26, cyclePeriod: 5.0, telegraphDuration: 1.3, activeDuration: 2.3, cycleOffset: 1.5 },
      ],
    },
    {
      level: 2,
      phase: 10,
      levelName: 'Level 2: High-Pressure EMP Vault',
      name: 'Phase 10 — Tri-Hearth EMP Lock',
      hint: 'Three linked hearths under periodic EMP lockouts. Route Valve-1 & Valve-2 smoothly.',
      sustainTarget: 10,
      linkTransferRate: 0.11,
      playerSpawn: { x: 640, y: 495 },
      hearths: [
        { id: 'A', x: 260, y: 215, initialTemp: 47, targetMin: 65, coolRate: 2.6 },
        { id: 'B', x: 640, y: 190, initialTemp: 44, targetMin: 65, coolRate: 2.7 },
        { id: 'C', x: 1020, y: 215, initialTemp: 47, targetMin: 65, coolRate: 2.6 },
      ],
      hearthLinks: [
        ['A', 'B'],
        ['B', 'C'],
      ],
      valves: [
        { id: 'V1', x: 420, y: 355, routes: ['A', 'B'], initialIndex: 0, label: 'VALVE-1' },
        { id: 'V2', x: 860, y: 355, routes: ['C', 'B'], initialIndex: 0, label: 'VALVE-2' },
      ],
      bladders: [
        { id: 'B1', x: 330, y: 545, valveId: 'V1', power: 27, label: 'BLADDER-1' },
        { id: 'B2', x: 950, y: 545, valveId: 'V2', power: 27, label: 'BLADDER-2' },
      ],
      emp: { enabled: true, interval: 8.0, initialDelay: 5.5, lockDuration: 4.0, x: 640, y: 355 },
      fractures: [
        { id: 'F1', kind: 'moving', x: 260, y: 370, vx: 150, vy: 85, radius: 22 },
        { id: 'F2', kind: 'moving', x: 1020, y: 370, vx: -150, vy: -85, radius: 22 },
      ],
    },
    {
      level: 2,
      phase: 11,
      levelName: 'Level 2: High-Pressure EMP Vault',
      name: 'Phase 11 — Sub-Zero Pressure Surge',
      hint: 'Cold drafts accelerate! Keep pumping during EMP lockouts while dodging moving frost shards.',
      sustainTarget: 10,
      linkTransferRate: 0.11,
      playerSpawn: { x: 640, y: 475 },
      hearths: [
        { id: 'A', x: 260, y: 210, initialTemp: 46, targetMin: 66, coolRate: 2.8 },
        { id: 'B', x: 640, y: 190, initialTemp: 44, targetMin: 66, coolRate: 2.9 },
        { id: 'C', x: 1020, y: 210, initialTemp: 46, targetMin: 66, coolRate: 2.8 },
      ],
      hearthLinks: [
        ['A', 'B'],
        ['B', 'C'],
        ['A', 'C'],
      ],
      valves: [
        { id: 'V1', x: 420, y: 350, routes: ['A', 'B', 'C'], initialIndex: 0, label: 'VALVE-1' },
        { id: 'V2', x: 860, y: 350, routes: ['C', 'B', 'A'], initialIndex: 0, label: 'VALVE-2' },
      ],
      bladders: [
        { id: 'B1', x: 330, y: 545, valveId: 'V1', power: 28, label: 'BLADDER-1' },
        { id: 'B2', x: 950, y: 545, valveId: 'V2', power: 28, label: 'BLADDER-2' },
      ],
      emp: { enabled: true, interval: 7.5, initialDelay: 5.0, lockDuration: 4.2, x: 640, y: 350 },
      fractures: [
        { id: 'F1', kind: 'moving', x: 300, y: 310, vx: 165, vy: 90, radius: 22 },
        { id: 'F2', kind: 'moving', x: 980, y: 310, vx: -165, vy: 90, radius: 22 },
        { id: 'F3', kind: 'patrol', x: 640, y: 485, ampX: 165, ampY: 45, freq: 1.6, phaseOffset: 0, radius: 23 },
      ],
    },
    {
      level: 2,
      phase: 12,
      levelName: 'Level 2: High-Pressure EMP Vault',
      name: 'Phase 12 — High-Pressure EMP Finale',
      hint: 'Level 2 Finale: Balance 3 linked hearths under moving frost fractures and rapid EMP pulses!',
      sustainTarget: 11,
      linkTransferRate: 0.12,
      playerSpawn: { x: 640, y: 495 },
      hearths: [
        { id: 'A', x: 250, y: 210, initialTemp: 46, targetMin: 68, coolRate: 2.9 },
        { id: 'B', x: 640, y: 185, initialTemp: 44, targetMin: 68, coolRate: 3.0 },
        { id: 'C', x: 1030, y: 210, initialTemp: 46, targetMin: 68, coolRate: 2.9 },
      ],
      hearthLinks: [
        ['A', 'B'],
        ['B', 'C'],
        ['A', 'C'],
      ],
      valves: [
        { id: 'V1', x: 410, y: 350, routes: ['A', 'B'], initialIndex: 0, label: 'VALVE-1' },
        { id: 'V2', x: 640, y: 365, routes: ['B', 'A', 'C'], initialIndex: 0, label: 'VALVE-2' },
        { id: 'V3', x: 870, y: 350, routes: ['C', 'B'], initialIndex: 0, label: 'VALVE-3' },
      ],
      bladders: [
        { id: 'B1', x: 320, y: 550, valveId: 'V1', power: 26, label: 'BLADDER-1' },
        { id: 'B2', x: 640, y: 555, valveId: 'V2', power: 26, label: 'BLADDER-2' },
        { id: 'B3', x: 960, y: 550, valveId: 'V3', power: 26, label: 'BLADDER-3' },
      ],
      emp: { enabled: true, interval: 7.2, initialDelay: 5.0, lockDuration: 4.4, x: 640, y: 355 },
      fractures: [
        { id: 'F1', kind: 'moving', x: 240, y: 310, vx: 170, vy: 95, radius: 22 },
        { id: 'F2', kind: 'moving', x: 1040, y: 310, vx: -170, vy: 95, radius: 22 },
        { id: 'F3', kind: 'patrol', x: 640, y: 455, ampX: 210, ampY: 38, freq: 1.75, phaseOffset: 1.2, radius: 23 },
      ],
    },
  ];

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = CB.LevelsData.level2;
  }
})(typeof globalThis !== 'undefined' ? globalThis : window);
