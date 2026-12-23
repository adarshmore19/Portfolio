import Phaser from 'phaser';
import { LOWS_PALETTE } from '../config/constants';
import { InvestigationSystem } from '../systems/InvestigationSystem';
import { EndingChoice } from '../types/game';

export class TerminalUI {
  private container: Phaser.GameObjects.Container;
  private backdrop: Phaser.GameObjects.Rectangle;
  private panelBg: Phaser.GameObjects.Rectangle;
  private headerText: Phaser.GameObjects.Text;
  private logText: Phaser.GameObjects.Text;
  private actionsContainer: Phaser.GameObjects.Container;
  private currentMode: 'arun' | 'relay' | null = null;

  constructor(
    private scene: Phaser.Scene,
    private investigation: InvestigationSystem,
    private callbacks: {
      onClose: () => void;
      onDecision: (choice: EndingChoice) => void;
      onTerminalSfx: () => void;
    }
  ) {
    this.container = scene.add.container(0, 0);
    this.container.setScrollFactor(0);
    this.container.setDepth(12000);
    this.container.setVisible(false);

    this.backdrop = scene.add.rectangle(0, 0, scene.scale.width, scene.scale.height, 0x05080c, 0.86).setOrigin(0, 0);
    this.backdrop.setInteractive();

    this.panelBg = scene.add.rectangle(0, 0, 680, 440, 0x080d14, 0.98).setOrigin(0.5);
    this.panelBg.setStrokeStyle(1.5, 0x6ec4d8, 0.55);
    this.panelBg.setInteractive();

    this.headerText = scene.add.text(0, 0, '', {
      fontFamily: '"JetBrains Mono", monospace',
      fontSize: '11.5px',
      color: LOWS_PALETTE.cyanHex,
    });

    this.logText = scene.add.text(0, 0, '', {
      fontFamily: '"JetBrains Mono", monospace',
      fontSize: '11px',
      color: LOWS_PALETTE.textPrimary,
      lineSpacing: 4,
    });

    this.actionsContainer = scene.add.container(0, 0);
    this.container.add([this.backdrop, this.panelBg, this.headerText, this.logText, this.actionsContainer]);
  }

  open(mode: 'arun' | 'relay'): void {
    this.currentMode = mode;
    this.callbacks.onTerminalSfx();
    this.render(mode);
    this.container.setVisible(true);
  }

  relayout(): void {
    if (this.container.visible && this.currentMode) {
      this.render(this.currentMode);
    }
  }

  getMode(): 'arun' | 'relay' | null {
    return this.container.visible ? this.currentMode : null;
  }

  triggerDecision(choice: EndingChoice): void {
    if (!this.container.visible || this.currentMode !== 'relay') return;
    this.callbacks.onTerminalSfx();
    this.hide();
    this.callbacks.onDecision(choice);
  }

  close(): void {
    this.hide();
    this.callbacks.onClose();
  }

  private render(mode: 'arun' | 'relay'): void {
    const w = this.scene.scale.width;
    const h = this.scene.scale.height;
    const padX = w < 480 ? 16 : 24;
    const pw = Math.min(700, w - 24);
    const maxW = pw - padX * 2;
    const isNarrow = w < 480;

    this.backdrop.setSize(w, h);
    this.headerText.setFontSize(isNarrow ? '10.5px' : '12px').setWordWrapWidth(maxW);
    this.logText.setFontSize(isNarrow ? '10px' : '11px').setWordWrapWidth(maxW);
    this.actionsContainer.removeAll(true);

    const buttons: Array<{ label: string; color: number; width: number; onClick: () => void }> = [];

    if (mode === 'arun') {
      this.investigation.grantEvidence('ev_terminal_packet');
      this.investigation.setFlag('house_lead_found');

      this.headerText.setText('MERIDIAN LEGACY CONSOLE // ARUN-LOCAL');
      this.logText.setText([
        '> CARRIER: 418.4 MHz [ACTIVE]',
        '> ORIGIN: SECTOR 04 // RELAY #07',
        '> PAYLOAD: [PRE-RESET ARCHIVE FRAGMENT]',
        '',
        'An underground copper trunk outside Arun’s house is routing packets from Relay #07.',
        'Evidence logged: Orphaned Packet Header.',
      ].join('\n'));

      buttons.push({
        label: '[ESC / Enter] Disconnect & Investigate The Hollows',
        color: 0x4e7a96,
        width: maxW,
        onClick: () => this.close(),
      });
    } else {
      this.investigation.grantEvidence('ev_transmission_fragment');
      const evCount = this.investigation.getState().discoveredEvidence.length;

      this.headerText.setText('FORGOTTEN RELAY #07 // TERMINAL STATION');
      this.logText.setText([
        `> CORRELATED CLUES: ${evCount} LOGGED`,
        '> AUTHORITY SIGNATURES: 06 HASHES [REDACTED]',
        '> BUFFER: READY FOR DISPOSITION',
        '',
        'Choose what to do with the transmission fragment:',
      ].join('\n'));

      const decisions: Array<{ id: EndingChoice; label: string; color: number }> = [
        { id: 'preserve', label: '1. PRESERVE — Seal offline & shut relay down', color: 0x6ec4d8 },
        { id: 'transmit', label: '2. TRANSMIT — Broadcast over 418.4 MHz', color: 0xd99b4e },
        { id: 'destroy', label: '3. DESTROY — Zero-fill relay storage', color: 0x8ba0b2 },
      ];
      for (const d of decisions) {
        buttons.push({
          label: d.label,
          color: d.color,
          width: maxW,
          onClick: () => this.triggerDecision(d.id),
        });
      }
      buttons.push({
        label: '[ESC] Step Back',
        color: 0x4e7a96,
        width: Math.min(180, maxW),
        onClick: () => this.close(),
      });
    }

    // Measure buttons first so panelH fits wrapped content cleanly without overlap
    const renderedBtns: Array<{ group: Phaser.GameObjects.Container; h: number }> = [];
    let totalBtnH = 0;
    for (const b of buttons) {
      const txt = this.scene.add.text(10, 7, b.label, {
        fontFamily: '"JetBrains Mono", monospace',
        fontSize: isNarrow ? '10px' : '11px',
        color: LOWS_PALETTE.textPrimary,
        wordWrap: { width: b.width - 20 },
      });
      const bh = Math.max(30, Math.ceil(txt.height + 14));
      const bg = this.scene.add.rectangle(0, 0, b.width, bh, 0x152230, 0.94).setOrigin(0, 0);
      bg.setStrokeStyle(1, b.color, 0.72);
      bg.setInteractive({ useHandCursor: true });
      bg.on('pointerover', () => bg.setFillStyle(0x1d3042, 1));
      bg.on('pointerout', () => bg.setFillStyle(0x152230, 0.94));
      bg.on('pointerdown', (p: Phaser.Input.Pointer) => {
        p.event?.stopPropagation?.();
        b.onClick();
      });
      renderedBtns.push({ group: this.scene.add.container(0, 0, [bg, txt]), h: bh });
      totalBtnH += bh + 8;
    }

    const neededH = 18 + Math.ceil(this.headerText.height) + 12 + Math.ceil(this.logText.height) + 16 + totalBtnH + 14;
    const ph = Math.min(h - 72, Math.max(280, neededH));
    const centerY = h / 2 + 12;

    this.panelBg.setSize(pw, ph).setPosition(w / 2, centerY);
    const left = w / 2 - pw / 2 + padX;
    const top = centerY - ph / 2 + 18;

    this.headerText.setPosition(left, top);
    this.logText.setPosition(left, top + Math.ceil(this.headerText.height) + 12);

    let ay = this.logText.y + Math.ceil(this.logText.height) + 14;
    for (const rb of renderedBtns) {
      rb.group.setPosition(left, ay);
      this.actionsContainer.add(rb.group);
      ay += rb.h + 8;
    }
  }

  hide(): void {
    this.currentMode = null;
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
