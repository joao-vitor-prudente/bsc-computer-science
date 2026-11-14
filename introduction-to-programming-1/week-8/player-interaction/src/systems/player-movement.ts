import { constants } from "../constants";
import type { GameState } from "../game-state";
import type { InputState } from "../input-input";

export function updatePlayerMovement(
  player: GameState["player"],
  input: InputState["hold"],
) {
  const movingLeft = input.left;
  const movingRight = input.right;

  // Direction
  if (movingLeft !== movingRight) {
    player.direction = movingLeft ? "left" : "right";
  }

  // Acceleration
  if (movingLeft || movingRight) {
    player.acceleration.x =
      (movingLeft ? -1 : 1) * constants.player.walkingAcceleration;
  } else {
    player.acceleration.x =
      -Math.sign(player.speed.x) * constants.player.stoppingAcceleration;
  }

  // Maximum speed
  if (movingLeft !== movingRight) {
    if (Math.abs(player.speed.x) >= constants.player.maxSpeed) {
      player.speed.x = Math.sign(player.speed.x) * constants.player.maxSpeed;

      if (Math.sign(player.acceleration.x) === Math.sign(player.speed.x)) {
        player.acceleration.x = 0;
      }
    }
  }

  // Velocity
  const nextSpeedX =
    player.speed.x + player.acceleration.x * constants.gameTickInterval;

  if (
    !movingLeft &&
    !movingRight &&
    player.speed.x !== 0 &&
    Math.sign(nextSpeedX) !== Math.sign(player.speed.x)
  ) {
    player.speed.x = 0;
    player.acceleration.x = 0;
  } else {
    player.speed.x = nextSpeedX;
  }
}
