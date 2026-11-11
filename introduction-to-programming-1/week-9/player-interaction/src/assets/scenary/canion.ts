import type p5 from "p5";
import { theme } from "../../theme";

export function drawCanion(p: p5) {
  p.push();
  p.scale(2, 1);
  p.fill(theme.stone500);
  p.beginShape();
  p.vertex(0, 0);
  p.vertex(10, 10 + p.height / 8);
  p.vertex(0, p.height / 4);
  p.vertex(90, p.height / 4);
  p.vertex(80, -10 + p.height / 8);
  p.vertex(90, 0);
  p.endShape();

  p.fill(theme.stone600);
  p.beginShape();
  p.vertex(35, 0);
  p.vertex(40, -10 + p.height / 8);
  p.vertex(30, p.height / 4);
  p.vertex(60, p.height / 4);
  p.vertex(55, 20 + p.height / 8);
  p.vertex(65, 0);
  p.endShape();

  p.fill(theme.stone400);
  p.beginShape();
  p.vertex(65, 0);
  p.vertex(55, 20 + p.height / 8);
  p.vertex(60, p.height / 4);
  p.vertex(90, p.height / 4);
  p.vertex(80, -10 + p.height / 8);
  p.vertex(90, 0);
  p.endShape();
  p.pop();
}
