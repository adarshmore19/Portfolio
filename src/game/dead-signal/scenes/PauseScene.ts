import Phaser from 'phaser';
import { LOWS_PALETTE } from '../config/constants';
import { AudioSystem } from '../systems/AudioSystem';
import { GameLifecycleCallbacks } from '../types/game';

interface PauseData {
  returnScene: string;
}

interface Services {
  audio: AudioSystem;
  callbacks: GameLifecycleCallbacks;
}

export class PauseScene extends Phaser.Scene {
  private container!: Phaser.GameObjects.Container;
  private returnScene = 'HouseScene';

  constructor() {
    super('PauseScene');
  }

  init(data: PauseData): void {
    if (data?.returnScene) {
      this.returnScene = data.returnScene;
    }
  }

  create(): void {
    this.container = this.add.container(0, 0);
    this.render();

    const escKey = this.input.keyboard?.addKey(Phaser.Input.Keyboard.KeyCodes.ESC);
    escKey?.on('down', () => this.resumeGame());

    this.scale.on('resize', this.render, this);
    this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => {
      this.scale.off('resize', this.render, this);
    });
  }

  private resumeGame(): void {
    this.scene.resume(this.returnScene);
    this.scene.stop();
  }

  private render(): void {
    this.container.removeAll(true);
    const services = this.registry.get('services') as Services;
    const settings = services.audio.getSettings();

    const w = this.scale.width;
    const h = this.scale.height;

    const veil = this.add.rectangle(w / 2, h / 2, w, h, 0x05080c, 0.84);
    const left = Math.max(20, w / 2 - 220);
    const top = Math.max(54, h / 2 - 170);

    const title = this.add.text(left, top, 'SIMULATION PAUSED', {
      fontFamily: '"JetBrains Mono", monospace',
      fontSize: '13px',
      color: LOWS_PALETTE.cyanHex,
    });
    const controls = this.add.text(
      left,
      top + 26,
      'WASD / Arrows: Move  ·  E: Interact  ·  I: Bag  ·  J: Journal',
      {
        fontFamily: '"JetBrains Mono", monospace',
        fontSize: '10.5px',
        color: LOWS_PALETTE.textMuted,
        wordWrap: { width: Math.min(440, w - 40) },
      }
    );
    this.container.add([veil, title, controls]);

    let y = controls.y + controls.height + 16;
    y += this.addBtn(left, y, 'Resume Episode [ESC]', true, () => this.resumeGame()) + 10;

    y +=
      this.addBtn(
        left,
        y,
        `Audio: ${settings.muted ? 'MUTED' : `${Math.round(settings.masterVolume * 100)}%`}  [Toggle Mute]`,
        false,
        () => {
          services.audio.setSettings({ ...settings, muted: !settings.muted });
          this.render();
        }
      ) + 10;

    y +=
      this.addBtn(
        left,
        y,
        `Reduced Motion: ${settings.reducedMotion ? 'ON' : 'OFF'}`,
        false,
        () => {
          services.audio.setSettings({ ...settings, reducedMotion: !settings.reducedMotion });
          this.render();
        }
      ) + 10;

    y +=
      this.addBtn(left, y, 'Main Menu', false, () => {
        this.scene.stop(this.returnScene);
        this.scene.start('MainMenuScene');
      }) + 10;

    this.addBtn(left, y, 'Return to Portfolio', false, () => {
      services.callbacks.onExitToPortfolio();
    });
  }

  private addBtn(x: number, y: number, label: string, primary: boolean, onClick: () => void): number {
    const bw = Math.min(420, this.scale.width - 40);
    const txt = this.add.text(12, 8, label, {
      fontFamily: '"JetBrains Mono", monospace',
      fontSize: '11.5px',
      color: LOWS_PALETTE.textPrimary,
      wordWrap: { width: Math.max(120, bw - 24) },
    });
    const bh = Math.max(34, txt.height + 16);
    const bg = this.add.rectangle(0, 0, bw, bh, primary ? 0x152230 : 0x0e1722, 0.94).setOrigin(0, 0);
    bg.setStrokeStyle(1, primary ? 0x6ec4d8 : 0x4e7a96, primary ? 0.75 : 0.45);
    bg.setInteractive({ useHandCursor: true });
    bg.on('pointerover', () => bg.setFillStyle(0x1d3042, 1));
    bg.on('pointerout', () => bg.setFillStyle(primary ? 0x152230 : 0x0e1722, 0.94));
    bg.on('pointerdown', () => onClick());
    this.container.add(this.add.container(x, y, [bg, txt]));
    return bh;
  }
}

