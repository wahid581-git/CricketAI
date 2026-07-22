import { motion } from "framer-motion";
import { TrendingUp, TrendingDown } from "lucide-react";

export default function StatsCard({
  title,
  value,
  change,
  icon,
  color = "blue",
}) {
  const colors = {
    blue: {
      bg: "bg-blue-500/10",
      text: "text-blue-400",
      border: "border-blue-500/20",
      progress: "bg-blue-500",
    },
    cyan: {
      bg: "bg-cyan-500/10",
      text: "text-cyan-400",
      border: "border-cyan-500/20",
      progress: "bg-cyan-400",
    },
    purple: {
      bg: "bg-violet-500/10",
      text: "text-violet-400",
      border: "border-violet-500/20",
      progress: "bg-violet-500",
    },
    orange: {
      bg: "bg-orange-500/10",
      text: "text-orange-400",
      border: "border-orange-500/20",
      progress: "bg-orange-400",
    },
  };

  const theme = colors[color] || colors.blue;
  const positive = change.startsWith("+");

  return (
    <motion.div
      whileHover={{
        y: -4,
      }}
      transition={{
        duration: 0.25,
      }}
      className="group rounded-3xl border border-white/10 bg-[#101827] p-5 transition-all duration-300 hover:border-blue-500/20 hover:shadow-xl hover:shadow-blue-500/5"
    >
      {/* Header */}
      <div className="flex items-start justify-between">

        <div
          className={`flex h-11 w-11 items-center justify-center rounded-xl border ${theme.border} ${theme.bg} ${theme.text}`}
        >
          {icon}
        </div>

        <div
          className={`flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium ${
            positive
              ? "bg-green-500/10 text-green-400"
              : "bg-red-500/10 text-red-400"
          }`}
        >
          {positive ? (
            <TrendingUp size={12} />
          ) : (
            <TrendingDown size={12} />
          )}

          {change}
        </div>

      </div>

      {/* Number */}
      <div className="mt-6">

        <p className="text-sm font-medium text-slate-400">
          {title}
        </p>

        <h2 className="mt-2 text-3xl font-bold tracking-tight text-white">
          {value}
        </h2>

      </div>

      {/* Progress */}
      <div className="mt-5 h-1.5 overflow-hidden rounded-full bg-white/5">

        <motion.div
          initial={{ width: 0 }}
          animate={{ width: "75%" }}
          transition={{ duration: 1 }}
          className={`h-full rounded-full ${theme.progress}`}
        />

      </div>
    </motion.div>
  );
}
