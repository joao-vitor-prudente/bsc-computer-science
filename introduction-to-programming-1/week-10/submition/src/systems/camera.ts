import { constants } from "../constants";
import type { CameraState, PlayerState } from "../game-state";

export function updateCamera(camera: CameraState, player: PlayerState) {
  camera.position.x = Math.max(
    0,
    Math.min(player.position.x - constants.window.width / 2, 1500 - constants.window.width),
  );
}
