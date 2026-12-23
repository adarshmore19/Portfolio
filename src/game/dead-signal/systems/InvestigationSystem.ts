import { EVIDENCE_ITEMS } from '../data/evidence';
import { DeadSignalGameState, EndingChoice, SceneKey } from '../types/game';
import { InventorySystem } from './InventorySystem';
import { JournalSystem } from './JournalSystem';
import { SaveSystem } from './SaveSystem';

const TOTAL_EVIDENCE = Object.keys(EVIDENCE_ITEMS).length;

export class InvestigationSystem {
  private state: DeadSignalGameState;
  readonly inventory: InventorySystem;
  readonly journal: JournalSystem;

  constructor(initialState?: DeadSignalGameState) {
    this.state = initialState ?? SaveSystem.loadState();
    this.inventory = new InventorySystem(() => this.state);
    this.journal = new JournalSystem(
      () => this.state,
      () => this.persist()
    );
  }

  getState(): DeadSignalGameState {
    return this.state;
  }

  reset(): void {
    this.state = SaveSystem.resetState();
  }

  reloadFromDisk(): void {
    this.state = SaveSystem.loadState();
  }

  persist(): void {
    this.state.investigationProgress = Math.min(
      100,
      Math.round((this.state.discoveredEvidence.length / TOTAL_EVIDENCE) * 100)
    );
    SaveSystem.saveState(this.state);
  }

  setSceneAndPosition(scene: SceneKey, x: number, y: number): void {
    this.state.currentScene = scene;
    this.state.playerPosition = { x, y };
    if (!this.state.unlockedAreas.includes(scene)) {
      this.state.unlockedAreas.push(scene);
    }
    this.persist();
  }

  recordInspected(objectId: string): void {
    if (!this.state.inspectedObjects.includes(objectId)) {
      this.state.inspectedObjects.push(objectId);
      this.persist();
    }
  }

  grantEvidence(evidenceId: string): boolean {
    const def = EVIDENCE_ITEMS[evidenceId];
    if (!def) return false;
    let added = false;
    if (!this.state.discoveredEvidence.includes(evidenceId)) {
      this.state.discoveredEvidence.push(evidenceId);
      this.state.unreadEvidence.push(evidenceId);
      added = true;
    }
    if (def.isItem && !this.state.inventoryItems.includes(evidenceId)) {
      this.state.inventoryItems.push(evidenceId);
    }
    if (added) this.persist();
    return added;
  }

  setFlag(flag: string): void {
    if (!this.state.dialogueFlags.includes(flag)) {
      this.state.dialogueFlags.push(flag);
      this.persist();
    }
  }

  hasFlagOrEvidence(keys: string[]): boolean {
    return keys.some(
      (k) =>
        this.state.dialogueFlags.includes(k) ||
        this.state.discoveredEvidence.includes(k) ||
        this.state.inventoryItems.includes(k)
    );
  }

  unlockArea(area: SceneKey): void {
    if (!this.state.unlockedAreas.includes(area)) {
      this.state.unlockedAreas.push(area);
      this.persist();
    }
  }

  isAreaUnlocked(area: SceneKey): boolean {
    return this.state.unlockedAreas.includes(area);
  }

  canLeaveHouse(): boolean {
    return (
      this.state.dialogueFlags.includes('house_lead_found') ||
      this.state.dialogueFlags.includes('has_frequency') ||
      this.state.dialogueFlags.includes('has_pass') ||
      this.state.discoveredEvidence.length >= 2
    );
  }

  completeEnding(choice: EndingChoice): void {
    this.state.selectedEnding = choice;
    this.state.completed = true;
    this.persist();
  }
}

