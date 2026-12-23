import Phaser from 'phaser';
import { LOWS_PALETTE } from '../config/constants';
import { InvestigationSystem } from '../systems/InvestigationSystem';

type JournalTab = 'evidence' | 'people' | 'locations' | 'notes';

export class JournalUI {
  private container: Phaser.GameObjects.Container;
  private backdrop: Phaser.GameObjects.Rectangle;
  private panelBg: Phaser.GameObjects.Rectangle;
  private titleText: Phaser.GameObjects.Text;
  private closeText: Phaser.GameObjects.Text;
  private tabsContainer: Phaser.GameObjects.Container;
  private bodyContainer: Phaser.GameObjects.Container;
  private activeTab: JournalTab = 'evidence';
  private evidencePage = 0;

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

    this.panelBg = scene.add.rectangle(0, 0, 680, 440, 0x0a0e14, 0.96).setOrigin(0.5);
    this.panelBg.setStrokeStyle(1, 0x6ec4d8, 0.35);
    this.panelBg.setInteractive();

    this.titleText = scene.add.text(0, 0, 'CASE DOSSIER', {
      fontFamily: '"JetBrains Mono", monospace',
      fontSize: '11px',
      color: LOWS_PALETTE.cyanHex,
    });
    this.closeText = scene.add.text(0, 0, '[J / ESC] Close', {
      fontFamily: '"JetBrains Mono", monospace',
      fontSize: '10px',
      color: LOWS_PALETTE.textMuted,
    }).setInteractive({ useHandCursor: true });
    this.closeText.on('pointerdown', () => this.onClose());

    this.tabsContainer = scene.add.container(0, 0);
    this.bodyContainer = scene.add.container(0, 0);
    this.container.add([this.backdrop, this.panelBg, this.titleText, this.closeText, this.tabsContainer, this.bodyContainer]);
  }

  open(tab: JournalTab = 'evidence'): void {
    this.activeTab = tab;
    this.evidencePage = 0;
    this.render();
    this.investigation.journal.markAllRead();
    this.container.setVisible(true);
  }

  relayout(): void {
    if (this.container.visible) this.render();
  }

  private render(): void {
    const w = this.scene.scale.width;
    const h = this.scene.scale.height;
    const padX = w < 480 ? 16 : 24;
    const pw = Math.min(720, w - 24);
    const ph = Math.min(480, h - 84);
    const centerY = h / 2 + 14;

    this.backdrop.setSize(w, h);
    this.panelBg.setSize(pw, ph).setPosition(w / 2, centerY);
    const left = w / 2 - pw / 2 + padX;
    const top = centerY - ph / 2 + 16;

    this.titleText.setText(w < 480 ? 'CASE DOSSIER' : 'INVESTIGATION DOSSIER // LAST TRANSMISSION');
    this.titleText.setPosition(left, top);
    this.closeText.setPosition(w / 2 + pw / 2 - padX, top).setOrigin(1, 0);

    this.tabsContainer.removeAll(true);
    const tabs: Array<{ id: JournalTab; label: string }> = [
      { id: 'evidence', label: 'Evidence' },
      { id: 'people', label: 'People' },
      { id: 'locations', label: 'Places' },
      { id: 'notes', label: 'Notes' },
    ];
    let tx = left;
    let ty = top + 26;
    const maxRight = w / 2 + pw / 2 - padX;
    for (const t of tabs) {
      const selected = t.id === this.activeTab;
      const btn = this.scene.add.text(tx, ty, t.label.toUpperCase(), {
        fontFamily: '"JetBrains Mono", monospace',
        fontSize: w < 480 ? '9.5px' : '10.5px',
        color: selected ? LOWS_PALETTE.textPrimary : LOWS_PALETTE.textMuted,
        backgroundColor: selected ? 'rgba(110, 196, 216, 0.16)' : 'transparent',
        padding: { x: 6, y: 4 },
      }).setInteractive({ useHandCursor: true });
      if (tx + btn.width > maxRight) {
        tx = left;
        ty += 24;
        btn.setPosition(tx, ty);
      }
      btn.on('pointerdown', () => {
        this.activeTab = t.id;
        this.evidencePage = 0;
        this.render();
      });
      this.tabsContainer.add(btn);
      tx += btn.width + 6;
    }

    this.bodyContainer.removeAll(true);
    let y = ty + 34;
    const maxW = pw - padX * 2;
    const maxBottom = centerY + ph / 2 - 42;

    if (this.activeTab === 'evidence') {
      const list = this.investigation.journal.getDiscoveredEvidence();
      if (list.length === 0) {
        this.bodyContainer.add(
          this.scene.add.text(left, y, 'No evidence recorded yet. Examine objects across Arun’s house to begin tracing the signal.', {
            fontFamily: '"Jost", sans-serif',
            fontSize: '13.5px',
            color: LOWS_PALETTE.textMuted,
            wordWrap: { width: maxW },
          })
        );
      } else {
        const perPage = w < 480 ? 2 : 3;
        const totalPages = Math.max(1, Math.ceil(list.length / perPage));
        this.evidencePage = Math.max(0, Math.min(this.evidencePage, totalPages - 1));
        const startIdx = this.evidencePage * perPage;
        const pageItems = list.slice(startIdx, startIdx + perPage);

        for (const ev of pageItems) {
          const isNew = this.investigation.journal.isUnread(ev.id);
          const head = this.scene.add.text(
            left,
            y,
            `${isNew ? '[NEW] ' : ''}${ev.name} (${ev.category.toUpperCase()})`,
            {
              fontFamily: '"JetBrains Mono", monospace',
              fontSize: '10.5px',
              color: isNew ? LOWS_PALETTE.amberHex : LOWS_PALETTE.cyanHex,
              wordWrap: { width: maxW },
            }
          );
          const body = this.scene.add.text(left, y + head.height + 2, ev.description, {
            fontFamily: '"Jost", sans-serif',
            fontSize: w < 480 ? '12px' : '12.5px',
            color: LOWS_PALETTE.textSecondary,
            wordWrap: { width: maxW },
          });
          if (y + head.height + body.height > maxBottom) break;
          this.bodyContainer.add([head, body]);
          y += head.height + body.height + 12;
        }

        const footerY = centerY + ph / 2 - 26;
        const endIdx = Math.min(list.length, startIdx + perPage);
        const countLabel = this.scene.add.text(w / 2, footerY, `Showing ${startIdx + 1}–${endIdx} of ${list.length}`, {
          fontFamily: '"JetBrains Mono", monospace',
          fontSize: '10px',
          color: LOWS_PALETTE.textMuted,
        }).setOrigin(0.5, 0);
        this.bodyContainer.add(countLabel);

        if (totalPages > 1) {
          const prevBtn = this.scene.add.text(left, footerY, '‹ Prev', {
            fontFamily: '"JetBrains Mono", monospace',
            fontSize: '10.5px',
            color: this.evidencePage > 0 ? LOWS_PALETTE.cyanHex : LOWS_PALETTE.textMuted,
          }).setInteractive({ useHandCursor: this.evidencePage > 0 });
          if (this.evidencePage > 0) {
            prevBtn.on('pointerdown', () => {
              this.evidencePage -= 1;
              this.render();
            });
          }

          const nextBtn = this.scene.add.text(w / 2 + pw / 2 - padX, footerY, 'Next ›', {
            fontFamily: '"JetBrains Mono", monospace',
            fontSize: '10.5px',
            color: this.evidencePage < totalPages - 1 ? LOWS_PALETTE.cyanHex : LOWS_PALETTE.textMuted,
          }).setOrigin(1, 0).setInteractive({ useHandCursor: this.evidencePage < totalPages - 1 });
          if (this.evidencePage < totalPages - 1) {
            nextBtn.on('pointerdown', () => {
              this.evidencePage += 1;
              this.render();
            });
          }
          this.bodyContainer.add([prevBtn, nextBtn]);
        }
      }
    } else if (this.activeTab === 'people') {
      for (const p of this.investigation.journal.getPeopleNotes()) {
        const head = this.scene.add.text(left, y, p.name, {
          fontFamily: '"JetBrains Mono", monospace',
          fontSize: '11px',
          color: LOWS_PALETTE.textPrimary,
          wordWrap: { width: maxW },
        });
        const note = this.scene.add.text(left, y + head.height + 2, p.note, {
          fontFamily: '"Jost", sans-serif',
          fontSize: '12.5px',
          color: LOWS_PALETTE.textSecondary,
          wordWrap: { width: maxW },
        });
        this.bodyContainer.add([head, note]);
        y += head.height + note.height + 14;
      }
    } else if (this.activeTab === 'locations') {
      for (const loc of this.investigation.journal.getLocationNotes()) {
        const head = this.scene.add.text(left, y, loc.name, {
          fontFamily: '"JetBrains Mono", monospace',
          fontSize: '11px',
          color: LOWS_PALETTE.textPrimary,
          wordWrap: { width: maxW },
        });
        const note = this.scene.add.text(left, y + head.height + 2, loc.note, {
          fontFamily: '"Jost", sans-serif',
          fontSize: '12.5px',
          color: LOWS_PALETTE.textSecondary,
          wordWrap: { width: maxW },
        });
        this.bodyContainer.add([head, note]);
        y += head.height + note.height + 14;
      }
    } else {
      const state = this.investigation.getState();
      const lines = [
        `Investigation Progress: ${state.investigationProgress}%`,
        '• Physical, Technical, and Social leads all converge on Forgotten Relay #07.',
        state.unlockedAreas.includes('RelayScene')
          ? '• Relay #07 access gate is unlocked. Proceed inside to inspect the central terminal.'
          : '• Objective: Locate Arun’s lead inside the house, then open Relay #07 in The Hollows.',
      ];
      this.bodyContainer.add(
        this.scene.add.text(left, y, lines.join('\n\n'), {
          fontFamily: '"Jost", sans-serif',
          fontSize: '13.5px',
          color: LOWS_PALETTE.textSecondary,
          wordWrap: { width: maxW },
          lineSpacing: 4,
        })
      );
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
