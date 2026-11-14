import { constants } from "../constants";
import type { GameState } from "../game-state";

export function updatePlayerPhysics(player: GameState["player"]) {
  player.acceleration.y = player.grounded
    ? 0
    : constants.player.gravityAcceleration;

  if (player.grounded) {
    player.speed.y = 0;
  }

  player.speed.y += player.acceleration.y * constants.gameTickInterval;

  player.previousPosition.x = player.position.x;
  player.previousPosition.y = player.position.y;

  player.position.x +=
    player.speed.x * constants.gameTickInterval * constants.pixelsPerMeter;

  player.position.y +=
    player.speed.y * constants.gameTickInterval * constants.pixelsPerMeter;
}
