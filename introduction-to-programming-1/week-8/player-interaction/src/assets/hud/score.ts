import type p5 from "p5";

export function drawScore(p: p5, score: number) {
  p.fill("white");
  p.rect(0, 0, 60, 20);
  p.fill("black");
  p.textAlign(p.CENTER, p.CENTER);
  p.text(`Score: ${score}`, 30, 10);
}
