import { COLORS, FONT_DISPLAY, FONT_BODY } from "../../theme";

/**
 * data: array of { day: "Mon", score: number }, 7 entries expected.
 * Renders a simple line chart — kept dependency-free so it drops into
 * any project without needing a charting library installed.
 */
function WeeklyProgress({
  data = [
    { day: "Mon", score: 62 },
    { day: "Tue", score: 65 },
    { day: "Wed", score: 64 },
    { day: "Thu", score: 70 },
    { day: "Fri", score: 74 },
    { day: "Sat", score: 76 },
    { day: "Sun", score: 78 },
  ],
}) {
  const width = 560;
  const height = 180;
  const padding = 28;

  const scores = data.map((d) => d.score);
  const min = Math.min(...scores) - 5;
  const max = Math.max(...scores) + 5;

  const points = data.map((d, i) => {
    const x = padding + (i * (width - padding * 2)) / (data.length - 1);
    const y = height - padding - ((d.score - min) / (max - min)) * (height - padding * 2);
    return { x, y, ...d };
  });

  const pathD = points.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`).join(" ");
  const change = data[data.length - 1].score - data[0].score;

  return (
    <div className="p-6 rounded-sm border" style={{ backgroundColor: COLORS.surface, borderColor: COLORS.border }}>
      <div className="flex items-baseline justify-between mb-4">
        <span className="text-xs tracking-wide uppercase" style={{ fontFamily: FONT_BODY, color: COLORS.muted }}>
          Weekly Progress
        </span>
        <span
          className="text-sm font-medium"
          style={{ fontFamily: FONT_BODY, color: change >= 0 ? COLORS.positive : COLORS.leather }}
        >
          {change >= 0 ? "+" : ""}
          {change} pts this week
        </span>
      </div>

      <svg width="100%" viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="xMidYMid meet">
        <path d={pathD} fill="none" stroke={COLORS.gold} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        {points.map((p) => (
          <circle key={p.day} cx={p.x} cy={p.y} r="3.5" fill={COLORS.gold} />
        ))}
        {points.map((p) => (
          <text
            key={p.day + "-label"}
            x={p.x}
            y={height - 6}
            textAnchor="middle"
            fontSize="11"
            fill={COLORS.muted}
            style={{ fontFamily: FONT_BODY }}
          >
            {p.day}
          </text>
        ))}
      </svg>
    </div>
  );
}

export default WeeklyProgress;

