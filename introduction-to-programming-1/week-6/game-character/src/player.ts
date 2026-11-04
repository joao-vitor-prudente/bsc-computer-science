import type p5 from "p5";
import { theme } from "./theme";

export function player(p: p5) {
  // left arm
  p.push();
  p.fill(theme.brown500);
  p.translate(-5, -100);
  p.arc(0, 0, 16, 16, p.PI, 0, p.PIE);
  p.rect(-8, 0, 16, 15);
  p.fill(theme.skin100);
  p.quad(-6, 15, 6, 15, 5, 25, -5, 25);
  p.translate(0, 25);
  p.circle(0, 0, 10);
  p.quad(5, 0, -5, 0, -4, 30, 4, 30);
  p.pop();

  // right arm
  p.push();
  p.fill(theme.brown500);
  p.translate(25, -100);
  p.arc(0, 0, 16, 16, p.PI, 0, p.PIE);
  p.rect(-8, 0, 16, 15);
  p.fill(theme.skin100);
  p.quad(-6, 15, 6, 15, 5, 25, -5, 25);
  p.translate(0, 25);
  p.circle(0, 0, 10);
  p.quad(5, 0, -5, 0, -4, 30, 4, 30);
  p.pop();

  // torso
  p.fill(theme.brown400);
  p.rect(-3, -55, 26, -55);
  p.fill(theme.brown600);
  p.rect(-3, -50, 26, -5);

  // pelvis
  p.fill(theme.sky950);
  p.rect(-3, -50, 26, 18);

  // left leg
  p.push();
  p.fill(theme.sky950);
  p.translate(5, -40);
  p.quad(-8, 0, 8, 0, 7, 20, -7, 20);
  p.translate(0, 20);
  p.circle(0, 0, 13);
  p.quad(-7, 0, 7, 0, 6, 25, -6, 25);
  p.fill(theme.brown600);
  p.rect(-8, 20, 16, 5);
  p.pop();

  // right leg
  p.push();
  p.fill(theme.sky900);
  p.translate(15, -40);
  p.quad(-8, 0, 8, 0, 7, 20, -7, 20);
  p.translate(0, 20);
  p.circle(0, 0, 13);
  p.quad(-7, 0, 7, 0, 6, 25, -6, 25);
  p.fill(theme.brown600);
  p.rect(-8, 20, 16, 5);
  p.pop();

  // neck/head
  p.push();
  p.fill(theme.skin100);
  p.translate(10, -130);
  p.rect(-5, 10, 10, 10);
  p.circle(0, -5, 24);
  p.rect(-12, -5, 24, 10);
  p.circle(0, 5, 24);

  // hair
  p.fill(theme.brown600);
  p.arc(0, -5, 24, 24, p.PI, 0, p.PIE);
  p.rect(-12, -5, 2, 10);
  p.rect(12, -5, -2, 10);

  // left eye
  p.fill(theme.sky100);
  p.ellipse(-5, 0, 4, 8);
  p.fill(theme.brown600);
  p.ellipse(-4, 0, 2, 4);

  // right eye
  p.fill(theme.sky100);
  p.ellipse(5, 0, 4, 8);
  p.fill(theme.brown600);
  p.ellipse(4, 0, 2, 4);

  // mouth
  p.rect(-3, 7, 6, 2);

  p.pop();
}
