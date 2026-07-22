import { useDashboard } from "../hooks/useDashboard";

import { getSavedUser } from "../services/authService";

import Hero from "../components/dashboard/Hero";
import AnalyticsGrid from "../components/dashboard/AnalyticsGrid";
import ProgressChart from "../components/dashboard/ProgressChart";
import RecentAnalysis from "../components/dashboard/RecentAnalysis";
import AIRecommendation from "../components/dashboard/AIRecommendation";
import PracticePlanner from "../components/dashboard/PracticePlanner";

export default function Dashboard() {
  const {
    overview,
    weeklyProgress,
    loading,
  } = useDashboard();

  const user = getSavedUser();

  if (loading) {
    return (
      <div className="flex min-h-[80vh] items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="h-14 w-14 animate-spin rounded-full border-4 border-cyan-500 border-t-transparent" />

          <p className="text-slate-400">
            Loading your dashboard...
          </p>
        </div>
      </div>
    );
  }

  if (!overview) {
    return (
      <div className="flex min-h-[80vh] items-center justify-center">
        <div className="rounded-2xl border border-red-500/20 bg-red-500/10 p-8 text-center">
          <h2 className="text-xl font-semibold text-red-400">
            Unable to load dashboard
          </h2>

          <p className="mt-2 text-slate-400">
            Please try refreshing the page.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <Hero
        user={user}
        overview={overview}
      />

      <AnalyticsGrid
        overview={overview}
      />

      <ProgressChart
        data={weeklyProgress}
      />

      <div className="grid gap-8 xl:grid-cols-2">
        <RecentAnalysis
          analysis={overview.latest_analysis}
        />

        <AIRecommendation />
      </div>

      <PracticePlanner />
    </div>
  );
}
