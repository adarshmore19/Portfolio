import { DeadSignalSettings } from '../types/game';
import { SaveSystem } from './SaveSystem';

export type AmbienceArea = 'menu' | 'house' | 'hollows' | 'relay' | 'ending';
export type SfxKind = 'step' | 'hover' | 'interact' | 'collect' | 'terminal' | 'unlock';

export class AudioSystem {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private musicGain: GainNode | null = null;
  private sfxGain: GainNode | null = null;
  private ambientNodes: AudioNode[] = [];
  private currentArea: AmbienceArea | null = null;
  private settings: DeadSignalSettings;
  private pulseTimer: number | null = null;

  constructor(initialSettings?: DeadSignalSettings) {
    this.settings = initialSettings ?? SaveSystem.loadSettings();
  }

  unlock(): void {
    if (typeof window === 'undefined') return;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.musicGain = this.ctx.createGain();
      this.sfxGain = this.ctx.createGain();
      this.musicGain.connect(this.masterGain);
      this.sfxGain.connect(this.masterGain);
      this.masterGain.connect(this.ctx.destination);
      this.applyVolumes();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    if (this.currentArea && this.ambientNodes.length === 0) {
      this.startAmbience(this.currentArea);
    }
  }

  setSettings(next: DeadSignalSettings): void {
    this.settings = next;
    SaveSystem.saveSettings(next);
    this.applyVolumes();
  }

  getSettings(): DeadSignalSettings {
    return this.settings;
  }

  private applyVolumes(): void {
    if (!this.ctx || !this.masterGain || !this.musicGain || !this.sfxGain) return;
    const now = this.ctx.currentTime;
    const master = this.settings.muted ? 0 : this.settings.masterVolume;
    this.masterGain.gain.setTargetAtTime(master, now, 0.04);
    this.musicGain.gain.setTargetAtTime(this.settings.musicVolume * 0.25, now, 0.05);
    this.sfxGain.gain.setTargetAtTime(this.settings.sfxVolume * 0.45, now, 0.03);
  }

  private stopAmbience(): void {
    if (this.pulseTimer !== null) {
      window.clearInterval(this.pulseTimer);
      this.pulseTimer = null;
    }
    for (const node of this.ambientNodes) {
      try {
        if ('stop' in node && typeof (node as OscillatorNode).stop === 'function') {
          (node as OscillatorNode).stop();
        }
        node.disconnect();
      } catch {
        // Ignore already-stopped nodes
      }
    }
    this.ambientNodes = [];
  }

  startAmbience(area: AmbienceArea): void {
    this.currentArea = area;
    if (!this.ctx || !this.musicGain) return;
    this.stopAmbience();

    const baseFreqs: Record<AmbienceArea, [number, number]> = {
      menu: [55, 82.41],
      house: [65.41, 98.0],
      hollows: [49.0, 73.42],
      relay: [41.2, 61.74],
      ending: [58.27, 87.31],
    };
    const [f1, f2] = baseFreqs[area];

    try {
      const osc1 = this.ctx.createOscillator();
      const osc2 = this.ctx.createOscillator();
      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = area === 'relay' ? 240 : 190;

      osc1.type = 'sine';
      osc1.frequency.value = f1;
      osc2.type = area === 'hollows' || area === 'relay' ? 'triangle' : 'sine';
      osc2.frequency.value = f2;

      const subGain = this.ctx.createGain();
      subGain.gain.value = 0.28;

      osc1.connect(filter);
      osc2.connect(subGain);
      subGain.connect(filter);
      filter.connect(this.musicGain);

      osc1.start();
      osc2.start();
      this.ambientNodes.push(osc1, osc2, subGain, filter);

      if (area === 'relay' || area === 'hollows') {
        this.pulseTimer = window.setInterval(() => {
          if (this.settings.muted || !this.ctx || !this.musicGain) return;
          const t = this.ctx.currentTime;
          const p = this.ctx.createOscillator();
          const g = this.ctx.createGain();
          p.type = 'sine';
          p.frequency.setValueAtTime(area === 'relay' ? 418.4 : 185, t);
          g.gain.setValueAtTime(0.0001, t);
          g.gain.linearRampToValueAtTime(0.05, t + 0.04);
          g.gain.exponentialRampToValueAtTime(0.0001, t + 0.45);
          p.connect(g);
          g.connect(this.musicGain);
          p.start(t);
          p.stop(t + 0.48);
        }, area === 'relay' ? 3200 : 5200);
      }
    } catch {
      // Ignore Web Audio errors
    }
  }

  playSfx(kind: SfxKind): void {
    if (this.settings.muted || !this.ctx || !this.sfxGain) return;
    try {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      if (kind === 'step') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(110, now);
        osc.frequency.exponentialRampToValueAtTime(58, now + 0.045);
        gain.gain.setValueAtTime(0.08, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.045);
        osc.connect(gain);
        gain.connect(this.sfxGain);
        osc.start(now);
        osc.stop(now + 0.05);
      } else if (kind === 'collect' || kind === 'unlock') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(kind === 'unlock' ? 330 : 440, now);
        osc.frequency.exponentialRampToValueAtTime(kind === 'unlock' ? 523.25 : 660, now + 0.14);
        gain.gain.setValueAtTime(0.16, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
        osc.connect(gain);
        gain.connect(this.sfxGain);
        osc.start(now);
        osc.stop(now + 0.19);
      } else if (kind === 'terminal') {
        osc.type = 'square';
        osc.frequency.setValueAtTime(540, now);
        osc.frequency.exponentialRampToValueAtTime(780, now + 0.07);
        gain.gain.setValueAtTime(0.06, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
        osc.connect(gain);
        gain.connect(this.sfxGain);
        osc.start(now);
        osc.stop(now + 0.085);
      } else {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(kind === 'hover' ? 620 : 390, now);
        osc.frequency.exponentialRampToValueAtTime(kind === 'hover' ? 740 : 280, now + 0.05);
        gain.gain.setValueAtTime(0.09, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.055);
        osc.connect(gain);
        gain.connect(this.sfxGain);
        osc.start(now);
        osc.stop(now + 0.06);
      }
    } catch {
      // Ignore audio errors
    }
  }

  destroy(): void {
    this.stopAmbience();
    if (this.ctx) {
      void this.ctx.close().catch(() => {});
      this.ctx = null;
    }
    this.masterGain = null;
    this.musicGain = null;
    this.sfxGain = null;
  }
}

