import type { Size, GameState, PlayerState } from "../game-state";
import type { Vec2 } from "../vec2";

function updateGroundCollisions(state: GameState) {
  state.player.grounded = false;

  for (const ground of state.grounds) {
    const currentOverlap = getOverlap(
      state.player.collider,
      translateColliderFromBottomLeft(
        state.player.position,
        state.player.collider,
      ),
      { width: ground.width, height: Infinity },
      ground.position,
    );
    const previousOverlap = getOverlap(
      state.player.collider,
      translateColliderFromBottomLeft(
        state.player.previousPosition,
        state.player.collider,
      ),
      { width: ground.width, height: Infinity },
      ground.position,
    );
    resolveCollision(state.player, currentOverlap, previousOverlap);
  }
}

function updateMushroomCollisions(state: GameState) {
  for (const [index, mushroom] of state.mushrooms.entries()) {
    const currentOverlap = getOverlap(
      state.player.collider,
      translateColliderFromBottomMiddle(
        state.player.position,
        state.player.collider,
      ),
      mushroom.collider,
      mushroom.position,
    );
    if (currentOverlap.x < 0 || currentOverlap.y < 0) continue;

    state.player.score++;
    state.mushrooms.splice(index, 1);
    break;
  }
}

export function updateCollisions(state: GameState) {
  updateGroundCollisions(state);
  updateMushroomCollisions(state);
}

function translateColliderFromBottomLeft(position: Vec2, collider: Size): Vec2 {
  return { x: position.x, y: position.y - collider.height };
}

function translateColliderFromBottomMiddle(
  position: Vec2,
  collider: Size,
): Vec2 {
  return {
    x: position.x + collider.width / 2,
    y: position.y - collider.height,
  };
}

function getOverlap(
  thisCollider: Size,
  thisPosition: Vec2,
  otherCollider: Size,
  otherPosition: Vec2,
): Vec2 {
  const overlapX =
    Math.min(
      thisPosition.x + thisCollider.width,
      otherPosition.x + otherCollider.width,
    ) - Math.max(thisPosition.x, otherPosition.x);

  const overlapY =
    Math.min(
      thisPosition.y + thisCollider.height,
      otherPosition.y + otherCollider.height,
    ) - Math.max(thisPosition.y, otherPosition.y);

  return { x: overlapX, y: overlapY };
}

function resolveCollision(
  playerState: PlayerState,
  currentOverlap: Vec2,
  previousOverlap: Vec2,
): void {
  const overlappingX = currentOverlap.x > 0;
  const overlappingY = currentOverlap.y > 0;

  // Came from above this slab (or was already standing on its top face).
  if (
    overlappingX &&
    currentOverlap.y >= 0 &&
    previousOverlap.y <= 0 &&
    playerState.speed.y >= 0
  ) {
    if (overlappingY) {
      playerState.position.y -= currentOverlap.y;
      playerState.speed.y = 0;
    }
    playerState.grounded = true;
    return;
  }

  if (!overlappingX || !overlappingY) return;

  if (previousOverlap.y > 0 || currentOverlap.x <= currentOverlap.y) {
    playerState.position.x -= currentOverlap.x * Math.sign(playerState.speed.x);
    playerState.speed.x = 0;
  } else {
    playerState.position.y -= currentOverlap.y * Math.sign(playerState.speed.y);
    playerState.speed.y = 0;
  }
}
