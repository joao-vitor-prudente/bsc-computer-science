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
  width: number;
}

export interface CanionState {
  position: Vec2;
  width: number;
}

export interface CameraState {
  positionX: number;
}

export interface GameState {
  player: PlayerState;
  mushrooms: MushroomState[];
  trees: TreeState[];
  grounds: GroundState[];
  canions: CanionState[];
  camera: CameraState;
}

export const initialGameState: GameState = {
  camera: { positionX: 0 },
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
      position: { x: 600, y: 500 },
      collider: { width: 60, height: 80 },
    },
    {
      position: { x: 800, y: 500 },
      collider: { width: 60, height: 80 },
    },
  ],
  trees: [{ position: { x: 800, y: 500 }, trunkHeight: 100 }],
  grounds: [
    { position: { x: -10, y: 0 }, width: 10 },
    { position: { x: 0, y: 500 }, width: 300 },
    { position: { x: 500, y: 500 }, width: 1000 },
    { position: { x: 1500, y: 0 }, width: 10 },
  ],
  canions: [{ position: { x: 300, y: 500 }, width: 200 }],
};
