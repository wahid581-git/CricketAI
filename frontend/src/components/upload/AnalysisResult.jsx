import ReactMarkdown from "react-markdown";

function AnalysisResult({ analysis }) {

  if (!analysis) return null;

  return (

    <div className="space-y-8 mt-10">

      <div className="bg-[#111827] rounded-2xl p-8">

        <h2 className="text-2xl font-bold mb-6 text-white">
          Overall Score
        </h2>

        <div className="text-7xl text-yellow-400 font-bold">
          {analysis.score}/100
        </div>

        <p className="text-gray-300 mt-6">
          {analysis.summary}
        </p>

      </div>

      <div className="grid md:grid-cols-2 gap-6">

        <div className="bg-green-900/20 border border-green-600 rounded-xl p-6">

          <h2 className="text-green-400 text-xl font-bold mb-4">
            Strengths
          </h2>

          <ul className="space-y-2">

            {analysis.strengths.map((item, index) => (
              <li key={index}>✅ {item}</li>
            ))}

          </ul>

        </div>

        <div className="bg-red-900/20 border border-red-600 rounded-xl p-6">

          <h2 className="text-red-400 text-xl font-bold mb-4">
            Weaknesses
          </h2>

          <ul className="space-y-2">

            {analysis.weaknesses.map((item, index) => (
              <li key={index}>❌ {item}</li>
            ))}

          </ul>

        </div>

      </div>

      <div className="bg-[#111827] rounded-xl p-6">

        <h2 className="text-2xl font-bold mb-5">
          Metrics
        </h2>

        <div className="space-y-5">

          {Object.entries(analysis.metrics).map(([key, value]) => (

            <div key={key}>

              <div className="flex justify-between mb-2">

                <span>
                  {key.replaceAll("_", " ")}
                </span>

                <span>
                  {value}
                </span>

              </div>

              <div className="w-full bg-gray-700 rounded-full h-3">

                <div
                  className="bg-yellow-500 h-3 rounded-full"
                  style={{ width: `${value}%` }}
                />

              </div>

            </div>

          ))}

        </div>

      </div>

      <div className="bg-indigo-900/20 border border-indigo-500 rounded-xl p-6">

        <h2 className="text-2xl font-bold text-indigo-400 mb-6">
          🤖 Gemini Cricket Coach
        </h2>

        <div className="prose prose-invert max-w-none">

          <ReactMarkdown>
            {analysis.coaching_feedback}
          </ReactMarkdown>

        </div>

      </div>

    </div>

  );
}

export default AnalysisResult;
