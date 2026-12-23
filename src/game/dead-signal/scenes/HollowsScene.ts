import { BaseAreaScene } from './BaseAreaScene';

export class HollowsScene extends BaseAreaScene {
  protected readonly mapAssetKey = 'map_hollows';
  protected readonly areaKey = 'HollowsScene' as const;
  protected readonly ambienceArea = 'hollows' as const;
  protected readonly areaTitle = 'Area 02 // The Hollows Streets';

  constructor() {
    super('HollowsScene');
  }
}

