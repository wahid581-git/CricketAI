import { motion } from "framer-motion";

export default function GlassPanel({
  children,
  className = "",
}) {
  return (
    <motion.div
      whileHover={{
        y: -4,
        scale: 1.01,
      }}
      transition={{
        duration: .25,
      }}
      className={`
        rounded-[28px]
        border
        border-white/10
        bg-white/[0.04]
        backdrop-blur-2xl
        shadow-[0_10px_40px_rgba(0,0,0,.35)]
        ${className}
      `}
    >
      {children}
    </motion.div>
  );
}
