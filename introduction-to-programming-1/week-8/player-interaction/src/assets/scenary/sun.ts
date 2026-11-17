import type p5 from "p5";

import { theme } from "../../theme";

export function drawSun(p: p5) {
  p.push();
  p.beginClip();
  p.circle(0, 0, 50);
  p.endClip();
  p.fill(theme.yellow500);
  p.circle(0, 0, 50);
  p.fill(theme.yellow400);
  p.circle(5, 5, 50);
  p.pop();

  p.stroke(theme.yellow400);
  p.strokeWeight(4);
  for (const _ of Array.from({ length: 8 })) {
    p.line(40, 0, 50, 0);
    p.rotate(p.TWO_PI / 8);
  }
  p.noStroke();
}
