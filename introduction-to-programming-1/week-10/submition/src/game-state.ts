import { constants } from "./constants";
import type { Level } from "./levels";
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
  isDead: boolean;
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

export type Entity =
  | (MushroomState & { kind: "mushroom" })
  | (TreeState & { kind: "tree" })
  | (GroundState & { kind: "ground" })
  | (CanionState & { kind: "canion" });

export interface LevelState {
  player: PlayerState;
  camera: CameraState;
  level: Level;
}

export interface GameStats {
  completedLevels: string[];
}

export interface StartState {
  selectedLevelIndex: number;
}

export type GameState = GameStats & ((LevelState & { context: "level" }) | (StartState & { context: "start" }));

export function getInitialLevelState(data: Level): LevelState {
  return {
    level: structuredClone(data),
    camera: { positionX: 0 },
    player: {
      animationProgress: 25,
      score: 0,
      position: { x: 100, y: 0 },
      previousPosition: { x: 100, y: 0 },
      direction: "right",
      speed: { x: 0, y: 0 },
      acceleration: { x: 0, y: 0 },
      grounded: false,
      collider: {
        width: constants.player.width,
        height: constants.player.height,
      },
      isDead: false,
    },
  };
}

export const initialGameState: GameState = {
  completedLevels: [],
  context: "start",
  selectedLevelIndex: 0,
};
