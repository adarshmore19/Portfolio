import { EVIDENCE_ITEMS } from '../data/evidence';
import { DeadSignalGameState, EvidenceItem } from '../types/game';

export class InventorySystem {
  constructor(private getState: () => DeadSignalGameState) {}

  getItems(): EvidenceItem[] {
    const state = this.getState();
    return state.inventoryItems
      .map((id) => EVIDENCE_ITEMS[id])
      .filter((item): item is EvidenceItem => Boolean(item));
  }

  hasItem(evidenceId: string): boolean {
    return this.getState().inventoryItems.includes(evidenceId);
  }
}

