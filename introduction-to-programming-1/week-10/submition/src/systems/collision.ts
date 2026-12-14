import type { Entity, GroundState, MushroomState, PlayerState, Size } from "../game-state";
import type { Vec2 } from "../vec2";

function updateGroundCollision(ground: GroundState, player: PlayerState) {
  const currentOverlap = getOverlap(
    player.collider,
    translateColliderFromBottomLeft(player.position, player.collider),
    { width: ground.width, height: Infinity },
    ground.position,
  );
  const previousOverlap = getOverlap(
    player.collider,
    translateColliderFromBottomLeft(player.previousPosition, player.collider),
    { width: ground.width, height: Infinity },
    ground.position,
  );
  resolveCollision(player, currentOverlap, previousOverlap);
}

function updateMushroomCollision(mushroom: MushroomState, player: PlayerState) {
  const currentOverlap = getOverlap(
    player.collider,
    translateColliderFromBottomMiddle(player.position, player.collider),
    mushroom.collider,
    mushroom.position,
  );
  if (currentOverlap.x < 0 || currentOverlap.y < 0) return false;

  player.score++;
  return true;
}

export function updateCollisions(player: PlayerState, entities: Entity[]) {
  player.grounded = false;
  const entitiesToDelete = [];
  for (const [index, entity] of entities.entries()) {
    switch (entity.kind) {
      case "ground": {
        updateGroundCollision(entity, player);
        break;
      }
      case "mushroom": {
        const shouldDelete = updateMushroomCollision(entity, player);
        if (shouldDelete) entitiesToDelete.push(index);
        break;
      }
    }
  }
  for (const index of entitiesToDelete) {
    entities.splice(index, 1);
  }
}

function translateColliderFromBottomLeft(position: Vec2, collider: Size): Vec2 {
  return { x: position.x, y: position.y - collider.height };
}

function translateColliderFromBottomMiddle(position: Vec2, collider: Size): Vec2 {
  return {
    x: position.x + collider.width / 2,
    y: position.y - collider.height,
  };
}

function getOverlap(thisCollider: Size, thisPosition: Vec2, otherCollider: Size, otherPosition: Vec2): Vec2 {
  const overlapX =
    Math.min(thisPosition.x + thisCollider.width, otherPosition.x + otherCollider.width) -
    Math.max(thisPosition.x, otherPosition.x);

  const overlapY =
    Math.min(thisPosition.y + thisCollider.height, otherPosition.y + otherCollider.height) -
    Math.max(thisPosition.y, otherPosition.y);

  return { x: overlapX, y: overlapY };
}

function resolveCollision(playerState: PlayerState, currentOverlap: Vec2, previousOverlap: Vec2): void {
  const overlappingX = currentOverlap.x > 0;
  const overlappingY = currentOverlap.y > 0;

  // Came from above this slab (or was already standing on its top face).
  if (overlappingX && currentOverlap.y >= 0 && previousOverlap.y <= 0 && playerState.speed.y >= 0) {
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
