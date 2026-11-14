import { constants } from "./constants";
import type { Vec2 } from "./vec2";

export interface GameState {
  player: {
    animationProgress: number;
    score: number;
    position: Vec2;
    speed: Vec2;
    acceleration: Vec2;
    direction: "left" | "right";
    grounded: boolean;
  };
  mushrooms: { position: Vec2 }[];
  trees: { position: Vec2; trunkHeight: number }[];
  canions: { position: Vec2 }[];
}

export const initialGameState: GameState = {
  player: {
    animationProgress: 25,
    score: 0,
    position: { x: 100, y: constants.scenery.groundHeight },
    direction: "right",
    speed: { x: 0, y: 0 },
    acceleration: { x: 0, y: 0 },
    grounded: true,
  },
  mushrooms: [
    { position: { x: 600, y: constants.scenery.groundHeight } },
    { position: { x: 800, y: constants.scenery.groundHeight } },
  ],
  trees: [
    {
      position: { x: 800, y: constants.scenery.groundHeight },
      trunkHeight: 100,
    },
  ],
  canions: [{ position: { x: 300, y: constants.scenery.groundHeight } }],
};
