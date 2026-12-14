import { constants } from "../constants";
import { type GameState, getInitialLevelState } from "../game-state";
import type { InputAction } from "../input-input";
import { levels } from "../levels";

export function updateInput(gameState: GameState, actions: InputAction[]) {
  switch (gameState.context) {
    case "start":
      updateInputOnStart(gameState, actions);
      break;
    case "level":
      if (gameState.player.isDead) updateInputOnDeath(gameState, actions);
      else updateInputOnLevel(gameState, actions);
      break;
  }
}

export function updateInputOnLevel(gameState: GameState, actions: InputAction[]) {
  if (gameState.context !== "level") return;
  for (const action of actions) {
    switch (action.type) {
      case "space": {
        if (gameState.player.grounded) {
          gameState.player.speed.y = -constants.player.jumpSpeed;
          gameState.player.grounded = false;
        }
        break;
      }
      case "escape": {
        const levelIndex = levels.findIndex((level) => level.id === gameState.level.id);
        const castedState = gameState as unknown as Extract<GameState, { context: "start" }>;
        castedState.context = "start";
        castedState.selectedLevelIndex = levelIndex;
      }
    }
  }
}

export function updateInputOnStart(gameState: GameState, actions: InputAction[]) {
  if (gameState.context !== "start") return;
  for (const action of actions) {
    switch (action.type) {
      case "left-arrow": {
        gameState.selectedLevelIndex = Math.max(0, gameState.selectedLevelIndex - 1);
        break;
      }
      case "right-arrow": {
        gameState.selectedLevelIndex = Math.min(levels.length - 1, gameState.selectedLevelIndex + 1);
        break;
      }
      case "enter": {
        const initialState = getInitialLevelState(levels[gameState.selectedLevelIndex]!);
        const castedState = gameState as unknown as Extract<GameState, { context: "level" }>;
        castedState.context = "level";
        castedState.camera = initialState.camera;
        castedState.player = initialState.player;
        castedState.level = initialState.level;
        return;
      }
    }
  }
}

export function updateInputOnDeath(gameState: GameState, actions: InputAction[]) {
  if (gameState.context !== "level") return;
  for (const action of actions) {
    switch (action.type) {
      case "enter": {
        const currentLevel = levels.find((level) => level.id === gameState.level.id);
        const initialState = getInitialLevelState(currentLevel!);
        gameState.context = "level";
        gameState.camera = initialState.camera;
        gameState.player = initialState.player;
        gameState.level = initialState.level;
        return;
      }
    }
  }
}
