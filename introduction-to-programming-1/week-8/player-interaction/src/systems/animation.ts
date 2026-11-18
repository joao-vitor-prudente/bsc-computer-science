import { constants } from "../constants";
import type { PlayerState } from "../game-state";

export function updateAnimation(player: PlayerState) {
  if (player.speed.x !== 0) {
    player.animationProgress =
      (player.animationProgress + constants.player.animationSpeed) % constants.player.animationRange;
  } else {
    player.animationProgress = 25;
  }
}
