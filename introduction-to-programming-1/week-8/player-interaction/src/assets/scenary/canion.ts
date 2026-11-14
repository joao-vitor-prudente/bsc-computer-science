import type p5 from "p5";
import { theme } from "../../theme";
import type { Size } from "../../game-state";
import { constants } from "../../constants";

export function drawCanion(p: p5, size: Size) {
  p.push();
  p.scale(
    size.width / 90,
    size.height / (constants.window.height - constants.scenery.groundHeight),
  );
  p.fill(theme.stone600);
  p.rect(0, 0, 90, p.height);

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
