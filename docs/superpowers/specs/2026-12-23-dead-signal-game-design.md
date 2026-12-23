# Design Spec: Dead Signal — The Last Transmission

**Date:** 2026-12-23  
**Project:** Portfolio Interactive Game (`Dead Signal: The Last Transmission`)  
**Host App:** `/home/adarsh/Documents/Portfolio` (React 19 + Vite 8 + Tailwind CSS v4)  
**Primary Reference:** User GDD (`DEAD SIGNAL: Portfolio Interactive Game: Game Design Document`)

---

## 1. Intent & Scope

Embed a self-contained, 5–8 minute isometric 2.5D hybrid pixel-art narrative investigation game (**Dead Signal: The Last Transmission**) into the portfolio without impacting initial page load or portfolio behavior. Visitors preview the game in a dedicated lightweight portfolio section (`#dead-signal`) and launch the full-screen **Phaser 3** experience on demand, with clean lifecycle teardown when returning to the portfolio.

---

## 2. Portfolio Integration & Isolation

### Placement & Navigation
- **Section placement:** Dedicated `#dead-signal` section placed directly after `Projects` (`#work`) in `src/App.jsx`, styled consistently with the portfolio's atmospheric slate glass language (no boxed SaaS clutter).
- **Quick navigation:** Add `Dead Signal` entry to `Navbar.jsx` (or Hero/Scroll Nav) and `CommandPalette.jsx` (`⌘K` → jump to preview or launch directly).

### Lazy Bundle & Lifecycle Boundary
- **Zero upfront Phaser cost:** `DeadSignalPreview.tsx` renders only static artwork (`public/games/dead-signal/backgrounds/preview.png`), title, concise premise, and **Play Episode** CTA. `phaser` (~1.2 MB) is dynamically imported via `React.lazy(() => import('./DeadSignalGame'))` only when the visitor launches the game.
- **Full-screen mount (`DeadSignalLauncher.tsx`):** Opens an accessible `role="dialog"` / `aria-modal="true"` full-screen overlay (`z-[110]`), sets `inert` on background portfolio landmarks, pauses Lenis smooth scrolling, and traps focus inside the game stage + `GameExitControl.tsx` (`Return to Portfolio` button).
- **Exit teardown:** Exiting from `GameExitControl`, `MainMenuScene`, `PauseScene`, or `EndingScene` immediately stops `AudioSystem` Web Audio nodes, removes Phaser keyboard/pointer listeners, calls `game.destroy(true)`, restores Lenis scrolling & body overflow, and returns focus to the **Play Episode** trigger button.

---

## 3. Asset Pipeline (Option A — Crisp Pixel-Art & Tiled-Schema JSON)

Because no Tiled exports or Aseprite sheets exist in `public/` yet, a reproducible Python build script (`scripts/generate_dead_signal_assets.py`, using stdlib `zlib`/`struct` for lossless RGBA PNGs and `json`) generates authentic, nearest-neighbor assets into `public/games/dead-signal/`:

- **Color Palette (The Lows, GDD §8.3):**
  - Ground: dusty charcoal (`#1C2026`, `#242930`)
  - Structures/walls: muted blue-grey (`#384857`, `#4A5C6E`)
  - Shadows: deep navy-black (`#0A0E14`)
  - Interior lighting: muted amber (`#D99B4E`, `#F0B96B`)
  - Terminals/screens: pale desaturated cyan (`#6EC4D8`, `#A8DCE8`)
  - Fog/mist: cool grey-blue (`#6C8094`)
  - Vegetation: dark desaturated green (`#2C4035`, `#3B5445`)
- **Generated Pixel-Art Sheets (`pixelArt: true`, nearest-neighbor):**
  - `sprites/kai.png`: `32×48` character frames across 4 primary isometric/cardinal directions (`south`, `west`, `east`, `north`, with crisp idle + 4-frame walk cycle + interact frame; diagonal movement maps cleanly to directional facings).
  - `sprites/npc.png`: `32×48` resident sprite (*Mira*) with idle breathing animation.
  - `tilesets/lows_iso.png`: `64×32` isometric diamond floor tiles (wood planks, cracked concrete, wet asphalt, metal grating, moss/grass) and `64×64` / `64×96` 2.5D architectural blocks & props (walls, doors, warm lit windows, desk+terminal, shortwave radio, bookshelf/notebook, bed, kitchen counter, market stall awning, generator, relay dish/rack, fences).
  - `backgrounds/preview.png`: crisp `960×540` isometric pixel-art diorama preview image for `DeadSignalPreview.tsx` and `MainMenuScene` backdrop.
- **Tiled-Format JSON Maps (`public/games/dead-signal/maps/`):**
  - `house.json`, `hollows.json`, `relay.json` following Tiled JSON v1.10 schema (`ground`, `decor`, `collision`, `tall_objects`, `lighting`, `markers` object layer with spawn points, interactable IDs, NPCs, and scene transition triggers). All assets are loaded cleanly by `PreloadScene` with real Phaser `progress` events.

---

## 4. Isometric Engine, Camera & Depth Sorting

- **Projection (`TILE_W = 64`, `TILE_H = 32`):**
  - Logical 2D grid/world coordinates `(wx, wy)` map to screen coordinates via `isoX = (wx - wy) * (TILE_W / 2)` and `isoY = (wx + wy) * (TILE_H / 2)`.
  - Movement (`MovementSystem.ts`) reads normalized 8-directional keyboard input (`W/A/S/D`, Arrow keys) or mobile virtual joystick vector, rotates screen-space direction cleanly into world-space `(wx, wy)` velocity so pressing `W` moves visually north (up-screen), and resolves axis-separated collision against the map's `collision` tile grid.
- **Depth Sorting:** Every character, NPC, and multi-tile architectural prop updates `sprite.setDepth(isoY + depthOffset)` so Kai walks realistically behind walls/awnings and in front of south-facing facades.
- **Camera & Lighting:** Smooth `lerp` follow (`0.12`), deadzone, world-bounds clamping, integer/pixel-locked zoom (`2x`–`3x` responsive to viewport), subtle localized amber lamp / cyan screen glow sprites (`ADD` blend, low alpha), and restrained floating dust/rain particle emitters (scaled down on mobile and disabled when Reduced Motion is active).

---

## 5. Episode Narrative, Gameplay Systems & Endings

### Three Connected Playable Areas (Preserving GDD §2.5 Boundaries)
1. **Act I — `HouseScene` (Arun's House):**
   - Rooms: Front entrance, living room, kitchen, bedroom, computer room, small backyard.
   - Interactables (5): *Old Photograph* (Physical), *Arun's Notebook* (Written — notes Relay #07 freq `418.4 MHz`), *Shortwave Radio* (Audio — faint carrier tone), *Arun's Terminal* (Digital — partial corrupted packet header pointing to The Hollows relay), *Personal Records Drawer* (Collectible: `Relay Maintenance Pass`).
   - Exit door unlocks once Kai inspects the terminal or collects the notebook/pass (multiple valid approaches: Technical or Physical).
2. **Act II — `HollowsScene` (The Hollows Streets):**
   - Zones: Residential street, market stall, generator corner, relay access gate.
   - Interactables (4): *Mira* (NPC with contextual dialogue choices — Social clue on late-night maintenance crews at Relay #07), *Market Noticeboard* (Written — power rationing notice), *Generator Corner* (Physical — active load line spliced toward the relay), *Relay Access Gate* (Unlock — opens via `Relay Maintenance Pass`, notebook frequency override, or Mira's route tip).
3. **Act III — `RelayScene` (The Forgotten Relay):**
   - Zones: Entrance, signal equipment bay, terminal station.
   - Interactables (3): *Exposed Signal Rack* (Technical — signal origin mismatch outside Meridian's public grid), *Abandoned Workstation Log* (Written — redacted operator sign-off referencing Arun's ID), *Central Relay Terminal* (Terminal UI overlay: inspects fragments, traces fictional carrier route, then presents the final choice).

### Core Systems (`src/game/dead-signal/systems/` & `ui/`)
- **InteractionSystem:** Proximity radius check highlights nearest interactable with subtle cyan tint + floating `[E]` prompt (or tap button on mobile); pressing `E` triggers `Inspect`, `Read`, `Collect`, `Talk`, `Operate`, or `Unlock`.
- **InventorySystem & JournalSystem:** Lightweight inventory (`Relay Maintenance Pass`, `Frequency Slip`, `Transmission Fragment`) and editorial evidence-file Journal (`I` / `J` shortcuts or HUD buttons) organized into *Evidence*, *People*, *Locations*, and *Notes* with subtle unread markers.
- **DialogueUI & TerminalUI:** Concise dialogue box with speaker name, text, optional 2–3 choices, and keyboard/click continue; dedicated `TerminalUI` scene overlay styled in pale desaturated cyan (`#6EC4D8`) displaying signal logs, evidence correlation, and the final decision prompt (strictly fictional gameplay, zero real exploits).
- **AudioSystem:** Procedural Web Audio synthesizer unlocked on first game interaction, independent of the portfolio's `SoundContext` (`adarsh_portfolio_sound_muted`, which defaults to muted for subtle UI blips) — *Executor call: starting the game explicitly opts into game audio, while `AudioSystem` exposes Master / Music / SFX sliders and Mute inside Settings (`dead_signal_settings_v1`), and portfolio UI click sounds are suppressed while the game overlay is open.* Includes distinct ambient beds per scene (House warm sparse hum, Hollows industrial street static, Relay tense low pulse) plus interaction SFX and subtitle cues inside an accessible live region inside the game container.
- **SaveSystem:** Versioned `DeadSignalGameState` (`version: 1`, storing `currentScene`, `playerPosition`, `discoveredEvidence`, `inspectedObjects`, `unlockedAreas`, `dialogueFlags`, `investigationProgress`, `selectedEnding: "preserve" | "transmit" | "destroy" | null`, `completed`) persisted to `localStorage` (`dead_signal_save_v1`) plus settings (`dead_signal_settings_v1`), supporting *New Game*, *Continue*, and *Restart*.
- **Backtracking & Area Revisit (GDD §4.2):** Players can freely walk back between unlocked scenes (`HouseScene` ↔ `HollowsScene` ↔ `RelayScene`) via door/gate transition triggers so no optional clue is permanently missable.
- **Narrative Boundaries (GDD §2.5):** Set in *The Hollows* (within *The Lows* of *Meridian*, year 2050, post-AI cryptographic trust collapse). Protagonist *Kai* (18) investigates a transmission at grandfather *Arun*'s untouched home. Must **never** reveal the identities of the six ruling individuals, explain the entire global collapse, resolve the central mystery of Arun's death, or introduce real-world hacking/exploit commands.
- **Three Endings (`EndingScene`):** **Preserve** (caution — encrypted locally, terminal powered down), **Transmit** (risk — uplink fired to unknown recipient, brief anonymous ACK received), **Destroy** (sacrifice — irreversible purge, relay falls silent). Each shows unique dialogue, bespoke pixel-art ending vignette, *Replay Episode* button, *Return to Portfolio* button, and a *Learn More about Dead Signal* action (closes the game and scrolls to `#dead-signal`'s world/architecture notes in the portfolio unless an external repo/project URL is provided).

---

## 6. Mobile & Accessibility Requirements

- **Mobile Touch Controls:** Responsive on-screen virtual thumbstick (bottom-left) + contextual `[E] Interact`, `Journal`, `Inventory`, and `Pause` touch buttons rendered inside the Phaser HUD on coarse-pointer / small viewports.
- **Accessibility:** Full keyboard playability (`WASD`/Arrows, `E`, `I`, `J`, `Esc`, `Tab`), Settings menu with Master/Music/SFX sliders, Reduced Motion toggle (auto-initialized from `prefers-reduced-motion` — disables screen flicker, camera shake, and ambient particles), UI scale option, control reference, and an `aria-live="polite"` subtitle/dialogue mirror inside `DeadSignalGame.tsx` for screen readers.

---

## 7. File Structure & What Is Left to Builder

Follows GDD §13.3:
- `src/components/dead-signal/`: `DeadSignalPreview.tsx`, `DeadSignalLauncher.tsx`, `DeadSignalGame.tsx`, `GameLoadingScreen.tsx`, `GameExitControl.tsx`.
- `src/game/dead-signal/config/`: `gameConfig.ts`, `constants.ts`.
- `src/game/dead-signal/scenes/`: `BootScene.ts`, `PreloadScene.ts`, `MainMenuScene.ts`, `HouseScene.ts`, `HollowsScene.ts`, `RelayScene.ts`, `EndingScene.ts`, `PauseScene.ts`.
- `src/game/dead-signal/entities/`: `Player.ts`, `NPC.ts`, `Interactable.ts`.
- `src/game/dead-signal/systems/`: `MovementSystem.ts`, `InteractionSystem.ts`, `DialogueSystem.ts`, `InvestigationSystem.ts`, `InventorySystem.ts`, `JournalSystem.ts`, `SaveSystem.ts`, `AudioSystem.ts`.
- `src/game/dead-signal/ui/`: `GameHUD.ts`, `DialogueUI.ts`, `InventoryUI.ts`, `JournalUI.ts`, `TerminalUI.ts`.
- `src/game/dead-signal/data/`: `evidence.ts`, `dialogue.ts`, `interactables.ts`, `endings.ts`.
- `src/game/dead-signal/types/`: `game.ts`.
- `public/games/dead-signal/`: `maps/`, `tilesets/`, `sprites/`, `backgrounds/`.
- `scripts/generate_dead_signal_assets.py`: reproducible pixel-art & Tiled-JSON generator.

Adapted to coexist cleanly with `src/App.jsx`, `Navbar.jsx`, and `CommandPalette.jsx`. Adds `phaser` to `package.json` and a minimal `tsconfig.json` for TypeScript support alongside `npm run lint` and `npm run build`.

