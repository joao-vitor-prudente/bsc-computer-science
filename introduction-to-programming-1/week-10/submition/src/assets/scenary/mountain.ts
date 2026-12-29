import type p5 from "p5";

import { theme } from "../../theme";

export function drawMountain(p: p5, size: { width: number; height: number }) {
  p.push();
  p.scale(size.width / 100, size.height / 150);
  p.push();
  p.scale(0.8);
  drawPeak(p);
  p.pop();

  p.push();
  p.translate(30, 0);
  drawPeak(p);
  p.pop();

  p.push();
  p.translate(70, 0);
  p.scale(0.8);
  drawPeak(p);
  p.pop();
  p.pop();
}

function drawPeak(p: p5) {
  p.fill(theme.stone500);
  p.triangle(0, 0, 50, -150, 100, 0);
  p.fill(theme.stone400);
  p.triangle(0, 0, 50, -150, 30, 0);
  p.fill(theme.stone600);
  p.triangle(70, 0, 50, -150, 100, 0);
}
