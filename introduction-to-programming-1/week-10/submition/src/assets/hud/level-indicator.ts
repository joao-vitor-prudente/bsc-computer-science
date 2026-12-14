import type p5 from "p5";

import type { Level } from "../../levels";

export function drawLevelIndicator(p: p5, levels: Level[], levelId: string) {
  const levelIndex = levels.findIndex((level) => level.id === levelId);
  if (levelIndex === -1) return;
  const level = levels[levelIndex];
  if (!level) return;

  p.fill("white");
  p.rect(0, 0, 200, 20);
  p.fill("black");
  p.textAlign(p.CENTER, p.CENTER);
  p.text(`Level ${levelIndex + 1} - ${level.title}`, 0, 0, 200, 20);
}
