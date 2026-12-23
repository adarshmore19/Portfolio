import { INTERACT_RADIUS } from '../config/constants';
import { Interactable } from '../entities/Interactable';

export class InteractionSystem {
  private currentTarget: Interactable | null = null;

  update(playerWx: number, playerWy: number, interactables: Interactable[]): Interactable | null {
    let closest: Interactable | null = null;
    let bestDist = INTERACT_RADIUS;

    for (const item of interactables) {
      const dist = Math.hypot(item.wx - playerWx, item.wy - playerWy);
      if (dist <= bestDist) {
        bestDist = dist;
        closest = item;
      }
    }

    if (this.currentTarget && this.currentTarget !== closest) {
      this.currentTarget.setHighlighted(false);
    }
    if (closest) {
      closest.setHighlighted(true);
    }
    this.currentTarget = closest;
    return closest;
  }

  getActive(): Interactable | null {
    return this.currentTarget;
  }

  clear(): void {
    if (this.currentTarget) {
      this.currentTarget.setHighlighted(false);
      this.currentTarget = null;
    }
  }
}

