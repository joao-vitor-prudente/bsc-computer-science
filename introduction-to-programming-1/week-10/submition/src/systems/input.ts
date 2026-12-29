import { constants } from "../constants";
import { type GameState } from "../game-state";
import type { InputAction } from "../input-input";

export function updateInput(gameState: GameState, actions: InputAction[]) {
  for (const action of actions) {
    switch (action.type) {
      case "space": {
        if (gameState.player.grounded) {
          gameState.player.speed.y = -constants.player.jumpSpeed;
          gameState.player.grounded = false;
        }
        break;
      }
    }
  }
}
