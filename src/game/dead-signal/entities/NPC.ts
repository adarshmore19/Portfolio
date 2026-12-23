import Phaser from 'phaser';
import { worldToIso } from '../config/constants';

export class NPC {
  readonly sprite: Phaser.GameObjects.Sprite;
  readonly wx: number;
  readonly wy: number;

  constructor(scene: Phaser.Scene, wx: number, wy: number) {
    this.wx = wx;
    this.wy = wy;
    const pos = worldToIso(wx, wy);
    this.sprite = scene.add.sprite(pos.x, pos.y, 'npc', 0);
    this.sprite.setOrigin(0.5, 0.9);
    this.sprite.setDepth(pos.y);
    this.sprite.anims.play('npc-idle', true);
  }
}

