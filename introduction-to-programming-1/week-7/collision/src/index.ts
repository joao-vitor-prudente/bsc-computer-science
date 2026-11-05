import p5 from "p5";
import { RectInsideCollider } from "./entities/collider";
import { Vec2 } from "./vec2";
import { GameContext } from "./entities";
import { DiskEntity, DiskFactory } from "./entities/disc";
import { tick } from "./tick";

let screenCollider: RectInsideCollider | undefined;
let disks: DiskEntity[] | undefined;

tick(20, () => {
  if (!screenCollider || !disks) return;
  for (const [i, disk] of disks.entries()) {
    const currentOverlap = screenCollider.getOverlap(
      Vec2.zero(),
      disk.collider,
      disk.state.position,
    );
    disk.state.collideBoundary(currentOverlap);
    for (const other of disks.slice(0, i)) {
      const currentOverlap = disk.collider.getOverlap(
        disk.state.position,
        other.collider,
        other.state.position,
      );
      const previousOverlap = disk.collider.getOverlap(
        disk.state.previousPosition,
        other.collider,
        other.state.previousPosition,
      );
      disk.state.collide(currentOverlap, previousOverlap, other.state);
    }
  }
  for (const disk of disks) disk.state.advancePosition();
});

new p5((p: p5) => {
  p.setup = () => {
    p.createCanvas(p.windowWidth - 5, p.windowHeight - 5);
    p.noStroke();
    const ctx = new GameContext(p);
    screenCollider = new RectInsideCollider(p.width, p.height);
    disks = new DiskFactory(ctx).populateRandom(10);
  };

  p.draw = () => {
    if (!disks) return;
    p.background("black");
    for (const disk of disks) disk.render();
  };
});
