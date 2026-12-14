import type p5 from "p5";

import { theme } from "../../theme";

export function drawCloud(p: p5) {
  p.fill(theme.sky200);
  p.rect(25, 40, 50, 11);
  p.fill(theme.sky200);
  p.circle(74, 34, 34);
  p.fill(theme.sky100);
  p.circle(50, 25, 50);
  p.fill(theme.sky50);
  p.circle(25, 31, 40);
}
