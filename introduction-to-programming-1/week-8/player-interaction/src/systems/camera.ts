import { constants } from "../constants";
import type { GameState } from "../game-state";

export function updateCamera(state: GameState) {
  state.camera.positionX = Math.max(
    0,
    Math.min(
      state.player.position.x - constants.window.width / 2,
      1500 - constants.window.width,
    ),
  );
}
