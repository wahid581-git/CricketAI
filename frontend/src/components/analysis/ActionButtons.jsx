import { useNavigate } from "react-router-dom";

export default function ActionButtons() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-wrap gap-4">

      <button
        onClick={() => navigate("/upload")}
        className="rounded-xl bg-cyan-500 px-6 py-3 font-semibold text-black"
      >
        Analyze Another Video
      </button>

      <button
        onClick={() => navigate("/dashboard")}
        className="rounded-xl border border-white/20 px-6 py-3 text-white"
      >
        Back to Dashboard
      </button>

    </div>
  );
}
