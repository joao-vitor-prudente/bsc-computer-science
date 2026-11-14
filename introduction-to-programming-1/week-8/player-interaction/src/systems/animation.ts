import { constants } from "../constants";
import type { GameState } from "../game-state";

export function updateAnimation(state: GameState) {
  const { player } = state;

  if (player.speed.x !== 0) {
    player.animationProgress =
      (player.animationProgress + constants.player.animationSpeed) %
      constants.player.animationRange;
  } else {
    player.animationProgress = 25;
  }
}
