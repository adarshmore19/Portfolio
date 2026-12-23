# Dead Signal: The Last Transmission Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build and integrate **Dead Signal: The Last Transmission** — a lazy-loaded, full-screen Phaser 3 isometric 2.5D hybrid pixel-art narrative investigation game embedded into the portfolio via a lightweight preview section.

**Architecture:** A reproducible Python asset generator (`scripts/generate_dead_signal_assets.py`) produces nearest-neighbor pixel-art sprite sheets (`kai.png`, `npc.png`, `lows_iso.png`), a preview diorama (`preview.png`), and Tiled v1.10 JSON maps (`house.json`, `hollows.json`, `relay.json`) into `public/games/dead-signal/`. React (`DeadSignalPreview`, `DeadSignalLauncher`) handles portfolio integration, focus management, Lenis pause, and dynamic `React.lazy` import of `DeadSignalGame` so `phaser` loads only on play. Inside Phaser 3, a shared isometric engine (`MovementSystem`, `InteractionSystem`, `DialogueSystem`, `InvestigationSystem`, `InventorySystem`, `JournalSystem`, `SaveSystem`, `AudioSystem`) drives `HouseScene`, `HollowsScene`, `RelayScene`, `MainMenuScene`, `PauseScene`, and `EndingScene`.

**Tech Stack:** React 19, Vite 8, TypeScript, Phaser 3, Tailwind CSS v4, Web Audio API, `localStorage`, Python 3 stdlib (`zlib`/`struct`/`json`) for asset generation, `oxlint`.

**Spec:** [docs/superpowers/specs/2026-12-23-dead-signal-game-design.md](file:///home/adarsh/Documents/Portfolio/docs/superpowers/specs/2026-12-23-dead-signal-game-design.md)

## Global Constraints

- Do NOT initialize `phaser` on initial portfolio load; `DeadSignalPreview.tsx` loads only lightweight static content and dynamically imports `DeadSignalGame.tsx` when **Play Episode** is clicked.
- Preserve existing portfolio scrolling, `Navbar`, `CommandPalette`, `FloatingDock`, and `SoundContext` cleanly after launching and exiting the game (`game.destroy(true)` + Lenis resume + focus restoration + Web Audio stop).
- Follow GDD §2.5 narrative boundaries strictly (set in *The Hollows* / *The Lows* / *Meridian* 2050; never reveal the six ruling individuals, explain the entire collapse, resolve Arun's death, or use real-world hacking/exploit instructions).
- Isometric `TILE_W = 64`, `TILE_H = 32`, `pixelArt: true`, `roundPixels: true`, normalized 8-directional movement, depth sorting (`isoY + offset`), free backtracking between unlocked areas (`HouseScene` ↔ `HollowsScene` ↔ `RelayScene`), and all three endings (`preserve`, `transmit`, `destroy`) reachable through Technical, Physical, or Social investigation paths.
- Mobile touch controls (virtual joystick + Interact/Journal/Inventory/Pause), keyboard playability (`WASD`/Arrows, `E`, `I`, `J`, `Esc`), Reduced Motion support, and versioned `localStorage` persistence (`dead_signal_save_v1`, `dead_signal_settings_v1`).

## Review Focus

- **Bundle isolation on initial load:** Verify Vite build splits `phaser` into an async chunk and initial page load on `/` does not fetch or execute `phaser` until **Play Episode** is clicked.
- **Teardown & re-entry integrity:** Launching the game, moving/interacting, exiting via `GameExitControl` / `Esc` / `EndingScene`, and re-entering must not leak Phaser `window` key listeners, leave `inert` on `<main>`, break Lenis wheel scrolling, or stack duplicate Web Audio oscillators.
- **Isometric collision & depth sorting:** Walking around Arun's terminal, Hollows market stall, and Relay racks must never clip Kai inside blocked tiles or render Kai above foreground walls/awnings.
- **Save/continue & backtracking:** Refreshing mid-episode after collecting evidence in `HollowsScene` and selecting **Continue** must restore the exact scene, inventory, journal flags, and unlocked doors without soft-locking.
- **Mobile `320×568` & desktop `1440×900` responsiveness:** Virtual joystick and HUD controls must remain usable on touch/narrow viewports without clipping dialogue or terminal UI.

---

### Task 1: Dependencies, TypeScript Config & Pixel-Art / Tiled Asset Pipeline

**Files:**
- Modify: `package.json` (add `phaser`)
- Create: `tsconfig.json`
- Create: `scripts/generate_dead_signal_assets.py`
- Create: `public/games/dead-signal/sprites/kai.png`, `public/games/dead-signal/sprites/npc.png`, `public/games/dead-signal/tilesets/lows_iso.png`, `public/games/dead-signal/backgrounds/preview.png`, `public/games/dead-signal/maps/house.json`, `public/games/dead-signal/maps/hollows.json`, `public/games/dead-signal/maps/relay.json`

**Interfaces:**
- Produces exact frame dimensions and tile IDs consumed by `PreloadScene.ts`, `constants.ts`, and map loaders:
  - `kai.png`: `32×48` grid (`6` columns × `4` rows = `192×192`: row 0 `south`, row 1 `west`, row 2 `east`, row 3 `north`; cols 0 idle, 1–4 walk, 5 interact).
  - `npc.png`: `32×48` grid (`2` columns × `1` row = `64×48`: idle frames 0–1).
  - `lows_iso.png`: `64×96` cells (`8` columns × `3` rows = `512×288`, anchor bottom-center for tall tiles / `64×32` ground diamond at bottom of floor cells) with documented tile ID constants (`1..24`).
  - `house.json` (`14×14`), `hollows.json` (`16×14`), `relay.json` (`14×14`): Tiled JSON v1.10 format (`ground`, `decor`, `collision`, `tall_objects`, `lighting`, `markers` object layer).

- [ ] **Step 1: Install `phaser` and configure `tsconfig.json`**
  Run `npm install phaser` and create `tsconfig.json` targeting ES2022 + React JSX with `allowJs: true` and `noEmit: true` so TypeScript validates `src/game/dead-signal/**` and `src/components/dead-signal/**`.

- [ ] **Step 2: Write `scripts/generate_dead_signal_assets.py`**
  Implement pure-Python RGBA PNG encoder (`zlib` + `struct`) and isometric pixel-art pixel painter using The Lows palette (`#1C2026`, `#384857`, `#0A0E14`, `#D99B4E`, `#6EC4D8`, `#6C8094`, `#2C4035`), generating `kai.png`, `npc.png`, `lows_iso.png`, `preview.png` (`960×540` diorama), and the 3 connected Tiled JSON maps (`house.json`, `hollows.json`, `relay.json`) with spawn markers, collision tiles, doors/transitions, and 12 interactable markers.

- [ ] **Step 3: Generate and visually inspect generated PNGs & JSON maps**
  Run `python3 scripts/generate_dead_signal_assets.py` and inspect `preview.png`, `kai.png`, and `lows_iso.png` via `read_file` to confirm crisp pixel edges, zero transparency artifacts, and coherent isometric geometry.

---

### Task 2: Core Types, Episode Data, Constants & Isometric Projection Utilities

**Files:**
- Create: `src/game/dead-signal/types/game.ts`
- Create: `src/game/dead-signal/config/constants.ts`
- Create: `src/game/dead-signal/config/gameConfig.ts`
- Create: `src/game/dead-signal/data/evidence.ts`
- Create: `src/game/dead-signal/data/dialogue.ts`
- Create: `src/game/dead-signal/data/interactables.ts`
- Create: `src/game/dead-signal/data/endings.ts`

**Interfaces:**
- Produces `DeadSignalGameState`, `DeadSignalSettings`, `EvidenceItem`, `DialogueNode`, `InteractableDef`, `EndingDef`, `SceneKey` (`'HouseScene' | 'HollowsScene' | 'RelayScene'`), `TILE_W = 64`, `TILE_H = 32`, `worldToIso(wx, wy)`, `isoToWorld(sx, sy)`, and `createGameConfig(parent, callbacks)`.

- [ ] **Step 1: Define TypeScript interfaces & projection math (`types/game.ts`, `config/constants.ts`, `config/gameConfig.ts`)**
  Export `DeadSignalGameState`, `DeadSignalSettings`, tile constants matching `lows_iso.png`, `worldToIso` / `isoToWorld` helpers, and Phaser `Phaser.Types.Core.GameConfig` (`pixelArt: true`, `roundPixels: true`, `Scale.RESIZE`, `backgroundColor: '#0A0E14'`).

- [ ] **Step 2: Author verified narrative & investigation data (`data/evidence.ts`, `dialogue.ts`, `interactables.ts`, `endings.ts`)**
  Author all 12 interactables across House (5), Hollows (4), and Relay (3), Technical/Physical/Social evidence items, Mira's concise contextual dialogue with choices, Arun's terminal & relay terminal log fragments (strictly fictional, respecting §2.5 boundaries), and the 3 endings (`preserve`, `transmit`, `destroy`).

---

### Task 3: Game State, Persistence, Audio, Investigation & Movement/Interaction Systems

**Files:**
- Create: `src/game/dead-signal/systems/SaveSystem.ts`
- Create: `src/game/dead-signal/systems/AudioSystem.ts`
- Create: `src/game/dead-signal/systems/InventorySystem.ts`
- Create: `src/game/dead-signal/systems/JournalSystem.ts`
- Create: `src/game/dead-signal/systems/InvestigationSystem.ts`
- Create: `src/game/dead-signal/systems/DialogueSystem.ts`
- Create: `src/game/dead-signal/systems/MovementSystem.ts`
- Create: `src/game/dead-signal/systems/InteractionSystem.ts`

**Interfaces:**
- `SaveSystem`: `loadState()`, `saveState(partial)`, `resetState()`, `hasSavedEpisode()`, `loadSettings()`, `saveSettings(settings)` (`dead_signal_save_v1`, `dead_signal_settings_v1`).
- `AudioSystem`: `unlock()`, `setSettings(settings)`, `startAmbience(area)`, `playSfx(type)`, `destroy()`.
- `InvestigationSystem` / `InventorySystem` / `JournalSystem`: singleton/registry-backed episode state helpers syncing discoveries, unread counts, and unlock conditions (`canEnterHollows`, `canEnterRelay`, `canTriggerEnding`).
- `MovementSystem`: 8-dir normalized screen-to-iso velocity, AABB collision against map collision grid, mobile joystick vector input.
- `InteractionSystem`: proximity radius sort, highlight management, `[E]` / tap trigger dispatch.

- [ ] **Step 1: Implement `SaveSystem.ts`, `InventorySystem.ts`, `JournalSystem.ts`, `InvestigationSystem.ts`**
  Ensure atomic versioned JSON persistence in `localStorage` wrapped in `try/catch`, unread tracking on Journal/Evidence, and multi-approach unlock evaluation.

- [ ] **Step 2: Implement `AudioSystem.ts`**
  Build procedural Web Audio ambient drones per area (House / Hollows / Relay / Ending) + crisp interaction SFX with Master/Music/SFX gain nodes, clean oscillator stop on `destroy()`, and subtitle emission hook for accessibility.

- [ ] **Step 3: Implement `MovementSystem.ts`, `InteractionSystem.ts`, `DialogueSystem.ts`**
  Handle normalized 8-dir input (`WASD` + Arrows + virtual joystick vector), axis-separated tile collision, and nearest-interactable focus selection.

---

### Task 4: Entities, In-Game UI Overlays & Phaser Scenes

**Files:**
- Create: `src/game/dead-signal/entities/Player.ts`, `NPC.ts`, `Interactable.ts`
- Create: `src/game/dead-signal/ui/GameHUD.ts`, `DialogueUI.ts`, `InventoryUI.ts`, `JournalUI.ts`, `TerminalUI.ts`
- Create: `src/game/dead-signal/scenes/BootScene.ts`, `PreloadScene.ts`, `MainMenuScene.ts`, `BaseAreaScene.ts`, `HouseScene.ts`, `HollowsScene.ts`, `RelayScene.ts`, `PauseScene.ts`, `EndingScene.ts`

**Interfaces:**
- `BootScene` registers animations & settings; `PreloadScene` emits real `progress` callbacks to React's `GameLoadingScreen` and loads `kai.png`, `npc.png`, `lows_iso.png`, `preview.png`, and the 3 maps.
- `BaseAreaScene` encapsulates shared isometric map rendering, depth sorting (`isoY`), fog/particle effects (scaled down on mobile, off on reduced motion), camera follow/bounds, door transitions, and keyboard/touch bindings (`E`, `I`, `J`, `Esc`) shared by `HouseScene`, `HollowsScene`, and `RelayScene`.
- `GameHUD` renders minimal location title, `[E]` interaction cue, Inventory/Journal/Pause buttons, and touch joystick + Interact button on touch/narrow viewports.
- `TerminalUI` renders the fictional Dead Signal terminal interface for Arun's PC and the Forgotten Relay's central terminal (triggering Preserve / Transmit / Destroy decision).

- [ ] **Step 1: Implement `Player.ts`, `NPC.ts`, `Interactable.ts`**
  Wire directional animations (`south`/`west`/`east`/`north` idle/walk/interact), subtle cyan proximity highlight on `Interactable`, and depth sorting.

- [ ] **Step 2: Implement `GameHUD.ts`, `DialogueUI.ts`, `InventoryUI.ts`, `JournalUI.ts`, `TerminalUI.ts`**
  Build crisp pixel/editorial Phaser overlay containers with keyboard (`1/2/3`, `Enter`, `Esc`) and pointer/touch controls, plus accessible subtitle callback emission.

- [ ] **Step 3: Implement `BootScene`, `PreloadScene`, `MainMenuScene`, `BaseAreaScene`, `HouseScene`, `HollowsScene`, `RelayScene`, `PauseScene`, `EndingScene`**
  Wire full scene flow (`Boot → Preload → MainMenu ↔ House ↔ Hollows ↔ Relay → Ending`), Pause/Settings overlay (Master/Music/SFX volume, Reduced Motion, controls reference), Save/Continue, and `onExitToPortfolio` / `onLearnMore` callbacks back to React.

---

### Task 5: React Portfolio Integration & Lazy Launcher

**Files:**
- Create: `src/components/dead-signal/DeadSignalPreview.tsx`
- Create: `src/components/dead-signal/DeadSignalLauncher.tsx`
- Create: `src/components/dead-signal/DeadSignalGame.tsx`
- Create: `src/components/dead-signal/GameLoadingScreen.tsx`
- Create: `src/components/dead-signal/GameExitControl.tsx`
- Modify: `src/App.jsx`, `src/components/Navbar.jsx`, `src/components/Hero.jsx`, `src/components/CommandPalette.jsx`

**Interfaces:**
- `DeadSignalPreview({ onPlay })`: lightweight section (`#dead-signal`) after `Projects` showing `preview.png`, premise, controls summary, and **Play Episode** button.
- `DeadSignalLauncher({ isOpen, onClose, onLearnMore })`: full-screen accessible modal shell (`role="dialog"`, `aria-modal="true"`, `Tab` trap, Lenis pause, `React.lazy(() => import('./DeadSignalGame'))`) + `GameExitControl` (`Return to Portfolio`).
- `DeadSignalGame({ onExit, onLearnMore })`: mounts Phaser `Game`, wires `GameLoadingScreen` progress, renders `aria-live="polite"` subtitle mirror, and calls `game.destroy(true)` + audio cleanup on unmount.

- [ ] **Step 1: Create `DeadSignalPreview.tsx`, `GameLoadingScreen.tsx`, `GameExitControl.tsx`**
  Match the portfolio's atmospheric slate glass aesthetic without initializing Phaser.

- [ ] **Step 2: Create `DeadSignalGame.tsx` and `DeadSignalLauncher.tsx`**
  Implement `React.lazy` dynamic import, `Phaser.Game` lifecycle cleanup (`game.destroy(true)`), focus restoration, Lenis pause (`document.body.style.overflow = 'hidden'` + Lenis stop/start), and `aria-live="polite"` subtitle mirror.

- [ ] **Step 3: Wire `#dead-signal` into `App.jsx`, `Navbar.jsx`, `Hero.jsx`, and `CommandPalette.jsx`**
  Keep `inert` handling during `CinematicIntro` and `DeadSignalLauncher`, add `Dead Signal` nav link + `⌘K` actions (`Jump to Dead Signal`, `Launch Dead Signal Episode`).

---

### Task 6: Verification — Build, Bundle Split, Gameplay E2E & Teardown Checks

**Files:**
- Modify (if fixes needed): any files exhibiting TypeScript, lint, bundle-split, collision, save/load, or exit-cleanup issues.

- [ ] **Step 1: Run `npx tsc --noEmit`, `npm run lint`, and `npm run build`**
  Confirm zero TypeScript/lint errors and verify `phaser` is emitted as a separate lazy chunk (not imported by `index-*.js` entry bundle).

- [ ] **Step 2: Verify full gameplay & lifecycle in Playwright (`vite preview`)**
  Verify:
  - Portfolio `/` initial load does NOT download the `phaser` chunk (`network_requests` check).
  - Clicking **Play Episode** loads `phaser`, progresses `GameLoadingScreen`, opens `MainMenuScene`, starts `HouseScene`, tests `WASD` movement, `E` interaction, Inventory (`I`), Journal (`J`), transitions to `HollowsScene` (Mira + Generator + Gate) and `RelayScene` (Terminal + ending choice), reaches `EndingScene`, and confirms `localStorage` save survives page refresh (`Continue`).
  - Exiting via `Return to Portfolio` restores portfolio scrolling, focus, and `0` leaked errors across `1440×900` and `320×568` mobile touch HUD.

---

## Self-Review Checklist (Completed)
- **Spec coverage:** Every GDD/Spec section (Preview + Lazy Launcher, Pixel-Art & Tiled JSON pipeline, Isometric projection + depth sorting, 3 scenes + 12 interactables + 3 approaches + 3 endings, Save/Continue, Procedural Audio, Mobile touch + Accessibility) maps directly to Tasks 1–6.
- **Type/interface consistency:** `DeadSignalGameState`, `DeadSignalSettings`, `TILE_W/TILE_H`, `lows_iso.png` tile IDs, and `onExit`/`onLearnMore` callbacks align across Tasks 1–5.
- **Review Focus coverage:** Bundle isolation, teardown/Lenis/listener cleanup, isometric collision/depth sorting, save/backtracking persistence, and `320×568` mobile controls are explicitly tested in Task 6.

