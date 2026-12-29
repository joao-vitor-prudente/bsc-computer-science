import { constants } from "../constants";
import { cloneGameState, initialGameState, type GameState } from "../game-state";

export function updateDeath(state: GameState) {
  if (state.player.position.y > constants.window.height + constants.player.height) {
    const reset = cloneGameState(initialGameState);
    state.camera = reset.camera;
    state.entities = reset.entities;
    state.player = reset.player;
  }
}
