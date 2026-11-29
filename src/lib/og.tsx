import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const ogSize = { width: 1200, height: 630 };

// ImageResponse (Satori) doesn't parse oklch(), so these are the sRGB hex
// equivalents of the @theme tokens in globals.css. Keep them in step.
const colors = {
  ink: "#101214",
  inkMuted: "#67696e",
  surfaceAlt: "#f6f7f8",
  accent: "#cc361e",
};

interface OgCardProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
}

/** The shared 1200×630 social card: wordmark, eyebrow, title, accent rule. */
export function renderOgCard({ eyebrow, title, subtitle }: OgCardProps) {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 80,
        background: colors.surfaceAlt,
        color: colors.ink,
      }}
    >
      <div
        style={{
          display: "flex",
          fontSize: 26,
          fontWeight: 600,
          letterSpacing: 8,
          textTransform: "uppercase",
        }}
      >
        {site.name}
        <span style={{ color: colors.accent }}>.</span>
      </div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ fontSize: 32, color: colors.inkMuted }}>{eyebrow}</div>
        <div
          style={{
            marginTop: 16,
            fontSize: 76,
            fontWeight: 600,
            lineHeight: 1.05,
            letterSpacing: -2,
          }}
        >
          {title}
        </div>
        {subtitle && (
          <div
            style={{
              marginTop: 24,
              fontSize: 30,
              lineHeight: 1.35,
              color: colors.inkMuted,
            }}
          >
            {subtitle}
          </div>
        )}
      </div>
      <div
        style={{
          display: "flex",
          width: 160,
          height: 12,
          borderRadius: 6,
          background: colors.accent,
        }}
      />
    </div>,
    ogSize,
  );
}
