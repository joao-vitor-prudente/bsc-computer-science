import p5 from "p5";

interface State {
  lastPosition: { x: number; y: number } | null;
  mode: "eraser" | "pencil";
  taskQueue: "clear"[];
  currentColor: string;
  currentThickness: number;
}
let state: State = {
  lastPosition: null,
  mode: "pencil",
  taskQueue: [],
  currentColor: "black",
  currentThickness: 10,
};

new p5((p: p5) => {
  p.setup = () => {
    p.createCanvas(1024, 516);
    p.rect(0, 0, p.width, p.height);
    p.noStroke();
  };

  p.draw = () => {
    const task = state.taskQueue.shift();
    switch (task) {
      case "clear":
        p.fill("white");
        p.stroke("black");
        p.rect(0, 0, p.width, p.height);
        p.noStroke();
    }
  };

  p.mouseDragged = () => {
    p.fill(state.mode === "pencil" ? state.currentColor : "white");
    p.circle(p.mouseX, p.mouseY, state.currentThickness);
    if (state.lastPosition)
      connectingRectangle(
        p.mouseX,
        p.mouseY,
        state.lastPosition.x,
        state.lastPosition.y,
        state.currentThickness / 2,
      );

    state.lastPosition = { x: p.mouseX, y: p.mouseY };
  };

  p.mouseReleased = () => {
    state.lastPosition = null;
  };

  function connectingRectangle(
    x1: number,
    y1: number,
    x2: number,
    y2: number,
    r: number,
  ) {
    const dx = x2 - x1;
    const dy = y2 - y1;
    const distance = Math.hypot(dx, dy);
    const angle = Math.atan2(dy, dx);

    p.push();
    p.translate(x1, y1);
    p.rotate(angle);
    p.rect(0, -r, distance, r * 2);
    p.pop();
  }
});

document
  .querySelector<HTMLButtonElement>("#clear-button")
  ?.addEventListener("click", (e) => {
    state.taskQueue.push("clear");
  });

document
  .querySelector<HTMLButtonElement>("#eraser-toggle")
  ?.addEventListener("click", (e) => {
    const button = e.currentTarget as HTMLButtonElement;
    if (state.mode === "pencil") {
      state.mode = "eraser";
      button.textContent = "pencil";
    } else {
      state.mode = "pencil";
      button.textContent = "eraser";
    }
  });

document
  .querySelector<HTMLSelectElement>("#color-picker")
  ?.addEventListener("change", (e) => {
    const select = e.currentTarget as HTMLSelectElement;
    state.currentColor = select.value;
  });

document
  .querySelector<HTMLSelectElement>("#thickness-picker")
  ?.addEventListener("change", (e) => {
    const select = e.currentTarget as HTMLSelectElement;
    state.currentThickness = Number.parseInt(select.value) * 10;
    console.log(state.currentThickness);
  });
