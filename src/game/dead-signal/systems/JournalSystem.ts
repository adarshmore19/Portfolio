import { EVIDENCE_ITEMS } from '../data/evidence';
import { DeadSignalGameState, EvidenceItem } from '../types/game';

export class JournalSystem {
  constructor(
    private getState: () => DeadSignalGameState,
    private persist: () => void
  ) {}

  getDiscoveredEvidence(): EvidenceItem[] {
    return this.getState()
      .discoveredEvidence.map((id) => EVIDENCE_ITEMS[id])
      .filter((e): e is EvidenceItem => Boolean(e));
  }

  getUnreadCount(): number {
    return this.getState().unreadEvidence.length;
  }

  isUnread(evidenceId: string): boolean {
    return this.getState().unreadEvidence.includes(evidenceId);
  }

  markRead(evidenceId: string): void {
    const state = this.getState();
    if (!state.unreadEvidence.includes(evidenceId)) return;
    state.unreadEvidence = state.unreadEvidence.filter((id) => id !== evidenceId);
    this.persist();
  }

  markAllRead(): void {
    const state = this.getState();
    if (state.unreadEvidence.length === 0) return;
    state.unreadEvidence = [];
    this.persist();
  }

  getPeopleNotes(): Array<{ name: string; note: string }> {
    const flags = this.getState().dialogueFlags;
    const notes: Array<{ name: string; note: string }> = [
      {
        name: 'Arun Varma (Grandfather)',
        note: 'Former Meridian municipal relay technician. Left behind an active terminal and pre-collapse field notes.',
      },
    ];
    if (flags.includes('mira_route_tip') || flags.includes('asked_mira_arun')) {
      notes.push({
        name: 'Mira (Hollows Resident)',
        note: 'Confirmed late-night power draws toward Relay #07 and unmarked transit vans near the bridge.',
      });
    }
    return notes;
  }

  getLocationNotes(): Array<{ name: string; note: string }> {
    const state = this.getState();
    const locations: Array<{ name: string; note: string }> = [
      {
        name: "Arun's House — The Hollows",
        note: 'Quiet interior in Sector 04. Computer room terminal remains active on backup power.',
      },
    ];
    if (state.inspectedObjects.some((id) => id.startsWith('hollows_')) || state.currentScene !== 'HouseScene') {
      locations.push({
        name: 'The Hollows Streets (The Lows)',
        note: 'Amber-lit market alley and rationed generator grid bordering the sealed Relay #07 fence.',
      });
    }
    if (state.unlockedAreas.includes('RelayScene')) {
      locations.push({
        name: 'Forgotten Relay — Node 07',
        note: 'Decommissioned communications relay still powered via an unmetered copper splice.',
      });
    }
    return locations;
  }
}

