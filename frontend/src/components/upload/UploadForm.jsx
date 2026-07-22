import { useState } from "react";
import api from "../../services/api";

import UploadDropzone from "./UploadDropzone";
import VideoPreview from "./VideoPreview";
import UploadProgress from "./UploadProgress";
import Videoloader from "./Videoloader";

function UploadForm() {
  const [selectedFile, setSelectedFile] = useState(null);
  const [preview, setPreview] = useState("");
  const [analysisType, setAnalysisType] = useState("Batting");

  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);

  const [analysis, setAnalysis] = useState(null);
  const [error, setError] = useState("");

  const handleFileSelect = (file) => {
    if (!file) return;

    setSelectedFile(file);
    setPreview(URL.createObjectURL(file));

    setAnalysis(null);
    setError("");
    setProgress(0);
  };

  const handleUpload = async () => {
    if (!selectedFile) {
      setError("Please select a video.");
      return;
    }

    try {
      setLoading(true);
      setError("");
      setProgress(0);

      const formData = new FormData();

      formData.append("file", selectedFile);
      formData.append("analysis_type", analysisType);

      const response = await api.post("/video/upload", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },

        onUploadProgress: (event) => {
          if (!event.total) return;

          const percent = Math.round(
            (event.loaded * 100) / event.total
          );

          setProgress(percent);
        },
      });

      setProgress(100);
      setAnalysis(response.data);

    } catch (err) {
      console.error(err);

      setError(
        err.response?.data?.detail ||
        "Failed to upload and analyze the video."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8">

      {/* Upload Card */}

      <div className="bg-[#111827] rounded-2xl shadow-xl p-8 border border-gray-800">

        <h1 className="text-4xl font-bold text-yellow-400 mb-2">
          🏏 CricketAI Video Analysis
        </h1>

        <p className="text-gray-400 mb-8">
          Upload your batting or bowling video and receive AI-powered coaching
          feedback.
        </p>

        <UploadDropzone onFileSelect={handleFileSelect} />

        {selectedFile && (
          <div className="mt-6 bg-[#1E293B] rounded-xl p-4 flex justify-between items-center">

            <div>
              <h3 className="text-white font-semibold">
                {selectedFile.name}
              </h3>

              <p className="text-gray-400 text-sm">
                {(selectedFile.size / (1024 * 1024)).toFixed(2)} MB
              </p>
            </div>

            <span className="text-green-400 font-bold">
              ✓ Ready
            </span>

          </div>
        )}

        <div className="mt-8">

          <label className="block text-white font-semibold mb-2">
            Analysis Type
          </label>

          <select
            value={analysisType}
            onChange={(e) => setAnalysisType(e.target.value)}
            className="w-full bg-[#1E293B] text-white border border-gray-700 rounded-lg p-3"
          >
            <option value="Batting">🏏 Batting</option>
            <option value="Bowling">🎯 Bowling</option>
          </select>

        </div>

        <button
          onClick={handleUpload}
          disabled={loading || !selectedFile}
          className="mt-8 w-full bg-yellow-500 hover:bg-yellow-400 disabled:bg-gray-600 disabled:cursor-not-allowed text-black font-bold py-4 rounded-xl transition"
        >
          {loading ? "Analyzing Video..." : "Upload & Analyze"}
        </button>

        {error && (
          <div className="mt-6 bg-red-500/20 border border-red-500 rounded-xl p-4 text-red-300">
            {typeof error === "string"
              ? error
              : JSON.stringify(error, null, 2)}
          </div>
        )}

      </div>

      <UploadProgress
        loading={loading}
        progress={progress}
      />

      {loading && progress === 100 && (
        <Videoloader />
      )}

      <VideoPreview preview={preview} />

      {/* Temporary Debug Output */}

      {analysis && (
        <pre className="bg-black text-green-400 p-6 rounded-xl overflow-auto whitespace-pre-wrap">
          {JSON.stringify(analysis, null, 2)}
        </pre>
      )}

    </div>
  );
}

export default UploadForm;
