import p5 from "p5";

import { drawDeathScreen } from "./assets/hud/death-screen";
import { drawLevelIndicator } from "./assets/hud/level-indicator";
import { drawScore } from "./assets/hud/score";
import { drawStartScreen } from "./assets/hud/start-screen";
import { drawPlayer } from "./assets/player";
import { drawCanion } from "./assets/scenary/canion";
import { drawCloud } from "./assets/scenary/cloud";
import { drawGround } from "./assets/scenary/ground";
import { drawMushroom } from "./assets/scenary/mushroom";
import { drawSky } from "./assets/scenary/sky";
import { drawSun } from "./assets/scenary/sun";
import { drawTree } from "./assets/scenary/tree";
import { constants } from "./constants";
import { initialGameState, type LevelState } from "./game-state";
import { initialInputState } from "./input-input";
import { levels } from "./levels";
import { updateAnimation } from "./systems/animation";
import { updateCamera } from "./systems/camera";
import { updateCollisions } from "./systems/collision";
import { updateDeath } from "./systems/death";
import { updateInput } from "./systems/input";
import { updatePlayerMovement } from "./systems/player-movement";
import { updatePlayerPhysics } from "./systems/player-physics";
import type { Vec2 } from "./vec2";
if (import.meta.hot) import.meta.hot.accept();

const gameState = structuredClone(initialGameState);

const inputState = structuredClone(initialInputState);

function updateGame() {
  const actions = inputState.queue.splice(0);

  updateInput(gameState, actions);

  if (gameState.context !== "level") return;
  if (gameState.player.isDead) return;
  updatePlayerMovement(gameState.player, inputState.hold);

  updatePlayerPhysics(gameState.player);

  updateCollisions(gameState.player, gameState.level.entities);

  updateAnimation(gameState.player);

  updateCamera(gameState.camera, gameState.player);

  updateDeath(gameState.player);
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
    switch (gameState.context) {
      case "level":
        drawLevel(gameState);
        if (gameState.player.isDead) drawDeathScreen(p);
        break;
      case "start":
        drawStartScreen(p, gameState.selectedLevelIndex, gameState.completedLevels, levels);
        break;
    }
  };

  function drawLevel(level: LevelState) {
    drawSky(p);
    translate(p, { x: 70, y: 70 }, drawSun);
    translate(p, { x: 600, y: 50 }, drawCloud);
    translate(p, { x: 300, y: 190 }, drawCloud);

    p.push();
    p.translate(-level.camera.positionX, 0);
    for (const entity of level.level.entities) {
      switch (entity.kind) {
        case "canion": {
          const size = { height: p.height - entity.position.y, width: entity.width };
          translate(p, entity.position, (p) => drawCanion(p, size));
          break;
        }
        case "ground": {
          const size = { height: p.height - entity.position.y, width: entity.width };
          translate(p, entity.position, (p) => drawGround(p, size));
          break;
        }
        case "tree": {
          translate(p, entity.position, (p) => drawTree(p, entity.trunkHeight));
          break;
        }
        case "mushroom": {
          translate(p, entity.position, drawMushroom);
          break;
        }
      }
    }
    p.push();
    p.translate(level.player.position.x, level.player.position.y);
    if (level.player.direction === "left") {
      p.translate(20, 0);
      p.scale(-1, 1);
    }
    drawPlayer(p, level.player.speed.x, level.player.animationProgress);
    p.pop();

    p.pop();

    drawLevelIndicator(p, levels, level.level.id);
    translate(p, { x: constants.window.width - 60, y: 0 }, (p) => drawScore(p, level.player.score));
  }

  p.keyPressed = (event) => {
    if (!event) return;
    if (event.key === "a") inputState.hold.left = true;
    if (event.key === "d") inputState.hold.right = true;
    if (event.key === " ") inputState.queue.push({ type: "space" });
    if (event.key === "ArrowLeft") inputState.queue.push({ type: "left-arrow" });
    if (event.key === "ArrowRight") inputState.queue.push({ type: "right-arrow" });
    if (event.key === "Enter") inputState.queue.push({ type: "enter" });
    if (event.key === "Escape") inputState.queue.push({ type: "escape" });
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
