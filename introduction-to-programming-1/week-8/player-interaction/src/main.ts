import p5 from "p5";
import { drawGround } from "./assets/scenary/ground";
import { drawSky } from "./assets/scenary/sky";
import { drawCloud } from "./assets/scenary/cloud";
import { drawSun } from "./assets/scenary/sun";
import { drawCanion } from "./assets/scenary/canion";
import { drawTree } from "./assets/scenary/tree";
import { drawMushroom } from "./assets/scenary/mushroom";
import { drawPlayer } from "./assets/player";
import { constants } from "./constants";
import { initialInputState } from "./input-input";
import { drawMushroomTooltip } from "./assets/hud/mushroom-tooltip";
import { drawScore } from "./assets/hud/score";
import { initialGameState } from "./game-state";
import type { Vec2 } from "./vec2";
import { updateInput } from "./systems/input";
import {
  isOverlappingMushroom,
  updateInteractions,
} from "./systems/interaction";
import { updatePlayerMovement } from "./systems/player-movement";
import { updatePlayerPhysics } from "./systems/player-physics";
import { updateCollisions } from "./systems/collision";
import { updateAnimation } from "./systems/animation";
import { isPlayerDead, resetGame } from "./systems/death";
if (import.meta.hot) import.meta.hot.accept();

let gameState = structuredClone(initialGameState);

let inputState = structuredClone(initialInputState);

function updateGame() {
  const actions = inputState.queue.splice(0);

  updateInput(gameState.player, actions);

  updateInteractions(gameState, actions);

  updatePlayerMovement(gameState.player, inputState.hold);

  updatePlayerPhysics(gameState.player);

  updateCollisions(gameState);

  updateAnimation(gameState);

  if (isPlayerDead(gameState)) {
    gameState = resetGame();
  }
}

setInterval(updateGame, 1000 * constants.gameTickInterval);

new p5((p: p5) => {
  p.setup = () => {
    p.createCanvas(constants.window.width, constants.window.height);
    p.noStroke();
  };

  p.draw = () => {
    drawSky(p);
    translate(p, { x: 70, y: 70 }, drawSun);
    translate(p, { x: 600, y: 50 }, drawCloud);
    translate(p, { x: 300, y: 190 }, drawCloud);
    translate(p, { x: 0, y: constants.scenery.groundHeight }, drawGround);

    gameState.canions.forEach(({ position }) =>
      translate(p, position, drawCanion),
    );
    gameState.trees.forEach(({ position, trunkHeight }) =>
      translate(p, position, (p) => drawTree(p, trunkHeight)),
    );
    gameState.mushrooms.forEach(({ position }) => {
      translate(p, position, drawMushroom);
      if (isOverlappingMushroom(gameState.player.position, position)) {
        translate(p, position, drawMushroomTooltip);
      }
    });

    p.push();
    p.translate(gameState.player.position.x, gameState.player.position.y);
    if (gameState.player.direction === "left") {
      p.translate(20, 0);
      p.scale(-1, 1);
    }
    drawPlayer(p, gameState.player.speed.x, gameState.player.animationProgress);
    p.pop();

    translate(p, { x: constants.window.width - 60, y: 0 }, (p) =>
      drawScore(p, gameState.player.score),
    );
  };

  p.keyPressed = (event) => {
    if (!event) return;
    if (event.key === "a") inputState.hold.left = true;
    if (event.key === "d") inputState.hold.right = true;
    if (event.key === " ") inputState.queue.push({ type: "jump" });
    if (event.key === "e") inputState.queue.push({ type: "eat" });
  };

  p.keyReleased = (event) => {
    if (!event) return;
    if (event.key === "a") inputState.hold.left = false;
    if (event.key === "d") inputState.hold.right = false;
  };

  function translate(p: p5, position: Vec2, drawFn: (p: p5) => void) {
    p.push();
    p.translate(position.x, position.y);
    drawFn(p);
    p.pop();
  }
});
