export type SceneKey = 'HouseScene' | 'HollowsScene' | 'RelayScene';

export type EndingChoice = 'preserve' | 'transmit' | 'destroy';

export type EvidenceCategory = 'physical' | 'written' | 'audio' | 'digital';

export type InvestigationApproach = 'technical' | 'physical' | 'social';

export type InteractionCategory =
  | 'inspect'
  | 'read'
  | 'collect'
  | 'talk'
  | 'operate'
  | 'unlock';

export interface DeadSignalGameState {
  version: number;
  currentScene: SceneKey;
  playerPosition: {
    x: number;
    y: number;
  };
  discoveredEvidence: string[];
  inspectedObjects: string[];
  inventoryItems: string[];
  unlockedAreas: SceneKey[];
  dialogueFlags: string[];
  unreadEvidence: string[];
  investigationProgress: number;
  selectedEnding: EndingChoice | null;
  completed: boolean;
}

export interface DeadSignalSettings {
  version: number;
  masterVolume: number;
  musicVolume: number;
  sfxVolume: number;
  muted: boolean;
  reducedMotion: boolean;
  uiScale: number;
}

export interface EvidenceItem {
  id: string;
  name: string;
  description: string;
  category: EvidenceCategory;
  approach: InvestigationApproach;
  location: string;
  thread: string;
  isItem?: boolean;
}

export interface DialogueChoice {
  id: string;
  label: string;
  nextNodeId: string;
  setsFlag?: string;
  grantsEvidence?: string;
}

export interface DialogueNode {
  id: string;
  speaker: string;
  lines: string[];
  choices?: DialogueChoice[];
  setsFlag?: string;
  grantsEvidence?: string;
  unlocksArea?: SceneKey;
}

export interface InteractableDef {
  id: string;
  name: string;
  category: InteractionCategory;
  area: SceneKey;
  promptLabel: string;
  dialogueId?: string;
  opensTerminal?: 'arun' | 'relay';
  grantsEvidence?: string;
  requiresAnyFlagOrEvidence?: string[];
  lockedMessage?: string;
  setsFlag?: string;
}

export interface EndingDef {
  id: EndingChoice;
  title: string;
  theme: string;
  headline: string;
  epilogueLines: string[];
  terminalStatus: string;
  accentHex: string;
}

export interface TiledMarker {
  id: number;
  name: string;
  type: 'spawn' | 'interactable' | 'npc' | 'transition';
  x: number;
  y: number;
  properties?: Array<{ name: string; type: string; value: string }>;
}

export interface TiledTileLayer {
  data: number[];
  height: number;
  width: number;
  name: string;
  type: 'tilelayer';
  visible: boolean;
}

export interface TiledObjectLayer {
  name: string;
  type: 'objectgroup';
  objects: TiledMarker[];
}

export interface TiledMapData {
  width: number;
  height: number;
  tilewidth: number;
  tileheight: number;
  layers: Array<TiledTileLayer | TiledObjectLayer>;
  properties?: Array<{ name: string; type: string; value: string }>;
}

export interface GameLifecycleCallbacks {
  onLoadProgress?: (progress: number) => void;
  onLoadComplete?: () => void;
  onSubtitle?: (text: string) => void;
  onExitToPortfolio: () => void;
  onLearnMore: () => void;
}

