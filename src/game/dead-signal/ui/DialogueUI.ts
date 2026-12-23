import Phaser from 'phaser';
import { LOWS_PALETTE } from '../config/constants';
import { DialogueChoice, DialogueNode } from '../types/game';

export class DialogueUI {
  private container: Phaser.GameObjects.Container;
  private panelBg: Phaser.GameObjects.Rectangle;
  private speakerText: Phaser.GameObjects.Text;
  private bodyText: Phaser.GameObjects.Text;
  private continueText: Phaser.GameObjects.Text;
  private choicesContainer: Phaser.GameObjects.Container;
  private lastState: { node: DialogueNode; lineIndex: number; isLastLine: boolean } | null = null;
  private onAdvance: () => void;
  private onSelectChoice: (choice: DialogueChoice) => void;

  constructor(
    private scene: Phaser.Scene,
    handlers: {
      onAdvance: () => void;
      onSelectChoice: (choice: DialogueChoice) => void;
    }
  ) {
    this.onAdvance = handlers.onAdvance;
    this.onSelectChoice = handlers.onSelectChoice;

    this.container = scene.add.container(0, 0);
    this.container.setScrollFactor(0);
    this.container.setDepth(11000);
    this.container.setVisible(false);

    this.panelBg = scene.add.rectangle(0, 0, 680, 170, 0x0a0e14, 0.94).setOrigin(0.5, 1);
    this.panelBg.setStrokeStyle(1, 0x6ec4d8, 0.42);
    this.panelBg.setInteractive({ useHandCursor: true });
    this.panelBg.on('pointerdown', (p: Phaser.Input.Pointer) => {
      p.event?.stopPropagation?.();
      this.onAdvance();
    });

    this.speakerText = scene.add.text(0, 0, '', {
      fontFamily: '"JetBrains Mono", monospace',
      fontSize: '10.5px',
      color: LOWS_PALETTE.cyanHex,
    });

    this.bodyText = scene.add.text(0, 0, '', {
      fontFamily: '"Jost", sans-serif',
      fontSize: '14.5px',
      color: LOWS_PALETTE.textPrimary,
      wordWrap: { width: 620 },
      lineSpacing: 4,
    });

    this.continueText = scene.add.text(0, 0, '[E / Click] Continue ›', {
      fontFamily: '"JetBrains Mono", monospace',
      fontSize: '10px',
      color: LOWS_PALETTE.textMuted,
    }).setOrigin(1, 1);

    this.choicesContainer = scene.add.container(0, 0);
    this.container.add([this.panelBg, this.speakerText, this.bodyText, this.continueText, this.choicesContainer]);
  }

  show(node: DialogueNode, lineIndex: number, isLastLine: boolean): void {
    this.lastState = { node, lineIndex, isLastLine };
    const w = this.scene.scale.width;
    const h = this.scene.scale.height;
    const padX = w < 480 ? 16 : 22;
    const panelW = Math.min(700, w - 24);
    const contentW = panelW - padX * 2;
    const bottomY = h - 18;

    this.speakerText.setText(node.speaker.toUpperCase());
    this.bodyText.setFontSize(w < 480 ? '13.5px' : '15px');
    this.bodyText.setWordWrapWidth(contentW);
    this.bodyText.setText(node.lines[lineIndex] || '');

    this.choicesContainer.removeAll(true);
    const hasChoices = isLastLine && Boolean(node.choices && node.choices.length > 0);
    const choiceRows: Array<{ group: Phaser.GameObjects.Container; h: number }> = [];
    let totalChoicesH = 0;

    if (hasChoices && node.choices) {
      node.choices.forEach((choice, idx) => {
        const label = this.scene.add.text(10, 6, `${idx + 1}. ${choice.label}`, {
          fontFamily: '"JetBrains Mono", monospace',
          fontSize: w < 480 ? '10px' : '11px',
          color: LOWS_PALETTE.textPrimary,
          wordWrap: { width: contentW - 20 },
        });
        const rowH = Math.max(28, Math.ceil(label.height + 12));
        const bg = this.scene.add.rectangle(0, 0, contentW, rowH, 0x1c2026, 0.92).setOrigin(0, 0);
        bg.setStrokeStyle(1, 0x4e7a96, 0.6);
        bg.setInteractive({ useHandCursor: true });
        bg.on('pointerover', () => bg.setStrokeStyle(1, 0x6ec4d8, 0.9));
        bg.on('pointerout', () => bg.setStrokeStyle(1, 0x4e7a96, 0.6));
        bg.on('pointerdown', (p: Phaser.Input.Pointer) => {
          p.event?.stopPropagation?.();
          this.onSelectChoice(choice);
        });
        const group = this.scene.add.container(0, 0, [bg, label]);
        choiceRows.push({ group, h: rowH });
        totalChoicesH += rowH + 6;
      });
    }

    const bodyH = Math.ceil(this.bodyText.height);
    const panelH = Math.max(
      128,
      20 + 22 + bodyH + (hasChoices ? 14 + totalChoicesH + 10 : 34)
    );

    this.panelBg.setSize(panelW, panelH).setPosition(w / 2, bottomY);
    const left = w / 2 - panelW / 2 + padX;
    const top = bottomY - panelH + 16;

    this.speakerText.setPosition(left, top);
    this.bodyText.setPosition(left, top + 22);

    if (hasChoices) {
      this.continueText.setVisible(false);
      let cy = top + 22 + bodyH + 14;
      for (const row of choiceRows) {
        row.group.setPosition(left, cy);
        this.choicesContainer.add(row.group);
        cy += row.h + 6;
      }
    } else {
      this.continueText.setVisible(true);
      this.continueText.setText(isLastLine ? '[E / Click] Close' : '[E / Click] Continue ›');
      this.continueText.setPosition(w / 2 + panelW / 2 - padX, bottomY - 12);
    }

    this.container.setVisible(true);
  }

  relayout(): void {
    if (this.container.visible && this.lastState) {
      this.show(this.lastState.node, this.lastState.lineIndex, this.lastState.isLastLine);
    }
  }

  hide(): void {
    this.lastState = null;
    this.container.setVisible(false);
    this.choicesContainer.removeAll(true);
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
