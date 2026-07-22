export default function CoachFeedback({ feedback }) {
  return (
    <div className="rounded-3xl bg-gradient-to-r from-blue-500/20 to-cyan-500/20 border border-cyan-400/30 p-8">

      <h2 className="text-2xl font-bold text-cyan-300">
        AI Coach Feedback
      </h2>

      <p className="mt-6 text-slate-200 leading-8">
        {feedback}
      </p>

    </div>
  );
}
