import Phaser from 'phaser';
import { ASSET_PATHS, KAI_FRAME, TILESET_FRAME } from '../config/constants';
import { GameLifecycleCallbacks } from '../types/game';

export class PreloadScene extends Phaser.Scene {
  constructor() {
    super('PreloadScene');
  }

  preload(): void {
    const services = this.registry.get('services') as { callbacks?: GameLifecycleCallbacks } | undefined;

    this.load.on('progress', (value: number) => {
      services?.callbacks?.onLoadProgress?.(value);
    });

    this.load.spritesheet('kai', ASSET_PATHS.kaiSheet, KAI_FRAME);
    this.load.spritesheet('npc', ASSET_PATHS.npcSheet, KAI_FRAME);
    this.load.spritesheet('lows_iso', ASSET_PATHS.tileset, TILESET_FRAME);
    this.load.image('preview_bg', ASSET_PATHS.previewBg);

    this.load.json('map_house', ASSET_PATHS.mapHouse);
    this.load.json('map_hollows', ASSET_PATHS.mapHollows);
    this.load.json('map_relay', ASSET_PATHS.mapRelay);
  }

  create(): void {
    this.registerAnimations();
    const services = this.registry.get('services') as { callbacks?: GameLifecycleCallbacks } | undefined;
    services?.callbacks?.onLoadProgress?.(1);
    services?.callbacks?.onLoadComplete?.();
    this.scene.start('MainMenuScene');
  }

  private registerAnimations(): void {
    const dirs: Array<{ name: string; row: number }> = [
      { name: 'south', row: 0 },
      { name: 'west', row: 1 },
      { name: 'east', row: 2 },
      { name: 'north', row: 3 },
    ];
    for (const d of dirs) {
      const key = `kai-walk-${d.name}`;
      if (!this.anims.exists(key)) {
        const base = d.row * 6;
        this.anims.create({
          key,
          frames: this.anims.generateFrameNumbers('kai', { frames: [base + 1, base + 2, base + 3, base + 4] }),
          frameRate: 7,
          repeat: -1,
        });
      }
    }

    if (!this.anims.exists('npc-idle')) {
      this.anims.create({
        key: 'npc-idle',
        frames: this.anims.generateFrameNumbers('npc', { frames: [0, 1] }),
        frameRate: 2,
        repeat: -1,
      });
    }
  }
}

