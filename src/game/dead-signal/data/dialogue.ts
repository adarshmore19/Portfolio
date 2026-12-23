import { DialogueNode } from '../types/game';

export const DIALOGUE_NODES: Record<string, DialogueNode> = {
  intro_arrival: {
    id: 'intro_arrival',
    speaker: 'Kai',
    lines: [
      "Grandfather's house hasn't changed since the funeral. Dust on every sill—except the computer room.",
      'Something in there just drew power. Check the rooms, and take a look at Arun’s terminal.',
    ],
  },
  house_photo_node: {
    id: 'house_photo_node',
    speaker: 'Kai',
    lines: [
      'A faded print from before the Reset. Arun is standing in front of an old concrete relay house right here in The Hollows.',
      'Someone carefully scraped a third figure off the edge of the paper. Why keep the photo if you erase half of it?',
    ],
    grantsEvidence: 'ev_photo',
    setsFlag: 'inspected_photo',
  },
  house_notebook_node: {
    id: 'house_notebook_node',
    speaker: 'Kai',
    lines: [
      "Arun's field notebook. Most pages are routine grid logs—until the last entry, underlined twice:",
      '"418.4 MHz still leaks through the old copper trunks. If Meridian re-indexes identity keys again, Relay #07 wakes first."',
    ],
    grantsEvidence: 'ev_notebook',
    setsFlag: 'has_frequency',
  },
  house_radio_node: {
    id: 'house_radio_node',
    speaker: 'Kai',
    lines: [
      'The shortwave dial is already locked to 418.4 MHz. Beneath the rain static, a slow 3-pulse burst repeats every twelve seconds.',
      'It sounds less like noise and more like an old handshake signal waiting for an answer.',
    ],
    grantsEvidence: 'ev_radio_tone',
    setsFlag: 'heard_radio',
  },
  house_records_node: {
    id: 'house_records_node',
    speaker: 'Kai',
    lines: [
      'Underneath old utility receipts sits a laminated municipal badge: "ARUN VARMA — RELAY JUNCTION #07".',
      'If the relay gate outside is still latched, this pass might open it.',
    ],
    grantsEvidence: 'ev_maintenance_pass',
    setsFlag: 'has_pass',
  },
  mira_greeting: {
    id: 'mira_greeting',
    speaker: 'Mira (Hollows Resident)',
    lines: [
      'Kai? Thought you moved uptown after Arun passed. Rain’s been humming through the old lines all week.',
    ],
    choices: [
      {
        id: 'ask_signal',
        label: 'Ask about the humming lines & Relay #07',
        nextNodeId: 'mira_relay_info',
        setsFlag: 'mira_route_tip',
        grantsEvidence: 'ev_mira_testimony',
      },
      {
        id: 'ask_arun',
        label: 'Ask if anyone visited Arun’s house recently',
        nextNodeId: 'mira_arun_info',
        setsFlag: 'asked_mira_arun',
      },
      {
        id: 'leave_mira',
        label: 'Just passing through',
        nextNodeId: 'mira_bye',
      },
    ],
  },
  mira_relay_info: {
    id: 'mira_relay_info',
    speaker: 'Mira',
    lines: [
      'Every night around 02:00, our corner generator dips—and someone splices power down toward the Forgotten Relay.',
      'The front keypad is rusted shut, but the service latch on the east fence yields if you punch in Arun’s old maintenance code or carry a pass.',
    ],
  },
  mira_arun_info: {
    id: 'mira_arun_info',
    speaker: 'Mira',
    lines: [
      'Nobody from The Lows went near his door. Though twice last month, a silent transit van parked by the bridge before dawn.',
      'If you’re going down to Relay #07, stay quiet. Upper City inspectors hate loose ends.',
    ],
  },
  mira_bye: {
    id: 'mira_bye',
    speaker: 'Mira',
    lines: ['Keep your collar up, Kai. The Hollows remembers more than Meridian prints.'],
  },
  hollows_board_node: {
    id: 'hollows_board_node',
    speaker: 'Kai',
    lines: [
      'Hand-stenciled rationing notice: "GRID SECTOR 04 CURFEW 01:00–05:00. REPORT UNREGISTERED CARRIERS TO CENTRAL IDENTITY OFFICE."',
    ],
    setsFlag: 'read_board',
  },
  hollows_generator_node: {
    id: 'hollows_generator_node',
    speaker: 'Kai',
    lines: [
      'The neighbourhood generator is running warm—and a thick copper lead is spliced off the main breaker, snaking east toward the Forgotten Relay.',
      'Someone wanted that dead facility powered without triggering Upper City telemetry.',
    ],
    grantsEvidence: 'ev_power_splice',
    setsFlag: 'inspected_generator',
  },
  hollows_gate_locked: {
    id: 'hollows_gate_locked',
    speaker: 'Kai',
    lines: [
      'A heavy junction lock seals the path to Relay #07. I need Arun’s Maintenance Pass, the 418.4 MHz override note, or a tip on the side latch.',
    ],
  },
  hollows_gate_unlock: {
    id: 'hollows_gate_unlock',
    speaker: 'Kai',
    lines: [
      'The latch clicks free with a metallic echo. Beyond the fence, an old cable trench leads straight into the Forgotten Relay.',
    ],
    setsFlag: 'relay_unlocked',
    unlocksArea: 'RelayScene',
  },
  relay_rack_node: {
    id: 'relay_rack_node',
    speaker: 'Kai',
    lines: [
      'Ancient optical-copper transceivers, still warm. The carrier carries a valid root-signed timing key—yet Relay #07 isn’t listed on Meridian’s public registry.',
    ],
    grantsEvidence: 'ev_rack_mismatch',
    setsFlag: 'inspected_rack',
  },
  relay_log_node: {
    id: 'relay_log_node',
    speaker: 'Kai',
    lines: [
      'A water-stained operator logbook lies beside a cold mug. The final line is written in the same cramped hand as Arun’s notebook:',
      '"They told us the legacy keys were purged in 2046. Six signatures still authorize the mirror. Keep the buffer cold."',
    ],
    grantsEvidence: 'ev_operator_log',
    setsFlag: 'inspected_log',
  },
  house_door_locked: {
    id: 'house_door_locked',
    speaker: 'Kai',
    lines: [
      "I shouldn't leave the house yet—the terminal in the east computer room is still active, or Arun's records might explain that signal.",
    ],
  },
};

