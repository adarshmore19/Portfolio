import { EndingDef, EndingChoice } from '../types/game';

export const ENDINGS: Record<EndingChoice, EndingDef> = {
  preserve: {
    id: 'preserve',
    title: 'ENDING A // PRESERVE',
    theme: 'Caution and Preservation',
    headline: 'The fragment is sealed inside an air-gapped drive.',
    terminalStatus: 'ARCHIVE SEALED · BUFFER COLD · CARRIER SILENT',
    accentHex: '#6EC4D8',
    epilogueLines: [
      'Kai copies the six cryptographic authority hashes onto a shielded cartridge and kills the relay breaker.',
      'The corridor returns to cold stillness. No alarm fires across Meridian—not yet.',
      'Outside in The Hollows, the rain washes over dark cables. Whatever Arun was shielding remains hidden, waiting for someone ready to read it.',
    ],
  },
  transmit: {
    id: 'transmit',
    title: 'ENDING B // TRANSMIT',
    theme: 'Trust and Risk',
    headline: 'An unknown receiver answers before the screen goes dark.',
    terminalStatus: 'UPLINK COMPLETE · ACK RECEIVED [NODE: UNLISTED]',
    accentHex: '#D99B4E',
    epilogueLines: [
      'Kai commits the transmission to the 418.4 MHz trunk. Telemetry needles spike as the old relay empties its buffer into the mist.',
      'For half a second, a single response echoes back across the CRT: "RECEIVED. STAY OFF GRID."',
      'Somewhere above The Lows, a dormant route just logged an unauthorized pulse—and someone now knows Arun’s terminal is awake.',
    ],
  },
  destroy: {
    id: 'destroy',
    title: 'ENDING C // DESTROY',
    theme: 'Protection and Sacrifice',
    headline: 'Irreversible purge complete. Only silence remains.',
    terminalStatus: 'ZERO-FILL VERIFIED · RELAY #07 DECOMMISSIONED',
    accentHex: '#8BA0B2',
    epilogueLines: [
      'Kai authorizes an irreversible hardware zero-fill across the relay storage banks. Relays clack shut down the rack.',
      'The proof that tied Arun to the six authority hashes dissolves into static—along with any trace that could lead investigators back to The Hollows.',
      'Kai steps out into the rain empty-handed, carrying only the certainty that the signal was real.',
    ],
  },
};

