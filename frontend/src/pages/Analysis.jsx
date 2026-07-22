import { useEffect, useState } from "react";
import { useLocation, useParams, Navigate } from "react-router-dom";

import ScoreCard from "../components/analysis/ScoreCard";
import SummaryCard from "../components/analysis/SummaryCard";
import MetricsGrid from "../components/analysis/MetricsGrid";
import StrengthWeakness from "../components/analysis/StrengthWeakness";
import DrillRecommendations from "../components/analysis/DrillRecommendations";
import CoachFeedback from "../components/analysis/CoachFeedback";
import ActionButtons from "../components/analysis/ActionButtons";

import { getAnalysis } from "../services/historyService";

export default function Analysis() {
  const { state } = useLocation();
  const { id } = useParams();

  const [analysis, setAnalysis] = useState(state || null);
  const [loading, setLoading] = useState(!state);
  const [error, setError] = useState("");

  useEffect(() => {
    if (state) return;

    async function loadAnalysis() {
      try {
        const data = await getAnalysis(id);
        setAnalysis(data);
      } catch (err) {
        console.error(err);
        setError("Unable to load analysis.");
      } finally {
        setLoading(false);
      }
    }

    loadAnalysis();
  }, [id, state]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#070B14] flex items-center justify-center text-white">
        Loading Analysis...
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-[#070B14] flex items-center justify-center text-red-400">
        {error}
      </div>
    );
  }

  if (!analysis) {
    return <Navigate to="/upload" replace />;
  }

  return (
    <div className="min-h-screen bg-[#070B14] text-white">
      <div className="max-w-7xl mx-auto px-6 py-10 space-y-8">

        {/* Header */}
        <div>
          <p className="uppercase tracking-[5px] text-cyan-400 text-sm">
            CricketAI
          </p>

          <h1 className="text-5xl font-bold mt-3">
            AI Analysis Report
          </h1>

          <p className="text-slate-400 mt-4 max-w-3xl">
            Your cricket session has been successfully analyzed using
            Computer Vision and AI. Review your strengths,
            weaknesses, performance metrics, and personalized coaching
            recommendations below.
          </p>
        </div>

        <ScoreCard
          score={analysis.score}
          confidence={analysis.confidence}
        />

        <SummaryCard
          summary={analysis.summary}
        />

        <div>
          <h2 className="text-2xl font-bold mb-5">
            Performance Metrics
          </h2>

          <MetricsGrid
            metrics={analysis.metrics}
          />
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          <StrengthWeakness
            title="Strengths"
            color="text-green-400"
            items={analysis.strengths || []}
          />

          <StrengthWeakness
            title="Weaknesses"
            color="text-red-400"
            items={analysis.weaknesses || []}
          />
        </div>

        <DrillRecommendations
          drills={analysis.recommended_drills || []}
        />

        <CoachFeedback
          feedback={analysis.coaching_feedback}
        />

        <ActionButtons />
      </div>
    </div>
  );
}
