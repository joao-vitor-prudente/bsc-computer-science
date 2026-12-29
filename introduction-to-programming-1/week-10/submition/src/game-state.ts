import { constants } from "./constants";
import { Vec2 } from "./vec2";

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

export interface CloudState {
  position: Vec2;
}

export interface MountainState {
  position: Vec2;
  size: { width: number; height: number };
}

export interface CameraState {
  position: Vec2;
}

export type Entity =
  | (MushroomState & { kind: "mushroom" })
  | (TreeState & { kind: "tree" })
  | (GroundState & { kind: "ground" })
  | (CanionState & { kind: "canion" })
  | (CloudState & { kind: "cloud" })
  | (MountainState & { kind: "mountain" });

export interface GameState {
  player: PlayerState;
  camera: CameraState;
  entities: Entity[];
}

export const initialGameState: GameState = {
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
    collider: { width: constants.player.width, height: constants.player.height },
  },
};

export function cloneGameState(state: GameState): GameState {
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
    entities: state.entities.map((entity): Entity => {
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
