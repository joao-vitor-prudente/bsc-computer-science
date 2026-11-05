import { Vec2 } from "../vec2";

export abstract class Collider {
  public constructor(
    public readonly width: number,
    public readonly height: number,
  ) {}
  public abstract getOverlap(
    thisPosition: Vec2,
    other: Collider,
    otherPosition: Vec2,
  ): Vec2;
}

export class RectCollider extends Collider {
  public override getOverlap(
    thisPosition: Vec2,
    other: Collider,
    otherPosition: Vec2,
  ): Vec2 {
    const overlapX =
      Math.min(thisPosition.x + this.width, otherPosition.x + other.width) -
      Math.max(thisPosition.x, otherPosition.x);

    const overlapY =
      Math.min(thisPosition.y + this.height, otherPosition.y + other.height) -
      Math.max(thisPosition.y, otherPosition.y);

    return new Vec2(overlapX, overlapY);
  }
}

export class RectInsideCollider extends Collider {
  public override getOverlap(
    thisPosition: Vec2,
    other: Collider,
    otherPosition: Vec2,
  ): Vec2 {
    const overlapX = Math.max(
      thisPosition.x - otherPosition.x,
      otherPosition.x + other.width - (thisPosition.x + this.width),
      0,
    );

    const overlapY = Math.max(
      thisPosition.y - otherPosition.y,
      otherPosition.y + other.height - (thisPosition.y + this.height),
      0,
    );

    return new Vec2(overlapX, overlapY);
  }
}
