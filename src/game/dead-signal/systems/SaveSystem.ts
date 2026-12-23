import {
  SAVE_STORAGE_KEY,
  SETTINGS_STORAGE_KEY,
} from '../config/constants';
import { DeadSignalGameState, DeadSignalSettings } from '../types/game';

export const DEFAULT_GAME_STATE: DeadSignalGameState = {
  version: 1,
  currentScene: 'HouseScene',
  playerPosition: { x: 6.5, y: 8.5 },
  discoveredEvidence: [],
  inspectedObjects: [],
  inventoryItems: [],
  unlockedAreas: ['HouseScene'],
  dialogueFlags: [],
  unreadEvidence: [],
  investigationProgress: 0,
  selectedEnding: null,
  completed: false,
};

const VALID_SCENES = new Set(['HouseScene', 'HollowsScene', 'RelayScene']);
const VALID_ENDINGS = new Set(['preserve', 'transmit', 'destroy']);

function asStringArray(v: unknown, fallback: string[]): string[] {
  return Array.isArray(v) && v.every((x) => typeof x === 'string') ? v : fallback;
}

export function createDefaultSettings(): DeadSignalSettings {
  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  return {
    version: 1,
    masterVolume: 0.7,
    musicVolume: 0.55,
    sfxVolume: 0.75,
    muted: false,
    reducedMotion: prefersReduced,
    uiScale: 1,
  };
}

export class SaveSystem {
  static loadState(): DeadSignalGameState {
    try {
      const raw = localStorage.getItem(SAVE_STORAGE_KEY);
      if (!raw) return structuredClone(DEFAULT_GAME_STATE);
      const parsed = JSON.parse(raw) as Partial<DeadSignalGameState>;
      if (!parsed || parsed.version !== 1) {
        return structuredClone(DEFAULT_GAME_STATE);
      }
      const pos = parsed.playerPosition;
      const validPos =
        pos && typeof pos.x === 'number' && Number.isFinite(pos.x) && typeof pos.y === 'number' && Number.isFinite(pos.y)
          ? { x: pos.x, y: pos.y }
          : { ...DEFAULT_GAME_STATE.playerPosition };
      return {
        version: 1,
        currentScene: typeof parsed.currentScene === 'string' && VALID_SCENES.has(parsed.currentScene)
          ? parsed.currentScene
          : 'HouseScene',
        playerPosition: validPos,
        discoveredEvidence: asStringArray(parsed.discoveredEvidence, []),
        inspectedObjects: asStringArray(parsed.inspectedObjects, []),
        inventoryItems: asStringArray(parsed.inventoryItems, []),
        unlockedAreas: asStringArray(parsed.unlockedAreas, ['HouseScene']).filter((s): s is DeadSignalGameState['currentScene'] =>
          VALID_SCENES.has(s)
        ),
        dialogueFlags: asStringArray(parsed.dialogueFlags, []),
        unreadEvidence: asStringArray(parsed.unreadEvidence, []),
        investigationProgress:
          typeof parsed.investigationProgress === 'number' && Number.isFinite(parsed.investigationProgress)
            ? parsed.investigationProgress
            : 0,
        selectedEnding:
          typeof parsed.selectedEnding === 'string' && VALID_ENDINGS.has(parsed.selectedEnding)
            ? parsed.selectedEnding
            : null,
        completed: Boolean(parsed.completed),
      };
    } catch {
      return structuredClone(DEFAULT_GAME_STATE);
    }
  }

  static hasSavedEpisode(): boolean {
    try {
      const raw = localStorage.getItem(SAVE_STORAGE_KEY);
      if (!raw) return false;
      const parsed = JSON.parse(raw) as Partial<DeadSignalGameState>;
      return Boolean(parsed && parsed.version === 1 && !parsed.completed && (
        (Array.isArray(parsed.discoveredEvidence) && parsed.discoveredEvidence.length > 0) ||
        (Array.isArray(parsed.inspectedObjects) && parsed.inspectedObjects.length > 0) ||
        (typeof parsed.currentScene === 'string' && parsed.currentScene !== 'HouseScene' && VALID_SCENES.has(parsed.currentScene))
      ));
    } catch {
      return false;
    }
  }

  static saveState(state: DeadSignalGameState): void {
    try {
      localStorage.setItem(SAVE_STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota / private mode failures
    }
  }

  static resetState(): DeadSignalGameState {
    const fresh = structuredClone(DEFAULT_GAME_STATE);
    this.saveState(fresh);
    return fresh;
  }

  static loadSettings(): DeadSignalSettings {
    const defaults = createDefaultSettings();
    try {
      const raw = localStorage.getItem(SETTINGS_STORAGE_KEY);
      if (!raw) return defaults;
      const parsed = JSON.parse(raw) as Partial<DeadSignalSettings>;
      if (!parsed || parsed.version !== 1) return defaults;
      return { ...defaults, ...parsed };
    } catch {
      return defaults;
    }
  }

  static saveSettings(settings: DeadSignalSettings): void {
    try {
      localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(settings));
    } catch {
      // Ignore storage failures
    }
  }
}

