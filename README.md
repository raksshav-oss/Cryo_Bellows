# Cryo Bellows

**Genre:** Action  
**Difficulty:** Medium  
**Core Mechanic:** Frost-Valve Bellows (Compress-Driven Action)  
**Implementation:** Single-Screen 2D HTML5 Canvas + Modular JavaScript (5 Levels · 30 Phases)

Set inside cryogenic storage vaults, **Cryo Bellows** challenges players to compress air bladders feeding frost-valve bellows arrays and sustain forge temperatures across linked hearths while periodic EMP pulses temporarily lock the most recently used switch and brittle frost fractures threaten the chamber.

## Controls
- **Move:** `WASD` / `Arrow Keys` (or **Right-Click** on the vault floor)
- **Compress Air Bladder:** Hold `Space` or **Left-Click** while in range of a bladder (release after a full stroke on rebound for a **Perfect Surge** `+35%` heat bonus)
- **Switch Frost-Valve:** `E` / `F` or **Left-Click** a valve while in range
- **Cryo-Dash:** `Shift`
- **Instant Restart (Current Phase):** `R`
- **Pause / Resume:** `P` or `Esc`
- **Toggle Audio / Colorblind Badges:** `M` / `C`

## Core Mechanics
1. **Air Bladders & Compression Physics:** Stand near a bladder and compress it to drive pressurized thermal airflow through the connected frost-valve nozzle.
2. **Frost-Valve Alignment:** Each switch routes bellows output between linked forge hearths. Redirect heat dynamically as hearths cool.
3. **Linked Hearths:** Thermal bridge pipes couple adjacent hearths together. Keep **all** linked hearths above their target threshold simultaneously until the Forge Equilibrium Sustain Bar fills. If any hearth drops to `0%`, containment fails.
4. **Periodic EMP Pulses:** Charged EMP coils emit chamber-wide pulses that temporarily lock the **most recently used valve switch**. Plan your final switch flip before an EMP discharge!
5. **Brittle Frost Fractures:** Telegraphed cycling fissures, patrolling rotors, and bouncing frost shards damage Suit Integrity (`3` pips) on collision.

## 5 Levels & 30 Phases
| Level | Vault Sector | Phases | Key Focus |
|---|---|---|---|
| **Level 1** | Controlled Tutorial Vault | Phases 1–6 | Bellows compression, valve alignment, linked hearths, and cycling frost fracture introduction |
| **Level 2** | High-Pressure EMP Vault | Phases 7–12 | Moving brittle frost fractures + periodic EMP pulses locking the most recently used switch |
| **Level 3** | Cryo Manifold Array | Phases 13–18 | Flank bladders, 3-way manifolds, diamond hearth bridges, and rotor patrols |
| **Level 4** | Sub-Zero Resonance Chamber | Phases 19–24 | Resonance rings, high-speed crosswinds, shatter lattices, and rapid EMP lockouts |
| **Level 5** | Core Cryo-Forge Finale | Phases 25–30 | Full 4-hearth core chambers, strobe EMP arrays, and Phase 30 *Absolute Zero Override* |

## Running & Testing
- **Play in Browser:** Open `index.html` directly or run a local static server (`python -m http.server 8080`).
- **Run Automated Verification Tests:**
  ```bash
  node --test tests/verify.js
  ```
