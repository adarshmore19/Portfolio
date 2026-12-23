import Phaser from 'phaser';
import { LOWS_PALETTE } from '../config/constants';
import { Interactable } from '../entities/Interactable';

export interface HudActions {
  onOpenInventory: () => void;
  onOpenJournal: () => void;
  onOpenPause: () => void;
  onInteractTap: () => void;
  onJoystickMove: (vx: number, vy: number) => void;
}

interface HudButton {
  group: Phaser.GameObjects.Container;
  bg: Phaser.GameObjects.Rectangle;
  label: Phaser.GameObjects.Text;
  width: number;
}

export class GameHUD {
  private container: Phaser.GameObjects.Container;
  private topBg: Phaser.GameObjects.Rectangle;
  private locationText: Phaser.GameObjects.Text;
  private progressText: Phaser.GameObjects.Text;
  private promptText: Phaser.GameObjects.Text;

  private invBtn: HudButton;
  private journalBtn: HudButton;
  private pauseBtn: HudButton;

  private joyBase: Phaser.GameObjects.Arc | null = null;
  private joyKnob: Phaser.GameObjects.Arc | null = null;
  private touchInteractBtn: Phaser.GameObjects.Container | null = null;
  private joyPointerId: number | null = null;
  private joyCenter = { x: 64, y: 0 };

  private onPointerDownRef: (p: Phaser.Input.Pointer) => void;
  private onPointerMoveRef: (p: Phaser.Input.Pointer) => void;
  private onPointerUpRef: (p: Phaser.Input.Pointer) => void;

  constructor(
    private scene: Phaser.Scene,
    areaTitle: string,
    private actions: HudActions
  ) {
    this.container = scene.add.container(0, 0);
    this.container.setScrollFactor(0);
    this.container.setDepth(10000);

    const w = scene.scale.width;
    const h = scene.scale.height;

    this.topBg = scene.add.rectangle(16, 16, 224, 42, 0x0a0e14, 0.78).setOrigin(0, 0);
    this.topBg.setStrokeStyle(1, 0xe2ecf5, 0.16);

    this.locationText = scene.add.text(26, 22, areaTitle, {
      fontFamily: '"JetBrains Mono", monospace',
      fontSize: '10.5px',
      color: LOWS_PALETTE.textPrimary,
    });
    this.progressText = scene.add.text(26, 39, 'Evidence: 0/10', {
      fontFamily: '"JetBrains Mono", monospace',
      fontSize: '10px',
      color: LOWS_PALETTE.cyanHex,
    });

    this.invBtn = this.makeHudButton('[I] Bag', () => actions.onOpenInventory());
    this.journalBtn = this.makeHudButton('[J] Journal', () => actions.onOpenJournal());
    this.pauseBtn = this.makeHudButton('[ESC] Menu', () => actions.onOpenPause());

    this.promptText = scene.add.text(w / 2, h - 18, 'WASD / Arrows: Move  ·  E: Interact  ·  J: Journal', {
      fontFamily: '"JetBrains Mono", monospace',
      fontSize: '10.5px',
      color: LOWS_PALETTE.textSecondary,
      backgroundColor: 'rgba(10, 14, 20, 0.84)',
      padding: { x: 8, y: 4 },
      align: 'center',
      wordWrap: { width: Math.max(150, w - 210) },
    });
    this.promptText.setOrigin(0.5, 1);

    this.container.add([
      this.topBg,
      this.locationText,
      this.progressText,
      this.invBtn.group,
      this.journalBtn.group,
      this.pauseBtn.group,
      this.promptText,
    ]);

    this.onPointerDownRef = (pointer: Phaser.Input.Pointer) => {
      const sw = this.scene.scale.width;
      const sh = this.scene.scale.height;
      const touchActive = sw < 900 || this.scene.sys.game.device.input.touch;
      if (touchActive && pointer.x < sw * 0.44 && pointer.y > sh * 0.54) {
        this.joyPointerId = pointer.id;
        this.updateJoystick(pointer.x, pointer.y);
      }
    };
    this.onPointerMoveRef = (pointer: Phaser.Input.Pointer) => {
      if (this.joyPointerId === pointer.id && pointer.isDown) {
        this.updateJoystick(pointer.x, pointer.y);
      }
    };
    this.onPointerUpRef = (pointer: Phaser.Input.Pointer) => {
      if (this.joyPointerId === pointer.id) {
        this.joyPointerId = null;
        this.joyKnob?.setPosition(this.joyCenter.x, this.joyCenter.y);
        this.actions.onJoystickMove(0, 0);
      }
    };

    scene.input.on('pointerdown', this.onPointerDownRef);
    scene.input.on('pointermove', this.onPointerMoveRef);
    scene.input.on('pointerup', this.onPointerUpRef);

    this.ensureTouchControls(w, h);
    this.layout(w, h);
  }

  private makeHudButton(text: string, onClick: () => void): HudButton {
    const group = this.scene.add.container(0, 0);
    const label = this.scene.add.text(9, 6, text, {
      fontFamily: '"JetBrains Mono", monospace',
      fontSize: '10px',
      color: LOWS_PALETTE.textSecondary,
    });
    const bw = Math.max(66, Math.ceil(label.width + 18));
    const bg = this.scene.add.rectangle(0, 0, bw, 26, 0x0a0e14, 0.82).setOrigin(0, 0);
    bg.setStrokeStyle(1, 0xe2ecf5, 0.18);
    bg.setInteractive({ useHandCursor: true });
    bg.on('pointerover', () => {
      bg.setStrokeStyle(1, 0x6ec4d8, 0.7);
      label.setColor(LOWS_PALETTE.textPrimary);
    });
    bg.on('pointerout', () => {
      bg.setStrokeStyle(1, 0xe2ecf5, 0.18);
      label.setColor(LOWS_PALETTE.textSecondary);
    });
    bg.on('pointerdown', (pointer: Phaser.Input.Pointer) => {
      pointer.event?.stopPropagation?.();
      onClick();
    });
    group.add([bg, label]);
    return { group, bg, label, width: bw };
  }

  private resizeButton(btn: HudButton, text: string): void {
    btn.label.setText(text);
    const bw = Math.max(66, Math.ceil(btn.label.width + 18));
    btn.bg.setSize(bw, 26);
    btn.width = bw;
  }

  private ensureTouchControls(w: number, h: number): void {
    const isTouchLike = w < 900 || this.scene.sys.game.device.input.touch;
    if (!isTouchLike) {
      this.joyBase?.setVisible(false);
      this.joyKnob?.setVisible(false);
      this.touchInteractBtn?.setVisible(false);
      return;
    }

    if (!this.joyBase) {
      this.joyCenter = { x: 58, y: h - 68 };
      this.joyBase = this.scene.add.circle(this.joyCenter.x, this.joyCenter.y, 34, 0x0a0e14, 0.56);
      this.joyBase.setStrokeStyle(1.5, 0x8ba0b2, 0.45);
      this.joyKnob = this.scene.add.circle(this.joyCenter.x, this.joyCenter.y, 14, 0x6ec4d8, 0.72);
      this.joyKnob.setStrokeStyle(1, 0xf3f5f7, 0.6);

      const interactBtn = this.scene.add.container(w - 56, h - 68);
      const btnCircle = this.scene.add.circle(0, 0, 26, 0x0a0e14, 0.82);
      btnCircle.setStrokeStyle(1.5, 0x6ec4d8, 0.8);
      btnCircle.setInteractive({ useHandCursor: true });
      const btnTxt = this.scene.add.text(0, 0, 'ACT', {
        fontFamily: '"JetBrains Mono", monospace',
        fontSize: '10px',
        color: LOWS_PALETTE.textPrimary,
      }).setOrigin(0.5);
      btnCircle.on('pointerdown', (p: Phaser.Input.Pointer) => {
        p.event?.stopPropagation?.();
        this.actions.onInteractTap();
      });
      interactBtn.add([btnCircle, btnTxt]);
      this.touchInteractBtn = interactBtn;

      this.container.add([this.joyBase, this.joyKnob, interactBtn]);
    }

    this.joyBase.setVisible(true);
    this.joyKnob?.setVisible(true);
    this.touchInteractBtn?.setVisible(true);
  }

  private updateJoystick(px: number, py: number): void {
    const dx = px - this.joyCenter.x;
    const dy = py - this.joyCenter.y;
    const maxDist = 28;
    const dist = Math.hypot(dx, dy);
    const clamped = Math.min(dist, maxDist);
    const nx = dist > 0 ? dx / dist : 0;
    const ny = dist > 0 ? dy / dist : 0;
    this.joyKnob?.setPosition(this.joyCenter.x + nx * clamped, this.joyCenter.y + ny * clamped);
    this.actions.onJoystickMove((nx * clamped) / maxDist, (ny * clamped) / maxDist);
  }

  updateStats(discoveredCount: number, totalCount: number, unreadCount: number, activeTarget: Interactable | null): void {
    this.progressText.setText(`Evidence: ${discoveredCount}/${totalCount}${unreadCount > 0 ? ` · ${unreadCount} new` : ''}`);
    const nextJrnText = unreadCount > 0 ? `[J] Journal (${unreadCount})` : '[J] Journal';
    if (this.journalBtn.label.text !== nextJrnText) {
      this.resizeButton(this.journalBtn, nextJrnText);
      this.layout(this.scene.scale.width, this.scene.scale.height);
    }

    if (activeTarget) {
      this.promptText.setText(`[E] ${activeTarget.def.promptLabel} — ${activeTarget.def.name}`);
      this.promptText.setColor(LOWS_PALETTE.cyanHex);
    } else {
      this.promptText.setText(
        this.scene.scale.width < 640
          ? 'Drag Left: Move · ACT: Interact'
          : 'WASD / Arrows: Move  ·  E: Interact  ·  J: Journal'
      );
      this.promptText.setColor(LOWS_PALETTE.textSecondary);
    }
  }

  layout(w: number, h: number): void {
    const isNarrow = w < 680;
    this.ensureTouchControls(w, h);

    if (isNarrow) {
      // Sit cleanly below React's top-right Return to Portfolio pill
      const topY = 54;
      this.topBg.setPosition(12, topY).setSize(w - 24, 38);
      this.locationText.setPosition(22, topY + 6);
      this.progressText.setPosition(22, topY + 21);

      const btnY = 98;
      this.invBtn.group.setPosition(12, btnY);
      this.journalBtn.group.setPosition(12 + this.invBtn.width + 6, btnY);
      this.pauseBtn.group.setPosition(12 + this.invBtn.width + 6 + this.journalBtn.width + 6, btnY);

      this.promptText.setWordWrapWidth(Math.max(120, w - 188));
      this.promptText.setPosition(w / 2, h - 14);
    } else {
      this.topBg.setPosition(16, 16).setSize(224, 42);
      this.locationText.setPosition(26, 22);
      this.progressText.setPosition(26, 39);

      // Leave 208px on the right for React's Return to Portfolio button
      const rightAnchor = w - 212;
      const pauseX = rightAnchor - this.pauseBtn.width;
      const jrnX = pauseX - 8 - this.journalBtn.width;
      const invX = jrnX - 8 - this.invBtn.width;

      this.invBtn.group.setPosition(Math.max(248, invX), 16);
      this.journalBtn.group.setPosition(Math.max(322, jrnX), 16);
      this.pauseBtn.group.setPosition(Math.max(404, pauseX), 16);

      this.promptText.setWordWrapWidth(Math.max(240, w - 220));
      this.promptText.setPosition(w / 2, h - 20);
    }

    if (this.joyBase && this.joyKnob) {
      this.joyCenter = { x: 52, y: h - 62 };
      this.joyBase.setPosition(this.joyCenter.x, this.joyCenter.y);
      if (this.joyPointerId === null) {
        this.joyKnob.setPosition(this.joyCenter.x, this.joyCenter.y);
      }
    }
    this.touchInteractBtn?.setPosition(w - 50, h - 62);
  }

  setVisible(visible: boolean): void {
    this.container.setVisible(visible);
  }

  getContainer(): Phaser.GameObjects.Container {
    return this.container;
  }

  destroy(): void {
    this.scene.input.off('pointerdown', this.onPointerDownRef);
    this.scene.input.off('pointermove', this.onPointerMoveRef);
    this.scene.input.off('pointerup', this.onPointerUpRef);
    this.container.destroy(true);
  }
}
