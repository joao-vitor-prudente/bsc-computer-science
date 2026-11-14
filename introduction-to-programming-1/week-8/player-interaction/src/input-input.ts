export type InputAction = { type: "jump" };

export interface InputState {
  hold: { left: boolean; right: boolean };
  queue: InputAction[];
}

export const initialInputState: InputState = {
  hold: { left: false, right: false },
  queue: [],
};
