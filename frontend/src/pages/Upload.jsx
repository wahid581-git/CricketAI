import { motion } from "framer-motion";
import UploadZone from "../components/upload/UploadZone";

export default function Upload() {
  return (
    <div className="mx-auto max-w-4xl">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="mb-10"
      >
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-cyan-400">CricketAI</p>
        <h1 className="mt-3 text-4xl font-bold text-white md:text-5xl">Upload Your Cricket Session</h1>
        <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-400">
          Upload your batting or bowling video. Our AI will analyze your technique, identify strengths
          and weaknesses, and generate a personalized coaching report.
        </p>
      </motion.div>
      <UploadZone />
    </div>
  );
}
