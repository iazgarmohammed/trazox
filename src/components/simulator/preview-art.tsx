import type { ReactNode } from "react";

// Each tuple in CANDLES is [open, close, high, low] in SVG y-coordinates (smaller y = higher).
const CANDLES: ReadonlyArray<readonly [number, number, number, number]> = [
  [148, 138, 129, 157],
  [138, 144, 132, 151],
  [144, 125, 116, 149],
  [125, 115, 106, 132],
  [115, 122, 110, 129],
  [122, 103, 94, 128],
  [103, 110, 96, 117],
  [110, 92, 83, 115],
  [92, 80, 72, 99],
  [80, 87, 74, 94],
  [87, 66, 57, 93],
  [66, 56, 47, 73],
];

const OPTION_ROWS = [
  { call: 76, put: 24, strike: "24200", callVal: "184", putVal: "42", active: false },
  { call: 64, put: 34, strike: "24250", callVal: "152", putVal: "58", active: false },
  { call: 52, put: 46, strike: "24300", callVal: "124", putVal: "79", active: false },
  { call: 40, put: 58, strike: "24350", callVal: "98", putVal: "104", active: true },
  { call: 28, put: 70, strike: "24400", callVal: "74", putVal: "136", active: false },
  { call: 20, put: 82, strike: "24450", callVal: "54", putVal: "172", active: false },
] as const;

const JOURNAL_ENTRIES = [
  {
    tag: "PLAN OK",
    tagX: 234,
    tagW: 54,
    active: true,
    line1: "LONG · 120 QTY · ENTRY 412.50",
    line2: "STOP 406.00 · TARGET 425.50",
    pnl: "+1,560",
  },
  {
    tag: "STOP HIT",
    tagX: 232,
    tagW: 56,
    active: false,
    line1: "SHORT · 80 QTY · ENTRY 218.00",
    line2: "STOP 222.50 · CLOSED AT 222.50",
    pnl: "-360",
  },
  {
    tag: "PLAN OK",
    tagX: 234,
    tagW: 54,
    active: true,
    line1: "LONG · 150 QTY · ENTRY 640.00",
    line2: "STOP 632.00 · TARGET 656.00",
    pnl: "+2,400",
  },
] as const;

function Frame({
  title,
  badge,
  label,
  children,
}: {
  title: string;
  badge: string;
  label: string;
  children: ReactNode;
}) {
  return (
    <figure className="group rounded-2xl border bg-surface p-4 transition-colors hover:border-primary/40 sm:p-5">
      <div className="relative overflow-hidden rounded-xl border bg-charcoal/80 p-3">
        <svg
          viewBox="0 0 320 200"
          role="img"
          aria-label={label}
          className="h-auto w-full select-none"
        >
          {children}
        </svg>
      </div>
      <figcaption className="mt-4 flex items-start justify-between gap-3">
        <div>
          <span className="block font-semibold tracking-tight">{title}</span>
          <span className="mt-1 block text-xs text-muted">
            Concept illustration. No real or sample data.
          </span>
        </div>
        <span className="shrink-0 rounded-full border border-border bg-charcoal px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-wider text-muted">
          {badge}
        </span>
      </figcaption>
    </figure>
  );
}

function ChartPreview() {
  const trendPath = "M28 144 L52 138 L76 120 L100 112 L124 115 L148 98 L172 103 L196 86 L220 76 L244 80 L268 62 L292 52";

  return (
    <Frame
      title="Candlestick charts"
      badge="Replay"
      label="Concept drawing of a candlestick chart with timeframe bar and candle index markers"
    >
      <defs>
        <pattern id="sim-chart-grid" width="24" height="24" patternUnits="userSpaceOnUse">
          <path
            d="M 24 0 L 0 0 0 24"
            fill="none"
            className="stroke-border/40"
            strokeWidth="0.6"
          />
        </pattern>
        <linearGradient id="sim-trend-glow" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" className="stop-primary" stopOpacity="0.15" />
          <stop offset="100%" className="stop-primary" stopOpacity="0.65" />
        </linearGradient>
      </defs>

      <rect x="14" y="14" width="292" height="172" rx="8" fill="url(#sim-chart-grid)" />

      {/* Top toolbar wireframe */}
      <rect x="14" y="14" width="292" height="22" rx="8" className="fill-surface/90 stroke-border" strokeWidth="0.8" />
      <rect x="24" y="21" width="26" height="8" rx="4" className="fill-primary/25 stroke-primary/60" strokeWidth="0.8" />
      <rect x="56" y="21" width="22" height="8" rx="4" className="fill-muted/15" />
      <rect x="84" y="21" width="22" height="8" rx="4" className="fill-muted/15" />
      <circle cx="290" cy="25" r="3.5" className="fill-primary/70" />

      {/* Horizontal reference guides */}
      {[64, 104, 144].map((y) => (
        <line
          key={y}
          x1="20"
          x2="286"
          y1={y}
          y2={y}
          className="stroke-border"
          strokeWidth="0.8"
          strokeDasharray="3 3"
        />
      ))}

      {/* Subtle baseline trend guide */}
      <path
        d={trendPath}
        fill="none"
        stroke="url(#sim-trend-glow)"
        strokeWidth="1.2"
        strokeDasharray="2 2"
      />

      {/* Candlesticks with bar index */}
      {CANDLES.map(([open, close, high, low], index) => {
        const x = 28 + index * 24;
        const up = close < open;
        const top = Math.min(open, close);
        const height = Math.max(3, Math.abs(open - close));
        return (
          <g key={index}>
            <line
              x1={x}
              x2={x}
              y1={high}
              y2={low}
              className={up ? "stroke-primary/80" : "stroke-muted/70"}
              strokeWidth="1.4"
            />
            <rect
              x={x - 5}
              y={top}
              width="10"
              height={height}
              rx="1.5"
              className={
                up
                  ? "fill-primary/85 stroke-primary"
                  : "fill-charcoal stroke-muted/80"
              }
              strokeWidth="1.2"
            />
            <text
              x={x}
              y="179"
              textAnchor="middle"
              fontSize="6.5"
              className="fill-muted/75"
            >
              {index + 1}
            </text>
          </g>
        );
      })}

      {/* Right axis strip */}
      <line x1="292" x2="292" y1="42" y2="176" className="stroke-border" strokeWidth="0.8" />
      {[64, 104, 144].map((y) => (
        <rect key={y} x="295" y={y - 3} width="10" height="6" rx="1.5" className="fill-muted/20" />
      ))}
    </Frame>
  );
}

function OptionChainPreview() {
  return (
    <Frame
      title="Options chain"
      badge="Chain"
      label="Concept drawing of an options chain with calls on the left, strikes in the middle and puts on the right"
    >
      {/* Header bar */}
      <rect x="12" y="10" width="296" height="20" rx="6" className="fill-surface/90 stroke-border" strokeWidth="0.8" />
      {[
        { text: "CALLS", x: 64 },
        { text: "STRIKE", x: 160 },
        { text: "PUTS", x: 256 },
      ].map((heading) => (
        <text
          key={heading.text}
          x={heading.x}
          y="23"
          textAnchor="middle"
          fontSize="8.5"
          fontWeight="600"
          letterSpacing="1.4"
          className="fill-muted"
        >
          {heading.text}
        </text>
      ))}

      {/* Center divider */}
      <line x1="160" x2="160" y1="34" y2="190" className="stroke-border/60" strokeWidth="0.8" strokeDasharray="2 2" />

      {OPTION_ROWS.map((row, index) => {
        const y = 36 + index * 26;
        return (
          <g key={index}>
            <rect
              x="12"
              y={y}
              width="296"
              height="21"
              rx="6"
              className={
                row.active
                  ? "fill-primary/12 stroke-primary"
                  : "fill-surface/75 stroke-border/80"
              }
              strokeWidth={row.active ? "1.2" : "0.8"}
            />

            {/* Call side bar (grows toward center) */}
            <rect
              x={124 - row.call}
              y={y + 6}
              width={row.call}
              height="9"
              rx="2.5"
              className={row.active ? "fill-primary/45" : "fill-primary/20"}
            />
            <text
              x="20"
              y={y + 13.5}
              fontSize="7"
              className={row.active ? "fill-primary" : "fill-muted/75"}
            >
              {row.callVal}
            </text>

            {/* Center strike pill */}
            <rect
              x="136"
              y={y + 4}
              width="48"
              height="13"
              rx="6.5"
              className={
                row.active
                  ? "fill-primary/25 stroke-primary/70"
                  : "fill-charcoal stroke-border"
              }
              strokeWidth="0.8"
            />
            <text
              x="160"
              y={y + 13}
              textAnchor="middle"
              fontSize="7"
              fontWeight="600"
              className={row.active ? "fill-primary" : "fill-muted"}
            >
              {row.strike}
            </text>

            {/* Put side bar (grows from center outward) */}
            <rect
              x="196"
              y={y + 6}
              width={row.put}
              height="9"
              rx="2.5"
              className={row.active ? "fill-muted/45" : "fill-muted/25"}
            />
            <text
              x="300"
              y={y + 13.5}
              textAnchor="end"
              fontSize="7"
              className={row.active ? "fill-primary" : "fill-muted/75"}
            >
              {row.putVal}
            </text>
          </g>
        );
      })}
    </Frame>
  );
}

function JournalPreview() {
  return (
    <Frame
      title="Trade journal"
      badge="Review Log"
      label="Concept drawing of three trade journal entries with status indicators and tags"
    >
      {JOURNAL_ENTRIES.map((entry, index) => {
        const y = 14 + index * 60;
        return (
          <g key={index}>
            <rect
              x="14"
              y={y}
              width="292"
              height="52"
              rx="10"
              className={
                index === 0
                  ? "fill-surface stroke-primary/50"
                  : "fill-surface/85 stroke-border"
              }
              strokeWidth="1"
            />

            {/* Left accent bar */}
            <rect
              x="14"
              y={y + 10}
              width="3"
              height="32"
              rx="1.5"
              className={entry.active ? "fill-primary" : "fill-muted/40"}
            />

            {/* Status node */}
            <circle
              cx="36"
              cy={y + 26}
              r="7"
              className={
                entry.active
                  ? "fill-primary/20 stroke-primary"
                  : "fill-muted/15 stroke-muted/60"
              }
              strokeWidth="1.2"
            />
            <circle
              cx="36"
              cy={y + 26}
              r="2.5"
              className={entry.active ? "fill-primary" : "fill-muted/60"}
            />

            {/* Entry detail lines */}
            <text
              x="54"
              y={y + 21}
              fontSize="7"
              fontWeight="600"
              className="fill-muted"
            >
              {entry.line1}
            </text>
            <text
              x="54"
              y={y + 35}
              fontSize="6.5"
              className="fill-muted/75"
            >
              {entry.line2}
            </text>

            {/* Tag pill */}
            <rect
              x={entry.tagX}
              y={y + 11}
              width={entry.tagW}
              height="14"
              rx="7"
              className={
                entry.active
                  ? "fill-primary/10 stroke-primary/50"
                  : "fill-charcoal stroke-border"
              }
              strokeWidth="0.9"
            />
            <text
              x={entry.tagX + entry.tagW / 2}
              y={y + 20.5}
              textAnchor="middle"
              fontSize="6"
              fontWeight="600"
              className={entry.active ? "fill-primary" : "fill-muted"}
            >
              {entry.tag}
            </text>

            <text
              x="288"
              y={y + 38}
              textAnchor="end"
              fontSize="7"
              fontWeight="600"
              className={entry.active ? "fill-primary" : "fill-muted/80"}
            >
              {entry.pnl}
            </text>
          </g>
        );
      })}
    </Frame>
  );
}

function AnalyticsPreview() {
  const line = "M22 96 L58 84 L96 90 L136 62 L176 68 L216 44 L256 52 L298 30";
  const area = `${line} L298 114 L22 114 Z`;

  return (
    <Frame
      title="Performance analytics"
      badge="Metrics"
      label="Concept drawing of a rising curve above three statistic tiles"
    >
      <defs>
        <linearGradient id="sim-curve-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" className="stop-primary" stopOpacity="0.28" />
          <stop offset="100%" className="stop-primary" stopOpacity="0.02" />
        </linearGradient>
      </defs>

      {/* Chart container */}
      <rect x="14" y="14" width="292" height="106" rx="10" className="fill-surface/70 stroke-border/80" strokeWidth="0.8" />
      {[42, 70, 98].map((y) => (
        <line
          key={y}
          x1="22"
          x2="298"
          y1={y}
          y2={y}
          className="stroke-border/60"
          strokeWidth="0.7"
          strokeDasharray="2 3"
        />
      ))}

      <path d={area} fill="url(#sim-curve-fill)" />
      <path
        d={line}
        fill="none"
        className="stroke-primary"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="298" cy="30" r="4" className="fill-primary/25 stroke-primary" strokeWidth="1.5" />

      {/* Metric cards */}
      {[
        { x: 14, text: "WIN RATE", val: "54%", barW: 48 },
        { x: 116, text: "EXPECTANCY", val: "+1.4R", barW: 56 },
        { x: 218, text: "DRAWDOWN", val: "-6.2%", barW: 36 },
      ].map((tile) => (
        <g key={tile.text}>
          <rect
            x={tile.x}
            y="130"
            width="88"
            height="58"
            rx="10"
            className="fill-surface stroke-border"
            strokeWidth="0.9"
          />
          <text
            x={tile.x + 11}
            y="146"
            fontSize="7.5"
            fontWeight="600"
            letterSpacing="0.9"
            className="fill-muted"
          >
            {tile.text}
          </text>
          <text
            x={tile.x + 11}
            y="163"
            fontSize="10"
            fontWeight="700"
            className="fill-primary"
          >
            {tile.val}
          </text>
          <rect
            x={tile.x + 11}
            y="172"
            width={tile.barW}
            height="4"
            rx="2"
            className="fill-primary/35"
          />
        </g>
      ))}
    </Frame>
  );
}

export function SimulatorPreviews() {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      <ChartPreview />
      <OptionChainPreview />
      <JournalPreview />
      <AnalyticsPreview />
    </div>
  );
}