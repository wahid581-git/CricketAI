export default function SummaryCard({ summary }) {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/[0.04] backdrop-blur-xl p-8">
      <h2 className="text-2xl font-bold text-white mb-4">
        AI Summary
      </h2>

      <p className="text-slate-300 leading-8 text-lg">
        {summary || "No summary available."}
      </p>
    </div>
  );
}
