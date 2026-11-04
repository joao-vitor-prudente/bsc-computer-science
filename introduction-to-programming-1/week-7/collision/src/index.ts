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
  for (const disk of disks) {
    disk.state.collide(screenCollider.getCollision(disk.collider));
    for (const other of disks) {
      disk.state.collide(disk.collider.getCollision(other.collider));
    }
  }
  for (const disk of disks) disk.state.advancePosition();
});

new p5((p: p5) => {
  p.setup = () => {
    p.createCanvas(p.windowWidth - 5, p.windowHeight - 5);
    p.noStroke();
    const ctx = new GameContext(p);
    screenCollider = new RectInsideCollider(p.width, p.height, Vec2.zero());
    disks = new DiskFactory(ctx).populateRandom(10);
  };

  p.draw = () => {
    if (!disks) return;
    p.background("black");
    for (const disk of disks) disk.render();
  };
});
