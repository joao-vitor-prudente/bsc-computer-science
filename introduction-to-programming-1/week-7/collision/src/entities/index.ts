import type p5 from "p5";
import type { Collider } from "./collider";

interface RenderingContext {
  p: p5;
}

export class GameContext {
  public readonly rendering: RenderingContext;
  public constructor(p: p5) {
    this.rendering = { p };
  }
}

export abstract class Entity<TState = unknown> {
  public constructor(
    public readonly ctx: GameContext,
    public readonly asset: Asset,
    public readonly collider: Collider,
    public readonly state: TState,
  ) {}

  public abstract render(): void;
}

export abstract class Asset {
  public constructor(protected readonly ctx: RenderingContext) {}
  public abstract draw(): void;
}
