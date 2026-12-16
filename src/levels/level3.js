(function (root) {
  const CB = (root.CryoBellows = root.CryoBellows || {});
  CB.LevelsData = CB.LevelsData || {};

  CB.LevelsData.level3 = [
    {
      level: 3,
      phase: 13,
      levelName: 'Level 3: Cryo Manifold Array',
      name: 'Phase 13 — Flank Manifold Intake',
      hint: 'Side-mounted air bladders feed central manifold valves. Watch flanking frost patrols!',
      sustainTarget: 9,
      linkTransferRate: 0.11,
      playerSpawn: { x: 640, y: 380 },
      hearths: [
        { id: 'A', x: 640, y: 185, initialTemp: 46, targetMin: 66, coolRate: 2.7 },
        { id: 'B', x: 410, y: 565, initialTemp: 46, targetMin: 66, coolRate: 2.7 },
        { id: 'C', x: 870, y: 565, initialTemp: 46, targetMin: 66, coolRate: 2.7 },
      ],
      hearthLinks: [
        ['A', 'B'],
        ['A', 'C'],
        ['B', 'C'],
      ],
      valves: [
        { id: 'V1', x: 400, y: 365, routes: ['A', 'B', 'C'], initialIndex: 0, label: 'VALVE-1' },
        { id: 'V2', x: 880, y: 365, routes: ['A', 'C', 'B'], initialIndex: 1, label: 'VALVE-2' },
      ],
      bladders: [
        { id: 'B1', x: 185, y: 365, valveId: 'V1', power: 28, label: 'BLADDER-W' },
        { id: 'B2', x: 1095, y: 365, valveId: 'V2', power: 28, label: 'BLADDER-E' },
      ],
      emp: { enabled: true, interval: 8.5, initialDelay: 5.5, lockDuration: 4.0, x: 640, y: 365 },
      fractures: [
        { id: 'F1', kind: 'patrol', x: 640, y: 340, ampX: 140, ampY: 95, freq: 1.45, phaseOffset: 0, radius: 23 },
        { id: 'F2', kind: 'cycling', x: 400, y: 270, radius: 24, cyclePeriod: 5.0, telegraphDuration: 1.3, activeDuration: 2.2, cycleOffset: 0.8 },
        { id: 'F3', kind: 'cycling', x: 880, y: 270, radius: 24, cyclePeriod: 5.0, telegraphDuration: 1.3, activeDuration: 2.2, cycleOffset: 3.0 },
      ],
    },
    {
      level: 3,
      phase: 14,
      levelName: 'Level 3: Cryo Manifold Array',
      name: 'Phase 14 — Split Thermal Bridges',
      hint: 'Four linked hearths in diamond formation! Keep bridge balance while weaving past shards.',
      sustainTarget: 10,
      linkTransferRate: 0.13,
      playerSpawn: { x: 640, y: 380 },
      hearths: [
        { id: 'A', x: 640, y: 185, initialTemp: 48, targetMin: 64, coolRate: 2.3 },
        { id: 'B', x: 350, y: 380, initialTemp: 46, targetMin: 64, coolRate: 2.3 },
        { id: 'C', x: 930, y: 380, initialTemp: 46, targetMin: 64, coolRate: 2.3 },
        { id: 'D', x: 640, y: 575, initialTemp: 48, targetMin: 64, coolRate: 2.3 },
      ],
      hearthLinks: [
        ['A', 'B'],
        ['A', 'C'],
        ['B', 'D'],
        ['C', 'D'],
      ],
      valves: [
        { id: 'V1', x: 485, y: 280, routes: ['A', 'B'], initialIndex: 0, label: 'VALVE-NW' },
        { id: 'V2', x: 795, y: 480, routes: ['C', 'D'], initialIndex: 0, label: 'VALVE-SE' },
      ],
      bladders: [
        { id: 'B1', x: 220, y: 210, valveId: 'V1', power: 29, label: 'BLADDER-NW' },
        { id: 'B2', x: 1060, y: 550, valveId: 'V2', power: 29, label: 'BLADDER-SE' },
      ],
      emp: { enabled: true, interval: 8.2, initialDelay: 5.2, lockDuration: 4.0, x: 640, y: 380 },
      fractures: [
        { id: 'F1', kind: 'moving', x: 420, y: 490, vx: 160, vy: -95, radius: 22 },
        { id: 'F2', kind: 'moving', x: 860, y: 270, vx: -160, vy: 95, radius: 22 },
      ],
    },
    {
      level: 3,
      phase: 15,
      levelName: 'Level 3: Cryo Manifold Array',
      name: 'Phase 15 — Valve-Lock Crossfire',
      hint: 'Three valves across the diamond manifold. Rotate switches before EMP freezes your last pick.',
      sustainTarget: 10,
      linkTransferRate: 0.13,
      playerSpawn: { x: 640, y: 380 },
      hearths: [
        { id: 'A', x: 640, y: 185, initialTemp: 47, targetMin: 66, coolRate: 2.6 },
        { id: 'B', x: 340, y: 380, initialTemp: 45, targetMin: 66, coolRate: 2.6 },
        { id: 'C', x: 940, y: 380, initialTemp: 45, targetMin: 66, coolRate: 2.6 },
        { id: 'D', x: 640, y: 575, initialTemp: 47, targetMin: 66, coolRate: 2.6 },
      ],
      hearthLinks: [
        ['A', 'B'],
        ['A', 'C'],
        ['B', 'D'],
        ['C', 'D'],
      ],
      valves: [
        { id: 'V1', x: 470, y: 265, routes: ['A', 'B'], initialIndex: 0, label: 'VALVE-1' },
        { id: 'V2', x: 810, y: 265, routes: ['C', 'A'], initialIndex: 0, label: 'VALVE-2' },
        { id: 'V3', x: 640, y: 465, routes: ['D', 'B', 'C'], initialIndex: 0, label: 'VALVE-3' },
      ],
      bladders: [
        { id: 'B1', x: 220, y: 200, valveId: 'V1', power: 28, label: 'BLADDER-1' },
        { id: 'B2', x: 1060, y: 200, valveId: 'V2', power: 28, label: 'BLADDER-2' },
        { id: 'B3', x: 640, y: 375, valveId: 'V3', power: 28, label: 'BLADDER-3' },
      ],
      emp: { enabled: true, interval: 7.8, initialDelay: 5.0, lockDuration: 4.2, x: 640, y: 315 },
      fractures: [
        { id: 'F1', kind: 'moving', x: 250, y: 520, vx: 165, vy: -85, radius: 22 },
        { id: 'F2', kind: 'moving', x: 1030, y: 520, vx: -165, vy: -85, radius: 22 },
        { id: 'F3', kind: 'cycling', x: 640, y: 295, radius: 24, cyclePeriod: 4.8, telegraphDuration: 1.2, activeDuration: 2.2, cycleOffset: 0.5 },
      ],
    },
    {
      level: 3,
      phase: 16,
      levelName: 'Level 3: Cryo Manifold Array',
      name: 'Phase 16 — Alternating Cryo Gates',
      hint: 'Cycling floor fissures seal central lanes on a beat — time your dashes!',
      sustainTarget: 11,
      linkTransferRate: 0.12,
      playerSpawn: { x: 640, y: 495 },
      hearths: [
        { id: 'A', x: 270, y: 200, initialTemp: 47, targetMin: 67, coolRate: 2.7 },
        { id: 'B', x: 640, y: 200, initialTemp: 44, targetMin: 67, coolRate: 2.8 },
        { id: 'C', x: 1010, y: 200, initialTemp: 47, targetMin: 67, coolRate: 2.7 },
      ],
      hearthLinks: [
        ['A', 'B'],
        ['B', 'C'],
      ],
      valves: [
        { id: 'V1', x: 400, y: 360, routes: ['A', 'B'], initialIndex: 0, label: 'VALVE-1' },
        { id: 'V2', x: 880, y: 360, routes: ['C', 'B'], initialIndex: 0, label: 'VALVE-2' },
      ],
      bladders: [
        { id: 'B1', x: 280, y: 550, valveId: 'V1', power: 29, label: 'BLADDER-1' },
        { id: 'B2', x: 1000, y: 550, valveId: 'V2', power: 29, label: 'BLADDER-2' },
      ],
      emp: { enabled: true, interval: 7.4, initialDelay: 4.8, lockDuration: 4.2, x: 640, y: 360 },
      fractures: [
        { id: 'F1', kind: 'cycling', x: 520, y: 360, radius: 25, cyclePeriod: 4.4, telegraphDuration: 1.1, activeDuration: 2.1, cycleOffset: 0 },
        { id: 'F2', kind: 'cycling', x: 760, y: 360, radius: 25, cyclePeriod: 4.4, telegraphDuration: 1.1, activeDuration: 2.1, cycleOffset: 2.2 },
        { id: 'F3', kind: 'moving', x: 420, y: 270, vx: 175, vy: 100, radius: 22 },
        { id: 'F4', kind: 'moving', x: 860, y: 490, vx: -175, vy: -100, radius: 22 },
      ],
    },
    {
      level: 3,
      phase: 17,
      levelName: 'Level 3: Cryo Manifold Array',
      name: 'Phase 17 — Twin Rotor Sweep',
      hint: 'Orbiting frost rotors sweep the manifold. Stay inside safe pockets while pumping!',
      sustainTarget: 11,
      linkTransferRate: 0.13,
      playerSpawn: { x: 640, y: 540 },
      hearths: [
        { id: 'A', x: 255, y: 205, initialTemp: 46, targetMin: 68, coolRate: 2.9 },
        { id: 'B', x: 640, y: 190, initialTemp: 44, targetMin: 68, coolRate: 3.0 },
        { id: 'C', x: 1025, y: 205, initialTemp: 46, targetMin: 68, coolRate: 2.9 },
      ],
      hearthLinks: [
        ['A', 'B'],
        ['B', 'C'],
        ['A', 'C'],
      ],
      valves: [
        { id: 'V1', x: 410, y: 350, routes: ['A', 'B', 'C'], initialIndex: 0, label: 'VALVE-1' },
        { id: 'V2', x: 870, y: 350, routes: ['C', 'B', 'A'], initialIndex: 0, label: 'VALVE-2' },
      ],
      bladders: [
        { id: 'B1', x: 290, y: 545, valveId: 'V1', power: 30, label: 'BLADDER-1' },
        { id: 'B2', x: 990, y: 545, valveId: 'V2', power: 30, label: 'BLADDER-2' },
      ],
      emp: { enabled: true, interval: 7.0, initialDelay: 4.5, lockDuration: 4.3, x: 640, y: 350 },
      fractures: [
        { id: 'F1', kind: 'patrol', x: 410, y: 350, ampX: 110, ampY: 110, freq: 1.7, phaseOffset: 0, radius: 22 },
        { id: 'F2', kind: 'patrol', x: 870, y: 350, ampX: 110, ampY: 110, freq: 1.7, phaseOffset: Math.PI, radius: 22 },
        { id: 'F3', kind: 'moving', x: 640, y: 290, vx: 185, vy: 95, radius: 22 },
      ],
    },
    {
      level: 3,
      phase: 18,
      levelName: 'Level 3: Cryo Manifold Array',
      name: 'Phase 18 — Manifold Core Overdrive',
      hint: 'Level 3 Finale: 4 linked hearths, 3 switches, and rapid manifold cycling!',
      sustainTarget: 12,
      linkTransferRate: 0.14,
      playerSpawn: { x: 640, y: 380 },
      hearths: [
        { id: 'A', x: 640, y: 180, initialTemp: 46, targetMin: 68, coolRate: 2.7 },
        { id: 'B', x: 330, y: 380, initialTemp: 45, targetMin: 68, coolRate: 2.7 },
        { id: 'C', x: 950, y: 380, initialTemp: 45, targetMin: 68, coolRate: 2.7 },
        { id: 'D', x: 640, y: 580, initialTemp: 46, targetMin: 68, coolRate: 2.7 },
      ],
      hearthLinks: [
        ['A', 'B'],
        ['A', 'C'],
        ['B', 'D'],
        ['C', 'D'],
        ['B', 'C'],
      ],
      valves: [
        { id: 'V1', x: 470, y: 265, routes: ['A', 'B', 'D'], initialIndex: 0, label: 'VALVE-1' },
        { id: 'V2', x: 810, y: 265, routes: ['C', 'A', 'D'], initialIndex: 0, label: 'VALVE-2' },
        { id: 'V3', x: 640, y: 470, routes: ['D', 'B', 'C'], initialIndex: 0, label: 'VALVE-3' },
      ],
      bladders: [
        { id: 'B1', x: 205, y: 210, valveId: 'V1', power: 30, label: 'BLADDER-1' },
        { id: 'B2', x: 1075, y: 210, valveId: 'V2', power: 30, label: 'BLADDER-2' },
        { id: 'B3', x: 640, y: 365, valveId: 'V3', power: 29, label: 'BLADDER-3' },
      ],
      emp: { enabled: true, interval: 6.8, initialDelay: 4.5, lockDuration: 4.4, x: 640, y: 315 },
      fractures: [
        { id: 'F1', kind: 'moving', x: 250, y: 520, vx: 180, vy: -105, radius: 22 },
        { id: 'F2', kind: 'moving', x: 1030, y: 520, vx: -180, vy: -105, radius: 22 },
        { id: 'F3', kind: 'patrol', x: 640, y: 325, ampX: 190, ampY: 45, freq: 1.85, phaseOffset: 0.4, radius: 22 },
        { id: 'F4', kind: 'cycling', x: 470, y: 475, radius: 24, cyclePeriod: 4.5, telegraphDuration: 1.1, activeDuration: 2.2, cycleOffset: 1.0 },
      ],
    },
  ];

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = CB.LevelsData.level3;
  }
})(typeof globalThis !== 'undefined' ? globalThis : window);
