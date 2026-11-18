import type p5 from "p5";

import type { Level } from "../../levels";
import { theme } from "../../theme";

export function drawStartScreen(p: p5, selectedLevelIndex: number, completedLevelIds: string[], levels: Level[]) {
  p.fill(theme.sky500);
  p.rect(0, 0, p.width, p.height);
  p.push();
  const levelBoxWidth = 200;
  p.translate(p.width / 2 - levelBoxWidth / 2 - selectedLevelIndex * levelBoxWidth, p.height / 2);
  for (const [index, level] of levels.entries()) {
    p.fill(theme.sky200);
    if (index === selectedLevelIndex) p.stroke(completedLevelIds.includes(level.id) ? theme.green500 : "black");
    p.rect(0, 0, levelBoxWidth, 100);
    p.noStroke();
    p.textAlign(p.CENTER, p.CENTER);
    p.fill("black");
    p.text(`Level ${index + 1}`, 0, 0, levelBoxWidth, 50);
    p.text(`${level.title}`, 0, 50, levelBoxWidth, 50);
    p.translate(levelBoxWidth, 0);
  }

  p.pop();
}
