import Phaser from 'phaser';
import { LOWS_PALETTE, worldToIso } from '../config/constants';
import { InteractableDef } from '../types/game';

export class Interactable {
  readonly def: InteractableDef;
  readonly wx: number;
  readonly wy: number;
  private marker: Phaser.GameObjects.Arc;
  private label: Phaser.GameObjects.Text;
  private highlighted = false;

  constructor(
    scene: Phaser.Scene,
    def: InteractableDef,
    wx: number,
    wy: number
  ) {
    this.def = def;
    this.wx = wx;
    this.wy = wy;

    const pos = worldToIso(wx, wy);
    this.marker = scene.add.circle(pos.x, pos.y - 36, 4, LOWS_PALETTE.cyanNum, 0.85);
    this.marker.setStrokeStyle(1, 0x0a0e14, 1);
    this.marker.setDepth(pos.y + 40);
    this.marker.setVisible(false);

    this.label = scene.add.text(pos.x, pos.y - 52, `[E] ${def.promptLabel}`, {
      fontFamily: '"JetBrains Mono", monospace',
      fontSize: '10px',
      color: LOWS_PALETTE.textPrimary,
      backgroundColor: 'rgba(10, 14, 20, 0.88)',
      padding: { x: 6, y: 3 },
    });
    this.label.setOrigin(0.5, 1);
    this.label.setDepth(pos.y + 45);
    this.label.setVisible(false);
  }

  setHighlighted(active: boolean): void {
    if (this.highlighted === active) return;
    this.highlighted = active;
    this.marker.setVisible(active);
    this.label.setVisible(active);
  }
}

