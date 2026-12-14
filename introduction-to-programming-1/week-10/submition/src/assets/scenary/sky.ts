import type p5 from "p5";

import { theme } from "../../theme";

export function drawSky(p: p5) {
  p.push();
  p.fill(theme.sky400);
  p.rect(0, 0, p.width, p.height / 3);
  p.translate(0, p.height / 3);
  p.fill(theme.sky500);
  p.rect(0, 0, p.width, p.height / 3);
  p.translate(0, p.height / 3);
  p.fill(theme.sky600);
  p.rect(0, 0, p.width, p.height / 3);
  p.translate(0, p.height / 3);
  p.pop();
}
