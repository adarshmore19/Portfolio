import { EvidenceItem } from '../types/game';

export const EVIDENCE_ITEMS: Record<string, EvidenceItem> = {
  ev_photo: {
    id: 'ev_photo',
    name: 'Faded Meridian Photograph',
    description:
      'Arun standing beside an unmarked concrete relay housing in The Hollows, years before the trust collapse. Someone scratched off the third person on the right.',
    category: 'physical',
    approach: 'physical',
    location: "Arun's House — Living Room",
    thread: 'Arun & Relay #07',
  },
  ev_notebook: {
    id: 'ev_notebook',
    name: "Arun's Field Notebook",
    description:
      'Handwritten log entries: "418.4 MHz still leaks through the old copper trunks. If Meridian re-indexes identity keys again, the Hollows relay will wake first."',
    category: 'written',
    approach: 'physical',
    location: "Arun's House — Study Shelf",
    thread: 'Transmission Frequency',
    isItem: true,
  },
  ev_radio_tone: {
    id: 'ev_radio_tone',
    name: 'Shortwave Carrier Recording',
    description:
      'A repeating 3-pulse telemetry burst on 418.4 MHz. Not an emergency beacon—an old pre-collapse handshake packet.',
    category: 'audio',
    approach: 'technical',
    location: "Arun's House — Shortwave Desk",
    thread: 'Transmission Frequency',
  },
  ev_terminal_packet: {
    id: 'ev_terminal_packet',
    name: 'Orphaned Packet Header',
    description:
      "Decoded on Arun's terminal: origin routes locally through Forgotten Relay #07 in The Hollows, carrying a ciphered manifest fragment dated prior to the 2046 Reset.",
    category: 'digital',
    approach: 'technical',
    location: "Arun's House — Computer Room",
    thread: 'Arun & Relay #07',
  },
  ev_maintenance_pass: {
    id: 'ev_maintenance_pass',
    name: 'Relay #07 Maintenance Pass',
    description:
      'Laminated pre-reset municipal badge belonging to Arun Varma. Grants physical access to Relay Junction #07 in The Hollows.',
    category: 'physical',
    approach: 'physical',
    location: "Arun's House — Records Drawer",
    thread: 'Relay Access',
    isItem: true,
  },
  ev_mira_testimony: {
    id: 'ev_mira_testimony',
    name: "Mira's Street Account",
    description:
      'Mira noticed unmarked maintenance drones and humming power lines drawing from the corner generator toward Relay #07 every night at 02:00—and mentioned a side service latch behind the junction box.',
    category: 'written',
    approach: 'social',
    location: 'The Hollows — Market Stall',
    thread: 'Relay Access',
  },
  ev_power_splice: {
    id: 'ev_power_splice',
    name: 'Unmetered Generator Splice',
    description:
      'Thick copper leads routed away from the neighbourhood rationing grid directly under the alley toward the Forgotten Relay.',
    category: 'physical',
    approach: 'physical',
    location: 'The Hollows — Generator Corner',
    thread: 'Transmission Frequency',
  },
  ev_rack_mismatch: {
    id: 'ev_rack_mismatch',
    name: 'Grid Signature Mismatch',
    description:
      "Relay #07's carrier signature is absent from Meridian's official Upper City identity registry—yet it holds an active root-signed timing key.",
    category: 'digital',
    approach: 'technical',
    location: 'Forgotten Relay — Signal Bay',
    thread: 'The Last Transmission',
  },
  ev_operator_log: {
    id: 'ev_operator_log',
    name: 'Redacted Operator Logbook',
    description:
      'Final handwritten entry: "They told us the legacy keys were purged in 2046. Six signatures still authorize the mirror. Keep the buffer cold."',
    category: 'written',
    approach: 'physical',
    location: 'Forgotten Relay — Workstation',
    thread: 'The Last Transmission',
    isItem: true,
  },
  ev_transmission_fragment: {
    id: 'ev_transmission_fragment',
    name: 'Last Transmission Fragment',
    description:
      'An encrypted archival ledger fragment linking Meridian’s post-collapse identity backbone to a suppressed pre-reset audit. No names—only six cryptographic authority hashes.',
    category: 'digital',
    approach: 'technical',
    location: 'Forgotten Relay — Central Terminal',
    thread: 'The Last Transmission',
    isItem: true,
  },
};

