import { Asset, Entity, type GameContext } from ".";
import { Vec2 } from "../vec2";
import { RectCollider } from "./collider";

export class DiskState {
  public constructor(
    public position: Vec2<number>,
    public speed: Vec2<number>,
  ) {}

  public advancePosition() {
    this.position.x += this.speed.x;
    this.position.y += this.speed.y;
  }

  public collide(collision: Vec2<boolean>) {
    if (collision.x) this.speed.x *= -1;
    if (collision.y) this.speed.y *= -1;
  }
}

export class DiskEntity extends Entity<DiskState> {
  public constructor(ctx: GameContext, state: DiskState) {
    super(
      ctx,
      new DiskAsset(ctx.rendering),
      new RectCollider(40, 32, state.position),
      state,
    );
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
    return Array.from({ length: n }, () => {
      const speedX = this.ctx.rendering.p.random() > 0.5 ? 1 : -1;
      const speedY = this.ctx.rendering.p.random() > 0.5 ? 1 : -1;
      const state = new DiskState(Vec2.zero(), new Vec2(speedX, speedY));
      const entity = new DiskEntity(this.ctx, state);
      entity.state.position.x = Math.floor(
        this.ctx.rendering.p.random(
          0,
          this.ctx.rendering.p.width - entity.collider.width,
        ),
      );
      entity.state.position.y = Math.floor(
        this.ctx.rendering.p.random(
          0,
          this.ctx.rendering.p.height - entity.collider.height,
        ),
      );
      return entity;
    });
  }
}
