import { constants } from "../constants";
import type { GameState } from "../game-state";
import type { InputAction } from "../input-input";
import type { Vec2 } from "../vec2";

export function updateInteractions(state: GameState, actions: InputAction[]) {
  for (const action of actions) {
    if (action.type !== "eat") continue;

    const index = state.mushrooms.findIndex(({ position }) =>
      isOverlappingMushroom(state.player.position, position),
    );

    if (index === -1) continue;

    state.player.score++;
    state.mushrooms.splice(index, 1);
  }
}

export function isOverlappingMushroom(
  playerPosition: Vec2,
  mushroomPosition: Vec2,
) {
  const playerLeft = playerPosition.x;
  const playerRight = playerLeft + constants.player.width;

  const mushroomLeft = mushroomPosition.x - constants.scenery.mushroomWidth / 2;

  const mushroomRight =
    mushroomPosition.x + constants.scenery.mushroomWidth / 2;

  return playerRight > mushroomLeft && playerLeft < mushroomRight;
}
