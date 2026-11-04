import type p5 from "p5";

export function distributeAlongAxis(
  p: p5,
  drawAsset: (p: p5) => void | number, // asset should return its width or it will be infered as 10
  options: {
    delta: { main: number; cross: number };
    scalerRange?: { min: number; max: number };
    widthScalerRange?: { min: number; max: number };
    heightScalerRange?: { min: number; max: number };
    spacingRange: { min: number; max: number };
    axis: "x" | "y";
  },
) {
  let currentPosition = 0;

  while (currentPosition < options.delta.main) {
    const scaler = p.random(
      options.scalerRange?.min ?? 1,
      options.scalerRange?.max ?? 1,
    );
    const widthScaler = p.random(
      options.widthScalerRange?.min ?? 1,
      options.widthScalerRange?.max ?? 1,
    );
    const heightScaler = p.random(
      options.heightScalerRange?.min ?? 1,
      options.heightScalerRange?.max ?? 1,
    );

    const spacing = p.random(
      options.spacingRange.min,
      options.spacingRange.max,
    );

    const main = currentPosition + spacing / 2;
    const cross = p.random(0, options.delta.cross);

    p.push();

    if (options.axis === "x") {
      p.translate(main, cross);
    } else {
      p.translate(cross, main);
    }

    if (options.scalerRange) p.scale(scaler);
    if (options.widthScalerRange) p.scale(widthScaler, 1);
    if (options.heightScalerRange) p.scale(1, heightScaler);
    const assetSize = drawAsset(p);

    p.pop();

    currentPosition += widthScaler * (assetSize ?? 10) + spacing;
  }
}
