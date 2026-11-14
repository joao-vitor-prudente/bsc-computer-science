import { constants } from "./constants";
import type { Vec2 } from "./vec2";

export interface Size {
  width: number;
  height: number;
}

export interface PlayerState {
  animationProgress: number;
  score: number;
  position: Vec2;
  previousPosition: Vec2;
  speed: Vec2;
  acceleration: Vec2;
  direction: "left" | "right";
  grounded: boolean;
  collider: Size;
}

export interface MushroomState {
  position: Vec2;
  collider: Size;
}

export interface TreeState {
  position: Vec2;
  trunkHeight: number;
}

export interface GroundState {
  position: Vec2;
  size: Size;
}

export interface CanionState {
  position: Vec2;
  size: Size;
}

export interface GameState {
  player: PlayerState;
  mushrooms: MushroomState[];
  trees: TreeState[];
  grounds: GroundState[];
  canions: CanionState[];
}

export const initialGameState: GameState = {
  player: {
    animationProgress: 25,
    score: 0,
    position: { x: 100, y: 0 },
    previousPosition: { x: 100, y: 0 },
    direction: "right",
    speed: { x: 0, y: 0 },
    acceleration: { x: 0, y: 0 },
    grounded: true,
    collider: {
      width: constants.player.width,
      height: constants.player.height,
    },
  },
  mushrooms: [
    {
      position: { x: 600, y: constants.scenery.groundHeight },
      collider: {
        width: constants.scenery.mushroomWidth,
        height: constants.scenery.mushroomHeight,
      },
    },
    {
      position: { x: 800, y: constants.scenery.groundHeight },
      collider: {
        width: constants.scenery.mushroomWidth,
        height: constants.scenery.mushroomHeight,
      },
    },
  ],
  trees: [
    {
      position: { x: 800, y: constants.scenery.groundHeight },
      trunkHeight: 100,
    },
  ],
  grounds: [
    {
      position: { x: 0, y: constants.scenery.groundHeight },
      size: {
        width: 300,
        height: constants.window.height - constants.scenery.groundHeight,
      },
    },
    {
      position: {
        x: 500,
        y: constants.scenery.groundHeight,
      },
      size: {
        width: constants.window.width - 500,
        height: constants.window.height - constants.scenery.groundHeight,
      },
    },
  ],
  canions: [
    {
      position: { x: 300, y: constants.scenery.groundHeight },
      size: {
        width: 200,
        height: constants.window.height - constants.scenery.groundHeight,
      },
    },
  ],
};
