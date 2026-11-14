import { constants } from "../constants";
import type { GameState } from "../game-state";

function isOverlappingCanyon(
  player: GameState["player"],
  canion: GameState["canions"][number],
): boolean {
  const left = canion.position.x;
  const right = left + constants.scenery.canionWidth;

  return (
    player.position.x + constants.player.width > left &&
    player.position.x < right
  );
}

export function resolveGroundCollision(state: GameState) {
  const { player } = state;

  const overCanion = state.canions.some((canion) =>
    isOverlappingCanyon(player, canion),
  );

  if (!overCanion && player.position.y >= constants.scenery.groundHeight) {
    player.position.y = constants.scenery.groundHeight;
    player.speed.y = 0;
    player.acceleration.y = 0;
    player.grounded = true;
  } else {
    player.grounded = false;
  }
}

export function resolveCanyonWallCollisions(state: GameState) {
  const { player } = state;

  if (player.position.y <= constants.scenery.groundHeight) {
    return;
  }

  const canion = state.canions.find((canion) =>
    isOverlappingCanyon(player, canion),
  );

  if (!canion) return;

  const left = canion.position.x;
  const right = left + constants.scenery.canionWidth;

  if (player.position.x < left && player.speed.x < 0) {
    player.position.x = left;
    player.speed.x = 0;
    player.acceleration.x = 0;
  }

  if (
    player.position.x + constants.player.width > right &&
    player.speed.x > 0
  ) {
    player.position.x = right - constants.player.width;
    player.speed.x = 0;
    player.acceleration.x = 0;
  }
}

export function updateCollisions(state: GameState) {
  resolveCanyonWallCollisions(state);
  resolveGroundCollision(state);
}
