import Phaser from 'phaser';
import { worldToIso } from '../config/constants';
import { CardinalDirection } from '../systems/MovementSystem';

export class Player {
  readonly sprite: Phaser.GameObjects.Sprite;
  wx: number;
  wy: number;
  private stepCooldown = 0;

  constructor(
    scene: Phaser.Scene,
    wx: number,
    wy: number,
    initialDirection: CardinalDirection = 'south'
  ) {
    this.wx = wx;
    this.wy = wy;
    const pos = worldToIso(wx, wy);
    this.sprite = scene.add.sprite(pos.x, pos.y, 'kai', 0);
    this.sprite.setOrigin(0.5, 0.9);
    this.sprite.setDepth(pos.y);
    this.playIdle(initialDirection);
  }

  setGridPosition(wx: number, wy: number): void {
    this.wx = wx;
    this.wy = wy;
    const pos = worldToIso(wx, wy);
    this.sprite.setPosition(pos.x, pos.y);
    this.sprite.setDepth(pos.y);
  }

  updateVisual(moving: boolean, dir: CardinalDirection, dtSeconds: number, onStep?: () => void): void {
    if (moving) {
      this.sprite.anims.play(`kai-walk-${dir}`, true);
      this.stepCooldown -= dtSeconds;
      if (this.stepCooldown <= 0) {
        this.stepCooldown = 0.34;
        onStep?.();
      }
    } else {
      this.stepCooldown = 0;
      this.playIdle(dir);
    }
  }

  playIdle(dir: CardinalDirection): void {
    const dirRows: Record<CardinalDirection, number> = {
      south: 0,
      west: 1,
      east: 2,
      north: 3,
    };
    this.sprite.anims.stop();
    this.sprite.setFrame(dirRows[dir] * 6);
  }

  playInteract(dir: CardinalDirection): void {
    const dirRows: Record<CardinalDirection, number> = {
      south: 0,
      west: 1,
      east: 2,
      north: 3,
    };
    this.sprite.anims.stop();
    this.sprite.setFrame(dirRows[dir] * 6 + 5);
  }
}

