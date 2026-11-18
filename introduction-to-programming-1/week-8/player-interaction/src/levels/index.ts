import type { Entity } from "../game-state";
import { level1 } from "./level-1";

export interface Level {
  id: string;
  title: string;
  entities: Entity[];
}

export const levels: Level[] = [
  level1,
  { entities: [], id: "asd1", title: "asd1" },
  { entities: [], id: "asd2", title: "asd2" },
  { entities: [], id: "asd3", title: "asd3" },
  { entities: [], id: "asd4", title: "asd4" },
];
