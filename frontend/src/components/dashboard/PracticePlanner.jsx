import { motion } from "framer-motion";
import {
  CalendarDays,
  Clock3,
  CheckCircle2,
  PlayCircle,
} from "lucide-react";

const sessions = [
  {
    title: "Warm-up & Mobility",
    duration: "15 min",
    completed: true,
  },
  {
    title: "Bowling Accuracy Drill",
    duration: "30 min",
    completed: false,
  },
  {
    title: "Batting Footwork",
    duration: "25 min",
    completed: false,
  },
  {
    title: "Strength & Core",
    duration: "20 min",
    completed: false,
  },
];

export default function PracticePlanner() {
  const completed = sessions.filter((s) => s.completed).length;
  const progress = (completed / sessions.length) * 100;

  return (
    <motion.section
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="rounded-3xl border border-white/10 bg-[#101827] p-6"
    >
      {/* Header */}

      <div className="flex items-start justify-between">

        <div className="flex items-center gap-3">

          <div className="rounded-xl bg-blue-500/10 p-3">
            <CalendarDays
              size={20}
              className="text-blue-400"
            />
          </div>

          <div>

            <h2 className="text-xl font-semibold text-white">
              Practice Planner
            </h2>

            <p className="mt-1 text-sm text-slate-400">
              Today's personalized training plan
            </p>

          </div>

        </div>

        <PlayCircle
          size={20}
          className="text-green-400"
        />

      </div>

      {/* Progress */}

      <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.03] p-4">

        <div className="mb-3 flex items-center justify-between">

          <span className="text-sm text-slate-400">
            Daily Progress
          </span>

          <span className="text-sm font-semibold text-white">
            {completed}/{sessions.length} Completed
          </span>

        </div>

        <div className="h-2 overflow-hidden rounded-full bg-white/10">

          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 1 }}
            className="h-full rounded-full bg-gradient-to-r from-blue-500 to-cyan-400"
          />

        </div>

      </div>

      {/* Session List */}

      <div className="mt-6">

        <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-slate-400">
          Training Sessions
        </h3>

        <div className="space-y-3">

          {sessions.map((session) => (

            <motion.div
              whileHover={{ x: 4 }}
              key={session.title}
              className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition hover:border-blue-500/20"
            >

              <div className="flex items-center gap-3">

                {session.completed ? (

                  <div className="rounded-lg bg-green-500/10 p-2">

                    <CheckCircle2
                      size={16}
                      className="text-green-400"
                    />

                  </div>

                ) : (

                  <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-600">
                    <div className="h-2.5 w-2.5 rounded-full bg-slate-500" />
                  </div>

                )}

                <div>

                  <h3 className="text-sm font-semibold text-white">
                    {session.title}
                  </h3>

                  <div className="mt-1 flex items-center gap-2 text-xs text-slate-400">

                    <Clock3 size={13} />

                    {session.duration}

                  </div>

                </div>

              </div>

            </motion.div>

          ))}

        </div>

      </div>

      {/* CTA */}

      <button className="mt-7 flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-blue-600 to-cyan-500 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:scale-[1.02] hover:shadow-lg hover:shadow-cyan-500/20">

        <PlayCircle size={18} />

        Start Today's Practice

      </button>

    </motion.section>
  );
}
