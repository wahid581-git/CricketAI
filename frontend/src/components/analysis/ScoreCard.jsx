import { motion } from "framer-motion";
import {
  CircularProgressbar,
  buildStyles,
} from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";

function getLevel(score) {
  if (score >= 90) {
    return {
      label: "Elite",
      color: "#22c55e",
    };
  }

  if (score >= 75) {
    return {
      label: "Advanced",
      color: "#06b6d4",
    };
  }

  if (score >= 60) {
    return {
      label: "Intermediate",
      color: "#f59e0b",
    };
  }

  return {
    label: "Beginner",
    color: "#ef4444",
  };
}

function Gauge({
  value,
  title,
  color,
}) {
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
      transition={{
        duration: 0.5,
      }}
      className="rounded-3xl border border-white/10 bg-[#101827] p-8"
    >
      <div className="mx-auto h-44 w-44">
        <CircularProgressbar
          value={value}
          text={`${value}`}
          styles={buildStyles({
            pathColor: color,
            textColor: "#ffffff",
            trailColor: "#263244",
            strokeLinecap: "round",
            textSize: "20px",
          })}
        />
      </div>

      <h3 className="mt-6 text-center text-xl font-semibold text-white">
        {title}
      </h3>
    </motion.div>
  );
}

export default function ScoreCard({
  score = 0,
  confidence = 0,
}) {
  const level = getLevel(score);

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      {/* Technique Score */}

      <div className="rounded-3xl border border-cyan-500/20 bg-gradient-to-br from-[#101827] to-[#0b1220] p-8">
        <Gauge
          value={score}
          title="Technique Score"
          color="#06b6d4"
        />

        <div className="mt-6 flex justify-center">
          <span
            className="rounded-full px-5 py-2 text-sm font-semibold"
            style={{
              backgroundColor: `${level.color}20`,
              color: level.color,
            }}
          >
            {level.label} Level
          </span>
        </div>
      </div>

      {/* AI Confidence */}

      <div className="rounded-3xl border border-green-500/20 bg-gradient-to-br from-[#101827] to-[#0b1220] p-8">
        <Gauge
          value={confidence}
          title="AI Confidence"
          color="#22c55e"
        />

        <div className="mt-6 text-center">
          <p className="text-sm text-slate-400">
            Confidence indicates how certain the AI is about this
            analysis based on the extracted pose and motion data.
          </p>
        </div>
      </div>
    </div>
  );
}
