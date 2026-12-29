import p5 from "p5";

import { drawScore } from "./assets/hud/score";
import { drawPlayer } from "./assets/player";
import { drawCanion } from "./assets/scenary/canion";
import { drawCloud } from "./assets/scenary/cloud";
import { drawGround } from "./assets/scenary/ground";
import { drawMushroom } from "./assets/scenary/mushroom";
import { drawSky } from "./assets/scenary/sky";
import { drawSun } from "./assets/scenary/sun";
import { drawTree } from "./assets/scenary/tree";
import { constants } from "./constants";
import { cloneGameState, initialGameState, type GameState } from "./game-state";
import { initialInputState } from "./input-input";
import { updateAnimation } from "./systems/animation";
import { updateCamera } from "./systems/camera";
import { updateCollisions } from "./systems/collision";
import { updateDeath } from "./systems/death";
import { updateInput } from "./systems/input";
import { updatePlayerMovement } from "./systems/player-movement";
import { updatePlayerPhysics } from "./systems/player-physics";
import { Vec2 } from "./vec2";
import { drawMountain } from "./assets/scenary/mountain";
if (import.meta.hot) import.meta.hot.accept();

const gameState = cloneGameState(initialGameState);

const inputState = structuredClone(initialInputState);

function updateGame() {
  const actions = inputState.queue.splice(0);
  updateInput(gameState, actions);
  updatePlayerMovement(gameState.player, inputState.hold);
  updatePlayerPhysics(gameState.player);
  updateCollisions(gameState.player, gameState.entities);
  updateAnimation(gameState.player);
  updateCamera(gameState.camera, gameState.player);
  updateDeath(gameState);
}

setInterval(updateGame, 1000 * constants.gameTickInterval);

new p5((p: p5) => {
  p.setup = () => {
    constants.window.width = p.windowWidth - 50;
    constants.window.height = p.windowHeight - 50;
    p.createCanvas(constants.window.width, constants.window.height);
    p.noStroke();
  };

  p.draw = () => {
    drawLevel(p, gameState);
  };

  p.keyPressed = (event) => {
    if (!event) return;
    if (event.key === "a") inputState.hold.left = true;
    if (event.key === "d") inputState.hold.right = true;
    if (event.key === " ") inputState.queue.push({ type: "space" });
  };

  p.keyReleased = (event) => {
    if (!event) return;
    if (event.key === "a") inputState.hold.left = false;
    if (event.key === "d") inputState.hold.right = false;
  };
});

function drawLevel(p: p5, game: GameState) {
  drawSky(p);
  translate(p, new Vec2(70, 70), drawSun);

  for (const entity of game.entities) {
    switch (entity.kind) {
      case "cloud": {
        const position = entity.position.subtract(game.camera.position.scale(constants.cloudsParallaxIndex));
        translate(p, position, drawCloud);
        break;
      }
      case "mountain": {
        const position = entity.position.subtract(game.camera.position.scale(constants.mountainsParallaxIndex));
        translate(p, position, (p) => drawMountain(p, entity.size));
        break;
      }
      case "canion": {
        const position = entity.position.subtract(game.camera.position);
        const size = { height: p.height - entity.position.y, width: entity.width };
        translate(p, position, (p) => drawCanion(p, size));
        break;
      }
      case "ground": {
        const position = entity.position.subtract(game.camera.position);
        const size = { height: p.height - entity.position.y, width: entity.width };
        translate(p, position, (p) => drawGround(p, size));
        break;
      }
      case "tree": {
        const position = entity.position.subtract(game.camera.position);
        translate(p, position, (p) => drawTree(p, entity.trunkHeight));
        break;
      }
      case "mushroom": {
        const position = entity.position.subtract(game.camera.position);
        translate(p, position, drawMushroom);
        break;
      }
    }
  }
  translate(p, game.player.position.subtract(game.camera.position), (p) => {
    if (game.player.direction === "left") {
      p.translate(20, 0);
      p.scale(-1, 1);
    }
    drawPlayer(p, game.player.speed.x, game.player.animationProgress);
  });

  translate(p, new Vec2(constants.window.width - 60, 0), (p) => drawScore(p, game.player.score));
}

function translate(p: p5, position: Vec2, drawFn: (p: p5) => void) {
  p.push();
  p.translate(position.x, position.y);
  drawFn(p);
  p.pop();
}
