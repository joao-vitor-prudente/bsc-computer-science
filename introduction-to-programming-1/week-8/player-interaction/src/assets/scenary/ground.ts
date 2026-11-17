import type p5 from "p5";

import type { Size } from "../../game-state";
import { theme } from "../../theme";

export function drawGround(p: p5, size: Size) {
  p.fill(theme.green500);
  p.rect(0, 0, size.width, 32);
  p.fill(theme.brown500);
  p.rect(0, 32, size.width, size.height - 32);
}
