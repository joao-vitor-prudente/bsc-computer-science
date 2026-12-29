export class Vec2 {
  public static zero(): Vec2 {
    return new Vec2(0, 0);
  }
  public constructor(
    public x: number,
    public y: number,
  ) {}

  public add(other: Vec2): Vec2 {
    return new Vec2(this.x + other.x, this.y + other.y);
  }
  public subtract(other: Vec2): Vec2 {
    return new Vec2(this.x - other.x, this.y - other.y);
  }
  public multiply(other: Vec2): Vec2 {
    return new Vec2(this.x * other.x, this.y * other.y);
  }
  public scale(scaler: number): Vec2 {
    return new Vec2(this.x * scaler, this.y * scaler);
  }

  public clone(): Vec2 {
    return new Vec2(this.x, this.y);
  }
}
