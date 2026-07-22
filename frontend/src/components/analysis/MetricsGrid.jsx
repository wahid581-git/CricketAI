import { motion } from "framer-motion";
import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  ResponsiveContainer,
} from "recharts";

export default function MetricsGrid({ metrics = {} }) {
  const data = Object.entries(metrics).map(([key, value]) => ({
    metric: key
      .replace(/_/g, " ")
      .replace(/\b\w/g, (c) => c.toUpperCase()),
    score: value,
  }));

  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 20,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      className="rounded-3xl border border-white/10 bg-[#101827] p-8"
    >
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-white">
          Performance Metrics
        </h2>

        <p className="mt-2 text-slate-400">
          AI evaluation of each technical component.
        </p>
      </div>

      <div className="h-[420px]">
        <ResponsiveContainer
          width="100%"
          height="100%"
        >
          <RadarChart data={data}>
            <PolarGrid
              stroke="#334155"
            />

            <PolarAngleAxis
              dataKey="metric"
              tick={{
                fill: "#CBD5E1",
                fontSize: 13,
              }}
            />

            <PolarRadiusAxis
              angle={90}
              domain={[0, 100]}
              tick={{
                fill: "#64748B",
                fontSize: 11,
              }}
            />

            <Radar
              dataKey="score"
              stroke="#06B6D4"
              fill="#06B6D4"
              fillOpacity={0.45}
            />
          </RadarChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {data.map((item) => (
          <div
            key={item.metric}
            className="rounded-2xl border border-white/5 bg-white/[0.03] p-4"
          >
            <div className="flex justify-between">
              <span className="text-slate-300">
                {item.metric}
              </span>

              <span
                className={`font-bold ${
                  item.score >= 85
                    ? "text-green-400"
                    : item.score >= 70
                    ? "text-cyan-400"
                    : item.score >= 50
                    ? "text-yellow-400"
                    : "text-red-400"
                }`}
              >
                {item.score}
              </span>
            </div>

            <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-700">
              <motion.div
                initial={{
                  width: 0,
                }}
                animate={{
                  width: `${item.score}%`,
                }}
                transition={{
                  duration: 1,
                }}
                className={`h-full rounded-full ${
                  item.score >= 85
                    ? "bg-green-400"
                    : item.score >= 70
                    ? "bg-cyan-400"
                    : item.score >= 50
                    ? "bg-yellow-400"
                    : "bg-red-400"
                }`}
              />
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
