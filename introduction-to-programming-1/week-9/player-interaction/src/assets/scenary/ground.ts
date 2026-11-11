import type p5 from "p5";
import { theme } from "../../theme";

export function drawGround(p: p5) {
  p.push();
  p.fill(theme.green600);
  p.rect(0, 0, p.width, p.height / 12);
  p.translate(0, p.height / 12);
  p.fill(theme.green500);
  p.rect(0, 0, p.width, p.height / 12);
  p.translate(0, p.height / 12);
  p.fill(theme.green400);
  p.rect(0, 0, p.width, p.height / 12);
  p.translate(0, p.height / 12);
  p.pop();
}
