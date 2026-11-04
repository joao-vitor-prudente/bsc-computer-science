import { Vec2 } from "../vec2";

export abstract class Collider {
  public constructor(
    public readonly width: number,
    public readonly height: number,
    public position: Vec2<number>,
  ) {}
  public abstract getCollision(other: Collider): Vec2<boolean>;
}

export class RectCollider extends Collider {
  public override getCollision(other: Collider): Vec2<boolean> {
    const overlapsX =
      this.position.x < other.position.x + other.width &&
      this.position.x + this.width > other.position.x;

    const overlapsY =
      this.position.y < other.position.y + other.height &&
      this.position.y + this.height > other.position.y;

    const touchingX =
      (this.position.x + this.width === other.position.x ||
        this.position.x === other.position.x + other.width) &&
      overlapsY;

    const touchingY =
      (this.position.y + this.height === other.position.y ||
        this.position.y === other.position.y + other.height) &&
      overlapsX;

    return new Vec2(touchingX, touchingY);
  }
}

export class RectInsideCollider extends Collider {
  public override getCollision(other: Collider) {
    const overlapsY =
      other.position.y < this.position.y + this.height &&
      other.position.y + other.height > this.position.y;

    const overlapsX =
      other.position.x < this.position.x + this.width &&
      other.position.x + other.width > this.position.x;

    const touchingX =
      (other.position.x <= this.position.x ||
        other.position.x + other.width >= this.position.x + this.width) &&
      overlapsY;
    const touchingY =
      (other.position.y <= this.position.y ||
        other.position.y + other.height >= this.position.y + this.height) &&
      overlapsX;

    return new Vec2(touchingX, touchingY);
  }
}
