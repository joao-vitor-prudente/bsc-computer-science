export function tick(tickSpeed: number, tickFn: () => void) {
  let locked = false;
  setInterval(() => {
    if (locked) return;
    locked = true;
    try {
      tickFn();
    } finally {
      locked = false;
    }
  }, tickSpeed);
}
