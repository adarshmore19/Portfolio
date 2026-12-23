import Phaser from 'phaser';
import { EVIDENCE_ITEMS } from '../data/evidence';
import { INTERACTABLES } from '../data/interactables';
import { Interactable } from '../entities/Interactable';
import { NPC } from '../entities/NPC';
import { Player } from '../entities/Player';
import { AudioSystem, AmbienceArea } from '../systems/AudioSystem';
import { DialogueSystem } from '../systems/DialogueSystem';
import { InteractionSystem } from '../systems/InteractionSystem';
import { InvestigationSystem } from '../systems/InvestigationSystem';
import { CardinalDirection, MovementSystem } from '../systems/MovementSystem';
import { DialogueUI } from '../ui/DialogueUI';
import { GameHUD } from '../ui/GameHUD';
import { InventoryUI } from '../ui/InventoryUI';
import { JournalUI } from '../ui/JournalUI';
import { TerminalUI } from '../ui/TerminalUI';
import { worldToIso } from '../config/constants';
import { EndingChoice, GameLifecycleCallbacks, SceneKey, TiledMapData, TiledMarker, TiledTileLayer } from '../types/game';

export interface AreaInitData {
  spawnName?: string;
  fromContinue?: boolean;
  showIntro?: boolean;
}

export interface Services {
  investigation: InvestigationSystem;
  audio: AudioSystem;
  callbacks: GameLifecycleCallbacks;
}

interface TransitionZone {
  wx: number;
  wy: number;
  targetScene: SceneKey;
  targetSpawn: string;
  requiresFlag?: string;
}

export abstract class BaseAreaScene extends Phaser.Scene {
  protected abstract readonly mapAssetKey: string;
  protected abstract readonly areaKey: SceneKey;
  protected abstract readonly ambienceArea: AmbienceArea;
  protected abstract readonly areaTitle: string;

  protected player!: Player;
  protected npcs: NPC[] = [];
  protected interactables: Interactable[] = [];
  protected transitions: TransitionZone[] = [];

  private mapWidth = 14;
  private mapHeight = 14;
  private collisionGrid: number[] = [];

  private movement!: MovementSystem;
  private interaction!: InteractionSystem;
  private dialogue!: DialogueSystem;

  private hud!: GameHUD;
  private dialogueUI!: DialogueUI;
  private inventoryUI!: InventoryUI;
  private journalUI!: JournalUI;
  private terminalUI!: TerminalUI;

  private cursors!: Phaser.Types.Input.Keyboard.CursorKeys;
  private wasd!: {
    w: Phaser.Input.Keyboard.Key;
    a: Phaser.Input.Keyboard.Key;
    s: Phaser.Input.Keyboard.Key;
    d: Phaser.Input.Keyboard.Key;
  };
  private transitionCooldown = 0;
  private saveCooldown = 0;
  private positionDirty = false;
  private spawnData: AreaInitData = {};
  private dustParticles: Array<{ dot: Phaser.GameObjects.Rectangle; vx: number; vy: number }> = [];
  private uiCamera!: Phaser.Cameras.Scene2D.Camera;

  init(data: AreaInitData): void {
    this.spawnData = data || {};
  }

  create(): void {
    const services = this.registry.get('services') as Services;
    services.audio.startAmbience(this.ambienceArea);

    this.npcs = [];
    this.interactables = [];
    this.transitions = [];
    this.dustParticles = [];
    this.transitionCooldown = 0.65;

    const mapData = this.cache.json.get(this.mapAssetKey) as TiledMapData;
    this.mapWidth = mapData.width;
    this.mapHeight = mapData.height;

    const markers = this.parseAndRenderMap(mapData);
    const spawn = this.resolveSpawn(markers, services);

    this.movement = new MovementSystem((wx, wy) => this.isWorldBlocked(wx, wy));
    this.movement.setDirection(spawn.facing);
    this.player = new Player(this, spawn.x, spawn.y, spawn.facing);
    services.investigation.setSceneAndPosition(this.areaKey, spawn.x, spawn.y);

    this.interaction = new InteractionSystem();
    this.dialogue = new DialogueSystem(services.investigation);

    this.spawnMarkers(markers);
    this.createAtmosphere(services);

    // Camera setup (world camera zooms 2x; dedicated uiCamera renders HUD & overlays at 1x)
    const cam = this.cameras.main;
    const zoom = this.scale.width < 640 ? 1.55 : 2;
    cam.setZoom(zoom);
    const north = worldToIso(0, 0);
    const west = worldToIso(0, this.mapHeight);
    const east = worldToIso(this.mapWidth, 0);
    const south = worldToIso(this.mapWidth, this.mapHeight);
    cam.setBounds(
      west.x - 140,
      north.y - 110,
      east.x - west.x + 280,
      south.y - north.y + 220
    );
    cam.startFollow(this.player.sprite, true, 0.12, 0.12);
    cam.setDeadzone(24, 16);

    this.uiCamera = this.cameras.add(0, 0, this.scale.width, this.scale.height);
    this.uiCamera.ignore(this.children.list);

    // UI overlays
    this.hud = new GameHUD(this, this.areaTitle, {
      onOpenInventory: () => this.toggleInventory(),
      onOpenJournal: () => this.toggleJournal(),
      onOpenPause: () => this.openPause(),
      onInteractTap: () => this.handleActionKey(),
      onJoystickMove: (vx, vy) => this.movement.setJoystickVector(vx, vy),
    });

    this.dialogueUI = new DialogueUI(this, {
      onAdvance: () => this.advanceDialogue(),
      onSelectChoice: (choice) => {
        services.audio.playSfx('interact');
        const next = this.dialogue.choose(choice);
        if (next) {
          this.dialogueUI.show(next, 0, next.lines.length <= 1);
          services.callbacks.onSubtitle?.(`${next.speaker}: ${next.lines[0]}`);
        } else {
          this.dialogueUI.hide();
        }
      },
    });

    this.inventoryUI = new InventoryUI(this, services.investigation, () => {
      services.audio.playSfx('hover');
      this.inventoryUI.hide();
    });

    this.journalUI = new JournalUI(this, services.investigation, () => {
      services.audio.playSfx('hover');
      this.journalUI.hide();
    });

    this.terminalUI = new TerminalUI(this, services.investigation, {
      onClose: () => services.audio.playSfx('hover'),
      onDecision: (choice: EndingChoice) => {
        this.scene.start('EndingScene', { choice });
      },
      onTerminalSfx: () => services.audio.playSfx('terminal'),
    });

    cam.ignore([
      this.hud.getContainer(),
      this.dialogueUI.getContainer(),
      this.inventoryUI.getContainer(),
      this.journalUI.getContainer(),
      this.terminalUI.getContainer(),
    ]);

    this.bindInputs();

    this.events.on(Phaser.Scenes.Events.RESUME, () => {
      this.input.keyboard?.resetKeys();
    });

    this.scale.on('resize', this.handleResize, this);
    this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => {
      if (this.positionDirty) {
        services.investigation.persist();
        this.positionDirty = false;
      }
      this.scale.off('resize', this.handleResize, this);
      this.hud.destroy();
      this.dialogueUI.destroy();
      this.inventoryUI.destroy();
      this.journalUI.destroy();
      this.terminalUI.destroy();
    });

    this.onAreaEntered();
  }

  protected onAreaEntered(): void {
    // Subclasses may show initial monologue
  }

  protected startDialogue(nodeId: string): void {
    const services = this.registry.get('services') as Services;
    const node = this.dialogue.start(nodeId);
    if (node) {
      this.dialogueUI.show(node, 0, node.lines.length <= 1);
      services.callbacks.onSubtitle?.(`${node.speaker}: ${node.lines[0]}`);
    }
  }

  private handleResize(): void {
    const zoom = this.scale.width < 640 ? 1.55 : 2;
    this.cameras.main.setZoom(zoom);
    this.uiCamera.setSize(this.scale.width, this.scale.height);
    this.hud.layout(this.scale.width, this.scale.height);
    this.dialogueUI.relayout();
    this.inventoryUI.relayout();
    this.journalUI.relayout();
    this.terminalUI.relayout();
  }

  private parseAndRenderMap(mapData: TiledMapData): TiledMarker[] {
    const layersByName = new Map<string, TiledTileLayer>();
    let markers: TiledMarker[] = [];

    for (const layer of mapData.layers) {
      if (layer.type === 'tilelayer') {
        layersByName.set(layer.name, layer);
      } else if (layer.type === 'objectgroup' && layer.name === 'markers') {
        markers = layer.objects;
      }
    }

    this.collisionGrid = layersByName.get('collision')?.data || [];

    const renderOrder: Array<{ name: string; depthBase: number }> = [
      { name: 'ground', depthBase: -2000 },
      { name: 'decor', depthBase: -1500 },
      { name: 'tall_objects', depthBase: 0 },
    ];

    for (const pass of renderOrder) {
      const layer = layersByName.get(pass.name);
      if (!layer) continue;
      for (let ty = 0; ty < layer.height; ty++) {
        for (let tx = 0; tx < layer.width; tx++) {
          const gid = layer.data[ty * layer.width + tx];
          if (!gid || gid <= 0) continue;
          const bottomPos = worldToIso(tx + 1, ty + 1);
          const centerPos = worldToIso(tx + 0.5, ty + 0.5);
          const img = this.add.image(bottomPos.x, bottomPos.y, 'lows_iso', gid - 1);
          img.setOrigin(0.5, 1);
          img.setDepth(pass.depthBase < 0 ? pass.depthBase + centerPos.y : centerPos.y);

          // Add warm/cyan ambient glow near windows (10), terminals (17, 24), radio (18), generators (22)
          if (gid === 10 || gid === 18 || gid === 22) {
            const glow = this.add.circle(centerPos.x, centerPos.y - 16, 36, 0xd99b4e, 0.08);
            glow.setDepth(centerPos.y + 10);
          } else if (gid === 17 || gid === 24) {
            const glow = this.add.circle(centerPos.x, centerPos.y - 22, 42, 0x6ec4d8, 0.12);
            glow.setDepth(centerPos.y + 10);
          }
        }
      }
    }

    return markers;
  }

  private resolveSpawn(markers: TiledMarker[], services: Services): { x: number; y: number; facing: CardinalDirection } {
    if (this.spawnData.fromContinue) {
      const saved = services.investigation.getState().playerPosition;
      if (!this.isWorldBlocked(saved.x, saved.y)) {
        return { x: saved.x, y: saved.y, facing: 'south' };
      }
    }

    const desired = this.spawnData.spawnName || 'spawn_start';
    const match = markers.find((m) => m.type === 'spawn' && m.name === desired) ||
      markers.find((m) => m.type === 'spawn');
    const facingProp = match?.properties?.find((p) => p.name === 'facing')?.value as CardinalDirection | undefined;
    return {
      x: match ? match.x : 5.5,
      y: match ? match.y : 5.5,
      facing: facingProp || 'south',
    };
  }

  private spawnMarkers(markers: TiledMarker[]): void {
    for (const m of markers) {
      const getProp = (name: string) => m.properties?.find((p) => p.name === name)?.value;
      if (m.type === 'interactable' || m.type === 'npc') {
        const id = getProp('interactableId');
        const def = id ? INTERACTABLES[id] : undefined;
        if (def) {
          this.interactables.push(new Interactable(this, def, m.x, m.y));
        }
        if (m.type === 'npc') {
          this.npcs.push(new NPC(this, m.x, m.y));
        }
      } else if (m.type === 'transition') {
        const targetScene = getProp('targetScene') as SceneKey | undefined;
        const targetSpawn = getProp('targetSpawn') || 'spawn_start';
        const requiresFlag = getProp('requiresFlag');
        if (targetScene) {
          this.transitions.push({ wx: m.x, wy: m.y, targetScene, targetSpawn, requiresFlag });
        }
      }
    }
  }

  private createAtmosphere(services: Services): void {
    if (services.audio.getSettings().reducedMotion) return;
    const isMobile = this.scale.width < 768;
    const count = this.ambienceArea === 'house' ? (isMobile ? 8 : 14) : (isMobile ? 16 : 30);

    for (let i = 0; i < count; i++) {
      const x = Phaser.Math.Between(-360, 460);
      const y = Phaser.Math.Between(-40, 420);
      const isRain = this.ambienceArea === 'hollows';
      const dot = this.add.rectangle(
        x,
        y,
        isRain ? 1 : 2,
        isRain ? 6 : 2,
        isRain ? 0x8ba0b2 : 0xd8e4ee,
        isRain ? 0.28 : 0.2
      );
      dot.setDepth(5000);
      this.dustParticles.push({
        dot,
        vx: isRain ? -18 : Phaser.Math.FloatBetween(-6, 6),
        vy: isRain ? 110 : Phaser.Math.FloatBetween(3, 9),
      });
    }
  }

  private isWorldBlocked(wx: number, wy: number): boolean {
    const tx = Math.floor(wx);
    const ty = Math.floor(wy);
    if (tx < 0 || ty < 0 || tx >= this.mapWidth || ty >= this.mapHeight) return true;
    return this.collisionGrid[ty * this.mapWidth + tx] === 1;
  }

  private bindInputs(): void {
    const kb = this.input.keyboard;
    if (!kb) return;
    this.cursors = kb.createCursorKeys();
    this.wasd = {
      w: kb.addKey(Phaser.Input.Keyboard.KeyCodes.W),
      a: kb.addKey(Phaser.Input.Keyboard.KeyCodes.A),
      s: kb.addKey(Phaser.Input.Keyboard.KeyCodes.S),
      d: kb.addKey(Phaser.Input.Keyboard.KeyCodes.D),
    };

    kb.on('keydown-E', () => this.handleActionKey());
    kb.on('keydown-ENTER', () => {
      if (this.terminalUI.getMode() === 'arun') {
        this.terminalUI.close();
      } else if (this.dialogueUI.isOpen()) {
        this.advanceDialogue();
      } else {
        this.handleActionKey();
      }
    });
    kb.on('keydown-SPACE', () => {
      if (this.dialogueUI.isOpen()) this.advanceDialogue();
    });
    kb.on('keydown-I', () => this.toggleInventory());
    kb.on('keydown-J', () => this.toggleJournal());
    kb.on('keydown-ESC', () => this.handleEscape());
    kb.on('keydown-ONE', () => this.triggerChoiceKey(0));
    kb.on('keydown-TWO', () => this.triggerChoiceKey(1));
    kb.on('keydown-THREE', () => this.triggerChoiceKey(2));

    this.input.on('pointerdown', () => {
      const services = this.registry.get('services') as Services;
      services.audio.unlock();
    });
  }

  private isOverlayOpen(): boolean {
    return (
      this.dialogueUI.isOpen() ||
      this.inventoryUI.isOpen() ||
      this.journalUI.isOpen() ||
      this.terminalUI.isOpen()
    );
  }

  private triggerChoiceKey(index: number): void {
    if (this.terminalUI.getMode() === 'relay') {
      const decisions: EndingChoice[] = ['preserve', 'transmit', 'destroy'];
      const picked = decisions[index];
      if (picked) this.terminalUI.triggerDecision(picked);
      return;
    }
    if (!this.dialogueUI.isOpen()) return;
    const state = this.dialogue.getState();
    const choice = state?.isLastLine ? state.node.choices?.[index] : undefined;
    if (!choice) return;
    const services = this.registry.get('services') as Services;
    services.audio.playSfx('interact');
    const next = this.dialogue.choose(choice);
    if (next) {
      this.dialogueUI.show(next, 0, next.lines.length <= 1);
      services.callbacks.onSubtitle?.(`${next.speaker}: ${next.lines[0]}`);
    } else {
      this.dialogueUI.hide();
    }
  }

  private handleActionKey(): void {
    const services = this.registry.get('services') as Services;
    services.audio.unlock();

    if (this.terminalUI.isOpen() || this.inventoryUI.isOpen() || this.journalUI.isOpen()) return;

    if (this.dialogueUI.isOpen()) {
      this.advanceDialogue();
      return;
    }

    const target = this.interaction.getActive();
    if (!target) return;

    this.player.playInteract(this.movement.getDirection());
    const def = target.def;
    services.investigation.recordInspected(def.id);

    if (def.requiresAnyFlagOrEvidence && !services.investigation.hasFlagOrEvidence(def.requiresAnyFlagOrEvidence)) {
      services.audio.playSfx('hover');
      if (def.lockedMessage) {
        this.startDialogue(def.lockedMessage);
      }
      return;
    }

    if (def.setsFlag) services.investigation.setFlag(def.setsFlag);
    if (def.grantsEvidence) {
      const isNew = services.investigation.grantEvidence(def.grantsEvidence);
      services.audio.playSfx(isNew ? 'collect' : 'interact');
    } else {
      services.audio.playSfx('interact');
    }

    if (def.opensTerminal) {
      this.terminalUI.open(def.opensTerminal);
      return;
    }

    if (def.dialogueId) {
      this.startDialogue(def.dialogueId);
    }
  }

  private advanceDialogue(): void {
    const services = this.registry.get('services') as Services;
    const res = this.dialogue.advance();
    if (res.closed || !res.node) {
      this.dialogueUI.hide();
    } else {
      const isLast = res.lineIndex >= res.node.lines.length - 1;
      this.dialogueUI.show(res.node, res.lineIndex, isLast);
      services.callbacks.onSubtitle?.(`${res.node.speaker}: ${res.node.lines[res.lineIndex]}`);
    }
  }

  private toggleInventory(): void {
    const services = this.registry.get('services') as Services;
    if (this.terminalUI.isOpen() || this.dialogueUI.isOpen()) return;
    if (this.inventoryUI.isOpen()) {
      services.audio.playSfx('hover');
      this.inventoryUI.hide();
    } else {
      this.journalUI.hide();
      services.audio.playSfx('hover');
      this.inventoryUI.open();
    }
  }

  private toggleJournal(): void {
    const services = this.registry.get('services') as Services;
    if (this.terminalUI.isOpen() || this.dialogueUI.isOpen()) return;
    if (this.journalUI.isOpen()) {
      services.audio.playSfx('hover');
      this.journalUI.hide();
    } else {
      this.inventoryUI.hide();
      services.audio.playSfx('hover');
      this.journalUI.open();
    }
  }

  private handleEscape(): void {
    if (this.terminalUI.isOpen()) {
      this.terminalUI.hide();
      return;
    }
    if (this.inventoryUI.isOpen()) {
      this.inventoryUI.hide();
      return;
    }
    if (this.journalUI.isOpen()) {
      this.journalUI.hide();
      return;
    }
    if (this.dialogueUI.isOpen()) {
      this.dialogue.close();
      this.dialogueUI.hide();
      return;
    }
    this.openPause();
  }

  private openPause(): void {
    this.scene.pause();
    this.scene.launch('PauseScene', { returnScene: this.areaKey });
  }

  update(_time: number, delta: number): void {
    const dt = Math.min(0.05, delta / 1000);
    const services = this.registry.get('services') as Services;

    // Update subtle ambient particles
    for (const p of this.dustParticles) {
      p.dot.x += p.vx * dt;
      p.dot.y += p.vy * dt;
      if (p.dot.y > 420) {
        p.dot.y = -40;
        p.dot.x = Phaser.Math.Between(-360, 460);
      }
    }

    if (this.transitionCooldown > 0) {
      this.transitionCooldown = Math.max(0, this.transitionCooldown - dt);
    }

    if (!this.isOverlayOpen()) {
      const move = this.movement.update(this.player.wx, this.player.wy, dt, {
        up: Boolean(this.cursors.up?.isDown || this.wasd.w.isDown),
        down: Boolean(this.cursors.down?.isDown || this.wasd.s.isDown),
        left: Boolean(this.cursors.left?.isDown || this.wasd.a.isDown),
        right: Boolean(this.cursors.right?.isDown || this.wasd.d.isDown),
      });

      this.player.setGridPosition(move.wx, move.wy);
      this.player.updateVisual(move.moving, move.direction, dt, () => {
        services.audio.playSfx('step');
      });

      if (move.moving) {
        services.investigation.getState().playerPosition = { x: move.wx, y: move.wy };
        this.positionDirty = true;
      }

      if (this.positionDirty) {
        this.saveCooldown -= dt;
        if (this.saveCooldown <= 0) {
          this.saveCooldown = 1.5;
          this.positionDirty = false;
          services.investigation.persist();
        }
      }

      if (this.transitionCooldown <= 0) {
        this.checkTransitions(services);
      }
    }

    const active = this.isOverlayOpen()
      ? null
      : this.interaction.update(this.player.wx, this.player.wy, this.interactables);

    const state = services.investigation.getState();
    this.hud.updateStats(
      state.discoveredEvidence.length,
      Object.keys(EVIDENCE_ITEMS).length,
      services.investigation.journal.getUnreadCount(),
      active
    );
  }

  private checkTransitions(services: Services): void {
    for (const tr of this.transitions) {
      if (Math.hypot(tr.wx - this.player.wx, tr.wy - this.player.wy) < 0.72) {
        if (this.areaKey === 'HouseScene' && tr.targetScene === 'HollowsScene' && !services.investigation.canLeaveHouse()) {
          this.transitionCooldown = 1.1;
          this.startDialogue('house_door_locked');
          return;
        }
        if (tr.requiresFlag && !services.investigation.hasFlagOrEvidence([tr.requiresFlag])) {
          const gateKeys = ['has_pass', 'has_frequency', 'mira_route_tip', 'ev_maintenance_pass', 'ev_notebook'];
          if (tr.targetScene === 'RelayScene' && services.investigation.hasFlagOrEvidence(gateKeys)) {
            services.investigation.setFlag('relay_unlocked');
            services.investigation.unlockArea('RelayScene');
          } else {
            this.transitionCooldown = 1.1;
            this.startDialogue('hollows_gate_locked');
            return;
          }
        }
        services.audio.playSfx('unlock');
        services.investigation.persist();
        this.scene.start(tr.targetScene, { spawnName: tr.targetSpawn });
        return;
      }
    }
  }
}
