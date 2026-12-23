import Phaser from 'phaser';
import { LOWS_PALETTE } from '../config/constants';
import { InvestigationSystem } from '../systems/InvestigationSystem';

export class InventoryUI {
  private container: Phaser.GameObjects.Container;
  private backdrop: Phaser.GameObjects.Rectangle;
  private contentContainer: Phaser.GameObjects.Container;
  private panelBg: Phaser.GameObjects.Rectangle;
  private titleText: Phaser.GameObjects.Text;
  private closeHint: Phaser.GameObjects.Text;
  private page = 0;

  constructor(
    private scene: Phaser.Scene,
    private investigation: InvestigationSystem,
    private onClose: () => void
  ) {
    this.container = scene.add.container(0, 0);
    this.container.setScrollFactor(0);
    this.container.setDepth(11500);
    this.container.setVisible(false);

    this.backdrop = scene.add.rectangle(0, 0, scene.scale.width, scene.scale.height, 0x05080c, 0.78).setOrigin(0, 0);
    this.backdrop.setInteractive();
    this.backdrop.on('pointerdown', () => this.onClose());

    this.panelBg = scene.add.rectangle(0, 0, 520, 340, 0x0a0e14, 0.96).setOrigin(0.5);
    this.panelBg.setStrokeStyle(1, 0x6ec4d8, 0.35);
    this.panelBg.setInteractive();

    this.titleText = scene.add.text(0, 0, 'CARRIED ITEMS', {
      fontFamily: '"JetBrains Mono", monospace',
      fontSize: '11px',
      color: LOWS_PALETTE.cyanHex,
    });
    this.closeHint = scene.add.text(0, 0, '[I / ESC] Close', {
      fontFamily: '"JetBrains Mono", monospace',
      fontSize: '10px',
      color: LOWS_PALETTE.textMuted,
    }).setInteractive({ useHandCursor: true });
    this.closeHint.on('pointerdown', () => this.onClose());

    this.contentContainer = scene.add.container(0, 0);
    this.container.add([this.backdrop, this.panelBg, this.titleText, this.closeHint, this.contentContainer]);
  }

  open(page = 0): void {
    this.page = page;
    this.render();
    this.container.setVisible(true);
  }

  relayout(): void {
    if (this.container.visible) this.render();
  }

  private render(): void {
    const w = this.scene.scale.width;
    const h = this.scene.scale.height;
    const padX = w < 480 ? 16 : 24;
    const pw = Math.min(540, w - 24);
    const ph = Math.min(390, h - 84);

    this.backdrop.setSize(w, h);
    this.panelBg.setSize(pw, ph).setPosition(w / 2, h / 2 + 12);
    const left = w / 2 - pw / 2 + padX;
    const top = h / 2 + 12 - ph / 2 + 18;

    this.titleText.setPosition(left, top);
    this.closeHint.setPosition(w / 2 + pw / 2 - padX, top).setOrigin(1, 0);

    this.contentContainer.removeAll(true);
    const items = this.investigation.inventory.getItems();
    const maxW = pw - padX * 2;
    const maxBottom = h / 2 + 12 + ph / 2 - 42;

    if (items.length === 0) {
      this.contentContainer.add(
        this.scene.add.text(left, top + 46, 'No physical items collected yet. Inspect Arun’s desk, shelves, and drawers.', {
          fontFamily: '"Jost", sans-serif',
          fontSize: '13.5px',
          color: LOWS_PALETTE.textMuted,
          wordWrap: { width: maxW },
        })
      );
      return;
    }

    const perPage = w < 480 ? 2 : 3;
    const totalPages = Math.max(1, Math.ceil(items.length / perPage));
    this.page = Math.max(0, Math.min(this.page, totalPages - 1));
    const slice = items.slice(this.page * perPage, (this.page + 1) * perPage);

    let y = top + 42;
    for (const item of slice) {
      const name = this.scene.add.text(left, y, `▸ ${item.name}`, {
        fontFamily: '"JetBrains Mono", monospace',
        fontSize: '11px',
        color: LOWS_PALETTE.textPrimary,
        wordWrap: { width: maxW },
      });
      const desc = this.scene.add.text(left + 10, y + name.height + 3, item.description, {
        fontFamily: '"Jost", sans-serif',
        fontSize: '12.5px',
        color: LOWS_PALETTE.textSecondary,
        wordWrap: { width: maxW - 10 },
      });
      if (y + name.height + desc.height > maxBottom) break;
      this.contentContainer.add([name, desc]);
      y += name.height + desc.height + 14;
    }

    if (totalPages > 1) {
      const footerY = h / 2 + 12 + ph / 2 - 28;
      const prevBtn = this.scene.add.text(left, footerY, '‹ Prev', {
        fontFamily: '"JetBrains Mono", monospace',
        fontSize: '10.5px',
        color: this.page > 0 ? LOWS_PALETTE.cyanHex : LOWS_PALETTE.textMuted,
      }).setInteractive({ useHandCursor: this.page > 0 });
      if (this.page > 0) prevBtn.on('pointerdown', () => this.open(this.page - 1));

      const pageInfo = this.scene.add.text(w / 2, footerY, `${this.page + 1} / ${totalPages}`, {
        fontFamily: '"JetBrains Mono", monospace',
        fontSize: '10.5px',
        color: LOWS_PALETTE.textMuted,
      }).setOrigin(0.5, 0);

      const nextBtn = this.scene.add.text(w / 2 + pw / 2 - padX, footerY, 'Next ›', {
        fontFamily: '"JetBrains Mono", monospace',
        fontSize: '10.5px',
        color: this.page < totalPages - 1 ? LOWS_PALETTE.cyanHex : LOWS_PALETTE.textMuted,
      }).setOrigin(1, 0).setInteractive({ useHandCursor: this.page < totalPages - 1 });
      if (this.page < totalPages - 1) nextBtn.on('pointerdown', () => this.open(this.page + 1));

      this.contentContainer.add([prevBtn, pageInfo, nextBtn]);
    }
  }

  hide(): void {
    this.container.setVisible(false);
  }

  isOpen(): boolean {
    return this.container.visible;
  }

  getContainer(): Phaser.GameObjects.Container {
    return this.container;
  }

  destroy(): void {
    this.container.destroy(true);
  }
}
