import p5 from "p5";

export const theme = {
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

new p5((p: p5) => {
  p.setup = () => {
    p.createCanvas(1920, 1080);
    p.rect(0, 0, p.width, p.height);
    p.noStroke();
  };

  p.draw = () => {
    p.background(255);
    p.push();
    p.translate(100, 200);
    playerSide({});
    p.translate(100, 0);
    playerSide({ frontShouder: -p.PI / 6, frontElbo: -p.PI / 2, backShouder: p.PI / 6, backElbo: -p.PI / 3, frontLeg: p.PI / 6, frontKnee: p.PI / 3, backLeg: -p.PI / 6, backKnee: p.PI / 6,
    });
    p.translate(100, 0);
    playerSide({ frontShouder: (-3 * p.PI) / 4, frontElbo: -p.PI / 4, backShouder: p.PI / 6, backElbo: -p.PI / 3, frontLeg: (-4 * p.PI) / 6, frontKnee: (4 * p.PI) / 6, backKnee: p.PI / 6,
    });
    p.pop();
    p.push();
    p.translate(320, 400);
    p.scale(-1, 1);
    playerSide({});
    p.translate(100, 0);
    playerSide({ frontShouder: -p.PI / 6, frontElbo: -p.PI / 2, backShouder: p.PI / 6, backElbo: -p.PI / 3, frontLeg: p.PI / 6, frontKnee: p.PI / 3, backLeg: -p.PI / 6, backKnee: p.PI / 6,
    });
    p.translate(100, 0);
    playerSide({ frontShouder: (-3 * p.PI) / 4, frontElbo: -p.PI / 4, backShouder: p.PI / 6, backElbo: -p.PI / 3, frontLeg: (-4 * p.PI) / 6, frontKnee: (4 * p.PI) / 6, backKnee: p.PI / 6,
    });
    p.pop();
    p.push();
    p.translate(100, 600);
    playerFront({});
    p.translate(100, 0);
    playerFront({ rightLeg: p.PI, rightKnee: p.PI, leftShouder: (5 * p.PI) / 6, leftElbo: p.PI / 6, rightShouder: -p.PI / 6, rightElbo: p.PI / 6,
    });
    p.pop();
  };

  function playerSide(joints: SidePlayerJoints) {
    // back arm
    p.push();
    p.fill(theme.brown600);
    p.translate(10, -100);
    p.rotate(joints.backShouder ?? 0);
    p.arc(0, 0, 16, 16, p.PI, 0, p.PIE);
    p.rect(-8, 0, 16, 15);
    p.fill(theme.skin200);
    p.quad(-6, 15, 6, 15, 5, 25, -5, 25);
    p.translate(0, 25);
    p.circle(0, 0, 10);
    p.rotate(joints.backElbo ?? 0);
    p.quad(5, 0, -5, 0, -4, 30, 4, 30);
    p.pop();

    // back leg
    p.push();
    p.fill(theme.sky950);
    p.translate(10, -40);
    p.circle(0, 0, 15);
    p.rotate(joints.backLeg ?? 0);
    p.quad(-8, 0, 8, 0, 7, 20, -7, 20);
    p.translate(0, 20);
    p.circle(0, 0, 13);
    p.rotate(joints.backKnee ?? 0);
    p.quad(-7, 0, 7, 0, 6, 25, -6, 25);
    p.fill(theme.brown600);
    p.rect(-8, 25, 16, 5);
    p.pop();

    // torso
    p.fill(theme.brown400);
    p.rect(0, -55, 20, -55);
    p.fill(theme.brown600);
    p.rect(0, -50, 20, -5);

    // front leg
    p.push();
    p.fill(theme.sky900);
    p.translate(10, -40);
    p.circle(0, 0, 15);
    p.rotate(joints.frontLeg ?? 0);
    p.quad(-8, 0, 8, 0, 7, 20, -7, 20);
    p.translate(0, 20);
    p.circle(0, 0, 13);
    p.rotate(joints.frontKnee ?? 0);
    p.quad(-7, 0, 7, 0, 6, 25, -6, 25);
    p.fill(theme.brown500);
    p.rect(-8, 25, 16, 5);
    p.pop();

    // pelvis
    p.fill(theme.sky900);
    p.quad(0, -50, 20, -50, 18, -40, 2, -40);

    // head/neck
    p.push();
    p.fill(theme.skin100);
    p.translate(10, -130);
    p.rect(-5, 10, 10, 10);
    p.circle(0, -5, 24);
    p.rect(-12, -5, 24, 10);
    p.circle(0, 5, 24);

    // hair
    p.fill(theme.brown600);
    p.arc(0, -5, 24, 24, p.PI, 0, p.PIE);
    p.quad(-12, -5, 5, -5, 3, 0, -12, 10);

    // ear
    p.fill(theme.skin100);
    p.ellipse(-2, 2, 7, 10);

    // eye
    p.fill(theme.sky100);
    p.ellipse(10, 0, 4, 8);
    p.fill(theme.brown600);
    p.ellipse(11, 0, 2, 4);

    // mouth
    p.rect(12, 7, -3, 2);
    p.pop();

    // front arm
    p.push();
    p.fill(theme.brown500);
    p.translate(10, -100);
    p.rotate(joints.frontShouder ?? 0);
    p.arc(0, 0, 16, 16, p.PI, 0, p.PIE);
    p.rect(-8, 0, 16, 15);
    p.fill(theme.skin100);
    p.quad(-6, 15, 6, 15, 5, 25, -5, 25);
    p.translate(0, 25);
    p.circle(0, 0, 10);
    p.rotate(joints.frontElbo ?? 0);
    p.quad(5, 0, -5, 0, -4, 30, 4, 30);
    p.pop();
  }

  function playerFront(joints: FrontPlayerJoints) {
    // left arm
    p.push();
    p.fill(theme.brown500);
    p.translate(-5, -100);
    p.rotate(joints.leftShouder ?? 0);
    p.arc(0, 0, 16, 16, p.PI, 0, p.PIE);
    p.rect(-8, 0, 16, 15);
    p.fill(theme.skin100);
    p.quad(-6, 15, 6, 15, 5, 25, -5, 25);
    p.translate(0, 25);
    p.circle(0, 0, 10);
    p.rotate(joints.leftElbo ?? 0);
    p.quad(5, 0, -5, 0, -4, 30, 4, 30);
    p.pop();

    // right arm
    p.push();
    p.fill(theme.brown500);
    p.translate(25, -100);
    p.rotate(joints.rightShouder ?? 0);
    p.arc(0, 0, 16, 16, p.PI, 0, p.PIE);
    p.rect(-8, 0, 16, 15);
    p.fill(theme.skin100);
    p.quad(-6, 15, 6, 15, 5, 25, -5, 25);
    p.translate(0, 25);
    p.circle(0, 0, 10);
    p.rotate(joints.rightElbo ?? 0);
    p.quad(5, 0, -5, 0, -4, 30, 4, 30);
    p.pop();

    // torso
    p.fill(theme.brown400);
    p.rect(-3, -55, 26, -55);
    p.fill(theme.brown600);
    p.rect(-3, -50, 26, -5);

    // pelvis
    p.fill(theme.sky950);
    p.rect(-3, -50, 26, 18);

    // left leg
    p.push();
    p.fill(theme.sky950);
    p.translate(5, -40);
    p.rotate(joints.leftLeg ?? 0);
    p.quad(-8, 0, 8, 0, 7, 20, -7, 20);
    p.translate(0, 20);
    p.circle(0, 0, 13);
    p.rotate(joints.leftKnee ?? 0);
    p.quad(-7, 0, 7, 0, 6, 25, -6, 25);
    p.fill(theme.brown600);
    p.rect(-8, 20, 16, 5);
    p.pop();

    // right leg
    p.push();
    p.fill(theme.sky900);
    p.translate(15, -40);
    p.rotate(joints.rightLeg ?? 0);
    p.quad(-8, 0, 8, 0, 7, 20, -7, 20);
    p.translate(0, 20);
    p.circle(0, 0, 13);
    p.rotate(joints.rightKnee ?? 0);
    p.quad(-7, 0, 7, 0, 6, 25, -6, 25);
    p.fill(theme.brown600);
    p.rect(-8, 20, 16, 5);
    p.pop();

    // neck/head
    p.push();
    p.fill(theme.skin100);
    p.translate(10, -130);
    p.rect(-5, 10, 10, 10);
    p.circle(0, -5, 24);
    p.rect(-12, -5, 24, 10);
    p.circle(0, 5, 24);

    // hair
    p.fill(theme.brown600);
    p.arc(0, -5, 24, 24, p.PI, 0, p.PIE);
    p.rect(-12, -5, 2, 10);
    p.rect(12, -5, -2, 10);

    // left eye
    p.fill(theme.sky100);
    p.ellipse(-5, 0, 4, 8);
    p.fill(theme.brown600);
    p.ellipse(-4, 0, 2, 4);

    // right eye
    p.fill(theme.sky100);
    p.ellipse(5, 0, 4, 8);
    p.fill(theme.brown600);
    p.ellipse(4, 0, 2, 4);

    // mouth
    p.rect(-3, 7, 6, 2);

    p.pop();
  }
});

interface FrontPlayerJoints {
  leftShouder?: number;
  rightShouder?: number;
  leftElbo?: number;
  rightElbo?: number;
  leftLeg?: number;
  rightLeg?: number;
  leftKnee?: number;
  rightKnee?: number;
}

interface SidePlayerJoints {
  frontShouder?: number;
  backShouder?: number;
  frontElbo?: number;
  backElbo?: number;
  frontLeg?: number;
  backLeg?: number;
  frontKnee?: number;
  backKnee?: number;
}
