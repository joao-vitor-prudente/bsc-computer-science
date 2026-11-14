import { constants } from "../constants";
import { initialGameState, type GameState } from "../game-state";

export function isPlayerDead(state: GameState): boolean {
  return state.player.position.y > constants.window.height + constants.player.height;
}

export function resetGame(): GameState {
  return structuredClone(initialGameState);
}
