import p5 from "p5";
import { distributeAlongAxis } from "./distribute-along-axis";
import { sky, cloud, coin, ground, mountain, tree } from "./scenery";
import { player } from "./player";

const state = { playerX: 50, playerY: 0 };

new p5((p: p5) => {
  let scenery: p5.Graphics;
  p.setup = () => {
    p.createCanvas(p.windowWidth - 5, p.windowHeight - 5);
    p.noStroke();

    scenery = p.createGraphics(p.width, p.height);

    scenery.push();
    scenery.noStroke();
    sky(scenery);
    distributeAlongAxis(scenery, cloud, {
      axis: "x",
      delta: { main: scenery.width, cross: (2 * scenery.height) / 4 },
      spacingRange: { min: 100, max: 200 },
    });
    distributeAlongAxis(scenery, (p) => ground(p, 0, p.random(50, 400)), {
      axis: "x",
      delta: { main: scenery.width, cross: 0 },
      spacingRange: { min: 50, max: 100 },
    });
    scenery.translate(0, (3 * scenery.height) / 4);
    distributeAlongAxis(scenery, mountain, {
      axis: "x",
      delta: { main: scenery.width, cross: 0 },
      spacingRange: { min: 10, max: 1000 },
      widthScalerRange: { min: 1, max: 5 },
      heightScalerRange: { min: 1, max: 3 },
    });
    distributeAlongAxis(scenery, (p) => tree(p, p.random(50, 200)), {
      axis: "x",
      delta: { main: scenery.width, cross: 0 },
      spacingRange: { min: 10, max: 100 },
      scalerRange: { min: 1, max: 2 },
    });
    scenery.translate(0, -scenery.height / 4);
    distributeAlongAxis(scenery, coin, {
      axis: "x",
      delta: { main: scenery.width, cross: 100 },
      spacingRange: { min: 100, max: 1000 },
    });

    scenery.pop();

    state.playerY = (3 * p.height) / 4;
  };

  p.draw = () => {
    p.image(scenery, 0, 0);
    p.push();
    p.translate(state.playerX, state.playerY);
    player(p);
    p.pop();
  };

  p.mouseClicked = () => {
    state.playerX = p.mouseX;
  };
});
