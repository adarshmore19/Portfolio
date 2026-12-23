import { BaseAreaScene } from './BaseAreaScene';

export class RelayScene extends BaseAreaScene {
  protected readonly mapAssetKey = 'map_relay';
  protected readonly areaKey = 'RelayScene' as const;
  protected readonly ambienceArea = 'relay' as const;
  protected readonly areaTitle = 'Area 03 // Forgotten Relay #07';

  constructor() {
    super('RelayScene');
  }
}

