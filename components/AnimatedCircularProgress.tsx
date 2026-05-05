import { useId } from "react";
import type { CSSProperties, ReactNode } from "react";
import { useTheme } from "@mui/material/styles";
import VuiBox from "components/VuiBox";

type AnimatedCircularProgressProps = {
  value: number;
  size?: number;
  strokeWidth?: number;
  color: string;
  trackColor?: string;
  children?: ReactNode;
};

function AnimatedCircularProgress({
  value,
  size = 170,
  strokeWidth = 8,
  color,
  trackColor,
  children,
}: AnimatedCircularProgressProps) {
  const theme = useTheme();
  const isLightMode = theme.palette.mode === "light";
  const gradientId = useId().replace(/:/g, "");
  const normalizedValue = Math.min(100, Math.max(0, value));
  const resolvedTrackColor = trackColor || (isLightMode ? "rgba(148, 163, 184, 0.28)" : "rgba(255, 255, 255, 0.12)");
  const radius = (size - strokeWidth) / 2;
  const haloRadius = radius - strokeWidth * 0.9;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (normalizedValue / 100) * circumference;
  const center = size / 2;
  const progressStyle: CSSProperties & {
    "--progress-ring-dash": number;
    "--progress-ring-offset": number;
  } = {
    transform: "rotate(-90deg)",
    transformOrigin: "50% 50%",
    animation: "progress-ring-reveal 900ms cubic-bezier(0.4, 0, 0.2, 1) both",
    "--progress-ring-dash": circumference,
    "--progress-ring-offset": offset,
  };

  return (
    <VuiBox
      sx={{
        position: "relative",
        width: size,
        height: size,
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        borderRadius: "50%",
        filter: isLightMode
          ? "drop-shadow(0 12px 24px rgba(15, 23, 42, 0.14))"
          : "drop-shadow(0 18px 32px rgba(0, 0, 0, 0.28))",
        "&::before": {
          content: '""',
          position: "absolute",
          inset: "13%",
          borderRadius: "50%",
          background: isLightMode
            ? "radial-gradient(circle at 50% 35%, rgba(255,255,255,0.92), rgba(232,241,255,0.9) 52%, rgba(208,225,248,0.84) 100%)"
            : "radial-gradient(circle at 50% 35%, rgba(255,255,255,0.1), rgba(6,11,40,0.45) 52%, rgba(6,11,40,0.78) 100%)",
          boxShadow: isLightMode
            ? "inset 0 0 24px rgba(100, 116, 139, 0.24)"
            : "inset 0 0 34px rgba(0, 0, 0, 0.42)",
        },
      }}
    >
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{ zIndex: 1 }}>
        <defs>
          <linearGradient id={`${gradientId}-progress`} x1="18%" y1="12%" x2="82%" y2="88%">
            <stop offset="0%" stopColor={isLightMode ? color : "#ffffff"} stopOpacity={isLightMode ? "0.85" : "0.95"} />
            <stop offset="32%" stopColor={color} />
            <stop offset="100%" stopColor={isLightMode ? "#3b82f6" : "#0075ff"} />
          </linearGradient>
          <filter id={`${gradientId}-glow`} x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="3" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <circle
          cx={center}
          cy={center}
          r={haloRadius}
          fill="none"
          stroke={isLightMode ? "rgba(148, 163, 184, 0.14)" : "rgba(255, 255, 255, 0.04)"}
          strokeWidth={strokeWidth * 2.7}
        />
        <circle
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          stroke={resolvedTrackColor}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
        />
        <circle
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          stroke={`url(#${gradientId}-progress)`}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          filter={`url(#${gradientId}-glow)`}
          style={progressStyle}
        />
      </svg>
      <VuiBox
        sx={{
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          zIndex: 2,
        }}
      >
        {children}
      </VuiBox>
      <style jsx global>{`
        @keyframes progress-ring-reveal {
          from {
            stroke-dashoffset: var(--progress-ring-dash);
          }
          to {
            stroke-dashoffset: var(--progress-ring-offset);
          }
        }
      `}</style>
    </VuiBox>
  );
}

export default AnimatedCircularProgress;
