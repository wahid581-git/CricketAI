import { COLORS, FONT_BODY } from "../../theme";

/**
 * Primary CTA for starting a new video analysis.
 * variant: "primary" (filled gold) | "outline" (bordered)
 */
function UploadButton({ label = "Upload Video", onClick, variant = "primary" }) {
  const isPrimary = variant === "primary";

  return (
    <button
      onClick={onClick}
      className="flex items-center gap-2 px-5 py-2.5 text-sm font-medium rounded-sm transition-opacity hover:opacity-90"
      style={{
        fontFamily: FONT_BODY,
        backgroundColor: isPrimary ? COLORS.gold : "transparent",
        color: isPrimary ? COLORS.bg : COLORS.gold,
        border: isPrimary ? "none" : `1px solid ${COLORS.gold}`,
      }}
    >
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
        <path
          d="M12 16V4m0 0L7 9m5-5l5 5M5 20h14"
          stroke={isPrimary ? COLORS.bg : COLORS.gold}
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      {label}
    </button>
  );
}

export default UploadButton;

