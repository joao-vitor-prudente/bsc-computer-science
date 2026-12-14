import type p5 from "p5";

import { theme } from "../../theme";

export function drawTree(p: p5, trunkHeight: number) {
  p.push();
  p.fill(theme.brown500);
  p.rect(40, 0, 20, -trunkHeight);
  p.fill(theme.brown400);
  p.triangle(40, -trunkHeight + 30, 40, 0, 55, 0);
  p.fill(theme.brown600);
  p.triangle(40, -trunkHeight, 60, -20, 60, -trunkHeight);

  p.translate(0, -50 - trunkHeight);
  p.fill(theme.brown600);
  p.rect(25, 40, 50, 11);
  p.fill(theme.green600);
  p.circle(74, 34, 34);
  p.fill(theme.green500);
  p.circle(50, 25, 50);
  p.fill(theme.green400);
  p.circle(25, 31, 40);
  p.pop();
}
