export class Vec2 {
  public constructor(
    public x: number,
    public y: number,
  ) {}
  public static zero(): Vec2 {
    return new Vec2(0, 0);
  }
  public copy(): Vec2 {
    return new Vec2(this.x, this.y);
  }
}
