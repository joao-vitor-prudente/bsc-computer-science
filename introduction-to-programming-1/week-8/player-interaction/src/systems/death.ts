import { constants } from "../constants";
import { type GameState, getInitialLevelState, type PlayerState } from "../game-state";
import { levels } from "../levels";

export function updateDeath(player: PlayerState) {
  if (player.position.y > constants.window.height + constants.player.height) player.isDead = true;
}

export function resetLevel(state: GameState) {
  if (state.context !== "level") return;
  const currentLevelData = levels.find((level) => level.id === state.level.id);
  if (!currentLevelData) throw new Error(`missing level ${state.level.id}`);
  const initialState = getInitialLevelState(currentLevelData);
  state.camera = structuredClone(initialState.camera);
  state.level = structuredClone(initialState.level);
  state.player = structuredClone(initialState.player);
}
