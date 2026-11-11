export type InputAction = { type: "jump" } | { type: "eat" };

export interface InputState {
  hold: { left: boolean; right: boolean };
  queue: InputAction[];
}

export const initialInputState: InputState = {
  hold: { left: false, right: false },
  queue: [],
};
