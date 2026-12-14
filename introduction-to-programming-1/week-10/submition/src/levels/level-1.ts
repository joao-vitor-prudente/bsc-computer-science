import type { Level } from ".";
import type { Entity } from "../game-state";

const entities: Entity[] = [
  {
    kind: "ground",
    position: { x: -10, y: 0 },
    width: 10,
  },
  {
    kind: "ground",
    position: { x: 0, y: 500 },
    width: 300,
  },
  {
    kind: "canion",
    position: { x: 300, y: 500 },
    width: 200,
  },
  {
    kind: "ground",
    position: { x: 500, y: 500 },
    width: 1000,
  },
  {
    kind: "mushroom",
    position: { x: 600, y: 500 },
    collider: { width: 60, height: 80 },
  },
  {
    kind: "mushroom",
    position: { x: 800, y: 500 },
    collider: { width: 60, height: 80 },
  },
  {
    kind: "tree",
    position: { x: 800, y: 500 },
    trunkHeight: 100,
  },
  {
    kind: "ground",
    position: { x: 1500, y: 0 },
    width: 10,
  },
];

export const level1: Level = {
  title: "Tranquil Grassland",
  id: "tranquil-grassland",
  entities,
};
