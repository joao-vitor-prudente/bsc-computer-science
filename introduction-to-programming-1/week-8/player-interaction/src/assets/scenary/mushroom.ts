import p5 from "p5";

import { theme } from "../../theme";

export function drawMushroom(p: p5) {
  p.fill(theme.brown600);
  p.rect(-5, -20, 10, 20);

  p.push();

  p.beginClip();
  p.arc(0, -20, 40, 60, p.PI, p.TWO_PI, p.CHORD);
  p.endClip();
  p.fill(theme.red600);
  p.arc(0, -20, 40, 60, p.PI, p.TWO_PI, p.PIE);
  p.fill(theme.red500);
  p.circle(-10, -40, 35);
  p.fill(theme.red400);
  p.circle(-15, -45, 25);

  p.pop();
}
