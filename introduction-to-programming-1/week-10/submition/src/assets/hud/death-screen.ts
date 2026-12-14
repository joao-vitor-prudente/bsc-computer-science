import type p5 from "p5";

import { theme } from "../../theme";

export function drawDeathScreen(p: p5) {
  p.push();
  p.fill(0, 0, 0, 100);
  p.rect(0, 0, p.width, p.height);
  p.translate(p.width / 2 - 100, p.height / 2 - 50);
  p.fill(theme.sky200);
  p.rect(0, 0, 200, 100);
  p.fill(theme.red500);
  p.textAlign(p.CENTER, p.CENTER);
  p.text("You died!", 0, 0, 200, 50);
  p.fill("black");
  p.text("Press Enter to respawn", 0, 50, 200, 50);
  p.pop();
}
