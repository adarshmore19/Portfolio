import { BaseAreaScene, Services } from './BaseAreaScene';

export class HouseScene extends BaseAreaScene {
  protected readonly mapAssetKey = 'map_house';
  protected readonly areaKey = 'HouseScene' as const;
  protected readonly ambienceArea = 'house' as const;
  protected readonly areaTitle = "Area 01 // Arun's House";

  constructor() {
    super('HouseScene');
  }

  protected override onAreaEntered(): void {
    const services = this.registry.get('services') as Services;
    if (!services.investigation.getState().dialogueFlags.includes('seen_house_intro')) {
      services.investigation.setFlag('seen_house_intro');
      this.startDialogue('intro_arrival');
    }
  }
}

