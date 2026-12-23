import Phaser from 'phaser';
import { LOWS_PALETTE } from '../config/constants';
import { ENDINGS } from '../data/endings';
import { AudioSystem } from '../systems/AudioSystem';
import { InvestigationSystem } from '../systems/InvestigationSystem';
import { EndingChoice, GameLifecycleCallbacks } from '../types/game';

interface EndingData {
  choice: EndingChoice;
}

interface Services {
  investigation: InvestigationSystem;
  audio: AudioSystem;
  callbacks: GameLifecycleCallbacks;
}

export class EndingScene extends Phaser.Scene {
  private container!: Phaser.GameObjects.Container;
  private choice: EndingChoice = 'preserve';

  constructor() {
    super('EndingScene');
  }

  init(data: EndingData): void {
    this.choice = data?.choice || 'preserve';
  }

  create(): void {
    const services = this.registry.get('services') as Services;
    services.investigation.completeEnding(this.choice);
    services.audio.startAmbience('ending');

    const ending = ENDINGS[this.choice];
    services.callbacks.onSubtitle?.(`${ending.title}: ${ending.headline}`);

    this.container = this.add.container(0, 0);
    this.render();

    this.scale.on('resize', this.render, this);
    this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => {
      this.scale.off('resize', this.render, this);
    });
  }

  private render(): void {
    this.container.removeAll(true);
    const services = this.registry.get('services') as Services;
    const ending = ENDINGS[this.choice];
    const w = this.scale.width;
    const h = this.scale.height;

    const bg = this.add.rectangle(w / 2, h / 2, w, h, 0x070b10, 1);
    const isNarrow = w < 520;
    const left = Math.max(20, w / 2 - 300);
    const maxW = Math.min(600, w - left - 20);
    const top = isNarrow ? 54 : Math.max(44, h / 2 - 210);

    const status = this.add.text(left, top, ending.terminalStatus, {
      fontFamily: '"JetBrains Mono", monospace',
      fontSize: isNarrow ? '9.5px' : '10.5px',
      color: ending.accentHex,
      wordWrap: { width: maxW },
    });

    const title = this.add.text(left, top + status.height + 8, ending.title, {
      fontFamily: '"Jost", sans-serif',
      fontSize: isNarrow ? '22px' : '34px',
      color: LOWS_PALETTE.textPrimary,
      wordWrap: { width: maxW },
    });

    const theme = this.add.text(left, title.y + title.height + 4, `Theme: ${ending.theme}`, {
      fontFamily: '"JetBrains Mono", monospace',
      fontSize: isNarrow ? '10px' : '11px',
      color: LOWS_PALETTE.textMuted,
    });

    const headline = this.add.text(left, theme.y + theme.height + 12, ending.headline, {
      fontFamily: '"Jost", sans-serif',
      fontSize: isNarrow ? '14.5px' : '17px',
      color: ending.accentHex,
      wordWrap: { width: maxW },
    });

    const body = this.add.text(left, headline.y + headline.height + 10, ending.epilogueLines.join('\n\n'), {
      fontFamily: '"Jost", sans-serif',
      fontSize: isNarrow ? '12.5px' : '14.5px',
      color: LOWS_PALETTE.textSecondary,
      wordWrap: { width: maxW },
      lineSpacing: isNarrow ? 3 : 5,
    });

    this.container.add([bg, status, title, theme, headline, body]);

    let by = body.y + body.height + (isNarrow ? 16 : 24);
    by += this.addAction(left, by, 'Replay Episode', true, () => {
      services.investigation.reset();
      this.scene.start('HouseScene', { spawnName: 'spawn_start', showIntro: true });
    }) + 8;
    by += this.addAction(left, by, 'Learn More About Dead Signal', false, () => {
      services.callbacks.onLearnMore();
    }) + 8;
    this.addAction(left, by, 'Return to Portfolio', false, () => {
      services.callbacks.onExitToPortfolio();
    });
  }

  private addAction(x: number, y: number, label: string, primary: boolean, onClick: () => void): number {
    const bw = Math.min(340, this.scale.width - x - 20);
    const txt = this.add.text(12, 8, label, {
      fontFamily: '"JetBrains Mono", monospace',
      fontSize: this.scale.width < 480 ? '10.5px' : '11.5px',
      color: LOWS_PALETTE.textPrimary,
      wordWrap: { width: Math.max(120, bw - 24) },
    });
    const bh = Math.max(32, Math.ceil(txt.height + 16));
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

