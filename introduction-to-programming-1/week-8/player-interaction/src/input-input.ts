export type InputAction =
  { type: "space" } | { type: "left-arrow" } | { type: "right-arrow" } | { type: "enter" } | { type: "escape" };

export interface InputState {
  hold: { left: boolean; right: boolean };
  queue: InputAction[];
}

export const initialInputState: InputState = {
  hold: { left: false, right: false },
  queue: [],
};
