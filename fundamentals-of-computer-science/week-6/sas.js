function factorial(n) {
  return Array.from({ length: n }, (_, i) => i + 1).reduce(
    (prev, curr) => prev * curr,
    1,
  );
}

function choose(n, k) {
  return factorial(n) / (factorial(k) * factorial(n - k));
}
