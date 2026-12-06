const candles: ReadonlyArray<readonly [number, number, number, number]> = [
  [300, 285, 275, 310],
  [285, 292, 278, 300],
  [292, 270, 262, 298],
  [270, 255, 245, 278],
  [255, 262, 248, 270],
  [262, 240, 232, 268],
  [240, 248, 232, 256],
  [248, 275, 240, 282],
  [275, 262, 255, 285],
  [262, 235, 225, 268],
  [235, 215, 205, 242],
  [215, 222, 208, 232],
  [222, 200, 190, 228],
  [200, 185, 175, 208],
  [185, 192, 172, 200],
  [192, 205, 185, 214],
  [205, 180, 170, 210],
  [180, 160, 150, 188],
  [160, 168, 148, 176],
  [168, 140, 130, 175],
  [140, 125, 112, 148],
  [125, 132, 108, 140],
];

const volumes = [
  14, 18, 26, 30, 16, 34, 20, 38, 22, 28, 36, 18, 30, 40, 20, 16, 32, 38, 22,
  34, 42, 24,
];

const X0 = 36;
const STEP = 24;
const BODY_WIDTH = 12;

const averagePath = candles
  .map((candle, index) => {
    const window = candles.slice(Math.max(0, index - 4), index + 1);
    const y =
      window.reduce((sum, c) => sum + (c[0] + c[1]) / 2, 0) / window.length;
    return `${index === 0 ? "M" : "L"}${X0 + index * STEP} ${y.toFixed(1)}`;
  })
  .join(" ");

export function HeroChart() {
  return (
    <figure className="relative rounded-2xl border bg-surface/60 p-4 sm:p-6">
      <svg
        viewBox="0 0 600 400"
        role="img"
        aria-label="Illustrative candlestick chart with a moving average line and volume bars"
        className="h-auto w-full"
      >
        {[80, 160, 240, 320].map((y) => (
          <line
            key={y}
            x1="0"
            x2="600"
            y1={y}
            y2={y}
            className="stroke-border"
            strokeWidth="1"
          />
        ))}

        {volumes.map((height, index) => (
          <rect
            key={index}
            x={X0 + index * STEP - BODY_WIDTH / 2}
            y={395 - height}
            width={BODY_WIDTH}
            height={height}
            rx="1"
            className="fill-muted/20"
          />
        ))}

        {candles.map(([open, close, high, low], index) => {
          const x = X0 + index * STEP;
          const up = close < open;
          const top = Math.min(open, close);
          const bodyHeight = Math.max(2, Math.abs(open - close));
          return (
            <g
              key={index}
              className={up ? "stroke-primary" : "stroke-muted"}
              strokeWidth="1.5"
            >
              <line x1={x} x2={x} y1={high} y2={low} />
              <rect
                x={x - BODY_WIDTH / 2}
                y={top}
                width={BODY_WIDTH}
                height={bodyHeight}
                rx="1.5"
                className={up ? "fill-primary" : "fill-surface"}
              />
            </g>
          );
        })}

        <path
          d={averagePath}
          fill="none"
          className="stroke-foreground/70"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray="6 6"
        />
      </svg>
      <figcaption className="mt-3 text-xs text-muted">
        Illustrative graphic only. Not real market data.
      </figcaption>
    </figure>
  );
}