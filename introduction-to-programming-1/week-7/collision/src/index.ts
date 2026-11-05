import p5 from "p5";
import { Vec2 } from "./vec2";
import { GameContext } from "./entities";
import { DiskEntity, DiskFactory } from "./entities/disc";
import { tick } from "./tick";
import { RectCollider } from "./entities/collider";
if (import.meta.hot) import.meta.hot.accept();

let screenCollider: RectCollider | undefined;
let disks: DiskEntity[] | undefined;

tick(20, () => {
  if (!screenCollider || !disks) return;
  for (const [i, disk] of disks.entries()) {
    const currentOverlap = screenCollider.getBoundaryOverlap(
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
    screenCollider = new RectCollider(p.width, p.height);
    disks = new DiskFactory(ctx).populateRandom(100);
  };

  p.draw = () => {
    if (!disks) return;
    p.background("black");
    for (const disk of disks) disk.render();
  };
});
