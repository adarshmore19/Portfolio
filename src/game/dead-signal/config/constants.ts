export const TILE_W = 64;
export const TILE_H = 32;
export const TILE_CELL_H = 96;

export const PLAYER_SPEED = 3.6; // world grid units per second
export const INTERACT_RADIUS = 1.65; // world grid units

export const SAVE_STORAGE_KEY = 'dead_signal_save_v1';
export const SETTINGS_STORAGE_KEY = 'dead_signal_settings_v1';

export const LOWS_PALETTE = {
  bgHex: '#0A0E14',
  bgNum: 0x0a0e14,
  groundHex: '#1C2026',
  slateHex: '#384857',
  fogHex: '#6C8094',
  amberHex: '#D99B4E',
  amberNum: 0xd99b4e,
  cyanHex: '#6EC4D8',
  cyanNum: 0x6ec4d8,
  textPrimary: '#F3F5F7',
  textSecondary: '#B4C2CE',
  textMuted: '#8BA0B2',
} as const;

export const ASSET_PATHS = {
  kaiSheet: 'games/dead-signal/sprites/kai.png',
  npcSheet: 'games/dead-signal/sprites/npc.png',
  tileset: 'games/dead-signal/tilesets/lows_iso.png',
  previewBg: 'games/dead-signal/backgrounds/preview.png',
  mapHouse: 'games/dead-signal/maps/house.json',
  mapHollows: 'games/dead-signal/maps/hollows.json',
  mapRelay: 'games/dead-signal/maps/relay.json',
} as const;

export const TILESET_FRAME = {
  frameWidth: 64,
  frameHeight: 96,
} as const;

export const KAI_FRAME = {
  frameWidth: 32,
  frameHeight: 48,
} as const;

/**
 * Convert world grid coordinates (wx, wy) to isometric screen coordinates.
 */
export function worldToIso(wx: number, wy: number): { x: number; y: number } {
  return {
    x: (wx - wy) * (TILE_W / 2),
    y: (wx + wy) * (TILE_H / 2),
  };
}

/**
 * Convert isometric screen coordinates back to world grid coordinates.
 */
export function isoToWorld(sx: number, sy: number): { wx: number; wy: number } {
  const halfW = TILE_W / 2;
  const halfH = TILE_H / 2;
  return {
    wx: (sx / halfW + sy / halfH) / 2,
    wy: (sy / halfH - sx / halfW) / 2,
  };
}

