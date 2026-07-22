import StatsCard from "./StatsCard";

export default function AnalyticsGrid({ overview }) {
  if (!overview) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        {[1,2,3,4].map((i) => (
          <div
            key={i}
            className="h-32 rounded-xl bg-slate-800 animate-pulse"
          />
        ))}
      </div>
    );
  }

  const cards = [
    {
      title: "Technique Score",
      value: `${overview.skill_score}%`,
      change:
        overview.skill_score_delta >= 0
          ? `+${overview.skill_score_delta}%`
          : `${overview.skill_score_delta}%`,
    },
    {
      title: "AI Confidence",
      value: `${overview.average_confidence}%`,
      change: "Average",
    },
    {
      title: "Videos Uploaded",
      value: overview.total_analyses,
      change: "Analyses",
    },
    {
      title: "Practice Streak",
      value: `${overview.practice_streak_days} Days`,
      change: "Current",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
      {cards.map((card) => (
        <StatsCard key={card.title} {...card} />
      ))}
    </div>
  );
}
