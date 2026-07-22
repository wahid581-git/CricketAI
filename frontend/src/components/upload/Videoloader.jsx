import { useEffect, useState } from "react";
import { Loader2, CheckCircle2 } from "lucide-react";

const steps = [
  "Uploading video...",
  "Detecting player pose...",
  "Extracting cricket movement...",
  "Analyzing technique...",
  "Generating AI coaching feedback...",
  "Preparing analysis report...",
];

function Videoloader() {
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStep((prev) => {
        if (prev < steps.length - 1) {
          return prev + 1;
        }
        return prev;
      });
    }, 1500);

    return () => clearInterval(interval);
  }, []);

  const progress = ((currentStep + 1) / steps.length) * 100;

  return (
    <div className="bg-[#111827] rounded-2xl shadow-xl border border-gray-800 p-8 mt-8">

      <div className="text-center mb-8">
        <div className="text-5xl mb-3">🏏</div>

        <h2 className="text-3xl font-bold text-yellow-400">
          CricketAI Analysis
        </h2>

        <p className="text-gray-400 mt-2">
          Please wait while our AI analyzes your cricket technique.
        </p>
      </div>

      <div className="space-y-5">
        {steps.map((step, index) => (
          <div
            key={index}
            className="flex items-center gap-4"
          >
            {index < currentStep ? (
              <CheckCircle2
                size={24}
                className="text-green-500"
              />
            ) : index === currentStep ? (
              <Loader2
                size={24}
                className="text-yellow-400 animate-spin"
              />
            ) : (
              <div className="w-6 h-6 rounded-full border-2 border-gray-600" />
            )}

            <span
              className={`text-lg ${
                index <= currentStep
                  ? "text-white font-medium"
                  : "text-gray-500"
              }`}
            >
              {step}
            </span>
          </div>
        ))}
      </div>

      <div className="mt-10">
        <div className="w-full h-3 bg-gray-700 rounded-full overflow-hidden">
          <div
            className="h-full bg-yellow-500 transition-all duration-700"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="flex justify-between mt-3 text-sm text-gray-400">
          <span>AI Processing...</span>
          <span>{Math.round(progress)}%</span>
        </div>
      </div>

      <div className="mt-8 bg-[#1E293B] rounded-xl p-5 border border-gray-700">
        <h3 className="text-yellow-400 font-semibold mb-2">
          🤖 What CricketAI is doing
        </h3>

        <ul className="space-y-2 text-gray-300 text-sm">
          <li>✔ Detecting body keypoints using MediaPipe</li>
          <li>✔ Measuring batting/bowling mechanics</li>
          <li>✔ Calculating performance metrics</li>
          <li>✔ Generating personalized coaching tips with Gemini AI</li>
        </ul>
      </div>
    </div>
  );
}

export default Videoloader;
