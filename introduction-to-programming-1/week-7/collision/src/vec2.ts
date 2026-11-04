export class Vec2<T> {
  public constructor(
    public x: T,
    public y: T,
  ) {}
  public static zero(): Vec2<number> {
    return new Vec2(0, 0);
  }
}
