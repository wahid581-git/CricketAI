export default function DrillRecommendations({ drills }) {
  return (
    <div className="rounded-3xl bg-white/5 border border-white/10 p-8">

      <h2 className="text-2xl font-bold text-white">
        Recommended Drills
      </h2>

      <ul className="mt-6 space-y-3">

        {drills.map((drill, index) => (

          <li key={index} className="text-cyan-300">

            🏏 {drill}

          </li>

        ))}

      </ul>

    </div>
  );
}
