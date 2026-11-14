import { constants } from "../constants";
import type { GameState } from "../game-state";
import type { InputAction } from "../input-input";

export function updateInput(
    player: GameState["player"],
    actions: InputAction[],
  ) {
    for (const action of actions) {
      switch (action.type) {
        case "jump": {
          if (player.grounded) {
            player.speed.y = -constants.player.jumpSpeed;
            player.grounded = false;
          }
          break;
        }
      }
    }
  }