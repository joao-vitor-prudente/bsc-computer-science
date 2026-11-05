import { Asset, Entity, type GameContext } from ".";
import { Vec2 } from "../vec2";
import { RectCollider } from "./collider";

export class DiskState {
  public previousPosition: Vec2;
  public constructor(
    public position: Vec2,
    public speed: Vec2,
  ) {
    this.previousPosition = this.position.copy();
  }

  public advancePosition() {
    this.previousPosition = this.position.copy();
    this.position.x += this.speed.x;
    this.position.y += this.speed.y;
  }

  public collideBoundary(overlap: Vec2) {
    if (overlap.x > 0) {
      this.position.x += this.position.x < 0 ? overlap.x : -overlap.x;
      this.speed.x *= -1;
    }
    if (overlap.y > 0) {
      this.position.y += this.position.y < 0 ? overlap.y : -overlap.y;
      this.speed.y *= -1;
    }
  }

  public collide(
    currentOverlap: Vec2,
    previousOverlap: Vec2,
    other?: DiskState,
  ) {
    const isColliding = currentOverlap.x > 0 && currentOverlap.y > 0;

    const wasColliding = previousOverlap.x > 0 && previousOverlap.y > 0;

    if (!isColliding || wasColliding) return;

    if (currentOverlap.x <= currentOverlap.y) {
      this.position.x -= currentOverlap.x * Math.sign(this.speed.x);
      this.speed.x *= -1;
      if (other) other.speed.x *= -1;
    } else {
      this.position.y -= currentOverlap.y * Math.sign(this.speed.y);
      this.speed.y *= -1;
      if (other) other.speed.y *= -1;
    }
  }
}

export class DiskEntity extends Entity<DiskState> {
  public constructor(ctx: GameContext, state: DiskState) {
    super(ctx, new DiskAsset(ctx.rendering), new RectCollider(40, 32), state);
  }

  public override render(): void {
    this.ctx.rendering.p.push();
    this.ctx.rendering.p.translate(
      this.state.position.x,
      this.state.position.y,
    );
    this.asset.draw();
    this.ctx.rendering.p.pop();
  }
}

class DiskAsset extends Asset {
  public override draw() {
    this.ctx.p.stroke("white");
    this.ctx.p.fill("transparent");
    this.ctx.p.rect(0, 0, 40, 32);
    this.ctx.p.fill("white");
    this.ctx.p.textSize(18);
    this.ctx.p.text("DVD", 0, 15);
    this.ctx.p.noStroke();
    this.ctx.p.ellipse(20, 25, 40, 10);
    this.ctx.p.fill("black");
    this.ctx.p.ellipse(20, 25, 10, 3);
  }
}

export class DiskFactory {
  public constructor(private readonly ctx: GameContext) {}
  public populateRandom(n: number): DiskEntity[] {
    const entities = Array.from({ length: n }, () => {
      const speedX = this.ctx.rendering.p.random() > 0.5 ? 1 : -1;
      const speedY = this.ctx.rendering.p.random() > 0.5 ? 1 : -1;
      const state = new DiskState(Vec2.zero(), new Vec2(speedX, speedY));
      const entity = new DiskEntity(this.ctx, state);
      return entity;
    });
    entities.forEach((entity, i) => {
      let position: Vec2;
      let isColliding = false;
      let attempts = 0;
      const maxAttempts = 1000;
      do {
        isColliding = false;
        const x = this.ctx.rendering.p.random(
          0,
          this.ctx.rendering.p.width - entity.collider.width,
        );
        const y = this.ctx.rendering.p.random(
          0,
          this.ctx.rendering.p.height - entity.collider.height,
        );
        position = new Vec2(x, y);
        for (const other of entities.slice(0, i)) {
          const overlap = entity.collider.getOverlap(
            position,
            other.collider,
            other.state.position,
          );
          if (overlap.x > 0 && overlap.y > 0) {
            isColliding = true;
            break;
          }
        }
        attempts++;
        if (attempts >= maxAttempts && isColliding) {
          throw new Error("Could not find a non-overlapping position.");
        }
      } while (isColliding);
      entity.state.position = position;
    });

    return entities;
  }
}
