import { PLAYER_SPEED } from '../config/constants';

export type CardinalDirection = 'south' | 'west' | 'east' | 'north';

export interface MovementResult {
  wx: number;
  wy: number;
  moving: boolean;
  direction: CardinalDirection;
}

export class MovementSystem {
  private vx = 0;
  private vy = 0;
  private joyX = 0;
  private joyY = 0;
  private lastDir: CardinalDirection = 'south';

  constructor(
    private isBlocked: (wx: number, wy: number) => boolean
  ) {}

  setJoystickVector(x: number, y: number): void {
    this.joyX = x;
    this.joyY = y;
  }

  getDirection(): CardinalDirection {
    return this.lastDir;
  }

  setDirection(dir: CardinalDirection): void {
    this.lastDir = dir;
  }

  update(
    wx: number,
    wy: number,
    dtSeconds: number,
    keys: { up: boolean; down: boolean; left: boolean; right: boolean }
  ): MovementResult {
    let sx = (keys.right ? 1 : 0) - (keys.left ? 1 : 0) + this.joyX;
    let sy = (keys.down ? 1 : 0) - (keys.up ? 1 : 0) + this.joyY;

    const len = Math.hypot(sx, sy);
    if (len > 1) {
      sx /= len;
      sy /= len;
    }

    const movingInput = len > 0.08;
    // Screen-to-isometric-world transform (north/up moves -wx and -wy equally)
    const rawWx = sx * 0.5 + sy;
    const rawWy = sy - sx * 0.5;
    const wLen = Math.hypot(rawWx, rawWy);

    const targetVx = movingInput && wLen > 0 ? (rawWx / wLen) * PLAYER_SPEED : 0;
    const targetVy = movingInput && wLen > 0 ? (rawWy / wLen) * PLAYER_SPEED : 0;

    // Smooth acceleration & deceleration
    const accel = Math.min(1, dtSeconds * 14);
    this.vx += (targetVx - this.vx) * accel;
    this.vy += (targetVy - this.vy) * accel;

    if (Math.abs(this.vx) < 0.04) this.vx = 0;
    if (Math.abs(this.vy) < 0.04) this.vy = 0;

    const moving = Math.hypot(this.vx, this.vy) > 0.15;

    if (movingInput) {
      if (Math.abs(sx) > Math.abs(sy)) {
        this.lastDir = sx < 0 ? 'west' : 'east';
      } else {
        this.lastDir = sy < 0 ? 'north' : 'south';
      }
    }

    const stepX = this.vx * dtSeconds;
    const stepY = this.vy * dtSeconds;
    const radius = 0.28;

    let nextX = wx;
    if (!this.collidesAt(wx + stepX, wy, radius)) {
      nextX = wx + stepX;
    } else {
      this.vx = 0;
    }

    let nextY = wy;
    if (!this.collidesAt(nextX, wy + stepY, radius)) {
      nextY = wy + stepY;
    } else {
      this.vy = 0;
    }

    return {
      wx: nextX,
      wy: nextY,
      moving,
      direction: this.lastDir,
    };
  }

  private collidesAt(cx: number, cy: number, r: number): boolean {
    return (
      this.isBlocked(cx - r, cy - r) ||
      this.isBlocked(cx + r, cy - r) ||
      this.isBlocked(cx - r, cy + r) ||
      this.isBlocked(cx + r, cy + r)
    );
  }
}

