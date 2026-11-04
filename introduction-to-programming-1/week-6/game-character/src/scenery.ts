import type p5 from "p5";
import { theme } from "./theme";
import { distributeAlongAxis } from "./distribute-along-axis";

export function sky(p: p5) {
  p.push();
  p.fill(theme.sky400);
  p.rect(0, 0, p.width, p.height / 4);
  p.translate(0, p.height / 4);
  p.fill(theme.sky500);
  p.rect(0, 0, p.width, p.height / 4);
  p.translate(0, p.height / 4);
  p.fill(theme.sky600);
  p.rect(0, 0, p.width, p.height / 4);
  p.translate(0, p.height / 4);

  p.push();
  p.beginClip();
  p.rect(0, 0, p.width, p.height / 4);
  p.endClip();

  p.fill(theme.brown500);
  p.rect(0, 0, p.width, p.height / 4);

  distributeAlongAxis(p, sediment, {
    axis: "y",
    delta: { main: p.height / 4, cross: 0 },
    spacingRange: { min: 10, max: 100 },
    widthScalerRange: { min: p.width / 10, max: p.width / 10 },
    heightScalerRange: { min: 1, max: 10 },
  });
  distributeAlongAxis(p, pebble, {
    axis: "x",
    delta: { main: p.width, cross: p.height / 4 },
    spacingRange: { min: 10, max: 100 },
    widthScalerRange: { min: 4, max: 6 },
    heightScalerRange: { min: 2, max: 3 },
  });
  p.fill(0, 0, 0, 100);
  p.rect(0, 0, p.width, p.height / 4);
  p.pop();
  p.pop();
}

export function ground(p: p5, xStart: number, xEnd: number) {
  const dx = xEnd - xStart;

  p.push();
  p.translate(xStart, (3 * p.height) / 4);

  // grass
  p.push();
  p.beginClip();
  p.rect(-2, 0, dx + 4, 30);
  p.endClip();
  p.fill(theme.green500);
  p.rect(-2, 0, dx + 4, 30);
  distributeAlongAxis(p, bladeOfGrass, {
    axis: "x",
    delta: { main: dx, cross: 0 },
    spacingRange: { min: 1, max: 25 },
    widthScalerRange: { min: 1, max: 6 },
  });
  p.pop();

  // dirt
  const dy = (3 * p.height) / 4 - 30;
  p.push();
  p.fill(theme.brown500);
  p.beginClip();
  p.rect(0, 30, dx, dy);
  p.endClip();
  p.rect(0, 30, dx, dy);
  distributeAlongAxis(p, sediment, {
    axis: "y",
    delta: { main: dy, cross: 0 },
    spacingRange: { min: 10, max: 100 },
    widthScalerRange: { min: dx / 10, max: dx / 10 },
    heightScalerRange: { min: 1, max: 10 },
  });
  distributeAlongAxis(p, pebble, {
    axis: "x",
    delta: { main: dx, cross: dy },
    spacingRange: { min: 10, max: 100 },
    widthScalerRange: { min: 4, max: 6 },
    heightScalerRange: { min: 2, max: 3 },
  });
  p.stroke(0, 0, 0, 120);
  p.strokeWeight(6);
  p.line(0, 0, 0, dy);
  p.line(dx, 0, dx, dy);
  p.pop();

  p.pop();
  return xEnd - xStart;
}

function bladeOfGrass(p: p5) {
  p.fill(p.random() > 0.5 ? theme.green400 : theme.green600);
  p.rect(0, 0, 10, 30);
}

function sediment(p: p5) {
  p.fill(p.random() > 0.5 ? theme.brown400 : theme.brown600);
  p.rect(0, 0, 10, 10);
}

function pebble(p: p5) {
  p.fill(0, 0, 0, 50);
  p.ellipse(0, 0, 10, 10);
  p.push();
  p.beginClip();
  p.ellipse(0, 0, 10, 10);
  p.endClip();

  p.fill(theme.stone600);
  p.ellipse(0, 0, 10, 10);
  p.fill(theme.stone500);
  p.ellipse(-2, -2, 7, 7);

  p.pop();
}

export function cloud(p: p5) {
  p.fill(theme.sky200);
  p.rect(25, 40, 50, 11);
  p.fill(theme.sky200);
  p.circle(74, 34, 34);
  p.fill(theme.sky100);
  p.circle(50, 25, 50);
  p.fill(theme.sky50);
  p.circle(25, 31, 40);
  return 75;
}

export function tree(p: p5, trunkHeight: number) {
  p.fill(theme.brown500);
  p.rect(40, 0, 20, -trunkHeight);
  p.fill(theme.brown400);
  p.triangle(40, -trunkHeight + 30, 40, 0, 55, 0);
  p.fill(theme.brown600);
  p.triangle(40, -trunkHeight, 60, -20, 60, -trunkHeight);
  const foliageY = -50 - trunkHeight;
  p.fill(theme.brown600);
  p.rect(25, foliageY + 40, 50, 11);
  p.fill(theme.green600);
  p.circle(74, foliageY + 34, 34);
  p.fill(theme.green500);
  p.circle(50, foliageY + 25, 50);
  p.fill(theme.green400);
  p.circle(25, foliageY + 31, 40);
  return 75;
}

export function coin(p: p5) {
  p.fill(theme.yellow500);
  p.strokeWeight(4);
  p.stroke(theme.yellow400);
  p.circle(0, 0, 20);
}

export function mountain(p: p5) {
  p.push();
  p.fill(theme.stone500);
  p.triangle(0, 0, 50, -150, 100, 0);
  p.fill(theme.stone400);
  p.triangle(0, 0, 50, -150, 30, 0);
  p.fill(theme.stone600);
  p.triangle(70, 0, 50, -150, 100, 0);
  p.translate(40, -120);
  p.scale(0.2);
  p.fill(theme.sky100);
  p.triangle(0, 0, 50, -150, 100, 0);
  p.fill(theme.sky50);
  p.triangle(0, 0, 50, -150, 30, 0);
  p.fill(theme.sky200);
  p.triangle(70, 0, 50, -150, 100, 0);
  p.pop();
  return 50;
}
