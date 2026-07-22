import { useEffect, useState } from "react";
import { Loader2, CheckCircle2 } from "lucide-react";

const steps = [
  "Uploading video...",
  "Detecting player pose...",
  "Analyzing cricket technique...",
  "Generating AI coaching report...",
  "Preparing final results...",
];

export default function Videoloader() {
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStep((prev) => {
        if (prev < steps.length - 1) {
          return prev + 1;
        }
        return prev;
      });
    }, 1800);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full max-w-2xl mx-auto mt-8 rounded-2xl bg-white shadow-lg border p-8">

      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-800">
          🏏 CricketAI Analysis
        </h2>

        <p className="text-gray-500 mt-2">
          Please wait while we analyze your cricket video...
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
                className="text-green-500"
                size={24}
              />
            ) : index === currentStep ? (
              <Loader2
                className="animate-spin text-blue-600"
                size={24}
              />
            ) : (
              <div className="w-6 h-6 rounded-full border-2 border-gray-300"></div>
            )}

            <span
              className={`text-base ${
                index <= currentStep
                  ? "text-gray-800 font-medium"
                  : "text-gray-400"
              }`}
            >
              {step}
            </span>
          </div>
        ))}

      </div>

      <div className="mt-8">
        <div className="h-2 rounded-full bg-gray-200 overflow-hidden">
          <div
            className="h-full bg-blue-600 transition-all duration-700"
            style={{
              width: `${((currentStep + 1) / steps.length) * 100}%`,
            }}
          ></div>
        </div>

        <p className="text-center text-sm text-gray-500 mt-3">
          AI is processing your video...
        </p>
      </div>

    </div>
  );
}
