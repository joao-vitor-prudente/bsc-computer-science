// src/assets/hud/score.ts
// ORIGINALITY STATEMENT: I wrote all the code in this section independently, without assistance.
function drawScore(p, score) {
  p.fill("white");
  p.rect(0, 0, 60, 20);
  p.fill("black");
  p.textAlign(p.CENTER, p.CENTER);
  p.text(`Score: ${score}`, 30, 10);
}

// src/constants.ts
// ORIGINALITY STATEMENT: I wrote all the code in this section independently, without assistance.
var constants2 = {
  gameTickInterval: 0.05,
  pixelsPerMeter: 64,
  window: {
    width: 0,
    height: 0,
  },
  player: {
    height: 150,
    width: 20,
    walkingAcceleration: 10,
    maxSpeed: 3,
    jumpSpeed: 6,
    gravityAcceleration: 10,
    animationRange: 100,
    animationSpeed: 5,
    stoppingAcceleration: 10,
  },
  mountainsParallaxIndex: 0.3,
  cloudsParallaxIndex: 0.1,
};

// src/theme.ts
// ORIGINALITY STATEMENT: I wrote all the code in this section independently, without assistance.
var theme = {
  green400: "#4ade80",
  green500: "#22c55e",
  green600: "#16a34a",
  sky50: "#f0f9ff",
  sky100: "#e0f2fe",
  sky200: "#bae6fd",
  sky400: "#38bdf8",
  sky500: "#0ea5e9",
  sky600: "#0284c7",
  sky900: "#1e3a8a",
  sky950: "#172554",
  yellow400: "#facc15",
  yellow500: "#eab308",
  yellow600: "#ca8a04",
  stone400: "#a8a29e",
  stone500: "#78716c",
  stone600: "#57534e",
  brown400: "#9A5B36",
  brown500: "#804522",
  brown600: "#633319",
  red400: "#f87171",
  red500: "#ef4444",
  red600: "#dc2626",
  skin100: "#e8beac",
  skin200: "#cca595",
};

// src/assets/player.ts
// ORIGINALITY STATEMENT: I wrote all the code in this section independently, without assistance.
function drawPlayer(p, speedX, animationProgress) {
  const speedFactor = Math.min(Math.abs(speedX) / constants2.player.maxSpeed, 1);
  const angle =
    Math.cos((animationProgress / constants2.player.animationRange) * 2 * Math.PI) * (Math.PI / 6) * speedFactor;
  p.push();
  p.fill(theme.brown600);
  p.translate(10, -100);
  p.rotate(-angle);
  p.arc(0, 0, 16, 16, p.PI, 0, p.PIE);
  p.rect(-8, 0, 16, 15);
  p.fill(theme.skin200);
  p.quad(-6, 15, 6, 15, 4, 55, -4, 55);
  p.pop();
  p.fill(theme.brown400);
  p.rect(0, -55, 20, -55);
  p.fill(theme.brown600);
  p.rect(0, -50, 20, -5);
  p.push();
  p.fill(theme.sky950);
  p.translate(10, -50);
  p.rotate(-angle);
  p.quad(-8, 5, 8, 5, 6, 45, -6, 45);
  p.fill(theme.brown600);
  p.rect(-8, 45, 16, 5);
  p.pop();
  p.push();
  p.fill(theme.sky900);
  p.translate(10, -50);
  p.rotate(angle);
  p.quad(-8, 5, 8, 5, 6, 45, -6, 45);
  p.fill(theme.brown500);
  p.rect(-8, 45, 16, 5);
  p.pop();
  p.fill(theme.sky900);
  p.arc(10, -50, 20, 20, 0, p.PI, p.PIE);
  p.push();
  p.fill(theme.brown500);
  p.translate(10, -100);
  p.rotate(angle);
  p.arc(0, 0, 16, 16, p.PI, 0, p.PIE);
  p.rect(-8, 0, 16, 15);
  p.fill(theme.skin100);
  p.quad(-6, 15, 6, 15, 4, 55, -4, 55);
  p.pop();
  p.push();
  p.fill(theme.skin100);
  p.translate(10, -130);
  p.rect(-5, 10, 10, 10);
  p.circle(0, -5, 24);
  p.rect(-12, -5, 24, 10);
  p.circle(0, 5, 24);
  p.fill(theme.brown600);
  p.arc(0, -5, 24, 24, p.PI, 0, p.PIE);
  p.quad(-12, -5, 5, -5, 3, 0, -12, 10);
  p.fill(theme.skin100);
  p.ellipse(-2, 2, 7, 10);
  p.fill(theme.sky100);
  p.ellipse(10, 0, 4, 8);
  p.fill(theme.brown600);
  p.ellipse(11, 0, 2, 4);
  p.rect(12, 7, -3, 2);
  p.pop();
}

// src/assets/scenary/canion.ts
// ORIGINALITY STATEMENT: I wrote all the code in this section independently, without assistance.
function drawCanion(p, size) {
  p.push();
  p.scale(size.width / 90, size.height / 144);
  p.fill(theme.stone600);
  p.rect(0, 0, 90, p.height);
  p.fill(theme.stone500);
  p.beginShape();
  p.vertex(0, 0);
  p.vertex(10, 10 + p.height / 8);
  p.vertex(0, p.height / 4);
  p.vertex(90, p.height / 4);
  p.vertex(80, -10 + p.height / 8);
  p.vertex(90, 0);
  p.endShape();
  p.fill(theme.stone600);
  p.beginShape();
  p.vertex(35, 0);
  p.vertex(40, -10 + p.height / 8);
  p.vertex(30, p.height / 4);
  p.vertex(60, p.height / 4);
  p.vertex(55, 20 + p.height / 8);
  p.vertex(65, 0);
  p.endShape();
  p.fill(theme.stone400);
  p.beginShape();
  p.vertex(65, 0);
  p.vertex(55, 20 + p.height / 8);
  p.vertex(60, p.height / 4);
  p.vertex(90, p.height / 4);
  p.vertex(80, -10 + p.height / 8);
  p.vertex(90, 0);
  p.endShape();
  p.pop();
}

// src/assets/scenary/cloud.ts
// ORIGINALITY STATEMENT: I wrote all the code in this section independently, without assistance.
function drawCloud(p) {
  p.fill(theme.sky200);
  p.rect(25, 40, 50, 11);
  p.fill(theme.sky200);
  p.circle(74, 34, 34);
  p.fill(theme.sky100);
  p.circle(50, 25, 50);
  p.fill(theme.sky50);
  p.circle(25, 31, 40);
}

// src/assets/scenary/ground.ts
// ORIGINALITY STATEMENT: I wrote all the code in this section independently, without assistance.
function drawGround(p, size) {
  p.fill(theme.green500);
  p.rect(0, 0, size.width, 32);
  p.fill(theme.brown500);
  p.rect(0, 32, size.width, size.height - 32);
}

// src/assets/scenary/mushroom.ts
// ORIGINALITY STATEMENT: I wrote all the code in this section independently, without assistance.
function drawMushroom(p) {
  p.fill(theme.brown600);
  p.rect(-5, -20, 10, 20);
  p.push();
  p.beginClip();
  p.arc(0, -20, 40, 60, p.PI, p.TWO_PI, p.CHORD);
  p.endClip();
  p.fill(theme.red600);
  p.arc(0, -20, 40, 60, p.PI, p.TWO_PI, p.PIE);
  p.fill(theme.red500);
  p.circle(-10, -40, 35);
  p.fill(theme.red400);
  p.circle(-15, -45, 25);
  p.pop();
}

// src/assets/scenary/sky.ts
// ORIGINALITY STATEMENT: I wrote all the code in this section independently, without assistance.
function drawSky(p) {
  p.push();
  p.fill(theme.sky400);
  p.rect(0, 0, p.width, p.height / 3);
  p.translate(0, p.height / 3);
  p.fill(theme.sky500);
  p.rect(0, 0, p.width, p.height / 3);
  p.translate(0, p.height / 3);
  p.fill(theme.sky600);
  p.rect(0, 0, p.width, p.height / 3);
  p.translate(0, p.height / 3);
  p.pop();
}

// src/assets/scenary/sun.ts
// ORIGINALITY STATEMENT: I wrote all the code in this section independently, without assistance.
function drawSun(p) {
  p.push();
  p.beginClip();
  p.circle(0, 0, 50);
  p.endClip();
  p.fill(theme.yellow500);
  p.circle(0, 0, 50);
  p.fill(theme.yellow400);
  p.circle(5, 5, 50);
  p.pop();
  p.stroke(theme.yellow400);
  p.strokeWeight(4);
  for (const _ of Array.from({ length: 8 })) {
    p.line(40, 0, 50, 0);
    p.rotate(p.TWO_PI / 8);
  }
  p.noStroke();
}

// src/assets/scenary/tree.ts
// ORIGINALITY STATEMENT: I wrote all the code in this section independently, without assistance.
function drawTree(p, trunkHeight) {
  p.push();
  p.fill(theme.brown500);
  p.rect(40, 0, 20, -trunkHeight);
  p.fill(theme.brown400);
  p.triangle(40, -trunkHeight + 30, 40, 0, 55, 0);
  p.fill(theme.brown600);
  p.triangle(40, -trunkHeight, 60, -20, 60, -trunkHeight);
  p.translate(0, -50 - trunkHeight);
  p.fill(theme.brown600);
  p.rect(25, 40, 50, 11);
  p.fill(theme.green600);
  p.circle(74, 34, 34);
  p.fill(theme.green500);
  p.circle(50, 25, 50);
  p.fill(theme.green400);
  p.circle(25, 31, 40);
  p.pop();
}

// src/vec2.ts
// ORIGINALITY STATEMENT: I wrote all the code in this section independently, without assistance.
class Vec2 {
  x;
  y;
  static zero() {
    return new Vec2(0, 0);
  }
  constructor(x, y) {
    this.x = x;
    this.y = y;
  }
  add(other) {
    return new Vec2(this.x + other.x, this.y + other.y);
  }
  subtract(other) {
    return new Vec2(this.x - other.x, this.y - other.y);
  }
  multiply(other) {
    return new Vec2(this.x * other.x, this.y * other.y);
  }
  scale(scaler) {
    return new Vec2(this.x * scaler, this.y * scaler);
  }
  clone() {
    return new Vec2(this.x, this.y);
  }
}

// src/game-state.ts
// ORIGINALITY STATEMENT: I wrote all the code in this section independently, without assistance.
var initialGameState = {
  entities: [
    { kind: "cloud", position: new Vec2(600, 50) },
    { kind: "cloud", position: new Vec2(300, 190) },
    { kind: "mountain", position: new Vec2(600, 500), size: { width: 500, height: 250 } },
    { kind: "ground", position: new Vec2(-10, 0), width: 10 },
    { kind: "ground", position: new Vec2(0, 500), width: 300 },
    { kind: "canion", position: new Vec2(300, 500), width: 200 },
    { kind: "ground", position: new Vec2(500, 500), width: 1000 },
    { kind: "tree", position: new Vec2(800, 500), trunkHeight: 100 },
    { kind: "ground", position: new Vec2(1500, 0), width: 10 },
    { kind: "mushroom", position: new Vec2(600, 500), collider: { width: 60, height: 80 } },
    { kind: "mushroom", position: new Vec2(800, 500), collider: { width: 60, height: 80 } },
  ],
  camera: { position: Vec2.zero() },
  player: {
    animationProgress: 25,
    score: 0,
    position: new Vec2(100, 0),
    previousPosition: new Vec2(100, 0),
    direction: "right",
    speed: Vec2.zero(),
    acceleration: Vec2.zero(),
    grounded: false,
    collider: { width: constants2.player.width, height: constants2.player.height },
  },
};
function cloneGameState(state) {
  return {
    camera: { position: state.camera.position.clone() },
    player: {
      ...state.player,
      position: state.player.position.clone(),
      previousPosition: state.player.previousPosition.clone(),
      speed: state.player.speed.clone(),
      acceleration: state.player.acceleration.clone(),
      collider: { ...state.player.collider },
    },
    entities: state.entities.map((entity) => {
      switch (entity.kind) {
        case "canion":
        case "cloud":
        case "ground":
        case "mountain":
        case "tree":
          return { ...entity, position: entity.position.clone() };
        case "mushroom":
          return { ...entity, position: entity.position.clone(), collider: { ...entity.collider } };
      }
    }),
  };
}

// src/input-input.ts
// ORIGINALITY STATEMENT: I wrote all the code in this section independently, without assistance.
var initialInputState = {
  hold: { left: false, right: false },
  queue: [],
};

// src/systems/animation.ts
// ORIGINALITY STATEMENT: I wrote all the code in this section independently, without assistance.
function updateAnimation(player) {
  if (player.speed.x !== 0) {
    player.animationProgress =
      (player.animationProgress + constants2.player.animationSpeed) % constants2.player.animationRange;
  } else {
    player.animationProgress = 25;
  }
}

// src/systems/camera.ts
// ORIGINALITY STATEMENT: I wrote all the code in this section independently, without assistance.
function updateCamera(camera, player) {
  camera.position.x = Math.max(
    0,
    Math.min(player.position.x - constants2.window.width / 2, 1500 - constants2.window.width),
  );
}

// src/systems/collision.ts
// ORIGINALITY STATEMENT: I had assistance from ChatGPT to debug the overlap calculations and collision resolution.
function updateGroundCollision(ground, player) {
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
function updateMushroomCollision(mushroom, player) {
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
function updateCollisions(player, entities) {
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
function translateColliderFromBottomLeft(position, collider) {
  return new Vec2(position.x, position.y - collider.height);
}
function translateColliderFromBottomMiddle(position, collider) {
  return new Vec2(position.x + collider.width / 2, position.y - collider.height);
}
function getOverlap(thisCollider, thisPosition, otherCollider, otherPosition) {
  const overlapX =
    Math.min(thisPosition.x + thisCollider.width, otherPosition.x + otherCollider.width) -
    Math.max(thisPosition.x, otherPosition.x);
  const overlapY =
    Math.min(thisPosition.y + thisCollider.height, otherPosition.y + otherCollider.height) -
    Math.max(thisPosition.y, otherPosition.y);
  return new Vec2(overlapX, overlapY);
}
function resolveCollision(playerState, currentOverlap, previousOverlap) {
  const overlappingX = currentOverlap.x > 0;
  const overlappingY = currentOverlap.y > 0;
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

// src/systems/death.ts
// ORIGINALITY STATEMENT: I wrote all the code in this section independently, without assistance.
function updateDeath(state) {
  if (state.player.position.y > constants2.window.height + constants2.player.height) {
    const reset = cloneGameState(initialGameState);
    state.camera = reset.camera;
    state.entities = reset.entities;
    state.player = reset.player;
  }
}

// src/systems/input.ts
// ORIGINALITY STATEMENT: I wrote all the code in this section independently, without assistance.
function updateInput(gameState, actions) {
  for (const action of actions) {
    switch (action.type) {
      case "space": {
        if (gameState.player.grounded) {
          gameState.player.speed.y = -constants2.player.jumpSpeed;
          gameState.player.grounded = false;
        }
        break;
      }
    }
  }
}

// src/systems/player-movement.ts
// ORIGINALITY STATEMENT: I had assistance from ChatGPT to debug the movement calculations.
function updatePlayerMovement(player, input) {
  const movingLeft = input.left;
  const movingRight = input.right;
  if (movingLeft !== movingRight) {
    player.direction = movingLeft ? "left" : "right";
  }
  if (movingLeft || movingRight) {
    player.acceleration.x = (movingLeft ? -1 : 1) * constants2.player.walkingAcceleration;
  } else {
    player.acceleration.x = -Math.sign(player.speed.x) * constants2.player.stoppingAcceleration;
  }
  if (movingLeft !== movingRight) {
    if (Math.abs(player.speed.x) >= constants2.player.maxSpeed) {
      player.speed.x = Math.sign(player.speed.x) * constants2.player.maxSpeed;
      if (Math.sign(player.acceleration.x) === Math.sign(player.speed.x)) {
        player.acceleration.x = 0;
      }
    }
  }
  const nextSpeedX = player.speed.x + player.acceleration.x * constants2.gameTickInterval;
  if (!movingLeft && !movingRight && player.speed.x !== 0 && Math.sign(nextSpeedX) !== Math.sign(player.speed.x)) {
    player.speed.x = 0;
    player.acceleration.x = 0;
  } else {
    player.speed.x = nextSpeedX;
  }
}

// src/systems/player-physics.ts
// ORIGINALITY STATEMENT: I wrote all the code in this section independently, without assistance.
function updatePlayerPhysics(player) {
  player.acceleration.y = player.grounded ? 0 : constants2.player.gravityAcceleration;
  if (player.grounded) {
    player.speed.y = 0;
  }
  player.speed.y += player.acceleration.y * constants2.gameTickInterval;
  player.previousPosition.x = player.position.x;
  player.previousPosition.y = player.position.y;
  player.position.x += player.speed.x * constants2.gameTickInterval * constants2.pixelsPerMeter;
  player.position.y += player.speed.y * constants2.gameTickInterval * constants2.pixelsPerMeter;
}

// src/assets/scenary/mountain.ts
// ORIGINALITY STATEMENT: I wrote all the code in this section independently, without assistance.
function drawMountain(p, size) {
  p.push();
  p.scale(size.width / 100, size.height / 150);
  p.push();
  p.scale(0.8);
  drawPeak(p);
  p.pop();
  p.push();
  p.translate(30, 0);
  drawPeak(p);
  p.pop();
  p.push();
  p.translate(70, 0);
  p.scale(0.8);
  drawPeak(p);
  p.pop();
  p.pop();
}
function drawPeak(p) {
  p.fill(theme.stone500);
  p.triangle(0, 0, 50, -150, 100, 0);
  p.fill(theme.stone400);
  p.triangle(0, 0, 50, -150, 30, 0);
  p.fill(theme.stone600);
  p.triangle(70, 0, 50, -150, 100, 0);
}

// src/main.ts
// ORIGINALITY STATEMENT: I wrote all the code in this section independently, without assistance.
if (undefined);
var gameState = cloneGameState(initialGameState);
var inputState = structuredClone(initialInputState);
function updateGame() {
  const actions = inputState.queue.splice(0);
  updateInput(gameState, actions);
  updatePlayerMovement(gameState.player, inputState.hold);
  updatePlayerPhysics(gameState.player);
  updateCollisions(gameState.player, gameState.entities);
  updateAnimation(gameState.player);
  updateCamera(gameState.camera, gameState.player);
  updateDeath(gameState);
}
setInterval(updateGame, 1000 * constants2.gameTickInterval);
new app_default((p) => {
  p.setup = () => {
    constants2.window.width = p.windowWidth - 50;
    constants2.window.height = p.windowHeight - 50;
    p.createCanvas(constants2.window.width, constants2.window.height);
    p.noStroke();
  };
  p.draw = () => {
    drawLevel(p, gameState);
  };
  p.keyPressed = (event) => {
    if (!event) return;
    if (event.key === "a") inputState.hold.left = true;
    if (event.key === "d") inputState.hold.right = true;
    if (event.key === " ") inputState.queue.push({ type: "space" });
  };
  p.keyReleased = (event) => {
    if (!event) return;
    if (event.key === "a") inputState.hold.left = false;
    if (event.key === "d") inputState.hold.right = false;
  };
});
function drawLevel(p, game) {
  drawSky(p);
  translate(p, new Vec2(70, 70), drawSun);
  for (const entity of game.entities) {
    switch (entity.kind) {
      case "cloud": {
        const position = entity.position.subtract(game.camera.position.scale(constants2.cloudsParallaxIndex));
        translate(p, position, drawCloud);
        break;
      }
      case "mountain": {
        const position = entity.position.subtract(game.camera.position.scale(constants2.mountainsParallaxIndex));
        translate(p, position, (p) => drawMountain(p, entity.size));
        break;
      }
      case "canion": {
        const position = entity.position.subtract(game.camera.position);
        const size = { height: p.height - entity.position.y, width: entity.width };
        translate(p, position, (p) => drawCanion(p, size));
        break;
      }
      case "ground": {
        const position = entity.position.subtract(game.camera.position);
        const size = { height: p.height - entity.position.y, width: entity.width };
        translate(p, position, (p) => drawGround(p, size));
        break;
      }
      case "tree": {
        const position = entity.position.subtract(game.camera.position);
        translate(p, position, (p) => drawTree(p, entity.trunkHeight));
        break;
      }
      case "mushroom": {
        const position = entity.position.subtract(game.camera.position);
        translate(p, position, drawMushroom);
        break;
      }
    }
  }
  translate(p, game.player.position.subtract(game.camera.position), (p) => {
    if (game.player.direction === "left") {
      p.translate(20, 0);
      p.scale(-1, 1);
    }
    drawPlayer(p, game.player.speed.x, game.player.animationProgress);
  });
  translate(p, new Vec2(constants2.window.width - 60, 0), (p) => drawScore(p, game.player.score));
}
function translate(p, position, drawFn) {
  p.push();
  p.translate(position.x, position.y);
  drawFn(p);
  p.pop();
}
