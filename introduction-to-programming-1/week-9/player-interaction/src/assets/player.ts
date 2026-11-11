import type p5 from "p5";
import { theme } from "../theme";
import { constants } from "../constants";

export function drawPlayer(p: p5, speedX: number, animationProgress: number) {
  const speedFactor = Math.min(Math.abs(speedX) / constants.player.maxSpeed, 1);

  const angle =
    Math.cos(
      (animationProgress / constants.player.animationRange) * 2 * Math.PI,
    ) *
    (Math.PI / 6) *
    speedFactor;
  p.push();
  p.fill(theme.brown600);
  p.translate(10, -100);
  p.rotate(-angle);
  p.arc(0, 0, 16, 16, p.PI, 0, p.PIE);
  p.rect(-8, 0, 16, 15);
  p.fill(theme.skin200);
  p.quad(-6, 15, 6, 15, 4, 55, -4, 55);
  p.pop();

  p.fill(theme.brown400);
  p.rect(0, -55, 20, -55);
  p.fill(theme.brown600);
  p.rect(0, -50, 20, -5);

  p.push();
  p.fill(theme.sky950);
  p.translate(10, -50);
  p.rotate(-angle);
  p.quad(-8, 5, 8, 5, 6, 45, -6, 45);
  p.fill(theme.brown600);
  p.rect(-8, 45, 16, 5);
  p.pop();

  p.push();
  p.fill(theme.sky900);
  p.translate(10, -50);
  p.rotate(angle);
  p.quad(-8, 5, 8, 5, 6, 45, -6, 45);
  p.fill(theme.brown500);
  p.rect(-8, 45, 16, 5);
  p.pop();

  p.fill(theme.sky900);
  p.arc(10, -50, 20, 20, 0, p.PI, p.PIE);

  p.push();
  p.fill(theme.brown500);
  p.translate(10, -100);
  p.rotate(angle);
  p.arc(0, 0, 16, 16, p.PI, 0, p.PIE);
  p.rect(-8, 0, 16, 15);
  p.fill(theme.skin100);
  p.quad(-6, 15, 6, 15, 4, 55, -4, 55);
  p.pop();

  p.push();
  p.fill(theme.skin100);
  p.translate(10, -130);
  p.rect(-5, 10, 10, 10);
  p.circle(0, -5, 24);
  p.rect(-12, -5, 24, 10);
  p.circle(0, 5, 24);

  p.fill(theme.brown600);
  p.arc(0, -5, 24, 24, p.PI, 0, p.PIE);
  p.quad(-12, -5, 5, -5, 3, 0, -12, 10);
  p.fill(theme.skin100);
  p.ellipse(-2, 2, 7, 10);
  p.fill(theme.sky100);
  p.ellipse(10, 0, 4, 8);
  p.fill(theme.brown600);
  p.ellipse(11, 0, 2, 4);
  p.rect(12, 7, -3, 2);
  p.pop();
}
