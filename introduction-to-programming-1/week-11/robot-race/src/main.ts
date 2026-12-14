import p5 from "p5";

const constants = {
  robotQuantity: 5,
  startLineX: 100,
  trackLength: 2000,
  tick: 50,
  minSpeed: 500,
  maxSpeed: 1000,
  robotPadding: 10,
};

interface GameState {
  cameraPositionX: number;
  robots: Robot[];
  winnerIndex: number | null;
}

new p5((p) => {
  let state: GameState;

  p.setup = () => {
    p.createCanvas(p.windowWidth - 50, p.windowHeight - 50);
    state = buildInitialGameState(p);
    setInterval(() => updateGameState(p, state), constants.tick);
  };

  p.draw = () => {
    p.push();
    p.translate(-state.cameraPositionX, 0);
    drawScenery(p);
    drawRobots(p, state);
    p.pop();
    if (state.winnerIndex)
      winnerModal(p, state.robots[state.winnerIndex]!.name);
  };

  p.keyPressed = (event) => {
    if (!event) return;
    if (event.key === "Escape") state = buildInitialGameState(p);
  };
});


function buildInitialGameState(p: p5): GameState {
  return {
    cameraPositionX: 0,
    robots: generateRobots(p),
    winnerIndex: null,
  };
}

function updateGameState(p: p5, state: GameState) {
  if (state.winnerIndex !== null) return;
  for (const [index, robot] of state.robots.entries()) {
    robot.positionX +=
      p.random(constants.minSpeed, robot.maxSpeed) * (constants.tick / 1000);
    if (robot.positionX >= constants.trackLength - robot.size) {
      robot.positionX = constants.trackLength - robot.size;
      state.winnerIndex = index;
    }
  }
  const winningRobot = state.robots.reduce(
    (max, cur) => (max.positionX > cur.positionX ? max : cur),
    state.robots[0]!,
  );
  const targetX = winningRobot.positionX + winningRobot.size / 2;
  const finishLineWidth = p.height / constants.robotQuantity / 2;
  const rightLimit = constants.trackLength + finishLineWidth - p.width;
  state.cameraPositionX = Math.max(
    0,
    Math.min(targetX - p.width / 2, rightLimit),
  );
}

function winnerModal(p: p5, winnerName: string) {
  const modalWidth = 200;
  const modalHeight = 100;
  p.push();
  p.fill(0, 0, 0, 100);
  p.rect(0, 0, p.width, p.height);
  p.translate(p.width / 2 - modalWidth / 2, p.height / 2 - modalHeight / 2);
  p.fill("white");
  p.rect(0, 0, modalWidth, modalHeight);
  p.fill("black");
  p.textAlign(p.CENTER, p.CENTER);
  p.text(`Winner is ${winnerName}`, 0, 0, modalWidth, 50);
  p.text("Press Esc to restart", 0, 50, modalWidth, 50);
  p.pop();
}

function drawScenery(p: p5) {
  const trackWidth = p.height / constants.robotQuantity;
  p.push();
  p.fill("orange");
  p.stroke("black");
  for (const _ of Array.from({ length: constants.robotQuantity })) {
    p.rect(0, 0, constants.trackLength, trackWidth);
    p.translate(0, trackWidth);
  }
  p.pop();
  p.line(constants.startLineX, 0, constants.startLineX, p.height);
  p.push();
  p.translate(constants.trackLength, 0);
  const squareSize = trackWidth / 4;
  for (const i of Array.from(
    { length: constants.robotQuantity * 4 },
    (_, i) => i % 2,
  )) {
    p.fill(i === 0 ? "black" : "white");
    p.square(0, 0, squareSize);
    p.fill(i === 0 ? "white" : "black");
    p.square(squareSize, 0, squareSize);
    p.translate(0, squareSize);
  }
  p.pop();
}

interface Robot {
  color: p5.Color;
  name: string;
  maxSpeed: number;
  size: number;
  positionX: number;
}

function drawRobot(p: p5, robot: Robot) {
  p.push();
  p.fill(robot.color);
  p.square(0, 0, robot.size);
  p.fill("black");
  p.textAlign(p.CENTER, p.CENTER);
  p.text(robot.name, 0, 0, robot.size, robot.size);
  p.pop();
}

function drawRobots(p: p5, state: GameState) {
  p.push();
  const trackWidth = p.height / constants.robotQuantity;
  for (const robot of state.robots) {
    p.push();
    p.translate(robot.positionX, trackWidth / 2 - robot.size / 2);
    drawRobot(p, robot);
    p.pop();
    p.translate(0, trackWidth);
  }
  p.pop();
}

function generateRobots(p: p5): Robot[] {
  return Array.from({ length: constants.robotQuantity }, () => {
    const color = p.color(p.random(256), p.random(256), p.random(256));
    const name = randomString(p, 5);
    const maxSpeed = p.random(constants.minSpeed, constants.maxSpeed);
    const maxRobotSize =
      p.height / constants.robotQuantity -
      (constants.robotQuantity + 1) * constants.robotPadding;
    const size = p.random(maxRobotSize / 2, maxRobotSize);
    const positionX = constants.startLineX - size;
    return { color, name, maxSpeed, size, positionX };
  });
}

function randomString(p: p5, length: number): string {
  const characters =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";

  return Array.from({ length }, () =>
    p.random(characters.split("")).toString(),
  ).join("");
}
