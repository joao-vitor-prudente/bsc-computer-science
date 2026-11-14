import type p5 from "p5";
import { constants } from "../../constants";

export function drawMushroomTooltip(p: p5) {
  p.push();
  p.translate(-constants.scenery.mushroomWidth*3/4, 10);
  p.fill("white");
  p.rect(0, 0, 100, 20);
  p.fill("black");
  p.textAlign(p.CENTER, p.CENTER);
  p.text("Press E to eat", 50, 10);
  p.pop();
}
