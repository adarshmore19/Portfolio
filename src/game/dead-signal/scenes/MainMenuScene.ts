import Phaser from 'phaser';
import { LOWS_PALETTE } from '../config/constants';
import { AudioSystem } from '../systems/AudioSystem';
import { InvestigationSystem } from '../systems/InvestigationSystem';
import { SaveSystem } from '../systems/SaveSystem';
import { GameLifecycleCallbacks } from '../types/game';

interface Services {
  investigation: InvestigationSystem;
  audio: AudioSystem;
  callbacks: GameLifecycleCallbacks;
}

export class MainMenuScene extends Phaser.Scene {
  private uiContainer!: Phaser.GameObjects.Container;
  private showingSettings = false;

  constructor() {
    super('MainMenuScene');
  }

  create(): void {
    const services = this.registry.get('services') as Services;
    services.audio.startAmbience('menu');

    this.uiContainer = this.add.container(0, 0);
    this.renderMenu();

    this.scale.on('resize', this.handleResize, this);
    this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => {
      this.scale.off('resize', this.handleResize, this);
    });

    this.input.once('pointerdown', () => services.audio.unlock());
    this.input.keyboard?.once('keydown', () => services.audio.unlock());
  }

  private handleResize(): void {
    if (this.showingSettings) {
      this.renderSettings();
    } else {
      this.renderMenu();
    }
  }

  private renderMenu(): void {
    this.showingSettings = false;
    this.uiContainer.removeAll(true);

    const services = this.registry.get('services') as Services;
    const w = this.scale.width;
    const h = this.scale.height;

    const bg = this.add.image(w / 2, h / 2, 'preview_bg');
    const scale = Math.max(w / 960, h / 540);
    bg.setScale(scale).setAlpha(0.5);

    const veil = this.add.rectangle(w / 2, h / 2, w, h, 0x080d14, 0.56);

    const left = Math.max(24, w / 2 - 260);
    const top = Math.max(58, h / 2 - 175);
    const isNarrow = w < 520;

    const tag = this.add.text(left, top, 'MERIDIAN // SECTOR 04 // YEAR 2050', {
      fontFamily: '"JetBrains Mono", monospace',
      fontSize: isNarrow ? '9.5px' : '11px',
      color: LOWS_PALETTE.cyanHex,
      wordWrap: { width: w - left - 24 },
    });
    const title = this.add.text(left, top + 22, 'DEAD SIGNAL', {
      fontFamily: '"Jost", sans-serif',
      fontSize: isNarrow ? '32px' : '52px',
      color: LOWS_PALETTE.textPrimary,
    });
    const sub = this.add.text(left, top + (isNarrow ? 64 : 88), 'Episode 01: The Last Transmission', {
      fontFamily: '"Jost", sans-serif',
      fontSize: isNarrow ? '15px' : '17px',
      color: LOWS_PALETTE.textSecondary,
      wordWrap: { width: w - left - 24 },
    });

    this.uiContainer.add([bg, veil, tag, title, sub]);

    const hasSave = SaveSystem.hasSavedEpisode();
    let by = top + (isNarrow ? 114 : 148);

    if (hasSave) {
      by += this.addButton(left, by, 'Continue Investigation', true, () => {
        services.audio.unlock();
        services.audio.playSfx('interact');
        services.investigation.reloadFromDisk();
        const saved = services.investigation.getState();
        this.scene.start(saved.currentScene, { fromContinue: true });
      }) + 10;
    }

    by += this.addButton(left, by, 'New Episode', !hasSave, () => {
      services.audio.unlock();
      services.audio.playSfx('interact');
      services.investigation.reset();
      this.scene.start('HouseScene', { spawnName: 'spawn_start', showIntro: true });
    }) + 10;

    by += this.addButton(left, by, 'Audio & Accessibility Settings', false, () => {
      services.audio.unlock();
      services.audio.playSfx('hover');
      this.renderSettings();
    }) + 10;

    by += this.addButton(left, by, 'Return to Portfolio', false, () => {
      services.callbacks.onExitToPortfolio();
    }) + 18;

    const footer = this.add.text(
      left,
      Math.min(h - 32, by),
      'Some signals should never be received. · WASD / Arrows, E, I, J, ESC',
      {
        fontFamily: '"JetBrains Mono", monospace',
        fontSize: isNarrow ? '9.5px' : '10.5px',
        color: LOWS_PALETTE.textMuted,
        wordWrap: { width: Math.min(520, w - left - 24) },
      }
    );
    this.uiContainer.add(footer);
  }

  private renderSettings(): void {
    this.showingSettings = true;
    this.uiContainer.removeAll(true);

    const services = this.registry.get('services') as Services;
    const settings = services.audio.getSettings();
    const w = this.scale.width;
    const h = this.scale.height;

    const veil = this.add.rectangle(w / 2, h / 2, w, h, 0x080d14, 0.94);
    const left = Math.max(28, w / 2 - 240);
    const top = Math.max(48, h / 2 - 170);

    const title = this.add.text(left, top, 'SETTINGS // AUDIO & ACCESSIBILITY', {
      fontFamily: '"JetBrains Mono", monospace',
      fontSize: '13px',
      color: LOWS_PALETTE.cyanHex,
    });
    this.uiContainer.add([veil, title]);

    let y = top + 46;
    const rows: Array<{ label: string; onClick: () => void }> = [
      {
        label: `Master Audio: ${settings.muted ? 'MUTED' : `${Math.round(settings.masterVolume * 100)}%`}  [Click to Cycle]`,
        onClick: () => {
          const nextVol = settings.muted ? 0.7 : settings.masterVolume > 0.8 ? 0.35 : settings.masterVolume + 0.25;
          services.audio.setSettings({ ...settings, muted: false, masterVolume: Math.min(1, nextVol) });
          this.renderSettings();
        },
      },
      {
        label: `Mute All Audio: ${settings.muted ? 'ON' : 'OFF'}`,
        onClick: () => {
          services.audio.setSettings({ ...settings, muted: !settings.muted });
          this.renderSettings();
        },
      },
      {
        label: `Music Volume: ${Math.round(settings.musicVolume * 100)}%  [Click to Cycle]`,
        onClick: () => {
          const next = settings.musicVolume >= 0.9 ? 0.2 : Number((settings.musicVolume + 0.25).toFixed(2));
          services.audio.setSettings({ ...settings, musicVolume: Math.min(1, next) });
          this.renderSettings();
        },
      },
      {
        label: `SFX Volume: ${Math.round(settings.sfxVolume * 100)}%  [Click to Cycle]`,
        onClick: () => {
          const next = settings.sfxVolume >= 0.9 ? 0.2 : Number((settings.sfxVolume + 0.25).toFixed(2));
          services.audio.setSettings({ ...settings, sfxVolume: Math.min(1, next) });
          services.audio.playSfx('interact');
          this.renderSettings();
        },
      },
      {
        label: `Reduced Motion: ${settings.reducedMotion ? 'ENABLED' : 'STANDARD'}`,
        onClick: () => {
          services.audio.setSettings({ ...settings, reducedMotion: !settings.reducedMotion });
          this.renderSettings();
        },
      },
    ];

    for (const r of rows) {
      y += this.addButton(left, y, r.label, false, r.onClick) + 10;
    }

    this.addButton(left, y + 8, '← Back to Menu', true, () => this.renderMenu());
  }

  private addButton(x: number, y: number, label: string, primary: boolean, onClick: () => void): number {
    const bw = Math.min(440, this.scale.width - x - 24);
    const txt = this.add.text(12, 9, label, {
      fontFamily: '"JetBrains Mono", monospace',
      fontSize: this.scale.width < 480 ? '10.5px' : '12px',
      color: primary ? LOWS_PALETTE.textPrimary : LOWS_PALETTE.textSecondary,
      wordWrap: { width: Math.max(120, bw - 24) },
    });
    const bh = Math.max(36, Math.ceil(txt.height + 18));
    const bg = this.add.rectangle(0, 0, bw, bh, primary ? 0x152230 : 0x0e1722, 0.92).setOrigin(0, 0);
    bg.setStrokeStyle(1, primary ? 0x6ec4d8 : 0x4e7a96, primary ? 0.75 : 0.45);
    bg.setInteractive({ useHandCursor: true });

    bg.on('pointerover', () => {
      bg.setFillStyle(0x1d3042, 1);
      bg.setStrokeStyle(1, 0x6ec4d8, 0.9);
      txt.setColor(LOWS_PALETTE.textPrimary);
    });
    bg.on('pointerout', () => {
      bg.setFillStyle(primary ? 0x152230 : 0x0e1722, 0.92);
      bg.setStrokeStyle(1, primary ? 0x6ec4d8 : 0x4e7a96, primary ? 0.75 : 0.45);
      txt.setColor(primary ? LOWS_PALETTE.textPrimary : LOWS_PALETTE.textSecondary);
    });
    bg.on('pointerdown', () => onClick());

    this.uiContainer.add(this.add.container(x, y, [bg, txt]));
    return bh;
  }
}

