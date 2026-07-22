import { useNavigate } from "react-router-dom";
import { Calendar, Trophy, Brain } from "lucide-react";

export default function HistoryCard({ analysis }) {
  const navigate = useNavigate();

  return (
    <div className="rounded-3xl border border-white/10 bg-white/[0.04] backdrop-blur-xl p-6 hover:border-cyan-400 transition">

      <div className="flex justify-between items-center">

        <div>

          <h2 className="text-2xl font-bold text-white capitalize">
            {analysis.type} Analysis
          </h2>

          <div className="flex gap-4 mt-3 text-slate-400">

            <span className="flex items-center gap-2">

              <Calendar size={16} />

              {new Date().toLocaleDateString()}

            </span>

          </div>

        </div>

        <div className="text-right">

          <div className="text-5xl font-bold text-cyan-400">
            {analysis.score}
          </div>

          <div className="text-slate-400">
            Score
          </div>

        </div>

      </div>

      <div className="grid md:grid-cols-2 gap-6 mt-8">

        <div>

          <div className="flex items-center gap-2 text-green-400 font-semibold">

            <Trophy size={18} />

            Strengths

          </div>

          <ul className="mt-3 space-y-2">

            {analysis.strengths.slice(0,3).map((item,index)=>(
              <li key={index} className="text-slate-300">
                ✓ {item}
              </li>
            ))}

          </ul>

        </div>

        <div>

          <div className="flex items-center gap-2 text-red-400 font-semibold">

            <Brain size={18} />

            Weaknesses

          </div>

          <ul className="mt-3 space-y-2">

            {analysis.weaknesses.slice(0,3).map((item,index)=>(
              <li key={index} className="text-slate-300">
                • {item}
              </li>
            ))}

          </ul>

        </div>

      </div>

      <button
        onClick={() =>
          navigate(`/analysis/${analysis.id}`)
        }
        className="mt-8 rounded-xl bg-cyan-400 px-6 py-3 font-semibold text-black hover:scale-105 transition"
      >
        View Report
      </button>

    </div>
  );
}
